"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { Alert, CircularProgress } from "@mui/material";
import AuthModalInputs from "./AuthModalInputs";
import { authClient } from "../../lib/auth-client";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "auto",
  outline: "none",
};

export default function AuthModal({ isSignIn }: { isSignIn: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inputs, setInputs] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    password: "",
  });

  const handleOpen = () => {
    setError(null);
    setOpen(true);
  };
  const handleClose = () => setOpen(false);
  const renderContent = (signinContent: string, signupContent: string) =>
    isSignIn ? signinContent : signupContent;

  useEffect(() => {
    if (isSignIn) {
      setDisabled(!(inputs.email && inputs.password));
    } else {
      setDisabled(
        !(
          inputs.firstName &&
          inputs.lastName &&
          inputs.email &&
          inputs.password &&
          inputs.city &&
          inputs.phone
        )
      );
    }
  }, [inputs, isSignIn]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleAuth = async () => {
    setLoading(true);
    setError(null);
    const { error } = isSignIn
      ? await authClient.signIn.email({
          email: inputs.email,
          password: inputs.password,
        })
      : await authClient.signUp.email({
          email: inputs.email,
          password: inputs.password,
          name: `${inputs.firstName} ${inputs.lastName}`.trim(),
          firstName: inputs.firstName,
          lastName: inputs.lastName,
          phone: inputs.phone,
          city: inputs.city,
        });
    setLoading(false);
    if (error) {
      setError(error.message || "Something went wrong. Please try again.");
      return;
    }
    handleClose();
    router.refresh();
  };

  const handleGoogle = async () => {
    setError(null);
    await authClient.signIn.social({ provider: "google", callbackURL: "/" });
  };

  return (
    <div>
      <button
        onClick={handleOpen}
        className={
          isSignIn
            ? "rounded-full border border-line bg-panel px-4 py-1.5 text-sm font-medium text-cream transition-colors hover:border-gold/60 hover:text-gold"
            : "rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-300"
        }
      >
        {renderContent("Sign in", "Sign up")}
      </button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <div className="w-full min-w-[90vw] min-[490px]:min-w-[440px] max-w-[440px] rounded-2xl border border-line bg-panel p-6 text-cream shadow-panel md:p-8">
            {loading ? (
              <div className="flex min-h-[480px] items-center justify-center">
                <CircularProgress sx={{ color: "#E5B567" }} />
              </div>
            ) : (
              <>
                {error && (
                  <Alert
                    severity="error"
                    className="mb-5"
                    sx={{
                      backgroundColor: "rgba(220,38,38,0.12)",
                      color: "#FCA5A5",
                      border: "1px solid rgba(220,38,38,0.3)",
                    }}
                  >
                    {error}
                  </Alert>
                )}

                <p className="text-center text-xs font-semibold uppercase tracking-eyebrow text-gold">
                  {renderContent("Welcome back", "Join Convive")}
                </p>
                <h1 className="mt-2 text-center font-display text-2xl font-bold">
                  {renderContent(
                    "Sign in to your account",
                    "Create your account"
                  )}
                </h1>

                <button
                  onClick={handleGoogle}
                  className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg border border-line bg-panel2 py-2.5 font-medium text-cream transition-colors hover:border-gold/50"
                >
                  <GoogleMark />
                  Continue with Google
                </button>

                <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-eyebrow text-muted">
                  <span className="h-px flex-1 bg-line" />
                  or
                  <span className="h-px flex-1 bg-line" />
                </div>

                <AuthModalInputs
                  inputs={inputs}
                  handleInputChange={handleInputChange}
                  isSignIn={isSignIn}
                />
                <button
                  onClick={handleAuth}
                  disabled={disabled}
                  className="mt-2 w-full rounded-lg bg-gold py-3 font-semibold uppercase tracking-wide text-ink transition-colors hover:bg-gold-300 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
                >
                  {renderContent("Sign in", "Create account")}
                </button>
              </>
            )}
          </div>
        </Box>
      </Modal>
    </div>
  );
}

const GoogleMark = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path
      fill="#FFC107"
      d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8a12 12 0 1 1 7.9-21l5.7-5.7A20 20 0 1 0 24 44a20 20 0 0 0 19.6-23.5z"
    />
    <path
      fill="#FF3D00"
      d="m6.3 14.7 6.6 4.8A12 12 0 0 1 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 0 0 6.3 14.7z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.6 5.1A20 20 0 0 0 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C39 36.3 44 30.8 44 24a20 20 0 0 0-.4-3.5z"
    />
  </svg>
);
