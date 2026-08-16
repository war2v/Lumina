"use client";
import { Presentation, Resource } from "@/app/types";
import { Button } from "@/components/ui/button";
import EditPresentationModal from "@/components/custom/Modals/EditPresentationModal";
import {  Home, Notebook, Pencil, PresentationIcon, Plus, Settings, Trash, Menu } from "lucide-react";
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";


interface HeaderProps {
  presentation: Presentation;
  cur_resources: Resource[];
}

const Header = ({ presentation, cur_resources }: HeaderProps) => {
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [linkResource, setLinkResource] = useState(false);
  const [resources, setResources] = useState<Resource[] | undefined>([]);

  return (
    <div className="flex items-center justify-between h-full   rounded-lg">
      <h1 className="text-md font-semibold h-[50px] overflow-scroll">
        {presentation.title}
      </h1>
      <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Menu />
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-48 rounded-xl border border-muted shadow-sm  flex flex-col items-center justify-center" align="center">
             <DropdownMenuLabel>Presentation Settings</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="w-full">
              <ToggleIsPublicButton
                initialState={presentation.is_public}
                presentationId={presentation.id}
              />
              <TogglePresentationButton
                initialState={presentation.active}
                presentationId={presentation.id}
              />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setLinkResource(true)} className="w-full">
              <Plus /> Add Resource
            </DropdownMenuItem>
            <DropdownMenuSeparator />
           
            <DropdownMenuSeparator />
            <DropdownMenuItem className="w-full" onClick={() => setOpen(true)}>
              <Pencil />
              Edit
        
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="w-full" onClick={() => setOpenDelete(true)}>
         <Trash />
          <span className="md:hidden lg:flex">Delete</span>
         

            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      <div className="flex gap-2 overflow-scroll">



        
        
        
        
        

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
