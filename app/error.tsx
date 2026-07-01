"use client";
import Image from "next/image";

import errmascot from "../public/icons/error.png";

const Error = ({ error }: { error: Error }) => {
  return (
    <div className="flex h-[94vh] flex-col items-center justify-center bg-ink px-4">
      <Image
        src={errmascot}
        alt=""
        width={600}
        height={600}
        className="inline-block w-72 sm:w-96"
      />
      <div className="rounded-xl border border-line bg-panel px-6 py-8 text-center">
        <h1 className="font-display text-2xl font-bold text-cream">
          My bad. An error occurred.
        </h1>
        <p className="mt-2 text-muted">{error.message}</p>
      </div>
    </div>
  );
};

export default Error;
