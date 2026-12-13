"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";

interface PressPhoto {
  src: string;
  alt: string;
}

interface PressPhotoGridProps {
  photos: PressPhoto[];
  downloadLabel: string;
}

export function PressPhotoGrid({ photos, downloadLabel }: PressPhotoGridProps) {
  const handleDownload = (src: string) => {
    const link = document.createElement("a");
    link.href = src;
    link.download = src.split("/").pop() || "photo.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {photos.map((photo, idx) => (
        <div
          key={idx}
          className="group relative overflow-hidden bg-night"
          style={{ aspectRatio: "3/4" }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-103"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/80 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Button
              variant="ghost"
              onClick={() => handleDownload(photo.src)}
              className="w-full"
            >
              {downloadLabel}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
