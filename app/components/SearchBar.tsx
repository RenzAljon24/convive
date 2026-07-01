"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SearchBar = () => {
  const router = useRouter();
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    if (location === "") return router.push(`/search?city=`);
    router.push(`/search?city=${location}`);
    setLocation("");
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3 text-left sm:flex-row">
      <input
        className="w-full rounded-lg border border-line bg-panel2/80 px-4 py-3 text-base text-cream placeholder:text-muted focus:border-gold focus:outline-none"
        type="text"
        placeholder="State, city, or town"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />
      <button
        onClick={handleSearch}
        className="whitespace-nowrap rounded-lg bg-gold px-8 py-3 font-semibold text-ink transition-colors hover:bg-gold-300"
      >
        Find a table
      </button>
    </div>
  );
};

export default SearchBar;
