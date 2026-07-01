import { Item } from "@prisma/client";

const MenuCard = ({ item }: { item: Item }) => {
  return (
    <div className="rounded-xl border border-line bg-panel2/50 p-4 transition-colors hover:border-gold/40">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-base font-bold text-cream sm:text-lg">
          {item?.name}
        </h3>
        <p className="shrink-0 font-semibold text-gold">{item?.price}</p>
      </div>
      <p className="mt-2 text-sm font-light text-muted">{item?.description}</p>
    </div>
  );
};

export default MenuCard;
