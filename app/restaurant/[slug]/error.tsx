"use client";
import Image from "next/image";

import errmascot from "../../../public/icons/error.png";

const Error = ({ error }: { error: Error }) => {
  return (
    <div className="absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center bg-ink px-4">
      <Image
        src={errmascot}
        alt=""
        width={600}
        height={600}
        className="inline-block w-72 sm:w-96"
      />
      <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-8 text-center">
        <p className="text-xl font-bold text-red-300">{error.message}</p>
      </div>
    </div>
  );
};

export default Error;
