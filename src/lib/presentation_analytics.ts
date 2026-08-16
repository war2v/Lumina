

import { Account } from "@/app/types";
import { supabase } from "./supabase/supabase-client";
import { toast } from "sonner";
import { getAccount } from "./queries/client/getAccount";
import { v4 as uuidv4 } from 'uuid';

export const joinPresentationAnon = async (
    presentationId: string,
    is_active: boolean,
    user: Account,

) => {
    console.log(`
        presentationId: ${presentationId}
        is_active: ${is_active}
        `)
    const { data, error } = await supabase
        .from('analytics')
        .upsert({
            presentation_id: presentationId,
            user_id: user.id,
            username: user.username,
            is_active: true,
            viewed_at: new Date().toISOString(),
        }, {
            onConflict: 'user_id, presentation_id'
        })
    
        if (error) toast.error("Error updating analytics: " + error)
}


export const getUnifiedIdentity = async () => {
    if (typeof window === 'undefined') return null;

    const user = await getAccount()

    if (user) {
        return {
            id: user.id,
            username: user.username,
            isAnon: false,
        }
    }
    

    let anonId = localStorage.getItem('anon_presentation_id');

    if (!anonId) {
        anonId = uuidv4();
        localStorage.setItem('anon_presentation_id', anonId);
    }

    return {
        id: anonId,
        username: `Guest-${anonId.slice(0, 4)}`,
        isAnon: true,
    }
}