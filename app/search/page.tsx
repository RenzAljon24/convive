import { Prisma, PRICE } from "@prisma/client";
import prisma from "../../lib/prisma";
import CardRestaurant from "./components/CardRestaurant";
import Header from "./components/Header";
import SearchSideBar from "./components/SearchSideBar";

export const dynamic = "force-dynamic";

const fetchRestaurantsByCity = async (searchParams: {
  city?: string;
  cuisine?: string;
  price?: PRICE;
}) => {
  const select = {
    id: true,
    name: true,
    main_image: true,
    price: true,
    slug: true,
    location: true,
    cuisine: true,
    reviews: true,
  };

  // The query box ("city" param) matches a restaurant name OR a city, partially
  // and case-insensitively, so "gild" finds "The Gilded Fork".
  const q = searchParams.city?.trim();
  const where: Prisma.RestaurantWhereInput = {};
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { location: { name: { contains: q, mode: "insensitive" } } },
    ];
  }
  if (searchParams.cuisine) {
    where.cuisine = { name: { equals: searchParams.cuisine } };
  }
  if (searchParams.price) {
    where.price = { equals: searchParams.price };
  }

  return prisma.restaurant.findMany({ where, select });
};

const fetchRegions = async () => {
  const regions = await prisma.location.findMany();
  return regions;
};
const fetchCuisine = async () => {
  const cuisine = prisma.cuisine.findMany();
  return cuisine;
};
const Search = async ({
  searchParams,
}: {
  searchParams: { city: string; cuisine?: string; price?: PRICE };
}) => {
  const restaurants = await fetchRestaurantsByCity(searchParams);
  const regions = await fetchRegions();
  const cuisine = await fetchCuisine();
  return (
    <>
      <Header />
      <div className="mx-auto flex w-full max-w-screen-xl flex-col gap-8 px-4 py-8 sm:px-6 lg:flex-row lg:items-start">
        <SearchSideBar
          regions={regions}
          cuisines={cuisine}
          searchParams={searchParams}
        />
        <div className="flex-1">
          {restaurants?.length ? (
            <div className="divide-y divide-line">
              {restaurants.map((restaurant) => (
                <CardRestaurant key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-line bg-panel p-10 text-center text-muted">
              No restaurants found in this location. Try another search.
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Search;
