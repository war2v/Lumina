// components/presentations/SlideRenderer.tsx

import React, { FC, memo } from "react";
import { Resource } from "@/app/types";

interface SlideRendererProps {
  slide: Resource | null;
  // Assume a shared Supabase client for generating the URL
  getAssetUrl: (path: string) => string;
}

const SlideRenderer: FC<SlideRendererProps> = ({ slide, getAssetUrl }) => {
  // Render logic should be simple, focusing on mapped assets and content

  // In a real app, you would iterate over slide.elements or content blocks
  let renderedAsset = <></>;
  if (slide != null) {
    renderedAsset = (
      <img
        key={slide.id}
        src={getAssetUrl(slide.file_path)}
        alt={`Slide asset ${slide.id}`}
        // Style for absolute positioning or responsive layout
        style={{
          // Using cached image is instant
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
    );
  } else {
    renderedAsset = (
      <img
        key={-1}
        src={"/file.svg"}
        alt={`file.svg`}
        // Style for absolute positioning or responsive layout
        style={{
          // Using cached image is instant
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
    );
  }

  return (
    <div
      className="slide-content h-full w-full"
      style={{ padding: "4%", height: "100%" }}
    >
      {/* Minimal Cognitive Load: Primary focus on content */}

      {/* Render all mapped assets/images */}
      <div className="slide-assets" style={{ height: "110%" }}>
        {renderedAsset}
      </div>

      {/* Note: Presenter notes (slide.notes) should NOT be rendered here 
                They go into a separate Presenter View. */}
    </div>
  );
};

// Use memo to prevent re-renders unless the slide data actually changes
export default memo(SlideRenderer);
