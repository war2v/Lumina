"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@radix-ui/react-dropdown-menu";
import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MenuIcon } from "lucide-react";
import { useState } from "react";
import AddResourceToPresentationModal from "../Modals/AddResourceToPresentationModal";
import DeleteResourceModal from "../Modals/DeleteResourceModal";
import CreateResourceModal from "./CreateResourceModal";
import { cn } from "@/lib/utils";
import { Presentation, Resource } from "@/app/types";

interface Props {
  className?: string;
  resources: Resource[] | null;
  presentations: Presentation[] | null;
}

export const UserResourceList = ({
  className,
  resources,
  presentations,
}: Props) => {
  const displayResources = [
    ...(resources ?? []),
    ...Array.from({ length: Math.max(0, 50 - (resources?.length ?? 0)) }, () => ({
      id: "", file_name: "", file_path: "", uploaded_by: "", file_type: "",
    })),
  ];
  const [openCreateResource, setOpenCreateResource] = useState(false);
  const [openLinkResource, setLinkResource] = useState(false);
  const [resourceId, setResourceId] = useState("0");
  const [openDeleteResource, setOpenDeleteResource] = useState(false);
  ////console.log(resources)

  return (
    <div
      className={cn(
        "h-full shadow-lg rounded-lg dark:bg-black bg-white p-6 flex flex-col items-center",
        className,
      )}
    >
      <div className="flex m-2 mb-4 gap-x-2 justify-start w-full">
        <h1 className="text-2xl font-bold">Resources</h1>
      </div>
      <div className="rounded-lg w-full lg:h-[800px] md:h-[500px]  overflow-scroll flex flex-col">
        {displayResources.map((resource, index) => (
          <div
            key={index}
            className={`grid grid-cols-4 p-2 gap-y-2 justify-center items-center ${
              index % 2 === 0
                ? "dark:bg-gray-900 bg-gray-100"
                : "dark:bg-black bg-white"
            }`}
          >
            <h1 className="overflow-auto truncate border-r border-gray-200">
              {resource.id}
            </h1>
            <h1 className="overflow-auto truncate border-r border-gray-200">
              {resource.file_name}
            </h1>
            <h1 className="overflow-auto truncate border-r border-gray-200">
              {resource.file_type}
            </h1>
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`flex justify-center items-center ${
                  resource.id === "" ? "hidden" : ""
                }`}
              >
                <MenuIcon className="hover:border-yellow-200  border-transparent" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="flex flex-col justify-center items-center gap-y-2 bg-gray-200 p-4 border-black border rounded-lg">
                <DropdownMenuItem>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setResourceId(resource.id);
                      setLinkResource(true);
                    }}
                  >
                    Add to Presentation
                  </Button>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      setResourceId(resource.id);
                      setOpenDeleteResource(true);
                    }}
                  >
                    Delete Resource
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ))}
      </div>

      <AddResourceToPresentationModal
        resource_id={resourceId}
        resource_name={
          resources?.find((resource) => resource.id === resourceId)?.file_name ?? ""
        }
        presentations={presentations}
        open={openLinkResource}
        onOpenChange={setLinkResource}
      />
      <DeleteResourceModal
        id={resourceId}
        open={openDeleteResource}
        onOpenChange={setOpenDeleteResource}
      />
      <CreateResourceModal
        open={openCreateResource}
        onOpenChange={setOpenCreateResource}
        presentations={presentations}
      />
    </div>
  );
};
