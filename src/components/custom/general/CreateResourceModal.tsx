"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/browserClient";
import BaseModal from "../Modals/BaseModal";
import type { Presentation } from "@/app/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { linkResource, linkErrorMessage } from "@/lib/actions/linkResource";

export default function CreateResourceModal({ open, onOpenChange, presentations = [] }: {
  presentations?: Presentation[] | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [presentationId, setPresentationId] = useState("none");

  function changeOpen(next: boolean) {
    if (uploading) return;
    if (!next) setPresentationId("none");
    onOpenChange(next);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (uploading) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const files = values.getAll("files").filter((file): file is File => file instanceof File && file.size > 0);
    const displayName = String(values.get("name") ?? "").trim();
    if (!files.length) {
      toast.error("Select at least one file.");
      return;
    }

    setUploading(true);
    let created = 0;
    const linkFailures: string[] = [];
    try {
      const supabase = createClient();
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) throw new Error("Sign in to upload resources.");

      for (const file of files) {
        const path = `${user.id}/${crypto.randomUUID()}-${file.name}`;
        const { error: uploadError } = await supabase.storage.from("presentation-resources").upload(path, file);
        if (uploadError) throw uploadError;

        const { data: resource, error: insertError } = await supabase.from("presentation_resources").insert({
          file_name: files.length === 1 && displayName ? displayName : file.name,
          file_type: file.type,
          file_path: path,
          uploaded_by: user.id,
        }).select("id").single();
        if (insertError) {
          await supabase.storage.from("presentation-resources").remove([path]);
          throw insertError;
        }
        created++;
        if (presentationId !== "none") {
          try {
            if (!resource?.id) throw new Error("Resource ID was not returned.");
            await linkResource(presentationId, String(resource.id));
          } catch (error) {
            linkFailures.push(file.name + ": " + linkErrorMessage(error));
          }
        }
      }
      if (linkFailures.length) {
        toast.error("Resources created, but linking failed. " + linkFailures.join(" "));
      } else {
        toast.success(created === 1 ? "Resource created." : "Resources created.");
      }
      form.reset();
      setPresentationId("none");
      onOpenChange(false);
    } catch (error) {
      const message = error && typeof error === "object" && "message" in error ? String(error.message) : "Upload failed.";
      toast.error(`${created ? `Created ${created} resource(s). ` : ""}${message}`);
    } finally {
      if (created) router.refresh();
      setUploading(false);
    }
  }

  return (
    <BaseModal title="Create Resource" open={open} onOpenChange={changeOpen}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="resource-name">Display name (optional, for one file)</Label>
          <Input id="resource-name" name="name" disabled={uploading} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="resource-files">Files</Label>
          <Input id="resource-files" name="files" type="file" multiple required disabled={uploading} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="resource-presentation">Link to presentation (optional)</Label>
          <Select value={presentationId} onValueChange={setPresentationId} disabled={uploading}>
            <SelectTrigger id="resource-presentation"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No presentation</SelectItem>
              {presentations?.map((presentation) => (
                <SelectItem key={presentation.id} value={String(presentation.id)}>{presentation.title || "Untitled"}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {presentationId !== "none" && <p className="text-xs text-muted-foreground">All selected files will be linked to this presentation.</p>}
        </div>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" disabled={uploading} onClick={() => changeOpen(false)}>Cancel</Button>
          <Button type="submit" disabled={uploading}>{uploading ? "Uploading…" : "Create Resource"}</Button>
        </div>
      </form>
    </BaseModal>
  );
}
