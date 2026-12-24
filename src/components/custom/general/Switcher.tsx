"use client"
import { useEffect, useRef, useState } from "react";
import CurrentLocalResource from "./CurrentLocalResource";
import NoteEditor from "./NoteEditor";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FullscreenIcon, ImageIcon, NotebookIcon } from "lucide-react";
import { Resource } from "@/app/types";
import { QRJoinCode } from "./QRcode";

interface SwitcherProps {
  resources: Resource[] | null; 
  id: string;
  projectId: string;
  joinCode?: string;
}

export const Switcher = ({resources, id, projectId, joinCode}: SwitcherProps) => {
    const [current, setCurrent] = useState("resources");
    const [isFullscreen, setIsFullscreen] = useState(false);
     const r_ref = useRef<HTMLDivElement>(null);
     const n_ref = useRef<HTMLDivElement>(null);


    const toggleFullscreen = async () => {
        if (!document.fullscreenElement && r_ref.current) {
        await r_ref.current.requestFullscreen();
        setIsFullscreen(true);
        } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
        }
    };

    // Track fullscreen state properly
    useEffect(() => {
        const handleChange = () => {
        setIsFullscreen(document.fullscreenElement === r_ref.current);
        };
        document.addEventListener("fullscreenchange", handleChange);
        return () => document.removeEventListener("fullscreenchange", handleChange);
    }, []);

    

    return (
        <div className="flex flex-col items-center w-full ">

            <Card  className={`flex flex-col items-center max-w-[1000px] w-full p-4 ${isFullscreen ? "bg-black fixed inset-0 z-50 max-w-none" : ""}`}>
                <h1>Resource</h1>
                <div className="flex w-full gap-x-1 p-4 bg-opacity-5 bg-black mb-2 rounded-lg">
                    <Button
                        variant="editor"
                        size="sm"
                        onClick={() => setCurrent('resources')}
                    >
                        <ImageIcon/>
                    </Button>
                    <Button
                        variant="editor"
                        size="sm"
                        onClick={() => setCurrent('notes')}
                    >
                        <NotebookIcon/>
                    </Button>
                    <Button
                        variant="editor"
                        size="sm"
                        onClick={toggleFullscreen}
                        >
                        <FullscreenIcon/>
                    </Button>
                    
                </div>
                {
                current === "resources" ? 
                    <div ref={r_ref} className={`w-full h-full`}>
                        <CurrentLocalResource className={`h-[500px] ${isFullscreen ? "h-screen" : ""}`} resources={resources} title="Resources" />
                    </div>
                :
                    <div ref={n_ref} className={`h-[500px] w-full ${isFullscreen ? "h-full w-full" : ""}`}>
                        <NoteEditor className="h-full rounded-b-lg shadow-md" />
                    </div>
                }
                <div className="flex w-full justify-center ">
                    <QRJoinCode joinCode={joinCode ? joinCode : ""} presentation_id={projectId} />
                </div>
            </Card>
        </div>
    );
}