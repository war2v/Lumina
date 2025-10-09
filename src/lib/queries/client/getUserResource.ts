import { getUser } from "@/lib/supabase/getUserClient";
import { createClient } from "@/lib/supabase/browserClient";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { Resource } from "@/app/types";


export const getUserResources = async () => {
    const supabase = await createClient();

    const { user }  = await getUser()

    if (!user){
        redirect("/sign-in")
    }

    const {data, error} = await supabase
        .from('presentation_resources')
        .select('*')
        .eq('uploaded_by', user.id);
    
    if (error || !data) {
        toast(error.message)
        return []
    }

    const formated_data: Resource[] = []

    for(let i = 0; i < data.length; i++) {
        formated_data.push({
            id: data[i].id, 
            file_name: data[i].file_name, 
            file_path: data[i].file_path, 
            uploaded_by: data[i].uploaded_by,
        })
    }

    return formated_data
}