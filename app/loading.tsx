import React from "react";

const Loading = () => {
  return (
    <div className="min-h-screen">
      <div className="h-[30vh] animate-pulse bg-panel"></div>
      <div className="grid grid-cols-fluid gap-5 p-5">
        {Array.from({ length: 10 }, (_, index) => (
          <div
            key={index}
            className="h-72 animate-pulse rounded-xl border border-line bg-panel"
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Loading;
