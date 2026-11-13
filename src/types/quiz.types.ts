// ─────────────────────────────────────────────────────────────
// RELME Mobile — Typy modułu Quiz
// ─────────────────────────────────────────────────────────────

// ── Typy pytań ──

export type QuestionType = 'single' | 'multi' | 'scale';

// ── Drzewo layout_data (z quiz_versions.layout_data JSONB) ──

export interface LayoutPath {
  answer_id: string;
  children: LayoutItem[];
}

export interface LayoutItem {
  question_id: string;
  paths: LayoutPath[];
}

// ── Dane z Supabase (odczyt) ──

export interface AnswerTag {
  tag_id: string;
  tag_slug: string;
  points: number;
}

export interface Answer {
  id: string;
  question_id: string;
  content: string; // tekst lub stringified JSON dla scale: { value, start, mid, end }
  tags: AnswerTag[];
}

export interface Question {
  id: string;
  content: string;
  question_type: QuestionType;
  media_id: string | null;
  media_assets?: { file_url: string } | null;
  answers: Answer[];
}

/**
 * Zamrożona treść wersji (quiz_versions.content, od T5.3): pytania,
 * odpowiedzi i punktacja tagów z chwili zapisania wersji. Edycje biblioteki
 * w panelu admina nie trafiają do użytkowników, dopóki nie zostanie
 * opublikowana nowa wersja.
 */
export interface QuizVersionContent {
  questions: Record<string, {
    id: string;
    content: string;
    question_type: QuestionType;
    media_url: string | null;
    answers: { id: string; content: string; tags: { tag_id: string; tag_slug: string; points: number }[] }[];
  }>;
}

export interface QuizVersion {
  id: string;
  name: string;
  status: 'draft' | 'live' | 'archived';
  layout_data: LayoutItem[];
  content: QuizVersionContent;
  question_count: number;
  published_at: string | null;
}

/** Pełne dane quizu (wersja + pytania zindeksowane po ID) */
export interface QuizData {
  version: QuizVersion;
  questionsMap: Record<string, Question>;
}

// ── Stan odpowiedzi użytkownika ──

/** Klucz: question_id, Wartość: tablica answer_id (zawsze tablica, nawet dla single) */
export type QuizAnswers = Record<string, string[]>;

// ── Postęp zapisany w AsyncStorage ──

export interface QuizProgress {
  version_id: string;
  answers: QuizAnswers;
  current_index: number;
  saved_at: string;
}

// ── Payload do submit_quiz_result_rpc ──

export interface SnapshotTag {
  tag_slug: string;
  points: number;
}

export interface SnapshotAnswer {
  answer_id: string;
  content: string;
  tags: SnapshotTag[];
}

export interface SnapshotData {
  question_content: string;
  question_type: QuestionType;
  answers: SnapshotAnswer[];
}

export interface QuizSubmissionAnswer {
  question_id: string;
  selected_answer_ids: string[];
  snapshot: SnapshotData;
}

export interface QuizSubmissionPayload {
  version_id: string;
  answers: QuizSubmissionAnswer[];
}

// ── Etykiety skali (parsowane z content odpowiedzi typu scale) ──

export interface ScaleLabels {
  value: number;
  start: string;
  mid: string;
  end: string;
}
