import { Review } from "@prisma/client";
import Stars from "../../../components/Stars";

const ReviewCard = ({ review }: { review: Review }) => {
  const { first_name, last_name, text, rating } = review;

  return (
    <div className="mb-7 border-b border-line pb-7">
      <div className="flex flex-col gap-5 sm:flex-row">
        <div className="flex items-center gap-3 sm:w-1/6 sm:flex-col">
          <div className="flex h-10 min-w-[40px] items-center justify-center rounded-full bg-gold/15 sm:h-16 sm:min-w-[64px]">
            <span className="font-display text-lg uppercase text-gold sm:text-2xl">
              {first_name[0] + last_name[0]}
            </span>
          </div>
          <p className="text-center text-sm text-muted max-[639px]:whitespace-nowrap">
            {first_name} {last_name}
          </p>
        </div>
        <div className="sm:w-5/6">
          <div className="flex items-center">
            <Stars rating={rating} reviews={[]} />
          </div>
          <p className="mt-4 text-sm font-light leading-relaxed text-cream/90 sm:text-base md:text-lg">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
