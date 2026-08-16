// components/presentations/PresenterView.tsx

"use client";

import { supabase } from "@/lib/supabase/supabase-client";
import React, { FC, useState, useEffect, useCallback, useMemo } from "react";
import SlideViewport from "./SlideViewport";
import {PresentationState } from "@/app/types";
import { Presentation, Resource } from "@/app/types";
// Assuming a helper function to generate public URLs from your Supabase setup

interface PresenterViewProps {
  presentationData: Presentation;
  resources: Resource[] | null;
}

const PresenterView: FC<PresenterViewProps> = ({
  presentationData,
  resources,
}) => {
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
      }
    },
    [totalSlides]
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

  // --- Helper to get the correct URL (High Performance) ---
  const currentSlide: Resource | null = resources
    ? resources[state.currentSlideIndex]
    : null;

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

  if (!currentSlide) return <div>Presentation data error.</div>;

  return (
    <div className="presenter-view-container" style={{ padding: "20px" }}>
      {/* Controls (e.g., Simple Nav Arrows) */}
      <div className="controls" style={{ marginBottom: "20px" }}>
        <button onClick={prevSlide} disabled={state.currentSlideIndex === 0}>
          &lt; Previous
        </button>
        <span>
          {" "}
          Slide {state.currentSlideIndex + 1} of {totalSlides}{" "}
        </span>
        <button
          onClick={nextSlide}
          disabled={state.currentSlideIndex === totalSlides - 1}
        >
          Next &gt;
        </button>
      </div>

      {/* The primary content view */}
      <SlideViewport slide={currentSlide} getAssetUrl={getAssetUrl} />

      {/* Optional: Presenter Notes View can be toggled here */}
      {/* <PresenterNotes notes={currentSlide.notes} /> */}
    </div>
  );
};

export default PresenterView;
