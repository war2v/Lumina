import { supabase } from "@/lib/supabase/supabase-server";

interface downloadResourcesProps {
    bucket_name: string;
    filepath: string;
}

export const downloadResource = async ({ bucket_name, filepath }: downloadResourcesProps) => {
    // To download a item from public supbase storage you must
    // get the public url for the item then make a request to the url

    // get public 
    const { data } = await supabase
        .storage
        .from(bucket_name)
        .getPublicUrl(filepath);


}