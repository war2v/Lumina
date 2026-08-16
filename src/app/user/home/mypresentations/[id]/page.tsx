
import { getUserPresentationsById } from "@/lib/queries/server/getUserPresentationById";
import {Presentation} from "@/app/types";
import { getResourcesById } from "@/lib/queries/server/getResources";
import { AssetPreloader } from "@/components/custom/general/AssetPreloader";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import PresenterViewer from "@/components/custom/general/PresenterViewer";



export default async function PresentationPage({params}:{params: Promise<{id: string}>}){
  const { id } = await params;
  const resources = await getResourcesById(id);
  const presentation: Presentation= await getUserPresentationsById(id);
  if(!(presentation)){
    toast('Presentation does not exist. Create it!');
    redirect('user/home/create-presentation');
  }

  return (
    <AssetPreloader presentationId={id} resources={resources}>
      <PresenterViewer id={id} presentation={presentation} resources={resources}/>
    </AssetPreloader>
  );
}
