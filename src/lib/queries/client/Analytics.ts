import { createClient } from "@/lib/supabase/browserClient";

export type Analytics = {
  viewerId: string;
  username: string | null;
  viewedAt: string | null;
};

export async function getAnalytics({ presentation_id }: { presentation_id: string }): Promise<Analytics[]> {
  const { data, error } = await createClient().from("analytics")
    .select("*").eq("presentation_id", presentation_id);
  if (error) throw new Error(error.message);
  const viewers = new Map<string, Analytics>();
  for (const row of data ?? []) {
    const viewerId = String(row.user_id ?? row.audience_member_id ?? row.id);
    const viewedAt = typeof row.viewed_at === "string" ? row.viewed_at : null;
    const previous = viewers.get(viewerId);
    if (!previous || (viewedAt && (!previous.viewedAt || viewedAt > previous.viewedAt))) {
      viewers.set(viewerId, { viewerId, username: row.username ?? null, viewedAt });
    }
  }
  return [...viewers.values()];
}
