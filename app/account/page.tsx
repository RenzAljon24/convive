import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import prisma from "../../lib/prisma";
import { auth } from "../../lib/auth";
import { convertToDisplayTime, Time } from "../utils/convertToDisplayTime";
import CancelButton from "./CancelButton";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Your reservations — Convive",
};

const AccountPage = async () => {
  const session = await auth.api.getSession({ headers: headers() });
  if (!session?.user) {
    redirect("/");
  }

  const bookings = await prisma.booking.findMany({
    where: { user_id: session.user.id },
    include: {
      restaurant: { select: { name: true, slug: true, main_image: true } },
    },
    orderBy: { booking_time: "asc" },
  });

  const firstName =
    (session.user as { firstName?: string }).firstName ||
    session.user.name?.split(" ")[0] ||
    "there";

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
        Welcome back, {firstName}
      </p>
      <h1 className="mt-1 font-display text-2xl font-bold text-cream sm:text-3xl">
        Your reservations
      </h1>

      {bookings.length ? (
        <ul className="mt-8 flex flex-col gap-4">
          {bookings.map((b) => {
            const time = b.booking_time.toISOString().split("T")[1] as Time;
            const isPast = b.booking_time.getTime() < Date.now();
            return (
              <li
                key={b.id}
                className="flex flex-col gap-4 rounded-xl border border-line bg-panel p-4 shadow-panel sm:flex-row sm:items-center"
              >
                <Link
                  href={`/restaurant/${b.restaurant.slug}`}
                  className="relative h-24 w-full shrink-0 overflow-hidden rounded-lg sm:h-20 sm:w-28"
                >
                  <Image
                    src={b.restaurant.main_image}
                    alt={b.restaurant.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 112px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/restaurant/${b.restaurant.slug}`}
                      className="font-display text-lg font-bold text-cream hover:text-gold"
                    >
                      {b.restaurant.name}
                    </Link>
                    {isPast && (
                      <span className="rounded-full border border-line px-2 py-0.5 text-xs text-muted">
                        Past
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-reg text-muted">
                    {format(b.booking_time, "ccc, LLLL d")} ·{" "}
                    {convertToDisplayTime(time)} ·{" "}
                    {b.number_of_people}{" "}
                    {b.number_of_people === 1 ? "person" : "people"}
                  </p>
                </div>
                {!isPast && <CancelButton id={b.id} />}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-8 rounded-xl border border-line bg-panel p-10 text-center">
          <p className="text-muted">You don&apos;t have any reservations yet.</p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-lg bg-gold px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-gold-300"
          >
            Find a table
          </Link>
        </div>
      )}
    </main>
  );
};

export default AccountPage;
