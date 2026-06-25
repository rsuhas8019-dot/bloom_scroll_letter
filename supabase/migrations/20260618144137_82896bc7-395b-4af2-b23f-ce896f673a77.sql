
-- Remove permissive policies and re-scope to authenticated user (incl. anonymous auth sessions)
DROP POLICY IF EXISTS "Anyone can read favorites" ON public.favorites;
DROP POLICY IF EXISTS "Anyone can insert favorites" ON public.favorites;
DROP POLICY IF EXISTS "Anyone can delete favorites" ON public.favorites;

-- Clear legacy rows that used localStorage UUIDs (not tied to auth.uid)
DELETE FROM public.favorites;

-- Switch owner_id to uuid tied to auth.uid()
ALTER TABLE public.favorites
  ALTER COLUMN owner_id TYPE uuid USING owner_id::uuid,
  ALTER COLUMN owner_id SET DEFAULT auth.uid();

-- Revoke broad anon grants; only authenticated sessions (including anonymous sign-ins) interact
REVOKE ALL ON public.favorites FROM anon;
GRANT SELECT, INSERT, DELETE ON public.favorites TO authenticated;
GRANT ALL ON public.favorites TO service_role;

CREATE POLICY "Users read own favorites"
  ON public.favorites FOR SELECT
  TO authenticated
  USING (owner_id = auth.uid());

CREATE POLICY "Users insert own favorites"
  ON public.favorites FOR INSERT
  TO authenticated
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Users delete own favorites"
  ON public.favorites FOR DELETE
  TO authenticated
  USING (owner_id = auth.uid());
