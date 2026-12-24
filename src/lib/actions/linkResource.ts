"use client";

import { createClient } from "@/lib/supabase/browserClient";

export async function linkResource(presentationId: string, resourceId: string) {
  if (!presentationId || !resourceId) throw new Error("Select a presentation and resource.");
  const { error } = await createClient().from("resource_associations").insert({
    presentation_id: presentationId,
    resource_id: resourceId,
  });
  if (error?.code === "23505") throw new Error("This resource is already linked to the presentation.");
  if (error) throw new Error(error.message);
}

export function linkErrorMessage(error: unknown) {
  return error && typeof error === "object" && "message" in error
    ? String(error.message) : "Could not link the resource.";
}
