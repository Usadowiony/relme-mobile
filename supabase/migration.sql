-- ============================================================
-- RELME MOBILE – Migracja bazy danych
-- Uruchom ten skrypt w Supabase Dashboard → SQL Editor
-- ============================================================

-- ╔══════════════════════════════════════════════════════════╗
-- ║  1. NOWA TABELA: user_quiz_status                       ║
-- ╚══════════════════════════════════════════════════════════╝

CREATE TABLE IF NOT EXISTS public.user_quiz_status (
  user_id   UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  quiz_completed BOOLEAN     NOT NULL DEFAULT false,
  completed_at   TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.user_quiz_status ENABLE ROW LEVEL SECURITY;

-- Użytkownik może czytać swój własny status
CREATE POLICY "users_select_own_quiz_status"
  ON public.user_quiz_status
  FOR SELECT
  USING (auth.uid() = user_id);

-- Brak polityk INSERT / UPDATE / DELETE dla użytkowników.
-- Dane modyfikowane wyłącznie przez SECURITY DEFINER functions.

-- ╔══════════════════════════════════════════════════════════╗
-- ║  2. MIGRACJA ISTNIEJĄCYCH DANYCH                        ║
-- ╚══════════════════════════════════════════════════════════╝

INSERT INTO public.user_quiz_status (user_id, quiz_completed, created_at)
SELECT id, quiz_completed, created_at
FROM public.profiles
ON CONFLICT (user_id) DO NOTHING;

-- ╔══════════════════════════════════════════════════════════╗
-- ║  3. TRIGGER – automatyczne tworzenie quiz_status        ║
-- ╚══════════════════════════════════════════════════════════╝

CREATE OR REPLACE FUNCTION public.handle_new_user_quiz_status()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_quiz_status (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created_quiz_status ON auth.users;

CREATE TRIGGER on_auth_user_created_quiz_status
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user_quiz_status();

-- ╔══════════════════════════════════════════════════════════╗
-- ║  4. RPC: complete_quiz()                                ║
-- ╚══════════════════════════════════════════════════════════╝
-- Bezpiecznie oznacza quiz jako ukończony.
-- SECURITY DEFINER – omija RLS, działa jako właściciel bazy.

CREATE OR REPLACE FUNCTION public.complete_quiz()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.user_quiz_status
  SET quiz_completed = true,
      completed_at   = now()
  WHERE user_id = auth.uid()
    AND quiz_completed = false;
END;
$$;

-- ╔══════════════════════════════════════════════════════════╗
-- ║  5. RPC: assign_subscription_tier(selected_tier)        ║
-- ╚══════════════════════════════════════════════════════════╝
-- Tworzy subskrypcję. Tylko 'free' lub 'premium'.
-- Blokuje ponowne przypisanie.

CREATE OR REPLACE FUNCTION public.assign_subscription_tier(selected_tier text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF selected_tier NOT IN ('free', 'premium') THEN
    RAISE EXCEPTION 'Invalid tier: %', selected_tier;
  END IF;

  IF EXISTS (SELECT 1 FROM public.subscriptions WHERE user_id = auth.uid()) THEN
    RAISE EXCEPTION 'Subscription already exists for this user';
  END IF;

  INSERT INTO public.subscriptions (user_id, tier)
  VALUES (auth.uid(), selected_tier);
END;
$$;

-- ╔══════════════════════════════════════════════════════════╗
-- ║  6. USUNIĘCIE KOLUMN Z TABELI profiles                  ║
-- ╚══════════════════════════════════════════════════════════╝
-- quiz_completed przeniesione do user_quiz_status
-- phone_number i email_verification_later – nieużywane

ALTER TABLE public.profiles DROP COLUMN IF EXISTS phone_number;
ALTER TABLE public.profiles DROP COLUMN IF EXISTS email_verification_later;
ALTER TABLE public.profiles DROP COLUMN IF EXISTS quiz_completed;

-- ╔══════════════════════════════════════════════════════════╗
-- ║  7. WERYFIKACJA                                         ║
-- ╚══════════════════════════════════════════════════════════╝
-- Po uruchomieniu sprawdź:
-- SELECT * FROM public.user_quiz_status LIMIT 10;
-- SELECT column_name FROM information_schema.columns WHERE table_name = 'profiles';
