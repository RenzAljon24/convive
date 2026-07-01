"use client";
import Image from "next/image";

import errmascot from "../../../public/icons/error.png";

const NotFound = () => {
  return (
    <div className="absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center bg-ink px-4">
      <Image
        src={errmascot}
        alt=""
        width={600}
        height={600}
        className="inline-block w-72 sm:w-96"
      />
      <div className="rounded-xl border border-line bg-panel px-6 py-6 text-center">
        <h2 className="font-display text-5xl font-bold text-gold">404</h2>
        <p className="mt-2 text-xl text-muted">Restaurant not found</p>
      </div>
    </div>
  );
};

export default NotFound;
