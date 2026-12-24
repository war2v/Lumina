import type { Account } from "@/app/types";
import { createClient } from "@/lib/supabase/serverClient";

export async function joinPresentationAnon(presentationId: string, isActive: boolean, user: Account) {
  const supabase = await createClient();
  const { error } = await supabase.from("analytics").upsert({
    presentation_id: presentationId, user_id: user.id, username: user.username,
    is_active: isActive, viewed_at: new Date().toISOString(),
  }, { onConflict: "user_id, presentation_id" });
  if (error) console.error("Could not record presentation visit:", error.message);
}
