import { Review } from "@prisma/client";
import React from "react";
import Stars from "../../../components/Stars";
import calculateAvgReviews from "../../../utils/calculateAvgReviews";

const Rating = ({ reviews }: { reviews: Review[] }) => {
  const averageRating = calculateAvgReviews(reviews);

  return (
    <div className="mt-3 flex items-center gap-4 text-reg text-muted">
      <div className="flex items-center gap-2">
        <Stars reviews={reviews} />
        <span className="font-semibold text-gold">{averageRating}</span>
      </div>
      <span>
        {reviews.length} Review{reviews.length === 1 ? "" : "s"}
      </span>
    </div>
  );
};

export default Rating;
