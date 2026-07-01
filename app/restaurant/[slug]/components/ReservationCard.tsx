"use client";
import { partysize as partySizes, times } from "../../../../data";
import DatePicker from "react-datepicker";
import { useState } from "react";
import useAvailabilities from "../../../../hooks/useAvailabilities";
import { CircularProgress } from "@mui/material";
import Link from "next/link";
import {
  convertToDisplayTime,
  Time,
} from "../../../utils/convertToDisplayTime";
const ReservationCard = ({
  openTime,
  closeTime,
  slug,
}: {
  openTime: string;
  closeTime: string;
  slug: string;
}) => {
  const { loading, error, data, setData, fetchAvailabilities } =
    useAvailabilities();
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [partySize, setPartySize] = useState("2");
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const handleFindTime = () => {
    fetchAvailabilities({
      date,
      time,
      slug,
      partySize,
    });
  };
  const handleDateChange = (date: Date | null) => {
    setData(null);
    if (date) {
      setDate(date.toISOString().split("T")[0]);
      return setSelectedDate(date);
    }
    return setSelectedDate(null);
  };
  const filterTimeByRestaurantOpenWindow = () => {
    const timesWithinWindow: typeof times = [];

    let isWithinWindow = false;

    times.forEach((time) => {
      if (time.time === openTime) {
        isWithinWindow = true;
      }
      if (isWithinWindow) {
        timesWithinWindow.push(time);
      }
      if (time.time === closeTime) {
        isWithinWindow = false;
      }
    });

    return timesWithinWindow;
  };
  const [time, setTime] = useState(filterTimeByRestaurantOpenWindow()[0]?.time);
  return (
    <div className="w-full text-reg md:w-[280px]">
      <div className="sticky top-20 rounded-xl border border-gold/30 bg-panel p-5 shadow-gold">
        <div className="border-b border-line pb-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
            Reserve
          </p>
          <h4 className="mt-1 font-display text-lg font-bold text-cream">
            Make a reservation
          </h4>
        </div>
        {/* party size  */}
        <div className="my-4 flex flex-col gap-1">
          <label
            htmlFor="partySize"
            className="text-xs uppercase tracking-wide text-muted"
          >
            Party size
          </label>
          <select
            name="partySize"
            id="partySize"
            className="rounded-lg border border-line bg-panel2 px-3 py-3 text-cream outline-none focus:border-gold"
            value={partySize}
            onChange={(e) => {
              setData(null);
              setPartySize(e.target.value);
            }}
          >
            {partySizes.map((size) => (
              <option key={size.value} value={size.value}>
                {size.label}
              </option>
            ))}
          </select>
        </div>
        {/* select date and time */}
        <div className="flex items-end justify-between gap-3">
          {/* select date  */}
          <div className="flex w-[48%] flex-col gap-1">
            <label
              htmlFor="reservation-date"
              className="text-xs uppercase tracking-wide text-muted"
            >
              Date
            </label>
            <DatePicker
              id="reservation-date"
              selected={selectedDate}
              onChange={handleDateChange}
              className="w-full rounded-lg border border-line bg-panel2 px-3 py-3 text-cream outline-none focus:border-gold"
              dateFormat={"MMMM d"}
              minDate={new Date()} // Set minDate to the current date
            />
          </div>
          {/* select time  */}
          <div className="flex w-[48%] flex-col gap-1">
            <label
              htmlFor="reservation-time"
              className="text-xs uppercase tracking-wide text-muted"
            >
              Time
            </label>
            <select
              name="time"
              id="reservation-time"
              className="rounded-lg border border-line bg-panel2 px-3 py-3 text-cream outline-none focus:border-gold"
              value={time}
              onChange={(e) => {
                setData(null);
                setTime(e.target.value);
              }}
            >
              {filterTimeByRestaurantOpenWindow().map((time) => (
                <option key={time.time} value={time.time}>
                  {time.displayTime}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-5">
          <button
            onClick={handleFindTime}
            className={`flex h-14 w-full items-center justify-center rounded-lg font-semibold uppercase tracking-wide transition-colors ${
              loading
                ? "bg-line text-muted"
                : "bg-gold text-ink hover:bg-gold-300"
            }`}
            disabled={loading}
          >
            {loading ? (
              <CircularProgress size={24} sx={{ color: "#9AA3B2" }} />
            ) : (
              "Find a time"
            )}
          </button>
        </div>
        {data && data.length ? (
          <div className="mt-8">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
              Select a time
            </h3>
            <div className="mt-3 flex flex-wrap gap-3">
              {data.map((time) => {
                return time.available ? (
                  <Link
                    key={time.time}
                    href={`/reserve/${slug}?date=${date}T${time.time}&partySize=${partySize}`}
                    className="rounded-lg bg-gold px-3 py-2 text-sm font-semibold text-ink transition-colors hover:bg-gold-300"
                  >
                    {convertToDisplayTime(time.time as Time)}
                  </Link>
                ) : (
                  <div
                    key={time.time}
                    className="min-h-[36px] min-w-[80px] rounded-lg border border-line bg-panel2"
                  ></div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ReservationCard;
