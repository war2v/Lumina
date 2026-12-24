"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { Resource } from "@/app/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { linkResource, linkErrorMessage } from "@/lib/actions/linkResource";
import BaseModal from "./BaseModal";
import ResourceList from "../general/ResourceList";

export default function LinkResourceModal({ open, onOpenChange, presentation_id, presentation_title, resources, linked_resources }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  presentation_id: string;
  presentation_title?: string;
  resources: Resource[] | undefined;
  linked_resources: Resource[] | undefined;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);
  const [linking, setLinking] = useState(false);
  const linked = new Set(linked_resources?.map((resource) => resource.id));

  function changeOpen(next: boolean) {
    if (linking) return;
    if (!next) setSelected([]);
    onOpenChange(next);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (linking || !selected.length) return;
    setLinking(true);
    const failed: string[] = [];
    let firstError = "";
    let count = 0;
    try {
      for (const resourceId of selected) {
        try {
          await linkResource(presentation_id, resourceId);
          count++;
        } catch (error) {
          failed.push(resourceId);
          firstError ||= linkErrorMessage(error);
        }
      }
      if (count) {
        toast.success(`Linked ${count} resource(s).`);
        router.refresh();
      }
      setSelected(failed);
      if (failed.length) toast.error(firstError);
      else onOpenChange(false);
    } finally {
      setLinking(false);
    }
  }

  return (
    <BaseModal title="Select Resource" open={open} onOpenChange={changeOpen}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <p className="text-sm">{presentation_title}</p>
        <ResourceList presentation_id={presentation_id} resources={linked_resources ?? []} />
        <div className="max-h-48 overflow-auto space-y-2">
          {resources?.map((resource) => (
            <div key={resource.id} className="flex items-center gap-2">
              <Checkbox id={`link-resource-${resource.id}`} checked={linked.has(resource.id) || selected.includes(resource.id)}
                disabled={linking || linked.has(resource.id)} onCheckedChange={(checked) => {
                  setSelected((previous) => checked ? [...previous, resource.id] : previous.filter((id) => id !== resource.id));
                }} />
              <Label htmlFor={`link-resource-${resource.id}`}>{resource.file_name}{linked.has(resource.id) ? " (linked)" : ""}</Label>
            </div>
          ))}
        </div>
        <Button type="submit" disabled={linking || !selected.length}>{linking ? "Linking…" : "Link"}</Button>
      </form>
    </BaseModal>
  );
}
