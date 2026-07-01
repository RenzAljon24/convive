import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";
import "react-datepicker/dist/react-datepicker.css";

import { inter, sora } from "./fonts";

export const metadata = {
  title: "Convive — Reserve a table for any occasion",
  description:
    "Discover and book standout restaurants. Find a table for tonight or your next celebration.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-sans bg-ink text-cream">
        <div className="min-h-screen bg-ink">
          <div className="max-w-screen-2xl mx-auto flex min-h-screen flex-col border-x border-line/60">
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
