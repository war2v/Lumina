import { supabase } from "@/lib/supabase/supabase-server";

interface downloadResourcesProps {
    filepath: string;
}

export const downloadResource = async ({ filepath }: downloadResourcesProps) => {
    const { data, error } = await supabase
        .storage
        .from('images')
        .download(filepath);
}