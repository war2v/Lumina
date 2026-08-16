
import { Resource } from "@/app/types";
import { createClient } from "@/lib/supabase/serverClient";
import { toast } from "sonner";



export const getResourcesById = async (presentation_id: string) => {
    const supabase = await createClient();

    const {data, error} = await supabase
        .from('resource_associations')
        .select('*')
        .eq('presentation_id', presentation_id);
    
    //console.log(presentation_id)
    const resource_ids =[]
    if(data){
        for(let i = 0; i < data?.length; i++){
            resource_ids.push(data[i].resource_id)
        }
        
    }

    //console.log(resource_ids)
    const {data: resources, error: resources_error} = await supabase
        .from('presentation_resources')
        .select('*')
        .in('id', resource_ids);
    
    
    if (resources_error){
        toast(resources_error.message);
        return null
    }
    //console.log(resources);
    
    
    if (error) {
        toast(error.message)
        return null
    }
    
    ////console.log(data"error");
   
    const resource_list: Resource[] = [];
    
    for(let i = 0; i < resources.length; i++){
        resource_list.push({
            id: resources[i].id,
            file_name: resources[i].file_name, 
            file_path: resources[i].file_path, 
            file_type: resources[i].file_type,
            uploaded_by: resources[i].uploaded_by
        })
    }
    return resource_list
   
    

    
}