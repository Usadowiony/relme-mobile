# Quiz Player — Kontekst implementacji

> Dokument referencyjny opisujący architekturę modułu Quiz Player w aplikacji mobilnej RELME.
> Ostatnia aktualizacja: 2026-06-09

---

## Przegląd

Quiz Player to moduł onboardingowy aplikacji mobilnej RELME (Expo / React Native). Pozwala użytkownikom rozwiązać diagnostyczny quiz psychologiczny oparty na **drzewie decyzyjnym** (branching tree). Pytania i odpowiedzi są definiowane przez admina w panelu webowym, a mobilna aplikacja je pobiera i serwuje w trybie "player".

---

## Schemat bazy danych (Supabase)

### Tabele quizu

| Tabela | Kluczowe kolumny | Opis |
|---|---|---|
| `quiz_versions` | `id`, `name`, `status` ('draft'/'live'/'archived'), `layout_data` (JSONB), `question_count`, `published_at` | Wersje quizu — aktywna ma `status = 'live'` |
| `questions` | `id`, `content`, `question_type` ('single'/'multi'/'scale'), `media_id` | Biblioteka pytań |
| `answers` | `id`, `question_id` (FK), `content` | Odpowiedzi do pytań |
| `answer_tags` | `answer_id` (FK), `tag_id` (FK), `points` | Powiązanie odpowiedzi z tagami + punktacja |
| `tags` | `id`, `name`, `slug` | Tagi diagnostyczne |

### Tabele wyników

| Tabela | Kluczowe kolumny | Opis |
|---|---|---|
| `quiz_submissions` | `id`, `user_id`, `version_id`, `submitted_at` | Rekord submisji |
| `submission_answers` | `submission_id`, `question_id`, `selected_answer_ids` (JSONB), `snapshot_data` (JSONB) | Szczegóły odpowiedzi z migawką |

### RLS (Row Level Security)

Tabele `questions`, `answers`, `answer_tags`, `tags` mają polisy `SELECT` otwarte dla ról `anon` i `authenticated` (`USING (true)`). Jest to wymagane, ponieważ quiz jest dostępny w onboardingu dla niezalogowanych użytkowników.

### RPC

- **`submit_quiz_result_rpc`** — transakcyjny zapis wyniku. Przyjmuje `payload: { version_id, answers: [...] }`. Automatycznie tworzy rekord w `quiz_submissions` + `submission_answers` i ustawia `quiz_completed = true` w profilu.
- **`complete_quiz`** — legacy RPC, ustawia tylko flagę `quiz_completed` bez szczegółowych danych.

---

## Struktura layout_data (JSONB)

Drzewo decyzyjne quizu jest przechowywane w kolumnie `layout_data` tabeli `quiz_versions`. Format:

```json
[
  {
    "question_id": "uuid-pytania-1",
    "paths": [
      {
        "answer_id": "uuid-odpowiedzi-A",
        "path_name": "Ścieżka A",
        "children": [
          { "question_id": "uuid-pytania-2", "paths": [] },
          { "question_id": "uuid-pytania-3", "paths": [...] }
        ]
      },
      {
        "answer_id": "uuid-odpowiedzi-B",
        "path_name": "Ścieżka B",
        "children": [...]
      }
    ]
  }
]
```

- **`question_id`** — wskazuje na rekord w tabeli `questions`
- **`paths`** — rozgałęzienia warunkowane odpowiedziami
- **`answer_id`** — klucz odpowiedzi, która aktywuje daną ścieżkę
- **`children`** — kolejne pytania w tej ścieżce (rekurencja)
- Pytanie bez `paths` (pusta tablica) = liść drzewa

---

## Pliki modułu Quiz Player

### Typy
- **`src/types/quiz.types.ts`** — LayoutItem, LayoutPath, Question, Answer, AnswerTag, ScaleLabels, QuizAnswers, QuizVersion, QuizData, SnapshotTag, SnapshotAnswer, SnapshotData, QuizSubmissionAnswer, QuizSubmissionPayload

### API
- **`src/api/quizApi.ts`** — `fetchPublishedQuiz()`, `submitQuizResult()`
  - ⚠️ Kluczowe: zapytanie o answers używa hinta `answers!question_id` (disambiguation FK — tabela answers ma wiele FK do questions)

### Silnik
- **`src/hooks/useQuizEngine.ts`** — pełny silnik quizu
  - `computeSequence()` — buduje listę pytań podążając za odpowiedziami
  - `getPossibleMaxDepth()` — algorytm estimacji z web app (patrz sekcja niżej)
  - `findLayoutItem()` — wyszukuje LayoutItem po question_id w drzewie
  - Zwraca: `currentQuestion`, `currentIndex`, `estimatedTotalQuestions`, `progressPercent`, `direction`, `isLastQuestion`, `hasCurrentAnswer`, `answers`, `sequence`, `setAnswer`, `goNext`, `goBack`, `buildSubmitPayload`, `restoreProgress`

### Zapis postępu
- **`src/hooks/useQuizProgress.ts`** — AsyncStorage persistence
  - Klucz: `relme_quiz_progress_{versionId}`
  - Debounce: 300ms
  - AppState listener (zapisuje przy wyjściu z aplikacji)
  - Eksportuje: `PENDING_QUIZ_SNAPSHOT_KEY`, `loadQuizProgress`, `clearQuizProgress`

### Komponenty UI
- **`src/components/quiz/QuizProgressBar.tsx`** — sticky header z animowanym progress barem (Reanimated)
- **`src/components/quiz/QuizChoiceButton.tsx`** — kafel odpowiedzi (single/multi), spring animation, radio/checkbox
- **`src/components/quiz/QuizSlider.tsx`** — suwak skali 1-10, gesture-handler Pan+Tap, snap
- **`src/components/quiz/QuestionRenderer.tsx`** — strategia renderowania (single/multi/scale) + slide animacje

### Ekran
- **`src/app/(quiz)/quiz.tsx`** — główny ekran Quiz Playera
  - 4 stany: `loading`, `error`, `active`, `submitting`
  - Sticky header (QuizProgressBar) + scrollable content (QuestionRenderer) + sticky footer (przycisk Dalej/Zapisz)
  - Flow submit: zalogowany → RPC bezpośrednio, niezalogowany → AsyncStorage snapshot → /register

### Integracja auth
- **`src/hooks/useInitializeAuth.ts`** — po rejestracji sprawdza:
  1. `PENDING_QUIZ_SNAPSHOT` → `submit_quiz_result_rpc` (nowy format)
  2. `PENDING_QUIZ_COMPLETION` → `complete_quiz` RPC (legacy fallback)

---

## Algorytm estimacji pytań (getPossibleMaxDepth)

Kluczowy algorytm przeniesiony z web app. Przeliczany reaktywnie w `useMemo` z zależnością od `answers`.

### Zasada
> "Jeśli nie wiem co wybierze użytkownik, zakładam najdłuższą możliwą drogę."

Mianownik ("Pytanie X z **Y**") może się **zmniejszać** (miła niespodzianka), ale **nigdy nagle nie wzrasta** (frustrujące).

### Logika

```
Dla każdego pytania w drzewie:
  1. +1 (samo pytanie)
  
  2a. SCENARIUSZ A (pytanie ODPOWIEDZIANE):
      → Podążaj TYLKO za wybraną ścieżką (takenPath)
      → Ignoruj wszystkie inne gałęzie
  
  2b. SCENARIUSZ B (pytanie BEZ ODPOWIEDZI):
      → Oblicz głębokość WSZYSTKICH możliwych ścieżek
      → Weź Math.max() — najdłuższą z nich
```

### Krytyczne pułapki
- `answers` MUSI być w tablicy zależności `useMemo` — mianownik musi się przeliczać przy każdym kliknięciu odpowiedzi
- NIE można brać `questions.length` (to płaska lista WSZYSTKICH pytań we WSZYSTKICH gałęziach) — trzeba operować na JSONB `layout_data`
- W Scenariuszu B: `Math.max()`, NIE sumowanie wszystkich ścieżek

---

## Payload submisji (kontrakt RPC)

```typescript
type QuizSubmissionPayload = {
  version_id: string;
  answers: QuizSubmissionAnswer[];
}

type QuizSubmissionAnswer = {
  question_id: string;
  selected_answer_ids: string[];        // ZAWSZE tablica (nawet dla single)
  snapshot: {
    question_content: string;
    question_type: 'single' | 'multi' | 'scale';
    answers: {                           // TYLKO wybrane odpowiedzi
      answer_id: string;
      content: string;
      tags: { tag_slug: string; points: number; }[];
    }[];
  };
}
```

---

## Pytania typu scale

- `question_type = 'scale'`
- `answers.content` zawiera stringified JSON z etykietami: `{ "value": 1, "start": "...", "mid": "...", "end": "..." }`
- Renderowane jako suwak 1-10 (`QuizSlider`)
- `selected_answer_ids` = tablica z jednym ID odpowiedzi odpowiadającej wybranej wartości

---

## Flow onboardingowy

```
welcome → presentation-1 → presentation-2 → presentation-3
  → quiz (Quiz Player)
  → register (jeśli niezalogowany) 
  → quiz-result-1 → quiz-result-2 → main app
```

Po zakończeniu quizu:
- **Zalogowany**: bezpośredni RPC → nawigacja do `/quiz-result-1`
- **Niezalogowany**: snapshot do AsyncStorage → `/register` → po rejestracji `useInitializeAuth` wysyła snapshot → nawigacja do `/quiz-result-1`
