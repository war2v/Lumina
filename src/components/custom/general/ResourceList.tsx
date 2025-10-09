"use client";
import { download } from "@/lib/actions/downloadFile";
import { Resource } from "@/app/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Presentation } from "lucide-react";
import { createClient } from "@/lib/supabase/browserClient";
import { useRouter } from "next/navigation";



interface ResourceListProps {
  resources: Resource[] | null;
  className?: string;
  rl_className?: string;
  presentation_id?: string;
}
const ResourceList = ({ resources, className, rl_className, presentation_id }: ResourceListProps) => {
  const router = useRouter();

  const handleDownload = async (url: string) => {
    const { data, error } = await download(url);
    if (error || data == null) {
      return;
    }

    const new_url = URL.createObjectURL(data);
    const a = document.createElement("a");
    a.href = new_url;
    a.download = "report.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(new_url);
  };

  const deLink = async (id: string) => {
    const supabase = createClient();

    const {error} = await supabase
      .from("resource_associations")
      .delete()
      .eq("resource_id", id)
      .eq("presentation_id", presentation_id)

    if (!error) {
      router.refresh()
    }
  }



  if (resources === null) {
    return (
      <Card className={`w-full  ${className}`}>
        <CardHeader>
          <CardTitle>All Resources</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <h1>No Resources</h1>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`w-full ${className}`}>
      <CardHeader>
        <CardTitle>All Resources</CardTitle>
      </CardHeader>
      <CardContent className={`space-y-3 ${rl_className}`}>
        {resources.map((resource, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded bg-muted dark:bg-black"
          >
            <span className="overflow-hidden">{resource.file_name}</span>
            <Button className="hidden"
              onClick={() =>
                deLink(resource.id)
              }
              variant="outline"
              size="sm"
            >Delink</Button>
            <Button
              onClick={() =>
                handleDownload(resource.file_path)
              }
              variant="ghost"
              size="sm"
            >
              <Download className="h-4 w-4 mr-1" /> Download
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default ResourceList;
