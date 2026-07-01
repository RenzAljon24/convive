import React from "react";

const Description = ({ description }: { description: string }) => {
  return (
    <div className="mt-6">
      <p className="text-base font-light leading-relaxed text-cream/90 lg:text-lg">
        {description}
      </p>
    </div>
  );
};

export default Description;
