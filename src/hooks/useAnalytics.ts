
import { getAnalytics } from "@/lib/queries/client/Analytics";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

export type Analytics = {
    audience_member_id: string,
    browser: string | null,
    city: string | null,
    country: string | null,
    created_at: string | null,
    device: string | null,
    id: number,
    is_active: boolean,
    joined_at: string | null,
    notes_taken: number,
    page_views: number,
    poll_responses: number,
    presentation_id: number,
    resources_viewed: number,
    updated_at: string | null,
    username: string | null,
}


export function useAnalytics(presentation_id:string) {
    const [analytics, setAnalytics]= useState<Analytics[]>();

    useEffect(() => {
        const fetchAnalytics = async () =>{ 
            try {
                const analytics: Analytics[] = await getAnalytics({presentation_id: presentation_id});
                setAnalytics(analytics)
            } catch (error) {
                console.error("Failed to fetch user: ", error);
            }
            
        };
        fetchAnalytics();
    }, []);

    return analytics;
}