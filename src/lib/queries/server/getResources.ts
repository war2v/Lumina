import type { Resource } from "@/app/types";
import { createClient } from "@/lib/supabase/serverClient";
import { orderResourcesById } from "@/lib/slideState";

export async function getResourcesById(presentationId: string): Promise<Resource[] | null> {
  const supabase = await createClient();
  const { data: associations, error } = await supabase.from("resource_associations")
    .select("resource_id").eq("presentation_id", presentationId)
    .order("sort_order", { ascending: true, nullsFirst: false })
    .order("resource_id", { ascending: true });
  if (error) {
    console.error("Could not load resource associations:", error.message);
    return null;
  }
  const ids = (associations ?? []).map((association) => association.resource_id);
  if (!ids.length) return [];

  const { data: resources, error: resourceError } = await supabase.from("presentation_resources")
    .select("*").in("id", ids);
  if (resourceError) {
    console.error("Could not load resources:", resourceError.message);
    return null;
  }
  return orderResourcesById(resources ?? [], ids).map((resource) => ({
    id: String(resource.id), file_name: resource.file_name, file_path: resource.file_path,
    file_type: resource.file_type, uploaded_by: resource.uploaded_by,
  }));
}
