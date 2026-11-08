# RELME Mobile — Kontekst Projektowy

> Plik kontekstu dla AI copilotów. Opis architektury, lejka onboardingu, bazy danych i kluczowych decyzji.

---

## 1. Technologie

| Warstwa        | Technologia                          |
|----------------|--------------------------------------|
| Framework      | React Native + Expo SDK 58           |
| Routing        | Expo Router (file-based, typed)      |
| State          | Zustand                              |
| Backend        | Supabase (Auth + PostgreSQL + RLS)   |
| Walidacja      | Zod                                  |
| Storage (native)| expo-secure-store (sesje)           |
| Storage (tymcz.)| AsyncStorage (flagi lokalne)        |
| Styling        | NativeWind (Tailwind) + inline       |

---

## 2. Struktura Plików

```
src/
├── api/
│   └── supabase.ts              ← Jedyny klient Supabase (SecureStore)
├── store/
│   └── authStore.ts             ← Zustand: sesja, profil, quiz, subskrypcja
├── hooks/
│   ├── useInitializeAuth.ts     ← Pobieranie danych po sesji + pending quiz
│   ├── useAuthGuard.ts          ← Lejek nawigacyjny (waterfall)
│   ├── useLogin.ts              ← Logowanie email/Google
│   ├── useRegister.ts           ← Rejestracja email/Google
│   ├── useProfileForm.ts        ← Formularz profilu (Zod walidacja)
│   └── useLogout.ts             ← Wylogowanie
├── utils/
│   └── validations.ts           ← Zod schematy (profil krok 1 i 2)
├── app/
│   ├── _layout.tsx              ← Root layout + SplashScreen
│   ├── index.tsx                ← Ekran powitalny (niezalogowani)
│   ├── (intro)/                 ← Prezentacje przed quizem
│   │   ├── presentation-1.tsx
│   │   ├── presentation-2.tsx
│   │   └── presentation-3.tsx
│   ├── (quiz)/
│   │   └── quiz.tsx             ← Symulacja quizu
│   ├── (auth)/
│   │   ├── register.tsx         ← Rejestracja
│   │   ├── email-verify.tsx     ← Weryfikacja OTP
│   │   └── login.tsx            ← Logowanie
│   ├── (summary)/               ← Wyniki quizu
│   │   ├── quiz-result-1.tsx
│   │   ├── quiz-result-2.tsx
│   │   └── quiz-result-3.tsx
│   ├── (onboarding)/            ← Profil + wybór planu
│   │   ├── profile-name.tsx     ← Imię + Nazwisko
│   │   ├── profile-details.tsx  ← Data urodzenia + Płeć
│   │   ├── plan-intro-1.tsx
│   │   ├── plan-intro-2.tsx
│   │   ├── plan-intro-3.tsx
│   │   └── choose-plan.tsx      ← Wybór planu (RPC)
│   └── (main)/
│       └── dashboard.tsx        ← Ekran docelowy
```

---

## 3. Lejek Onboardingu (Auth Guard)

Guard nawigacyjny (`useAuthGuard`) operuje jako **kaskada (waterfall)**. Każdy etap blokuje dalszą nawigację dopóki warunek nie jest spełniony:

```
┌─ ETAP 0: Brak sesji
│  Pozwól: index, (intro), (quiz), (auth)
│  Blokuj: resztę → redirect /
│
├─ ETAP 1: Quiz nieukończony
│  Pozwól: (intro), (quiz)
│  Blokuj: resztę → redirect /presentation-1
│
├─ ETAP 2: Email niezweryfikowany (provider email)
│  Pozwól: email-verify
│  Blokuj: resztę → redirect /email-verify
│
├─ ETAP 3: Profil niekompletny
│  Pozwól: (summary), (onboarding)
│  Blokuj: resztę → redirect /quiz-result-1
│
├─ ETAP 4: Brak subskrypcji
│  Pozwól: (onboarding)
│  Blokuj: resztę → redirect /plan-intro-1
│
└─ ETAP 5: Wszystko kompletne
   Blokuj: wszystko poza (main) → redirect /dashboard
```

---

## 4. Baza Danych (Supabase)

### Tabele kluczowe

| Tabela              | Opis                                    | Kto modyfikuje         |
|---------------------|-----------------------------------------|------------------------|
| `profiles`          | Dane osobowe (imię, nazwisko, dob, płeć)| Użytkownik (RLS own)   |
| `user_quiz_status`  | Czy quiz ukończony                      | System (RPC)           |
| `subscriptions`     | Tier subskrypcji (free/premium)         | System (RPC)           |
| `user_roles`        | Rola użytkownika (user/admin)           | Admin                  |

### Kolumny `profiles`
- `id` (UUID, PK = auth.users.id)
- `first_name`, `last_name`, `gender`, `date_of_birth`, `avatar_url`
- `created_at`, `updated_at`

### Kolumny `user_quiz_status`
- `user_id` (UUID, PK = auth.users.id)
- `quiz_completed` (boolean, default false)
- `completed_at` (timestamptz)
- `created_at` (timestamptz)

### RPC Functions (SECURITY DEFINER)

| Funkcja                           | Opis                                     |
|-----------------------------------|------------------------------------------|
| `complete_quiz()`                 | Oznacza quiz jako ukończony              |
| `assign_subscription_tier(tier)`  | Tworzy subskrypcję (free/premium)        |

### RLS Policies

- `profiles`: SELECT + UPDATE own (auth.uid() = id)
- `user_quiz_status`: SELECT own only (brak INSERT/UPDATE/DELETE dla użytkowników)
- `subscriptions`: SELECT own only (brak INSERT/UPDATE/DELETE dla użytkowników)
- Quiz/Answers/Tags/etc: SELECT all authenticated, admin-only mutations

### Triggers

- `on_auth_user_created` → tworzy wiersz w `profiles`
- `on_auth_user_created_quiz_status` → tworzy wiersz w `user_quiz_status`

---

## 5. Mechanizm Pending Quiz

Problem: Niezalogowany użytkownik kończy quiz, ale nie ma jeszcze profilu w bazie.

Rozwiązanie:
1. Quiz screen → `AsyncStorage.setItem('PENDING_QUIZ_COMPLETION', 'true')`
2. Użytkownik przechodzi rejestrację
3. Po uzyskaniu sesji → `useInitializeAuth` sprawdza AsyncStorage
4. Jeśli flag = true → wywołuje RPC `complete_quiz()` → czyści flag

---

## 6. Bezpieczeństwo

- **quiz_completed** w osobnej tabeli `user_quiz_status` — użytkownik nie ma polityki UPDATE
- **subscriptions** — brak polityki INSERT/UPDATE dla użytkowników, tylko RPC SECURITY DEFINER
- **profiles** — użytkownik może edytować tylko bezpieczne pola (imię, nazwisko, dob, płeć, avatar)
- **Tokeny OAuth** — parsowane ręcznie z hash fragmentu, sesja ustawiana przez `setSession()`
- **Sesje** — przechowywane w SecureStore (natywne) lub localStorage (web)

---

## 7. Kluczowe Decyzje

1. **Jeden klient Supabase** (`api/supabase.ts`) — poprzednio były dwa (`lib/` i `api/`), co powodowało split-brain sesji.
2. **Guard jako jedyny mechanizm nawigacyjny** — ekrany NIE nawigują ręcznie po zmianach stanu auth (wyjątek: sekwencyjna nawigacja w ramach jednego etapu, np. quiz-result-1 → 2 → 3).
3. **SplashScreen + 150ms delay** — zapobiega flashowaniu indexu przy starcie.
4. **isLoading w store** — blokuje guard podczas pobierania danych po zmianie sesji.
5. **Zod walidacja** — schematy w `utils/validations.ts`, hooki w `useProfileForm`.
