import React from "react";

const Title = ({ name }: { name: string }) => {
  return (
    <div className="mt-4 border-b border-line pb-6">
      <h1 className="font-display text-2xl font-bold text-cream sm:text-3xl xl:text-4xl">
        {name}
      </h1>
    </div>
  );
};

export default Title;
