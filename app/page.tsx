import HeaderHome from "./components/HeaderHome";
import RestaurantCard from "./components/RestaurantCard";
import BrowseChips from "./components/BrowseChips";
import { Cuisine, Location, PRICE, PrismaClient, Review } from "@prisma/client";
import prisma from "../lib/prisma";

// Data is fetched per request — don't prerender at build time (no DB needed to build).
export const dynamic = "force-dynamic";

export interface IRestaurant {
  id: number;
  name: string;
  main_image: string;
  slug: string;
  price: PRICE;
  cuisine: Cuisine;
  location: Location;
  reviews: Review[];
}
const fetchRestaurants = async (): Promise<IRestaurant[]> => {
  const restaurants = await prisma.restaurant.findMany({
    select: {
      id: true,
      name: true,
      main_image: true,
      slug: true,
      price: true,
      cuisine: true,
      location: true,
      reviews: true,
    },
  });
  return restaurants;
};
export default async function Home() {
  const [restaurants, cuisines, locations] = await Promise.all([
    fetchRestaurants(),
    prisma.cuisine.findMany(),
    prisma.location.findMany(),
  ]);
  return (
    <main>
      <HeaderHome />
      <section className="mx-auto max-w-screen-2xl px-4 pt-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
          <BrowseChips
            title="Browse by cuisine"
            chips={cuisines.map((c) => ({
              label: c.name,
              href: `/search?cuisine=${c.name}`,
            }))}
          />
          <BrowseChips
            title="Cities"
            chips={locations.map((l) => ({
              label: l.name,
              href: `/search?city=${l.name}`,
            }))}
          />
        </div>
      </section>
      <section className="mx-auto max-w-screen-2xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
              Featured
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-cream sm:text-3xl">
              Restaurants to explore
            </h2>
          </div>
          <span className="hidden text-sm text-muted sm:block">
            {restaurants?.length} places
          </span>
        </div>
        <div className="grid grid-cols-fluid gap-5">
          {restaurants?.map((restaurant) => (
            <RestaurantCard restaurant={restaurant} key={restaurant.id} />
          ))}
        </div>
      </section>
    </main>
  );
}
