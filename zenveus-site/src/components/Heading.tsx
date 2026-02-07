import { senFont } from "@/app/fonts";
import React from "react";

const Heading = ({
  children,
  className = "",
  ...props
}: React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLHeadingElement>,
  HTMLHeadingElement
>) => {
  return (
    <h2
      {...props}
      className={`heading-primary ${senFont.className} ${className}`}
    >
      {children}
    </h2>
  );
};

export default Heading;
