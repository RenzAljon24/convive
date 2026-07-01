import SearchBar from "../../components/SearchBar";

const Header = () => {
  return (
    <div className="border-b border-line bg-gradient-to-b from-panel to-ink px-4 py-8 sm:py-10">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-eyebrow text-gold">
        Search restaurants
      </p>
      <SearchBar />
    </div>
  );
};

export default Header;
