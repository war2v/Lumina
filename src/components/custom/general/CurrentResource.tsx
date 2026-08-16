"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChevronLeft,
  ChevronRight,
  Fullscreen,
  FullscreenIcon,
  ImageIcon,
  NotebookIcon,
} from "lucide-react";
import { setCurrentResource } from "@/lib/actions/setCurrentResource";
import { useRouter } from "next/navigation";
import { renderResource } from "./renderResource";
import { PresentationState, Resource } from "@/app/types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import fetchAndCacheResources from "@/lib/queries/server/fetchAndCacheResources";
import Image from "next/image";
import SlideRenderer from "@/components/custom/general/SlideRenderer";
import { supabase } from "@/lib/supabase/supabase-client";

interface CurrentResourceProps {
  resources: Resource[] | null;
  projectId: string;
  className?: string;
  joinCode?: string;
  getAssetUrl: (path: string) => string;
  nextSlide: () => void;
  prevSlide: () => void;
  state: PresentationState;
}
const CurrentResource = ({
  resources,
  projectId,
  className,
  joinCode,
  prevSlide,
  nextSlide,
  state,
}: CurrentResourceProps) => {
  const router = useRouter();

  const totalSlides = resources ? resources.length : 0;
  const [isFullscreen, setIsFullscreen] = useState(false);
  const r_ref = useRef<HTMLDivElement>(null);
  const [url, setUrl] = useState<string | undefined>();

  useEffect(() => {
    const getImage = async () => {
      if (resources && resources?.length > 0) {
        const response = await fetchAndCacheResources(resources[0].file_path);
        if (response) {
          setUrl(URL.createObjectURL(response));
          console.log("here");
        }
      }
    };

    getImage();
  }, []);




  const getAssetUrl = useMemo(() => {
    // This function encapsulates the logic to get the correct URL
    // using your Supabase bucket name and asset paths.
    return (path: string) => {
      const { data } = supabase.storage
        .from("presentation-resources")
        .getPublicUrl(path);
      return data.publicUrl;
    };
  }, []);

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

  if (!resources || resources.length === 0) {
    return (
      <Card className={`${className}`}>
        <CardHeader>
          <CardTitle>Current Resource</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 items-center justify-center">
          No Resources
        </CardContent>
      </Card>
    );
  }

  const currentResource: Resource | null = resources
    ? resources[state.currentSlideIndex]
    : null;
  //console.log(currentResource)

  return (
    <Card
      ref={r_ref}
      className={`flex flex-col gap-4 items-center p-2 justify-center w-full ${
        isFullscreen ? "bg-black border-none w-5/6 h-full" : "w-full"
      } ${className}`}
    >
      <div
        className={` w-full relative flex items-center justify-center rounded-md overflow-hidden ${
          isFullscreen ? "h-full" : ""
        }`}
      >
        <div className="absolute top-4 z-10 p-2 bg-opacity-80  right-4 shadow-md bg-white rounded-md">
          <QRCodeSVG
            size={isFullscreen? 60 : 120}
            value={`${process.env.NEXT_PUBLIC_DOMAIN}user/home/presentation/${projectId}/?code=${joinCode}`}
          />
        </div>
        

        <div
          className={`w-full overflow-scroll relative rounded-lg ${
            isFullscreen ? "flex-grow h-full" : "h-[700px]"
          }`}
        >
          {
            //renderResource(currentResource)
          }
          <SlideRenderer slide={currentResource} getAssetUrl={getAssetUrl} />
        </div>
      </div>
      <div className="flex items-center justify-between w-full mt-4">
        {resources.length > 0 ? (
          <>
            <Button
              onClick={prevSlide}
              disabled={state.currentSlideIndex === 0 || resources.length == 0}
              variant="outline"
            >
              <ChevronLeft className="h-4 w-4 mr-1" /> Previous
            </Button>
            <div className="text-sm text-muted-foreground flex flex-col justify-center items-center">
              <p>{state.currentSlideIndex + 1} of {resources.length}</p>
              <div className=" p-2 bg-opacity-80  right-4 shadow-md bg-white rounded-md">
              <Button onClick={toggleFullscreen}>
                <Fullscreen />
              </Button>
            </div>
            </div>

            <Button
              onClick={nextSlide}
              disabled={
                state.currentSlideIndex === resources.length - 1 ||
                resources.length == 0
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
  );
};

export default CurrentResource;
