"use client";

import { useState } from "react";

type Props = {
  images: string[];
  name: string;
};

export function ProductGallery({ images, name }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-4">
      <div className="relative h-96 overflow-hidden rounded-3xl border border-slate-200 bg-clay/40">
        <img
          src={activeImage}
          alt={name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border transition ${
              activeIndex === index
                ? "border-ochre"
                : "border-transparent hover:border-slate-200"
            }`}
          >
            <img
              src={image}
              alt={`${name} صورة ${index + 1}`}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
