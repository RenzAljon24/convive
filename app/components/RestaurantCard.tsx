import Image from "next/image";
import Link from "next/link";
import { IRestaurant } from "../page";
import Price from "./Price";
import Stars from "./Stars";

interface Props {
  restaurant: IRestaurant;
}

const RestaurantCard = ({ restaurant }: Props) => {
  return (
    <Link
      className="group block overflow-hidden rounded-xl border border-line bg-panel transition-all duration-200 hover:-translate-y-1 hover:border-gold/40 hover:shadow-panel"
      href={`/restaurant/${restaurant?.slug}`}
    >
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={restaurant?.main_image}
          alt={restaurant?.name}
          fill
          sizes="(max-width: 640px) 100vw, 320px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-panel/60 to-transparent" />
      </div>
      <div className="p-4">
        <h3 className="mb-1 font-display text-lg font-bold text-cream sm:text-xl">
          {restaurant?.name}
        </h3>
        <div className="flex items-center gap-2 text-sm text-muted">
          <Stars reviews={restaurant.reviews} />
          <span>{restaurant?.reviews?.length} reviews</span>
        </div>
        <div className="mt-2 flex items-center gap-3 text-reg capitalize text-muted">
          <span>{restaurant?.cuisine?.name}</span>
          <Price price={restaurant?.price} />
          <span>{restaurant?.location?.name}</span>
        </div>
        <p className="mt-3 text-sm font-semibold text-gold">
          Booked 3 times today
        </p>
      </div>
    </Link>
  );
};

export default RestaurantCard;
