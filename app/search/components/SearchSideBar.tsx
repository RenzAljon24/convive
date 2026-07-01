import { Cuisine, Location, PRICE } from "@prisma/client";
import Link from "next/link";

const SearchSideBar = ({
  regions,
  cuisines,
  searchParams,
}: {
  regions: Location[];
  cuisines: Cuisine[];
  searchParams: { city: string; cuisine?: string; price?: PRICE };
}) => {
  const prices = [
    { price: PRICE.CHEAP, label: "$$", rounded: "rounded-l-lg" },
    { price: PRICE.REGULAR, label: "$$$", rounded: "" },
    { price: PRICE.EXPENSIVE, label: "$$$$", rounded: "rounded-r-lg" },
  ];

  return (
    <aside className="w-full shrink-0 rounded-xl border border-line bg-panel p-5 lg:sticky lg:top-20 lg:w-64">
      <div className="border-b border-line pb-5">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-eyebrow text-gold">
          Region
        </h2>
        <div className="flex flex-wrap gap-x-4 gap-y-1 lg:flex-col">
          {regions?.map((region) => (
            <Link
              href={{
                pathname: "/search",
                query: { ...searchParams, city: region.name },
              }}
              key={region?.id}
              className={`text-reg capitalize transition-colors hover:text-gold ${
                searchParams.city === region.name ? "text-gold" : "text-muted"
              }`}
            >
              {region?.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-b border-line py-5">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-eyebrow text-gold">
          Cuisine
        </h2>
        <div className="flex flex-wrap gap-x-4 gap-y-1 lg:flex-col">
          {cuisines?.map((cuisine) => (
            <Link
              href={{
                pathname: "/search",
                query: { ...searchParams, cuisine: cuisine.name },
              }}
              key={cuisine.id}
              className={`text-reg capitalize transition-colors hover:text-gold ${
                searchParams.cuisine === cuisine.name
                  ? "text-gold"
                  : "text-muted"
              }`}
            >
              {cuisine?.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="pt-5">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-eyebrow text-gold">
          Price
        </h2>
        <div className="flex max-w-[12rem]">
          {prices.map((p) => (
            <Link
              key={p.price}
              href={{
                pathname: "/search",
                query: { ...searchParams, price: p.price },
              }}
              className={`flex-1 border border-line py-2 text-center text-reg transition-colors hover:bg-gold hover:text-ink ${
                p.rounded
              } ${
                searchParams.price === p.price
                  ? "bg-gold text-ink"
                  : "text-muted"
              }`}
            >
              {p.label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default SearchSideBar;
