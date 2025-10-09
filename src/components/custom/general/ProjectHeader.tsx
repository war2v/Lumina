"use client";

import { Presentation, Resource } from "@/app/types";
import { Button } from "@/components/ui/button";
import EditPresentationModal from "@/components/custom/Modals/EditPresentationModal";
import {  Pencil, Plus, Trash } from "lucide-react";
import { useState } from "react";
import TogglePresentationButton from "./togglePresentationButton";
import ToggleIsPublicButton from "./toggleIsPublicButton";
import DeletePresentationModal from "../Modals/DeletePresentationModal";
import LinkResourceModal from "../Modals/LinkResourceModal";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { getUserResources } from "@/lib/queries/client/getUserResource";

interface HeaderProps {
  presentation: Presentation;
  cur_resources: Resource[];
}

const Header = ({ presentation, cur_resources }: HeaderProps) => {
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [linkResource, setLinkResource] = useState(false);
  const [resources, setResources] = useState<Resource[] | undefined>([]);

  const openLinkResource = async () => {
    const resource_list = await getUserResources();
    setResources(resource_list);
    setLinkResource(true);
  };

  return (
    <div className="flex items-center justify-between bg-black p-4 bg-opacity-5 rounded-lg">
      <h1 className="text-2xl text-muted-foreground font-semi">
        {presentation.title}
      </h1>
      <div className="flex gap-2 overflow-scroll">
        <HoverCard>
          <HoverCardTrigger>
            <Button size="sm" variant="editor" onClick={openLinkResource}>
              <Plus />
            </Button>
          </HoverCardTrigger>
          <HoverCardContent className="bg-opacity-20 w-full">Link Resource</HoverCardContent>
        </HoverCard>

        
        <HoverCard>
          <HoverCardTrigger>
            <Button size="sm" variant={"editor"} onClick={() => setOpen(true)}>
              <Pencil />
              Edit
            </Button>
          </HoverCardTrigger>
          <HoverCardContent className="bg-opacity-20 w-full">Edit Presentation</HoverCardContent>
        </HoverCard>
        <TogglePresentationButton
          initialState={presentation.active}
          presentationId={presentation.id}
        />
        <ToggleIsPublicButton
          initialState={presentation.is_public}
          presentationId={presentation.id}
        />
        <Button
          size="sm"
          variant="editor"
          className="bg-red-500"
          onClick={() => setOpenDelete(true)}
        >
          <span className="md:hidden lg:flex">Delete</span>
          <Trash />
        </Button>

        <EditPresentationModal
          open={open}
          onOpenChange={setOpen}
          presentationId={presentation.id}
          initialData={{
            title: presentation.title ? presentation.title : "",
            description: presentation.description,
            tags: presentation.tags,
          }}
        />

        <DeletePresentationModal
          id={presentation.id}
          open={openDelete}
          onOpenChange={setOpenDelete}
        />

        <LinkResourceModal
          presentation_title={presentation.title}
          resources={resources}
          linked_resources={cur_resources}
          presentation_id={presentation.id}
          open={linkResource}
          onOpenChange={setLinkResource}
        />
      </div>
    </div>
  );
};

export default Header;
