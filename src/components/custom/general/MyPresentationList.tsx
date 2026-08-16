"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Edit } from "lucide-react";
import Link from "next/link";
import DeletePresentationModal from "../Modals/DeletePresentationModal";
import EditPresentationModal from "../Modals/EditPresentationModal";
import { useState } from "react";
import { Presentation } from "@/app/types";

interface PresentationListProps {
  presentations: Presentation[] | null;
  className?: string;
}
const MyPresentationList = ({ presentations, className}: PresentationListProps) => {
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [presentationId, setPresentationId] = useState(0);

  const now: Date = new Date();

  // Get the date and time in the local format (e.g., "4/27/2024, 10:30:00 AM" in en-US)
  console.log(now.toLocaleString());

  // Get only the date in the local format (e.g., "4/27/2024")
  console.log(now.toLocaleDateString());

  // Get only the time in the local format (e.g., "10:30:00 AM")
  console.log(now.toLocaleTimeString());

  // Get date and time in standard UTC format (e.g., "2024-04-27T10:30:00.000Z")
  console.log(now.toISOString());

  

  return (
    <div className={`w-full gap-6  grid grid-cols-2 h-[300px] p-4 overflow-scroll  ${className}`}>
      
      {presentations?.map((presentation, index) => (
        <div key={index}>
        
          <Card   className="p-4 w-full h-[250px] overflow-hidden border border-red-200 hover:border-red-300 transition">
            
            <CardContent className="text-sm text-muted-foreground flex h-full flex-col gap-y-2">
              <CardTitle className="text-base text-red-300">
                <h1 className="text-primary text-lg hidden md:flex">
                  {presentation.title}
                </h1>
                <h1 className="text-primary md:text-lg text-sm flex md:hidden">
                  {presentation.title?.length ? presentation.title?.length > 10 ?  presentation.title?.slice(0, 10) + "..." : presentation.title :  presentation.title?.slice(0, presentation.title.length / 2) + "..." }
                </h1>
                </CardTitle>
              <p className="text-sm hidden md:flex text-muted-foreground font-bold overflow-scroll gap-x-2">{presentation.start_datetime ? new Date(presentation.start_datetime).toDateString() : "No Date"}
                    <span className="text-primary text-md">{presentation.start_datetime ? new Date(presentation.start_datetime).toLocaleTimeString(): "No Start Time"} - {presentation.end_datetime ? new Date(presentation.end_datetime).toLocaleTimeString(): "No End Time"} 
                      </span>
              </p>
              
              <h1 className="h-[50px]   overflow-scroll ">{presentation.description ? presentation.description.length > 10 ? presentation.description.slice(0, 10) + "..." : presentation.description.slice(0, 10) + "..." : "No Description"}</h1>
              <div className="flex gap-x-2">
                <Badge className={`hidden sm:flex ${presentation.active? "bg-success" : "bg-destructive"}`}>{presentation.active? "Active" : "Inactive"}</Badge>
                <Badge className={`hidden sm:flex ${presentation.is_public? "bg-success" : "bg-destructive"}`}>{presentation.is_public? "Public" : "Private"}</Badge>
                
                <Link 
                  href={presentation.id ? `/user/home/mypresentations/${presentation.id}` : "#"}>
                
                  <Button className="text-foreground">
                    <ArrowRight />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
      <EditPresentationModal
        open={open}
        onOpenChange={setOpen}
        presentationId={presentationId.toString()}
        initialData={{
          title: "",
          description: "",
          tags: "",
        }}
      />

      <DeletePresentationModal
        id={presentationId.toString()}
        open={openDelete}
        onOpenChange={setOpenDelete}
      />
      
  
    </div>
  );
};

export default MyPresentationList;
