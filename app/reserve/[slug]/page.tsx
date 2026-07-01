import { notFound } from "next/navigation";
import prisma from "../../../lib/prisma";
import { BookingProvider } from "../../context/bookingContext";
import Form from "./components/Form";
import Header from "./components/Header";

export const dynamic = "force-dynamic";

const fetchRestaurantBySlug = async (slug: string) => {
  const restaurant = await prisma.restaurant.findUnique({
    where: {
      slug,
    },
  });
  if (!restaurant) {
    notFound();
  }
  return restaurant;
};
const Reservation = async ({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { date: string; partySize: string };
}) => {
  const restaurant = await fetchRestaurantBySlug(params.slug);
  return (
    <BookingProvider>
      <div className="min-h-screen border-t border-line">
        <div className="m-auto w-full max-w-[720px] px-4 py-10">
          <div className="rounded-xl border border-line bg-panel p-6 shadow-panel sm:p-8">
            <Header
              image={restaurant?.main_image}
              name={restaurant?.name}
              reserveDate={searchParams.date}
              partySize={searchParams.partySize}
            />
            <Form
              slug={params.slug}
              date={searchParams.date}
              partySize={searchParams.partySize}
            />
          </div>
        </div>
      </div>
    </BookingProvider>
  );
};

export default Reservation;
