import Image from "next/image";
import React from "react";

const RestaurantImages = ({
  images,
  name,
}: {
  images: string[];
  name?: string;
}) => {
  return (
    <div>
      <h2 className="mb-6 mt-10 border-b border-line pb-5 font-display text-xl font-bold text-cream sm:text-2xl md:text-3xl">
        {images?.length} photo{images?.length === 1 ? "" : "s"}
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, i) => (
          <div
            key={i}
            className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line"
          >
            <Image
              fill
              sizes="(max-width: 640px) 50vw, 224px"
              className="object-cover"
              src={image}
              alt={name ? `${name} — photo ${i + 1}` : `Photo ${i + 1}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantImages;
