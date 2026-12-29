
import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL =
  "https://fcayojxpocfbxfkdksmu.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_7otBV4w1r4NeMzV1_urpFA_wAQuqN28";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);

