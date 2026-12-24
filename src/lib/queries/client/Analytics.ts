import { Analytics } from "@/hooks/useAnalytics"
import { supabase } from "@/lib/supabase/supabase-client"
import { Dispatch, SetStateAction } from "react"

interface getAnalyticsProps {
    presentation_id: string
}

export const getAnalytics = async ({presentation_id}:getAnalyticsProps) => {

    const { data, error } = await supabase
    .from('analytics')
    .select(`
        *
    `)

    const analytics: Analytics[] = []
    data?.map((item) => {
        analytics.push({
            audience_member_id: item.audience_member_id,
            browser: item.browser,
            city: item.city,
            country: item.country,
            created_at: item.created_at,
            device: item.device,
            id: item.id,
            is_active: item.is_active,
            joined_at: item.joined_at,
            notes_taken: item.notes_taken,
            page_views: item.page_views,
            poll_responses: item.poll_responses,
            presentation_id: item.presentation_id,
            resources_viewed: item.resources_viewed,
            updated_at: item.updated_at,
            username: item.username,
        })
    })
  

    return analytics;
          
}