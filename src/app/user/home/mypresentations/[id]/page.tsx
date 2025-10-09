import AnalyticsCard from "@/components/custom/general/AnalyticsCard";
import Header from "@/components/custom/general/ProjectHeader";
import Description from "@/components/custom/general/Description";

import { getUserPresentationsById } from "@/lib/queries/server/getUserPresentationById";
import { Presentation } from "@/app/types";
import { getResourcesById } from "@/lib/queries/server/getResources";

import CurrentResource from "@/components/custom/general/CurrentResource";

export default async function PresentationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const {
    active,
    created_at,
    created_by,
    created_by_username,
    description,
    is_public,
    title,
    current_resource_id,
    invite_code,
    tags,
    start_datetime,
    end_datetime,
  } = await getUserPresentationsById(id);
  const presentatation: Presentation = {
    id,
    active,
    created_at,
    created_by,
    created_by_username,
    description,
    is_public,
    title,
    current_resource_id,
    invite_code,
    tags,
    start_datetime,
    end_datetime,
  };
  const resources = await getResourcesById(id);

  
 console.log(resources);

  return (
    <div className="p-6 space-y-6 flex flex-col justify-center">
      {/* Header */}
      <Header cur_resources={resources ? resources : []} presentation={presentatation} />

      <div className="flex md:flex-col lg:flex-row h-full gap-x-3">

        <div className="lg:hidden md:flex w-full h-full">
            <CurrentResource joinCode={invite_code} className="md:h-[500px]" resources={resources} id={presentatation.current_resource_id ? presentatation.current_resource_id : "-1"} projectId={id}/>
      
          </div>
          <div className="flex flex-col lg:max-w-[300px] md:w-full">
            <Description
              description={description}
              tags={tags}
              date={start_datetime ? start_datetime : new Date()}
              endDate={end_datetime ? end_datetime : new Date()}
              shareLink={`${presentatation.invite_code}`}
              id={id}
            />
          </div>
          <div className="lg:flex w-full h-full px-2 hidden ">
            <CurrentResource joinCode={invite_code} className="md:h-[500px]" resources={resources} id={presentatation.current_resource_id ? presentatation.current_resource_id : "-1"} projectId={id}/>
      
          </div>
      
          <div>
          
          
            <AnalyticsCard />
          </div>
      </div>
      
    </div>
  );
}
