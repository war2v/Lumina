"use client";

import { createClient } from "@/lib/supabase/browserClient";

export async function reorderResources(presentationId: string, resourceIds: string[]) {
  const supabase = createClient();
  const results = await Promise.all(resourceIds.map((resourceId, index) =>
    supabase.from("resource_associations").update({ sort_order: index })
      .eq("presentation_id", presentationId).eq("resource_id", resourceId)
  ));
  const failure = results.find((result) => result.error);
  if (failure?.error) throw new Error(failure.error.message);
}
