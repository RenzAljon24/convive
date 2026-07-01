"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const RestaurantNavbar = ({ slug }: { slug: string }) => {
  const pathname = usePathname();
  const isMenu = Boolean(pathname?.endsWith("/menu"));
  const base = `/restaurant/${slug}`;

  const linkClass = (active: boolean) =>
    `relative pb-1 font-medium transition-colors ${
      active ? "text-gold" : "text-muted hover:text-cream"
    }`;

  const underline = (
    <span className="absolute -bottom-[13px] left-0 h-0.5 w-full bg-gold" />
  );

  return (
    <nav className="flex gap-7 border-b border-line pb-3 text-reg">
      <Link href={base} className={linkClass(!isMenu)}>
        Overview
        {!isMenu && underline}
      </Link>
      <Link href={`${base}/menu`} className={linkClass(isMenu)}>
        Menu
        {isMenu && underline}
      </Link>
    </nav>
  );
};

export default RestaurantNavbar;
