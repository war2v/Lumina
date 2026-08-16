"use client";

import BaseModal from "./BaseModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/browserClient";
import { toast } from "sonner";
import { Resource } from "@/app/types";
import ResourceList from "../general/ResourceList";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export default function LinkResourceModal({
  open,
  onOpenChange,
  presentation_id,
  presentation_title,
  resources,
  linked_resources
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  presentation_id: string;
  presentation_title?: string;
  resources: Resource[] | undefined;
  linked_resources: Resource[] | undefined;
}) {
  const [resourceIds, setResourceIDs] = useState<Resource[]>([]);


  const updateResourcesIds = (resource: Resource) => {
    setResourceIDs(prev => {
      const exists = prev.some(item => item.id === resource.id);

      if (exists) {
        return prev.filter(item => item.id !== resource.id);
      } else {
        return [...prev, resource];
      }
    });
    
  };

  const onSubmit = async () => {
  
    //linkResources(presentation_id, resourceIds)
    const ids = []
    for (let i = 0; i<resourceIds.length; i++){
      ids.push({
        "resource_id": resourceIds[i].id,
        "presentation_id": presentation_id,
      })
    }
    const supabase = createClient();
    const {data, error} = await supabase
      .from('resource_associations')
      .insert(ids)
      .select()

    if(error){
      switch(error.message){
        case 'duplicate key value violates unique constraint "resource_associations_pkey"':
          toast("Resource already linked to presentation.");
          break;
        default:
          toast(error.message);
      }
    }
    
    
    console.log(data)
  };



  return (
    <BaseModal
      title="Select Resource"
      open={open}
      onOpenChange={onOpenChange}
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-y-2">
        <h1 className="text-xs text-muted-foreground">Current Presentation</h1>
        <h1 className="text-sm bg-black bg-opacity-5 rounded-lg p-2">{presentation_title}</h1>
        <ResourceList presentation_id={presentation_id} rl_className="h-[200px] max-w-[400px] overflow-scroll" resources={linked_resources ? linked_resources : []} />
        
        <div className="max-h-[100px] border-muted border rounded-md shadow-md overflow-scroll p-2 ">
          {resources?.map((resource, index) => (
          <div className="flex items-center justify-between p-2 w-[300px] overflow-scroll" key={resource.id}>
            <Checkbox type="button" onClick={() => {updateResourcesIds(resource);}} />
            <Label className="bg-muted w-full flex items-center justify-center rounded-sm py-2 mx-1">
              {resource.file_name}
            </Label>
          </div>
          ))}

        </div>
        
          
        <Button type="button" onClick={onSubmit}>Link</Button>
      </form>
    </BaseModal>
  );
}
