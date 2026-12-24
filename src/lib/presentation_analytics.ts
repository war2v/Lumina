"use client";

import { createClient } from "@/lib/supabase/browserClient";
import { v4 as uuidv4 } from "uuid";

export async function getUnifiedIdentity() {
  if (typeof window === "undefined") return null;
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    const { data: account } = await supabase.from("accounts").select("username").eq("id", user.id).maybeSingle();
    return { id: user.id, username: account?.username || user.user_metadata?.username || "Viewer", isAnon: false };
  }

  let id = localStorage.getItem("anon_presentation_id");
  if (!id) {
    id = uuidv4();
    localStorage.setItem("anon_presentation_id", id);
  }
  return { id, username: "Guest-" + id.slice(0, 4), isAnon: true };
}
