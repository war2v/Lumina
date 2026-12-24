"use client";

import { useEffect } from "react";
import { getUnifiedIdentity } from "@/lib/presentation_analytics";
import { createClient } from "@/lib/supabase/browserClient";

export default function UnifiedAnalyticsTracker({ presentationId }: { presentationId: string }) {
  useEffect(() => {
    const supabase = createClient();
    const channel = supabase.channel("presentation-presence:" + presentationId);
    let canceled = false;
    let subscribed = false;
    let revision = 0;

    async function updatePresence() {
      const current = ++revision;
      try {
        const identity = await getUnifiedIdentity();
        if (!identity || canceled || current !== revision) return;
        const active = document.visibilityState === "visible";
        if (subscribed) {
          if (active) {
            await channel.track({ viewerId: identity.id, username: identity.username });
          } else {
            await channel.untrack();
          }
        }
        if (canceled || current !== revision) return;
        const { error } = await supabase.from("analytics").upsert({
          presentation_id: presentationId, user_id: identity.id, username: identity.username,
          is_active: active, viewed_at: new Date().toISOString(),
        }, { onConflict: "user_id, presentation_id" });
        if (error) console.error("Could not record presentation analytics:", error.message);
      } catch (error) {
        console.error("Could not update viewer presence:", error);
      }
    }

    channel.subscribe((status) => {
      subscribed = status === "SUBSCRIBED";
      if (subscribed && !canceled) void updatePresence();
    });
    const onVisibilityChange = () => { void updatePresence(); };
    document.addEventListener("visibilitychange", onVisibilityChange);
    void updatePresence();
    return () => {
      canceled = true;
      document.removeEventListener("visibilitychange", onVisibilityChange);
      void supabase.removeChannel(channel);
    };
  }, [presentationId]);

  return null;
}
