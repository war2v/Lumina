"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function AnalyticsCard({ presentation_id }: { presentation_id: string }) {
  const { records, liveViewers, error, connected } = useAnalytics(presentation_id);

  return (
    <Card className="w-full max-h-[500px] h-full overflow-auto">
      <CardHeader><CardTitle>Analytics</CardTitle></CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div>
          <h3 className="font-semibold">Live viewers</h3>
          <p className="text-2xl font-bold" role="status">{connected ? liveViewers.length : "Connecting…"}</p>
        </div>
        <div>
          <h3 className="font-semibold">Recorded viewers</h3>
          <p className="text-2xl font-bold">{error ? "—" : records.length}</p>
          {error && <p role="alert" className="text-destructive">Could not load analytics. Retrying automatically.</p>}
        </div>
        <div>
          <h3 className="font-semibold">Current viewers</h3>
          {connected && !liveViewers.length && <p className="text-muted-foreground">No viewers connected.</p>}
          <ul className="space-y-1 max-h-40 overflow-auto">
            {liveViewers.map((viewer) => <li key={viewer.viewerId} className="rounded bg-muted px-3 py-1">{viewer.username || "Viewer"}</li>)}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
