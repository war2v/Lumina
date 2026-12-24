import type { Resource } from "@/app/types";
import { renderResource } from "./renderResource";

export default function SlideRenderer({ slide, getAssetUrl }: {
  slide: Resource | null | undefined;
  getAssetUrl: (path: string) => string;
}) {
  return (
    <div className="relative h-full w-full flex items-center justify-center">
      {slide ? renderResource(slide, getAssetUrl(slide.file_path)) : <p>No resource selected.</p>}
    </div>
  );
}
