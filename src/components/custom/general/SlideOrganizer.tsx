"use client";

import { DragDropProvider } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";
import { move } from "@dnd-kit/helpers";
import type { Resource } from "@/app/types";
import SlideThumbnail from "./SlideThumbnail";
import { Card, CardTitle } from "@/components/ui/card";

interface SlideOrganizerProps {
  resources: Resource[];
  currentSlideIndex: number;
  onSlideClick: (index: number) => void;
  onReorder: (resources: Resource[]) => void;
  getAssetUrl: (path: string) => string;
  disabled?: boolean;
}

function SortableSlide({ index, resource, currentSlideIndex, getAssetUrl, onSlideClick, disabled }: {
  index: number; resource: Resource; currentSlideIndex: number;
  getAssetUrl: (path: string) => string; onSlideClick: (index: number) => void; disabled: boolean;
}) {
  const { ref, handleRef, isDragging, isDropTarget } = useSortable({ id: String(resource.id), index, disabled });
  return <SlideThumbnail ref={ref} handleRef={handleRef} resource={resource} index={index}
    isActive={index === currentSlideIndex} isDragging={isDragging} isDropTarget={isDropTarget}
    disabled={disabled} getAssetUrl={getAssetUrl} onClick={onSlideClick} />;
}

export default function SlideOrganizer({ resources, currentSlideIndex, onSlideClick, onReorder, getAssetUrl, disabled = false }: SlideOrganizerProps) {
  return (
    <DragDropProvider onDragEnd={(event) => {
      if (event.canceled || disabled) return;
      const ordered = move(resources, event);
      if (ordered.some((slide, index) => slide.id !== resources[index]?.id)) onReorder(ordered);
    }}>
      <Card className="h-full w-full overflow-y-auto p-4">
        <CardTitle>Slides</CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">Drag the handles to reorder slides.</p>
        <div className="flex w-full flex-col gap-3 max-h-[750px] overflow-auto p-2">
          {resources.map((resource, index) => <SortableSlide key={resource.id} index={index} resource={resource}
            currentSlideIndex={currentSlideIndex} getAssetUrl={getAssetUrl} onSlideClick={onSlideClick} disabled={disabled} />)}
          {!resources.length && <p className="text-sm text-muted-foreground">No slides available.</p>}
        </div>
        {disabled && <p role="status" className="text-sm text-muted-foreground">Saving slide order…</p>}
      </Card>
    </DragDropProvider>
  );
}
