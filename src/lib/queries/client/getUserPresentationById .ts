import { Presentation } from "@/app/types";
import { getUser } from "@/lib/supabase/getUserClient";
import { createClient } from "@/lib/supabase/browserClient";
import { redirect } from "next/navigation";


export const getUserPresentationsById = async (id: string): Promise<Presentation> => {
    const supabase = await createClient();

    const { user }  = await getUser()

    if (!user){
        redirect("/sign-in")
    }

    const {data, error} = await supabase
        .from('presentations')
        .select('*')
        .eq('created_by', user.id)
        .eq('id', id);
    
    if (error || !data) {
        throw new Error('Error Fetchin Data.')
    }

    //console.log(data)
    const {created_at, start_datetime, end_datetime, tags, title, description, is_public, created_by, active, created_by_username, current_resource_id, invite_code } = data[0];
   
       const presentation: Presentation = {
           active: active,
           created_at: created_at,
           created_by: created_by,
           description: description,
           id: id,
           is_public: is_public,
           title: title,
           created_by_username: created_by_username,
           current_resource_id: current_resource_id,
           invite_code: invite_code,
           tags: tags,
           start_datetime: start_datetime,
           end_datetime: end_datetime,
       }
       
       return presentation
   
    

    
}