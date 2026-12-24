"use client";

import { useEffect, useState } from "react";
import { getAnalytics, type Analytics } from "@/lib/queries/client/Analytics";
import { createClient } from "@/lib/supabase/browserClient";

type PresenceViewer = { viewerId: string; username: string };

export function useAnalytics(presentationId: string) {
  const [records, setRecords] = useState<Analytics[]>([]);
  const [liveViewers, setLiveViewers] = useState<PresenceViewer[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!presentationId) return;
    let canceled = false;
    let request = 0;
    const supabase = createClient();

    async function refresh() {
      const currentRequest = ++request;
      try {
        const data = await getAnalytics({ presentation_id: presentationId });
        if (!canceled && request === currentRequest) {
          setRecords(data);
          setError(null);
        }
      } catch (cause) {
        if (!canceled && request === currentRequest) {
          setError(cause instanceof Error ? cause.message : "Could not load analytics.");
        }
      }
    }

    const presence = supabase.channel("presentation-presence:" + presentationId, {
      config: { presence: { enabled: true } },
    }).on("presence", { event: "sync" }, () => {
      if (canceled) return;
      const state = presence.presenceState<PresenceViewer>();
      const viewers = new Map<string, PresenceViewer>();
      for (const entries of Object.values(state)) {
        for (const entry of entries) {
          if (typeof entry.viewerId === "string") viewers.set(entry.viewerId, entry);
        }
      }
      setLiveViewers([...viewers.values()]);
    }).subscribe((status) => {
      if (canceled) return;
      setConnected(status === "SUBSCRIBED");
      if (status === "SUBSCRIBED") void refresh();
      else setLiveViewers([]);
    });

    const changes = supabase.channel("presentation-analytics:" + presentationId)
      .on("postgres_changes", {
        event: "*", schema: "public", table: "analytics", filter: "presentation_id=eq." + presentationId,
      }, () => { void refresh(); })
      .subscribe();

    void refresh();
    // Also refresh if database change events are unavailable.
    const timer = window.setInterval(() => { void refresh(); }, 15000);
    return () => {
      canceled = true;
      window.clearInterval(timer);
      void supabase.removeChannel(presence);
      void supabase.removeChannel(changes);
    };
  }, [presentationId]);

  return { records, liveViewers, error, connected };
}
