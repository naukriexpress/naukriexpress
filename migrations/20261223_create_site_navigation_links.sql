CREATE TABLE IF NOT EXISTS public.site_navigation_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label VARCHAR(60) NOT NULL,
  href TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT site_navigation_links_label_not_empty CHECK (length(btrim(label)) > 0),
  CONSTRAINT site_navigation_links_href_not_empty CHECK (length(btrim(href)) > 0)
);

CREATE INDEX IF NOT EXISTS idx_site_navigation_links_active_order
  ON public.site_navigation_links (is_active, sort_order, created_at);
ALTER TABLE public.site_navigation_links ENABLE ROW LEVEL SECURITY;
