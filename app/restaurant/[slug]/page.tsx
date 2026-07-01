import { Cuisine, PrismaClient, Review } from "@prisma/client";
import { notFound } from "next/navigation";
import Description from "./components/Description";
import Info from "./components/Info";
import Rating from "./components/Rating";
import ReservationCard from "./components/ReservationCard";
import RestaurantImages from "./components/RestaurantImages";
import RestaurantNavbar from "./components/RestaurantNavbar";
import Reviews from "./components/Reviews";
import Title from "./components/Title";
import prisma from "../../../lib/prisma";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const restaurant = await prisma.restaurant.findUnique({
    where: { slug: params.slug },
    select: { name: true, description: true, main_image: true },
  });
  if (!restaurant) return { title: "Restaurant — Convive" };
  return {
    title: `${restaurant.name} — Convive`,
    description: restaurant.description,
    openGraph: {
      title: `${restaurant.name} — Convive`,
      description: restaurant.description,
      images: [restaurant.main_image],
    },
  };
}

interface IRestaurantBySlug {
  name: string;
  description: string;
  main_image: string;
  images: string[];
  slug: string;
  cuisine: Cuisine;
  reviews: Review[];
  open_time: string;
  close_time: string;
  address: string | null;
  phone: string | null;
}

const fetchRestaurantBySlug = async (
  slug: string
): Promise<IRestaurantBySlug> => {
  const restaurant = await prisma.restaurant.findUnique({
    where: {
      slug,
    },
    select: {
      name: true,
      description: true,
      main_image: true,
      images: true,
      slug: true,
      cuisine: true,
      reviews: true,
      open_time: true,
      close_time: true,
      address: true,
      phone: true,
    },
  });
  if (!restaurant) {
    notFound();
  }
  return restaurant;
};

const RestaurantDetails = async ({ params }: { params: { slug: string } }) => {
  const restaurant = await fetchRestaurantBySlug(params.slug);
  return (
    <>
      <div className="w-full rounded-xl border border-line bg-panel p-5 shadow-panel xl:w-[70%]">
        <RestaurantNavbar slug={restaurant?.slug} />
        <Title name={restaurant?.name} />
        <Rating reviews={restaurant.reviews} />
        <Description description={restaurant?.description} />
        <Info
          openTime={restaurant?.open_time}
          closeTime={restaurant?.close_time}
          address={restaurant?.address}
          phone={restaurant?.phone}
        />
        <RestaurantImages images={restaurant?.images} name={restaurant?.name} />
        <Reviews reviews={restaurant?.reviews} />
      </div>
      <ReservationCard
        openTime={restaurant?.open_time}
        closeTime={restaurant?.close_time}
        slug={restaurant?.slug}
      />
    </>
  );
};

export default RestaurantDetails;
