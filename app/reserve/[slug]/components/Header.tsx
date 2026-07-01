import {
  convertToDisplayTime,
  Time,
} from "../../../utils/convertToDisplayTime";
import { format } from "date-fns";
import AllMostDone from "./AllMostDone";
import Image from "next/image";

const Header = ({
  image,
  name,
  reserveDate,
  partySize,
}: {
  image: string;
  name: string;
  reserveDate: string;
  partySize: string;
}) => {
  const [day, time] = reserveDate.split("T");

  return (
    <div>
      <AllMostDone />
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-line">
          <Image
            fill
            sizes="128px"
            src={image}
            alt={name}
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold text-cream lg:text-3xl">
            {name}
          </h1>
          <div className="mt-3 flex gap-6 text-sm text-muted md:text-base">
            <p className="hidden sm:block">
              {format(new Date(day), "ccc, LLLL d")}
            </p>
            <p className="sm:hidden">{format(new Date(day), "ccc, LLL d")}</p>
            <p>{convertToDisplayTime(time as Time)}</p>
            <p>
              {partySize} {parseInt(partySize) === 1 ? "person" : "people"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
