"use client";
import { cn } from "@/lib/utils";
import PresentationCalendar from "../general/PresentationCalendar";
import { Note, Presentation, Resource } from "@/app/types";
import { Notebook, PresentationIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUser";

interface Props {
  resources: Resource[] | null;
  presentations: Presentation[];
  className?: string;
  notes: Note[];
}

export const UnifiedDashboard = ({
  presentations,
  className,
  notes,
}: Props) => {
  const user = useUser();
  const router = useRouter();
  
  return (
    <main id="presentation" className={cn(`w-5/6 h-full gap-32  rounded-xl  mt-10 gap-x-2  flex flex-col m-10  ${className}`)}>
      
        <div className="flex flex-col gap-4 p-2 ">
          <h1 className="text-6xl ">Welcome, {user.account?.first_name}</h1>
          <p className="text-muted-foreground text-xl">Manage your presentations and notes.</p>
        </div>
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-10 h-96">
          <button onClick={() => router.push('/user/home/mypresentations')} className="h-full flex flex-col p-5 bg-destructive  text-white hover:bg-red-300 dark:hover:bg-neutral-900 dark:bg-black rounded-lg">
            <div className="w-full h-full flex flex-col items-start justify-between ">
              <div className="flex w-full items-center justify-between text-4xl">
                <div className="bg-primary p-2 rounded-lg">
                  <PresentationIcon className="dark:text-secondary"/>
                </div>
                <h1 className="font-semibold">{presentations.length}</h1>
              </div>
              <div className="h-full gap-4 flex flex-col items-start justify-center">
                <h1 className="text-2xl font-bold ">Presentations</h1>
                <h2 className="text-lg">Create and manage your presentations</h2>
              </div>
            </div>
          </button>
          <button onClick={() => router.push('/user/home/notes')} className="h-full flex flex-col text-white p-5 bg-destructive hover:bg-red-300 dark:hover:bg-neutral-900 dark:bg-black rounded-lg">
            <div className="w-full h-full flex flex-col items-start justify-between">
              <div className="flex w-full items-center justify-between text-4xl">
                <div className="bg-primary p-2 rounded-lg">
                  <Notebook className="dark:text-secondary"/>
                </div>
                <h1  className="font-semibold">{notes.length}</h1>
              </div>
              <div className="h-full gap-4 flex flex-col  items-start justify-center">
                <h1 className="text-2xl font-bold ">Notes</h1>
                <h2 className="text-lg">Access and organize your notes</h2>
              </div>
              
            </div>
          </button>
        </div>
        <PresentationCalendar presentations={presentations}/>
        
     
    </main>
  );
};
