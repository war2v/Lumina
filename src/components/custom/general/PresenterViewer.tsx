"use client";
import AnalyticsCard from "@/components/custom/general/AnalyticsCard";
import Header from "@/components/custom/general/ProjectHeader";
import Description from "@/components/custom/general/Description";

import { Presentation, PresentationState, Resource } from "@/app/types";
import CurrentResource from "@/components/custom/general/CurrentResource";
import { Container } from "@/components/custom/general/Contatiner";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { setCurrentResource } from "@/lib/actions/setCurrentResource";
import { reorderResources } from "@/lib/actions/reorderResources";
import { resourceIndex } from "@/lib/slideState";
import { supabase } from "@/lib/supabase/supabase-client";
import SlideOrganizer from "./SlideOrganizer";







export default function PresenterViewer({
  id,
  presentation,
  resources,
}: {
  id: string;
  presentation: Presentation;
  resources?: Resource[] | null;
}) {
  const [order, setOrder] = useState<{ source: typeof resources; slides: Resource[] } | null>(null);
  const slides = order && order.source === resources ? order.slides : resources ?? [];
  const [selectedId, setSelectedId] = useState<string | null>(
    resourceIndex(resources ?? [], presentation.current_resource_id) >= 0 ? String(presentation.current_resource_id) : resources?.[0]?.id ?? null
  );
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const publishQueue = useRef<Promise<void>>(Promise.resolve());
  const initializedPresentation = useRef<string | null>(null);

  const selectedIndex = resourceIndex(slides, selectedId);
  const currentSlideIndex = selectedIndex < 0 ? 0 : selectedIndex;
  const state: PresentationState = { currentSlideIndex, isFullscreen: false, isNotesViewOpen: false };

  useEffect(() => {
    if (initializedPresentation.current === id || !slides.length) return;
    initializedPresentation.current = id;
    if (resourceIndex(slides, presentation.current_resource_id) < 0) {
      publishQueue.current = publishQueue.current.then(() => setCurrentResource(String(slides[0].id), id))
        .catch(() => { toast.error("Could not publish the initial slide."); });
    }
  }, [id, slides, presentation.current_resource_id]);

  const goToSlide = useCallback((index: number) => {
    const slide = slides[index];
    if (!slide) return;
    setSelectedId(String(slide.id));
    publishQueue.current = publishQueue.current.then(() => setCurrentResource(String(slide.id), id))
      .catch(() => { toast.error("Could not publish the current slide."); });
  }, [slides, id]);

  const nextSlide = useCallback(() => goToSlide(currentSlideIndex + 1), [currentSlideIndex, goToSlide]);
  const prevSlide = useCallback(() => goToSlide(currentSlideIndex - 1), [currentSlideIndex, goToSlide]);

  const onReorder = async (ordered: Resource[]) => {
    if (isSavingOrder || ordered.every((slide, index) => slide.id === slides[index]?.id)) return;
    const previous = slides;
    setOrder({ source: resources, slides: ordered });
    setIsSavingOrder(true);
    try {
      await reorderResources(id, ordered.map((slide) => String(slide.id)));
    } catch {
      setOrder({ source: resources, slides: previous });
      toast.error("Could not save slide order. Refresh to reload the stored order.");
    } finally {
      setIsSavingOrder(false);
    }
  };

  // --- Input Handling (Minimal Cognitive Load) ---

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(target.tagName))) return;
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
          resources={slides}
          projectId={id}
          className="order-1 lg:order-2 w-full lg:w-1/3 h-fill"
        />
        <div className="order-2 lg:order-1 w-full lg:w-1/3 flex justify-center items-center">
          <SlideOrganizer
            resources={slides}
            currentSlideIndex={state.currentSlideIndex}
            onSlideClick={goToSlide}
            onReorder={onReorder}
            disabled={isSavingOrder}
            getAssetUrl={getAssetUrl}
          />
        </div>
        <div className="order-3 h-fill w-full lg:w-1/3 flex gap-4 flex-col justify-center">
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
          <AnalyticsCard key={id} presentation_id={id} />
        </div>
      </div>
    </Container>
  );
}
