import { PRICE } from "@prisma/client";
import React from "react";

const Price = ({ price }: { price: PRICE }) => {
  const renderPrice = () => {
    if (price === "CHEAP") {
      return (
        <>
          <span className="text-gold">$$</span>
          <span className="text-line">$$</span>
        </>
      );
    } else if (price === "REGULAR") {
      return (
        <>
          <span className="text-gold">$$$</span>
          <span className="text-line">$</span>
        </>
      );
    } else {
      return <span className="text-gold">$$$$</span>;
    }
  };
  return <p className="font-medium tracking-wide">{renderPrice()}</p>;
};

export default Price;
