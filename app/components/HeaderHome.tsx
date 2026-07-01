import SearchBar from "./SearchBar";

const HeaderHome = () => {
  return (
    <div className="relative overflow-hidden border-b border-line bg-gradient-to-b from-panel to-ink">
      {/* ambient gold glow behind the headline */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] max-w-[90vw] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:py-20 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
          Reserve with ease
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold leading-[1.1] text-cream sm:text-5xl lg:text-6xl">
          Find your table for{" "}
          <span className="bg-gradient-to-r from-gold-300 to-gold-600 bg-clip-text text-transparent">
            any occasion
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm text-muted sm:text-base">
          From tonight&apos;s dinner to your next celebration — discover
          restaurants and book a table in seconds.
        </p>
        <div className="mt-8">
          <SearchBar />
        </div>
      </div>
    </div>
  );
};

export default HeaderHome;
