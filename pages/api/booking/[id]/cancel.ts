import { NextApiRequest, NextApiResponse } from "next";
import { fromNodeHeaders } from "better-auth/node";
import prisma from "../../../../lib/prisma";
import { auth } from "../../../../lib/auth";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ errorMessage: "Method not allowed" });
  }

  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  if (!session?.user) {
    return res.status(401).json({ errorMessage: "You must be signed in" });
  }

  const id = parseInt(req.query.id as string, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ errorMessage: "Invalid booking" });
  }

  const booking = await prisma.booking.findUnique({ where: { id } });
  if (!booking || booking.user_id !== session.user.id) {
    return res.status(404).json({ errorMessage: "Booking not found" });
  }

  await prisma.bookingsOnTables.deleteMany({ where: { booking_id: id } });
  await prisma.booking.delete({ where: { id } });

  return res.status(200).json({ ok: true });
}
