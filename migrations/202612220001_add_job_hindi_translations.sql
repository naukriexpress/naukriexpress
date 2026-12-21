ALTER TABLE public.jobs
ADD COLUMN IF NOT EXISTS hindi_translations jsonb NOT NULL DEFAULT '{}'::jsonb;
