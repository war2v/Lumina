import { getUser } from "@/lib/supabase/getUserServer";
import { createClient } from "../supabase/browserClient";
import { getAccount } from "../queries/server/getAccount";

export interface joinPresentationProps {
    presentationId: string,
    content: string,
}

export async function joinPresentation({presentationId, content}: joinPresentationProps) {

    const supabase = createClient();

    const {user} = await getUser()
    const account = await getAccount()
    if (!user) return;

    const { data, error } = await supabase
      .from("analytics")
      .insert({
        audience_member_id: user.id,
        presentation_id: presentationId,
        username: account?.username
      })
      .select();

    if (error) return new Error("Failed to save note");

    return data
  }