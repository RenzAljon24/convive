"use client";

import { useContext } from "react";
import { BookingContext } from "../../../context/bookingContext";

const AllMostDone = () => {
  const { didBook } = useContext(BookingContext);
  return (
    <>
      {!didBook && (
        <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
          You&apos;re almost done!
        </h3>
      )}
    </>
  );
};

export default AllMostDone;
