"use client";
import { Button } from "@/components/ui/button";
import { SearchComponent } from "../myPresentationDashboard/SearchComponent";
import { Container } from "./Contatiner";
import PresentationCalendar from "./PresentationCalendar";
import { UserResourceList } from "./UserResourceList";
import { useState } from "react";
import { Presentation, Resource } from "@/app/types";
import {
  Calendar1Icon,
  DatabaseIcon,
  NotepadText,
  PlusCircle,
  PresentationIcon,
} from "lucide-react";
import CreatePresentationModal from "../Modals/CreatePresentationModal";
import CreateResourceModal from "./CreateResourceModal";
import { NotesContent } from "@/app/user/home/notes/content";

interface PresentationSwitcherProps {
  presentations: Presentation[];
  groupedP: Presentation[][];
  resources: Resource[];
}

export const PresentationSwitcher = ({
  presentations,
  resources,
}: PresentationSwitcherProps) => {
  const [tab, setTabs] = useState("presentation");
  const [createPresentation, openCreatePresentation] = useState<boolean>(false);
  const [createResource, openCreateResource] = useState(false);
  return (
    <Container className="h-full shadow-lg rounded-lg dark:bg-black bg-white p-6 flex flex-col">
      <div className="grid grid-cols-1 gap-4  overflow-hidden">
        <div className="my-2 flex border-b justify-center ">
          <div className="flex justify-between items-center gap-4">
            <Button
              onClick={() => setTabs("presentation")}
              className={`  bg-transparent hover:bg-primary  shadow-none rounded-none rounded-t-sm text-lg font-semibold ${tab === "presentation" ? "border-b-2 border-primary" : ""}`}
              size="lg"
            >
              <PresentationIcon />{" "}
              <h1 className="hidden sm:flex">Presentations</h1>
            </Button>
            <div className="text-muted">|</div>
            <Button
              onClick={() => setTabs("calendar")}
              className={`  bg-transparent hover:bg-primary  shadow-none rounded-none rounded-t-sm text-lg font-semibold ${tab === "calendar" ? "border-b-2 border-primary" : ""}`}
              size="lg"
            >
              <Calendar1Icon /> <h1 className="hidden sm:flex">Calendar</h1>
            </Button>
            <div className="text-muted">|</div>
            <Button
              onClick={() => setTabs("resources")}
              className={`  bg-transparent hover:bg-primary  shadow-none rounded-none rounded-t-sm text-lg font-semibold ${tab === "resources" ? "border-b-2 border-primary" : ""}`}
              size="lg"
            >
              <DatabaseIcon /> <h1 className="hidden sm:flex ">Resources</h1>
            </Button>
            
          </div>
        </div>
        {tab == "presentation" ? (
          <div className="grid grid-cols-1  gap-10 h-full p-2">
            <div className="w-full h-full flex flex-col justify-center items-center">
              <div className="w-full flex justify-start p-2">
                <Button onClick={() => openCreatePresentation(true)}>
                  Create Presentation
                </Button>
              </div>
              <SearchComponent
                listClassName="mt-2 p-10 h-full overflow-scroll"
                presentations={presentations}
                className="h-[550px]"
              />
            </div>
          </div>
        ) : tab == "calendar" ? (
          <PresentationCalendar presentations={presentations} />
        ) : (
          <div className="grid grid-cols-1 w-full gap-10 h-full p-2">
            <div className="w-full h-full flex flex-col justify-center items-center">
              <div className="w-full flex justify-start p-2">
                <Button onClick={() => openCreateResource(true)}>
                  <PlusCircle/>Create Resource
                </Button>
              </div>
              <UserResourceList
                resources={resources}
                presentations={presentations}
                className="w-full shadow-none"
              />
            </div>
          </div>
          
        )}
      </div>
      <CreateResourceModal open={createResource} onOpenChange={openCreateResource} presentations={presentations} />
      <CreatePresentationModal
        open={createPresentation}
        onOpenChange={openCreatePresentation}
      />
      
    </Container>
  );
};
