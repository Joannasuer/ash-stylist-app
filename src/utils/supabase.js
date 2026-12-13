import { createClient } from "@supabase/supabase-js";
const { VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: key } = import.meta.env;
function client() {
  try {
    if (url && key)
      return createClient(url, key, {
        global: {
          fetch: (input, init = {}) =>
            fetch(input, { ...init, signal: AbortSignal.timeout(12000) }),
        },
      });
  } catch {
    /* A malformed optional integration must not block the storefront. */
  }
  return null;
}
export const supabase = client();
