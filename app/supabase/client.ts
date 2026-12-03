import { createBrowserClient } from "@supabase/ssr";

export const createClient = () =>
  createBrowserClient(
    "https://supabase.co",
    "sb_publishable_OPEOqxa-UOStNMYHoFDiTQ_l8Mjmyl_"
  );
