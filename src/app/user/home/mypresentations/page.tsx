import { getUserPresentations } from "@/lib/queries/server/getUserPresentations";
import { Container } from "@/components/custom/general/Contatiner";
import { Badge } from "@/components/ui/badge";
import { getUserResources } from "@/lib/queries/server/getUserResource";
import { PresentationSwitcher } from "@/components/custom/general/PresentationSwitcher";

const MyPresentations = async () => {
  const presentations = await getUserPresentations();
  const resources = await getUserResources();
  ////console.log(resources)

  if (!presentations) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-700">My Presentations</h1>
        <p>No presentations found.</p>
      </div>
    );
  }

  function groupBy<T>(list: T[], key: keyof T): Record<string, T[]> {
    if (!list) {
      return {} as Record<string, T[]>;
    }

    return list.reduce((acc, item) => {
      const group = String(item[key]);
      if (!acc[group]) acc[group] = [];
      acc[group].push(item);
      return acc;
    }, {} as Record<string, T[]>);
  }
  const grouped = Object.values(groupBy(presentations, "active"));
  const groupedP = Object.values(groupBy(grouped[0], "is_public"));

  return (
    <Container className="p-4">
      <div className="grid grid-cols-1 gap-4  overflow-hidden">
        <div className="py-2">
          <Badge>
            <h1 className="text-muted-foreground">My Presentations</h1>
          </Badge>
        </div>
        <PresentationSwitcher groupedP={groupedP} resources={resources} presentations={presentations}/>
      </div>
    </Container>
  );
};

export default MyPresentations;
