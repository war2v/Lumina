import { redirect } from "next/navigation";
import { Container } from "@/components/custom/general/Contatiner";
import Dashboard from "./_components/DashboardComponents";
import { getUser } from "@/lib/supabase/getUserServer";
import { getUserPresentations } from "@/lib/queries/server/getUserPresentations";
import { getUserNotes } from "@/lib/queries/server/getUserNotes";
import { Badge } from "@/components/ui/badge";

export default async function DashboardHome() {
  const user = await getUser();
  const presentations = await getUserPresentations();
  const notes = await getUserNotes();

  //console.log(presentations)

  if (!user) {
    redirect("/sign-in");
  }
  return (
    <Container className="flex flex-col h-full w-full p-4">
      <Dashboard
        className=""
        user={user.user}
        presentations={presentations}
        notes={notes}
      />
    </Container>
  );
}
