// components/custom/general/UnifiedAnalyticsTracker.tsx
"use client";

import { useEffect, useState } from "react";
import { getUnifiedIdentity } from "@/lib/presentation_analytics";
import { supabase } from "@/lib/supabase/supabase-client";

export default function UnifiedAnalyticsTracker({ presentationId }: { presentationId: string }) {
    console.log(presentationId)
  useEffect(() => {
    const trackPresence = async (active: boolean) => {
      const identity = await getUnifiedIdentity();
      if (!identity) return;

      // Upsert: Create if doesn't exist, update if it does
      const {data, error} = await supabase
        .from('analytics')
        .upsert({
          presentation_id: presentationId,
          user_id: identity.id, // Auth UUID or LocalStorage UUID
          username: identity.username,
          is_active: active,
          viewed_at: new Date().toISOString(),
        }, {
          onConflict: 'user_id, presentation_id'
        });
        
    };

    

    trackPresence(true);

    // Visibility Change: Handles users switching tabs or minimizing
    const handleVisibilityChange = () => {
      trackPresence(document.visibilityState === 'visible');
    };

    window.addEventListener("visibilitychange", handleVisibilityChange);
    
    // Cleanup: Mark inactive on unmount
    return () => {
      trackPresence(false);
      window.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [presentationId]);

  return null;
}