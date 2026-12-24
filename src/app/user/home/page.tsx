import { redirect } from "next/navigation";
import { Container } from "@/components/custom/general/Contatiner";
import { getUser } from "@/lib/supabase/getUserServer";
import { getUserPresentations } from "@/lib/queries/server/getUserPresentations";
import { getUserNotes } from "@/lib/queries/server/getUserNotes";
import { UnifiedDashboard } from "@/components/custom/Dashboard_Components/Unified";
import { getUserResources } from "@/lib/queries/server/getUserResource";

export default async function DashboardHome() {
  const { user } = await getUser();

  if (!user) {
    redirect("/sign-in");
  }
  const [presentations, notes, resources] = await Promise.all([
    getUserPresentations(), getUserNotes(), getUserResources(),
  ]);
  return (
    <Container className="flex flex-col w-screen h-full items-center">
      <UnifiedDashboard
        className=""
        presentations={presentations}
        notes={notes}
        resources={resources}
      />
    </Container>
  );
}
