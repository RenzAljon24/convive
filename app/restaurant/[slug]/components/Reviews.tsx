import { Review } from "@prisma/client";
import React from "react";
import ReviewCard from "./ReviewCard";

const Reviews = ({ reviews }: { reviews: Review[] }) => {
  return (
    <div>
      <h2 className="mb-7 mt-10 border-b border-line pb-5 font-display text-xl font-bold text-cream sm:text-2xl md:text-3xl">
        What {reviews?.length} {reviews?.length === 1 ? "person is" : "people are"}{" "}
        saying
      </h2>
      <div>
        {reviews?.map((review) => (
          <ReviewCard key={review?.id} review={review} />
        ))}
      </div>
    </div>
  );
};

export default Reviews;
