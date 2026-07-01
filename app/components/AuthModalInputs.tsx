import React from "react";

interface Props {
  inputs: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    city: string;
    password: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isSignIn: boolean;
}

const inputClass =
  "w-full rounded-lg border border-line bg-panel2 px-4 py-2.5 text-cream placeholder:capitalize placeholder:text-muted focus:border-gold focus:outline-none";

const AuthModalInputs = ({ inputs, handleInputChange, isSignIn }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      {isSignIn ? null : (
        <div className="flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            className={inputClass}
            placeholder="first name"
            onChange={handleInputChange}
            name="firstName"
            value={inputs.firstName}
          />
          <input
            type="text"
            className={inputClass}
            placeholder="last name"
            onChange={handleInputChange}
            name="lastName"
            value={inputs.lastName}
          />
        </div>
      )}
      <input
        type="email"
        className={inputClass}
        placeholder="your email"
        onChange={handleInputChange}
        name="email"
        value={inputs.email}
      />
      {isSignIn ? null : (
        <div className="flex flex-col gap-4 sm:flex-row">
          <input
            type="tel"
            className={inputClass}
            placeholder="phone"
            onChange={handleInputChange}
            name="phone"
            value={inputs.phone}
          />
          <input
            type="text"
            className={inputClass}
            placeholder="city"
            onChange={handleInputChange}
            name="city"
            value={inputs.city}
          />
        </div>
      )}
      <input
        type="password"
        className={inputClass}
        placeholder="your password"
        onChange={handleInputChange}
        name="password"
        value={inputs.password}
      />
    </div>
  );
};

export default AuthModalInputs;
