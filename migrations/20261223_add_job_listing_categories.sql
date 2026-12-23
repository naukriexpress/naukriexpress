-- Public browse categories for job listings, separate from eligibility categories.
-- Safe to apply to an existing jobs table.
ALTER TABLE public.jobs
  ADD COLUMN IF NOT EXISTS job_categories text[] NOT NULL DEFAULT '{}';

-- Jobs without an announced application deadline must be allowed.
ALTER TABLE public.jobs
  ALTER COLUMN last_date DROP NOT NULL;

CREATE INDEX IF NOT EXISTS idx_jobs_job_categories
  ON public.jobs USING GIN (job_categories);

-- Initial category assignment for existing jobs. Admins can adjust selections
-- for each job from the Add/Edit Job form.
UPDATE public.jobs
SET job_categories = ARRAY_REMOVE(ARRAY[
  CASE
    WHEN job_type = 'government'
      AND (all_india IS TRUE OR lower(coalesce(state, '')) = 'all india')
    THEN 'all_india_govt_jobs'
  END,
  CASE
    WHEN job_type = 'government'
      AND NOT (all_india IS TRUE OR lower(coalesce(state, '')) = 'all india')
    THEN 'state_govt_jobs'
  END,
  CASE
    WHEN concat_ws(' ', title, organization) ~* '(bank|sbi|rbi|ibps|nabard|sidbi|co-operative bank|cooperative bank)'
    THEN 'bank_jobs'
  END,
  CASE
    WHEN concat_ws(' ', title, organization) ~* '(teacher|teaching|lecturer|professor|faculty|school teacher|pgt|tgt|primary teacher|assistant teacher)'
    THEN 'teaching_jobs'
  END,
  CASE
    WHEN concat_ws(' ', title, organization) ~* '(engineer|engineering|junior engineer|assistant engineer|executive engineer)'
    THEN 'engineering_jobs'
  END,
  CASE
    WHEN concat_ws(' ', title, organization) ~* '(railway|railways|rrb|rrc|irctc)'
    THEN 'railway_jobs'
  END,
  CASE
    WHEN concat_ws(' ', title, organization) ~* '(police|constable|bsf|crpf|cisf|itbp|ssb|assam rifles|army|navy|air force|defence|defense|coast guard|rifles)'
    THEN 'police_defence_jobs'
  END
]::text[], NULL)
WHERE cardinality(job_categories) = 0;
