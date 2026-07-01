import { Review } from "@prisma/client";
import calculateAvgReviews from "../utils/calculateAvgReviews";

type Fill = "full" | "half" | "empty";

const StarIcon = ({ fill, id }: { fill: Fill; id: string }) => {
  const gold = "#E5B567";
  const muted = "#2A303B";
  const gradId = `half-${id}`;
  const color =
    fill === "full" ? gold : fill === "empty" ? muted : `url(#${gradId})`;
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      className="mr-1"
      aria-hidden="true"
    >
      {fill === "half" && (
        <defs>
          <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="50%" stopColor={gold} />
            <stop offset="50%" stopColor={muted} />
          </linearGradient>
        </defs>
      )}
      <path
        fill={color}
        d="M12 2.5l2.9 5.88 6.49.94-4.69 4.57 1.1 6.46L12 17.3l-5.8 3.05 1.1-6.46L2.6 9.32l6.49-.94L12 2.5z"
      />
    </svg>
  );
};

const Stars = ({ reviews, rating }: { reviews: Review[]; rating?: number }) => {
  let avgRating = rating || calculateAvgReviews(reviews);

  const fills: Fill[] = [];
  for (let i = 0; i < 5; i++) {
    if (typeof avgRating === "string") {
      avgRating = parseFloat(avgRating);
    }
    const diff = avgRating - i;
    if (diff >= 1) fills.push("full");
    else if (diff < 1 && diff > 0) {
      if (diff <= 0.2) fills.push("empty");
      else if (diff > 0.2 && diff <= 0.6) fills.push("half");
      else fills.push("full");
    } else fills.push("empty");
  }

  return (
    <span className="flex items-center justify-start">
      {fills.map((fill, i) => (
        <StarIcon key={i} fill={fill} id={`${i}`} />
      ))}
    </span>
  );
};

export default Stars;
