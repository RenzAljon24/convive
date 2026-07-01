"use client";

import { CircularProgress } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import useReservation from "../../../../hooks/useReservation";
import { BookingContext } from "../../../context/bookingContext";
import { authClient } from "../../../../lib/auth-client";

const Form = ({
  slug,
  date: reservationDate,
  partySize,
}: {
  slug: string;
  date: string;
  partySize: string;
}) => {
  const { error, loading, createReservation } = useReservation();
  const { data: session } = authClient.useSession();
  const [date, time] = reservationDate.split("T");
  const { didBook, setDidBook } = useContext(BookingContext);
  // const [didBook, setDidBook] = useState(false);
  const [inputs, setInputs] = useState({
    bookerEmail: "",
    bookerPhone: "",
    bookerFirstName: "",
    bookerLastName: "",
    bookerOccasion: "",
    bookerRequest: "",
  });
  const [disabled, setDisabled] = useState(true);

  // Prefill from the signed-in user's profile, without clobbering edits.
  useEffect(() => {
    const user = session?.user as
      | { firstName?: string; lastName?: string; email?: string; phone?: string; name?: string }
      | undefined;
    if (!user) return;
    setInputs((prev) => ({
      ...prev,
      bookerFirstName:
        prev.bookerFirstName || user.firstName || user.name?.split(" ")[0] || "",
      bookerLastName:
        prev.bookerLastName ||
        user.lastName ||
        user.name?.split(" ").slice(1).join(" ") ||
        "",
      bookerEmail: prev.bookerEmail || user.email || "",
      bookerPhone: prev.bookerPhone || user.phone || "",
    }));
  }, [session]);
  useEffect(() => {
    if (
      inputs.bookerEmail &&
      inputs.bookerPhone &&
      inputs.bookerFirstName &&
      inputs.bookerLastName
    ) {
      return setDisabled(false);
    }
    setDisabled(true);
  }, [inputs]);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs({
      ...inputs,
      [e.target.name]: e.target.value,
    });
  };
  const handleClick = async () => {
    const booking = await createReservation({
      slug,
      partySize,
      time,
      date,
      bookerFirstName: inputs.bookerFirstName,
      bookerLastName: inputs.bookerLastName,
      bookerEmail: inputs.bookerEmail,
      bookerOccasion: inputs.bookerOccasion,
      bookerPhone: inputs.bookerPhone,
      bookerRequest: inputs.bookerRequest,
      setDidBook,
    });
  };

  return (
    <div className="mt-10 flex flex-col justify-between w-full">
      {didBook ? (
        <div className="rounded-xl border border-gold/30 bg-gold/5 p-6 text-center">
          <h2 className="font-display text-xl font-bold text-cream md:text-3xl">
            Your table has been booked!
          </h2>
          <p className="mt-2 text-muted">
            We&apos;ve confirmed your reservation. Enjoy your meal.
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-col md:flex-row md:gap-4">
            <input
              type="text"
              className="mb-4 w-full rounded-lg border border-line bg-panel2 p-3 text-cream placeholder:text-muted focus:border-gold focus:outline-none"
              placeholder="First name"
              name="bookerFirstName"
              value={inputs.bookerFirstName}
              onChange={handleInputChange}
            />
            <input
              type="text"
              className="mb-4 w-full rounded-lg border border-line bg-panel2 p-3 text-cream placeholder:text-muted focus:border-gold focus:outline-none"
              placeholder="Last name"
              name="bookerLastName"
              value={inputs.bookerLastName}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex flex-col md:flex-row md:gap-4">
            <input
              type="text"
              className="mb-4 w-full rounded-lg border border-line bg-panel2 p-3 text-cream placeholder:text-muted focus:border-gold focus:outline-none"
              placeholder="Phone number"
              name="bookerPhone"
              value={inputs.bookerPhone}
              onChange={handleInputChange}
            />
            <input
              type="text"
              className="mb-4 w-full rounded-lg border border-line bg-panel2 p-3 text-cream placeholder:text-muted focus:border-gold focus:outline-none"
              placeholder="Email"
              name="bookerEmail"
              value={inputs.bookerEmail}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex flex-col md:flex-row md:gap-4">
            <input
              type="text"
              className="mb-4 w-full rounded-lg border border-line bg-panel2 p-3 text-cream placeholder:text-muted focus:border-gold focus:outline-none"
              placeholder="Occasion (optional)"
              name="bookerOccasion"
              value={inputs.bookerOccasion}
              onChange={handleInputChange}
            />
            <input
              type="text"
              className="mb-4 w-full rounded-lg border border-line bg-panel2 p-3 text-cream placeholder:text-muted focus:border-gold focus:outline-none"
              placeholder="Requests (optional)"
              name="bookerRequest"
              value={inputs.bookerRequest}
              onChange={handleInputChange}
            />
          </div>
          {error && (
            <p className="mb-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
              {error}
            </p>
          )}
          <button
            onClick={handleClick}
            disabled={disabled || loading}
            className="flex h-12 w-full items-center justify-center rounded-lg bg-gold font-semibold uppercase tracking-wide text-ink transition-colors hover:bg-gold-300 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
          >
            {loading ? (
              <CircularProgress size={22} sx={{ color: "#9AA3B2" }} />
            ) : (
              "Complete reservation"
            )}
          </button>
          <p className="mt-4 text-sm text-muted">
            By clicking “Complete reservation” you agree to the Convive Terms
            of Use and Privacy Policy. Standard text message rates may apply.
            You may opt out of receiving text messages at any time.
          </p>
        </>
      )}
    </div>
  );
};

export default Form;
