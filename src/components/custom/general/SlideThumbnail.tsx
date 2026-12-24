"use client";

import { memo, type Ref } from "react";
import { FileText, GripVertical } from "lucide-react";
import type { Resource } from "@/app/types";

interface SlideThumbnailProps {
  resource: Resource;
  index: number;
  isActive: boolean;
  isDragging: boolean;
  isDropTarget: boolean;
  disabled: boolean;
  getAssetUrl: (path: string) => string;
  onClick: (index: number) => void;
  ref: Ref<HTMLDivElement>;
  handleRef: (element: Element | null) => void;
}

const SlideThumbnail = memo(function SlideThumbnail({
  resource, index, isActive, isDragging, isDropTarget, disabled, getAssetUrl, onClick, ref, handleRef,
}: SlideThumbnailProps) {
  return (
    <div ref={ref} className={[
      "flex shrink-0 items-center gap-2 rounded-lg p-2 border-2",
      isActive ? "border-blue-500" : "border-gray-300",
      isDropTarget ? "bg-blue-100 dark:bg-blue-950" : "",
      isDragging ? "opacity-60" : "",
    ].join(" ")}>
      <button ref={handleRef} type="button" disabled={disabled}
        aria-label={"Drag slide " + (index + 1) + " to reorder"}
        title="Drag to reorder" className="touch-none cursor-grab active:cursor-grabbing rounded p-2 focus-visible:ring-2">
        <GripVertical className="h-5 w-5" />
      </button>
      <button type="button" aria-current={isActive ? "true" : undefined} onClick={() => onClick(index)}
        className="flex min-w-0 flex-1 items-center gap-3 text-left rounded focus-visible:ring-2">
        {!resource.file_type || resource.file_type.startsWith("image/") ? (
          <img src={getAssetUrl(resource.file_path)} alt="" draggable={false} className="w-24 h-16 object-contain" />
        ) : (
          <span className="flex w-24 h-16 items-center justify-center"><FileText /></span>
        )}
        <span className="min-w-0"><span className="block text-xs text-muted-foreground">Slide {index + 1}</span>
          <span className="block truncate">{resource.file_name || "Untitled"}</span></span>
      </button>
    </div>
  );
});
export default SlideThumbnail;
