import { Cuisine, Location, PRICE, Review } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import Stars from "../../components/Stars";
import calculateAvgReviews from "../../utils/calculateAvgReviews";
import Price from "./Price";

interface IRestaurantByCity {
  id: number;
  name: string;
  main_image: string;
  price: PRICE;
  slug: string;
  location: Location;
  cuisine: Cuisine;
  reviews: Review[];
}
const CardRestaurant = ({ restaurant }: { restaurant: IRestaurantByCity }) => {
  const { name, price, location, cuisine, main_image, slug, reviews } =
    restaurant;
  const renderReviewTxt = () => {
    const ratingAvg = Number(calculateAvgReviews(reviews));
    if (ratingAvg >= 4) {
      return "Awesome";
    } else if (ratingAvg >= 2 && ratingAvg < 4) {
      return "Good";
    } else if (ratingAvg > 0 && ratingAvg < 2) {
      return "Average";
    } else return "No ratings";
  };
  return (
    <div className="flex flex-col gap-4 py-6 sm:flex-row">
      <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-lg sm:h-36 sm:w-52">
        <Image
          src={main_image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, 208px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col">
        <h2 className="font-display text-xl font-bold text-cream sm:text-2xl">
          {name}
        </h2>
        <div className="mt-1 flex items-center gap-2 text-sm text-muted">
          <Stars reviews={reviews} />
          <span>{renderReviewTxt()}</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 text-reg capitalize text-muted">
          <Price price={price} />
          <span>{cuisine?.name}</span>
          <span>{location?.name}</span>
        </div>
        <Link
          href={`/restaurant/${slug}`}
          className="mt-4 inline-block w-fit rounded-lg border border-gold/60 px-4 py-2 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-ink"
        >
          View details
        </Link>
      </div>
    </div>
  );
};

export default CardRestaurant;
