"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Presentation } from "@/app/types";
import { linkResource, linkErrorMessage } from "@/lib/actions/linkResource";
import BaseModal from "./BaseModal";

export default function AddResourceToPresentationModal({ open, onOpenChange, resource_id, resource_name, presentations }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resource_id: string;
  resource_name: string;
  presentations: Presentation[] | null;
}) {
  const router = useRouter();
  const [presentationId, setPresentationId] = useState("");
  const [linking, setLinking] = useState(false);

  function changeOpen(next: boolean) {
    if (linking) return;
    if (!next) setPresentationId("");
    onOpenChange(next);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (linking || !resource_id || !presentations?.some((p) => String(p.id) === presentationId)) return;
    setLinking(true);
    try {
      await linkResource(presentationId, resource_id);
      toast.success("Resource linked to presentation.");
      setPresentationId("");
      onOpenChange(false);
      router.refresh();
    } catch (error) {
      toast.error(linkErrorMessage(error));
    } finally {
      setLinking(false);
    }
  }

  return (
    <BaseModal title="Select Presentation" open={open} onOpenChange={changeOpen}>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <p>{resource_name}</p>
        <Select value={presentationId} onValueChange={setPresentationId} disabled={linking || !presentations?.length}>
          <SelectTrigger aria-label="Presentation"><SelectValue placeholder="Select a presentation" /></SelectTrigger>
          <SelectContent>
            {presentations?.map((presentation) => (
              <SelectItem key={presentation.id} value={String(presentation.id)}>{presentation.title || "Untitled"}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {!presentations?.length && <p className="text-sm text-muted-foreground">No presentations available.</p>}
        <Button type="submit" disabled={linking || !presentationId || !resource_id}>
          {linking ? "Linking…" : "Link"}
        </Button>
      </form>
    </BaseModal>
  );
}
