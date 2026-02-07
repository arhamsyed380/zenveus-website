import React from "react";

const Container = ({
  children,
  className,
}: React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>) => {
  return (
    <div className="px-3">
      <div className={`container mx-auto ${className}`}>{children}</div>
    </div>
  );
};

export default Container;