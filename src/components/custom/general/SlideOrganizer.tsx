// components/presentations/SlideOrganizer.tsx
import { DragDropProvider, useDraggable } from "@dnd-kit/react";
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
  const {ref} = useDraggable({
            id: 'draggable',
      });

  const ref_list: [(element: Element | null) => void] = [ref]
  for (let i = 0; i < resources.length - 1; i++){
     const {ref} = useDraggable({
            id: i,
      });
    ref_list.push(ref)
  }
  
  return (
    <DragDropProvider>
      <Card className="h-full w-full overflow-y-auto p-4">
        <CardTitle>Slides</CardTitle>

        <div className="flex w-full gap-3 max-h-[750px] overflow-scroll p-2">
          {resources.map((resource, index) => (
            <SlideThumbnail
              ref={ref_list[index]}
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
