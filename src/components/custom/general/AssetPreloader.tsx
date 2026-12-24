"use client";

import { useEffect, type ReactNode } from "react";
import type { Resource } from "@/app/types";

export function AssetPreloader({ children, presentationId, resources }: {
  children: ReactNode; presentationId: string; resources?: Resource[] | null;
}) {
  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_PRESENTATION_RESOURCES_URL;
    if (!("caches" in window) || !baseUrl || !resources?.length) return;
    let canceled = false;
    async function preload() {
      const cache = await caches.open("resource-cache-v1");
      let next = 0;
      async function worker() {
        while (!canceled && resources && next < resources.length) {
          const resource = resources[next++];
          const url = baseUrl + resource.file_path;
          try {
            if (!(await cache.match(url))) await cache.add(url);
          } catch {
            // A failed preload must not prevent the presentation from opening.
          }
        }
      }
      await Promise.all(Array.from({ length: 3 }, worker));
    }
    void preload().catch(() => {});
    return () => { canceled = true; };
  }, [presentationId, resources]);

  return children;
}
