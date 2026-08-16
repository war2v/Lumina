// components/presentations/SlideOrganizer.tsx
import { DragDropProvider } from "@dnd-kit/react";
import React, { FC, memo } from "react";
import { Resource } from "@/app/types";
import SlideThumbnail from "./SlideThumbnail";
import { Card, CardTitle } from "@/components/ui/card";

interface SlideOrganizerProps {
  resources: Resource[];
  currentSlideIndex: number;
  onSlideClick: (index: number) => void; // Function to trigger slide change in parent
  getAssetUrl: (path: string) => string;
  //onReorder: (oldIndex: number, newIndex: number) => void;
}

const SlideOrganizer: FC<SlideOrganizerProps> = ({
  resources,
  currentSlideIndex,
  onSlideClick,
  getAssetUrl,
}) => {
  return (
    <DragDropProvider>
      <Card className="h-full w-full overflow-y-auto p-4">
        <CardTitle>Slides</CardTitle>

        <div className="flex flex-col gap-3 max-h-[750px] overflow-scroll p-2">
          {resources.map((resource, index) => (
            <SlideThumbnail
              key={resource.id}
              resource={resource}
              index={index}
              isActive={index === currentSlideIndex}
              getAssetUrl={getAssetUrl}
              onClick={onSlideClick}
            />
          ))}
        </div>
      </Card>
    </DragDropProvider>
  );
};

export default memo(SlideOrganizer);
