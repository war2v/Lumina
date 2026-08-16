// components/presentations/SlideViewport.tsx

import React, { FC } from "react";
import SlideRenderer from "./SlideRenderer";
import { Resource } from "@/app/types";

interface SlideViewportProps {
  slide: Resource;
  getAssetUrl: (path: string) => string;
  // Add more control for transition effects if needed
}

const SlideViewport: FC<SlideViewportProps> = ({ slide, getAssetUrl }) => {
  return (
    <div
      className="slide-viewport"
      // Aspect Ratio Locking (e.g., 16:9)
      style={{
        width: "100%",
        // A common trick to enforce aspect ratio: padding-bottom = (9/16)*100%
        paddingBottom: "56.25%",
        position: "relative",
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 0 15px rgba(0,0,0,0.2)",
      }}
    >
      <div
        className="slide-transition-container"
        // Simple transition setup: smooth fade or slide
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          transition: "opacity 0.5s ease-in-out", // High Performance
          opacity: 1, // You'd toggle this for actual transition logic
        }}
      >
        <SlideRenderer slide={slide} getAssetUrl={getAssetUrl} />
      </div>
    </div>
  );
};

export default SlideViewport;
