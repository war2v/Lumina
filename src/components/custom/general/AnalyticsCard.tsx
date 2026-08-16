import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useAnalytics } from "@/hooks/useAnalytics";


interface AnalyticsCardProps {
  presentation_id: string
}

export default function AnalyticsCard({presentation_id}: AnalyticsCardProps) {

  const analytics = useAnalytics(presentation_id);

  console.log(analytics)

  return (
    <Card className="w-full h-full max-h-[500px]">
      <CardHeader className="m-2">
        <CardTitle>Analytics</CardTitle>
      </CardHeader>
      <CardContent className="gap-2 rounded text-sm text-muted-foreground">
        <h1 className="text-sm font-semibold text-foreground m-4">Live Viewers</h1>
        <div className="flex w-full items-center gap-4 rounded bg-muted px-3">
          
          <strong className="text-xl text-foreground block">{analytics?.length}</strong>
          
        </div>
      </CardContent>

      <CardContent>
        <h4 className="text-sm font-semibold text-foreground m-4">
          Current Viewers
        </h4>
        <ul className="max-h-[200px] overflow-scroll text-sm text-muted-foreground gap-2 space-y-2">
          {/* Replace these with dynamic values later */
            analytics?.map((item) => (
              <section key={item.id}>
                <h1 className="bg-muted text-lg rounded px-3">
                  {item.username}
                </h1>
              </section>
            ))
          }
            

        </ul>
      </CardContent>
    </Card>
  );
}
