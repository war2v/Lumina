"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Fullscreen } from "lucide-react";
import { setCurrentResource } from "@/lib/actions/setCurrentResource";
import { useRouter } from "next/navigation";
import { renderResource } from "./renderResource";
import { Resource } from "@/app/types";
import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";


interface CurrentResourceProps {
  resources: Resource[] | null; 
  id: string;
  projectId: string;
  className?: string;
  joinCode?: string;
}
const CurrentResource = ({
  resources,
  id,
  projectId,
  className,
  joinCode
}: CurrentResourceProps) => {

  const router = useRouter();
 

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

  const incrementCurrentResourceItem = () => {
    if(resources){
      if (Number(id) === resources.length - 1) {
        setCurrentResource("0", projectId);
      } else {
        setCurrentResource((Number(id) + 1).toString(), projectId);
      }
      router.refresh();
      }
  };

  const decrementCurrentResourceItem = () => {
    if(resources){
      if (Number(id) === 0) {
        setCurrentResource((resources.length - 1).toString(), projectId);
      } else {
        setCurrentResource((Number(id) - 1).toString(), projectId);
      }
      router.refresh();
    }
  };

  if (!resources || resources.length === 0) {
    return (
      <Card className={`w-full ${className}`}>
        <CardHeader>
          <CardTitle>Current Resource</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 items-center justify-center">
          No Resources
        </CardContent>
      </Card>
    );
  }

   const currentResource = resources[Number(id)];
   console.log(currentResource)
 
  

  


  

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-center p-2">
        <Button onClick={toggleFullscreen}><Fullscreen/></Button>
      </div>
      <Card ref={r_ref}  className={`flex h-4/5 flex-col gap-4 items-center p-2 justify-center ${isFullscreen ? "bg-black border-none" : ""}`}>
        <div className="w-full h-full flex items-center justify-center rounded-md overflow-hidden relative">
          <div>{renderResource(currentResource)}</div>
        </div>
        <div className="flex items-center justify-between w-full mt-4">
          {resources.length > 0 ? (
            <>
              <Button
                onClick={decrementCurrentResourceItem}
                disabled={Number(id) === 0 || resources.length == 0}
                variant="outline"
              >
                <ChevronLeft className="h-4 w-4 mr-1" /> Previous
              </Button>
              <p className="text-sm text-muted-foreground flex flex-col justify-center items-center">
                {resources.length == 0 ? Number(id) : Number(id) + 1} of{" "}
                {resources.length}
                <QRCodeSVG size={60} value={`${process.env.NEXT_PUBLIC_DOMAIN}user/home/presentation/${projectId}/?code=${joinCode}`}/>
              </p>

              <Button
                onClick={incrementCurrentResourceItem}
                disabled={
                  Number(id) === resources.length - 1 || resources.length == 0
                }
                variant="outline"
              >
                Next <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </>
          ) : (
            <></>
          )}
        </div>
      </Card>
    </div>
  );
};

export default CurrentResource;
