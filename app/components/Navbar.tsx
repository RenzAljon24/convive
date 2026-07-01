"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";
import AuthModal from "./AuthModal";

const Navbar = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
    router.refresh();
  };

  return (
    <nav className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-ink/85 px-4 py-3 backdrop-blur-md sm:px-6">
      <Link
        href="/"
        className="font-display text-lg font-bold tracking-tight text-cream sm:text-2xl"
      >
        Con<span className="text-gold">vive</span>
      </Link>

      <div className="flex items-center gap-3">
        {isPending ? null : user ? (
          <>
            <Link
              href="/account"
              className="text-sm font-medium text-muted transition-colors hover:text-gold"
            >
              Reservations
            </Link>
            <button
              onClick={handleSignOut}
              className="rounded-full border border-line bg-panel px-4 py-1.5 text-sm font-medium text-cream transition-colors hover:border-gold/60 hover:text-gold"
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <AuthModal isSignIn={true} />
            <AuthModal isSignIn={false} />
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
