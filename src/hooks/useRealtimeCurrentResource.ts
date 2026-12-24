"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browserClient";
import { normalizeResourceId } from "@/lib/slideState";

export function useRealtimeCurrentResource(presentationId: string, initialId: string | null | undefined) {
  const [update, setUpdate] = useState<{
    presentationId: string; initialId: typeof initialId; resourceId: string | null;
  } | null>(null);

  useEffect(() => {
    if (!presentationId) return;
    const supabase = createClient();
    let revision = 0;
    let canceled = false;
    const channel = supabase
      .channel(`presentation-resource:${presentationId}`)
      .on("postgres_changes", {
        event: "UPDATE", schema: "public", table: "presentations",
        filter: `id=eq.${presentationId}`,
      }, (payload) => {
        revision++;
        setUpdate({ presentationId, initialId, resourceId: normalizeResourceId(payload.new.current_resource_id) });
      })
      .subscribe((status) => {
        if (status !== "SUBSCRIBED") return;
        const readRevision = revision;
        void supabase.from("presentations").select("current_resource_id").eq("id", presentationId).single()
          .then(({ data, error }) => {
            if (!canceled && !error && data && revision === readRevision) {
              setUpdate({ presentationId, initialId, resourceId: normalizeResourceId(data.current_resource_id) });
            }
          });
      });
    return () => { canceled = true; void supabase.removeChannel(channel); };
  }, [presentationId, initialId]);

  return update && update.presentationId === presentationId && update.initialId === initialId
    ? update.resourceId : initialId ?? null;
}
