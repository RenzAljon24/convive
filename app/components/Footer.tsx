import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <Link
          href="/"
          className="font-display text-lg font-bold text-cream"
        >
          Con<span className="text-gold">vive</span>
        </Link>
        <nav className="flex gap-6 text-sm text-muted">
          <Link href="/search?city=" className="transition-colors hover:text-gold">
            Browse
          </Link>
          <Link href="/account" className="transition-colors hover:text-gold">
            Reservations
          </Link>
        </nav>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} Convive · a demo project
        </p>
      </div>
    </footer>
  );
};

export default Footer;
