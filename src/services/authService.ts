import { supabase } from "@/lib/supabase/client";

export const authService = {
  async signUp(email: string, password: string) {
    return await supabase.auth.signUp({ email, password });
  },

  async signIn(email: string, password: string) {
    return await supabase.auth.signInWithPassword({ email, password });
  },

  async signOut() {
    return await supabase.auth.signOut();
  },

  // Returns the current session synchronously
  async getSession() {
    return await supabase.auth.getSession();
  },
};
