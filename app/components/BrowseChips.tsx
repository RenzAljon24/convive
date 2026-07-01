import Link from "next/link";

interface Chip {
  label: string;
  href: string;
}

const BrowseChips = ({ title, chips }: { title: string; chips: Chip[] }) => {
  if (!chips.length) return null;
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
        {title}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {chips.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="rounded-full border border-line bg-panel px-4 py-1.5 text-sm capitalize text-cream transition-colors hover:border-gold/60 hover:text-gold"
          >
            {c.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BrowseChips;
