import { Sora, Inter } from "next/font/google";

// Display face — confident geometric sans for headings and the wordmark.
export const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

// Body face — neutral and legible for UI, forms and reviews.
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
