"use client";
import AnalyticsCard from "@/components/custom/general/AnalyticsCard";
import Header from "@/components/custom/general/ProjectHeader";
import Description from "@/components/custom/general/Description";

import { Presentation, PresentationState, Resource } from "@/app/types";
import CurrentResource from "@/components/custom/general/CurrentResource";
import { Container } from "@/components/custom/general/Contatiner";
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase/supabase-client";
import SlideOrganizer from "./SlideOrganizer";


import {DragDropProvider, useDraggable} from '@dnd-kit/react';
import Image from "next/image";

function Draggable() {
  const {ref} = useDraggable({id: 'draggable'});

  return <div ref={ref}>
    <Image alt="fsf" src={"/bg.jpg"} width={100} height={100}></Image>
    </div>;
  }



export default function PresenterViewer({
  id,
  presentation,
  resources,
}: {
  id: string;
  presentation: Presentation;
  resources?: Resource[] | null;
}) {
  const [state, setState] = useState<PresentationState>({
    currentSlideIndex: 0,
    isFullscreen: false,
    isNotesViewOpen: false,
  });

  const totalSlides = resources ? resources.length : 0;

  // --- Control Logic ---

  const goToSlide = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalSlides) {
        setState((s) => ({ ...s, currentSlideIndex: index }));
        console.log("here", typeof index, " ", state.currentSlideIndex);
      }
    },
    [totalSlides],
  );

  const nextSlide = useCallback(() => {
    goToSlide(state.currentSlideIndex + 1);
  }, [state.currentSlideIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(state.currentSlideIndex - 1);
  }, [state.currentSlideIndex, goToSlide]);

  // --- Input Handling (Minimal Cognitive Load) ---

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        nextSlide();
        event.preventDefault();
      } else if (event.key === "ArrowLeft") {
        prevSlide();
        event.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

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

  return (
    <Container className="h-full flex flex-col p-4 gap-2">
      {/* Header */}

      <div className="lg:max-h-screen h-full w-full  flex  flex-col lg:flex-row gap-4">
        <CurrentResource
          getAssetUrl={getAssetUrl}
          nextSlide={nextSlide}
          prevSlide={prevSlide}
          state={state}
          joinCode={presentation.invite_code}
          resources={resources ? resources : null}
          projectId={id}
          className="w-full h-fill"
        />
        <div className="h-fill w-1/4 flex justify-center items-center ">
          <SlideOrganizer
            resources={resources ? resources : []}
            currentSlideIndex={state.currentSlideIndex}
            onSlideClick={goToSlide}
            getAssetUrl={getAssetUrl}
          />

          <DragDropProvider>
            <h1>Slides</h1>
            
            <Draggable/>
          </DragDropProvider>
          
        </div>
        <div className="h-fill flex gap-4 flex-col  justify-center">
          <Header
            presentation={presentation}
            cur_resources={resources ? resources : []}
          />
          <Description
            description={presentation.description}
            tags={presentation.tags}
            date={presentation.start_datetime}
            endDate={presentation.end_datetime}
            id={presentation.id}
            shareLink={presentation.invite_code}
          />
          <AnalyticsCard presentation_id={id} />
        </div>
      </div>
    </Container>
  );
}
