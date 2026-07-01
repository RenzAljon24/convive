import { Item } from "@prisma/client";
import MenuCard from "./MenuCard";

const Menu = ({ menu }: { menu: Item[] }) => {
  return (
    <main className="mt-6">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
          The menu
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-cream sm:text-3xl">
          Menu
        </h1>
      </div>
      {menu.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {menu?.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <p className="text-muted">This restaurant doesn&apos;t have a menu yet.</p>
      )}
    </main>
  );
};

export default Menu;
