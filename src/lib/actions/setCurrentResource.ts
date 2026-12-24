"use client";

import { createClient } from "@/lib/supabase/browserClient";

export async function setCurrentResource(currentResourceId: string, presentationId: string) {
  const { error } = await createClient().from("presentations")
    .update({ current_resource_id: currentResourceId }).eq("id", presentationId);
  if (error) throw new Error(error.message);
}
