import React from "react";

const Header = ({ name }: { name: string }) => {
  const renderTitle = () => {
    const nameArray = name.split("-");
    nameArray[nameArray.length - 1] = `(${nameArray[nameArray.length - 1]})`;
    return nameArray.join(" ");
  };
  return (
    <div className="h-44 overflow-hidden border-b border-line sm:h-60 lg:h-80">
      <div className="flex h-full items-center justify-center bg-gradient-to-b from-panel2 to-ink px-5">
        <h1 className="text-center font-display text-3xl font-bold capitalize text-cream sm:text-4xl lg:text-6xl">
          {renderTitle()}
        </h1>
      </div>
    </div>
  );
};

export default Header;
