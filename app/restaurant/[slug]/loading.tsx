import React from "react";

export default function Loading() {
  return (
    <main>
      <div className="h-80 animate-pulse bg-panel"></div>
      <div className="m-auto -mt-9 flex w-full max-w-screen-xl justify-between px-4">
        <div className="w-full rounded-xl border border-line bg-panel p-5 shadow-panel xl:w-[70%]">
          <nav className="flex gap-7 border-b border-line pb-3 text-reg text-muted">
            <span>Overview</span>
            <span>Menu</span>
          </nav>
          <div className="mt-4 h-16 w-3/4 max-w-[400px] animate-pulse rounded bg-panel2"></div>
          <div className="mt-4 h-5 w-40 animate-pulse rounded bg-panel2"></div>
          <div className="mt-6 h-24 w-full animate-pulse rounded bg-panel2"></div>
        </div>
      </div>
    </main>
  );
}
