import { urbanist } from "@/app/fonts";
import React from "react";

const SecondHeading = ({
  children,
  className = "",
  ...props
}: React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLHeadingElement>,
  HTMLHeadingElement
>) => {
  return (
    <span
      {...props}
      className={`heading-primary ${urbanist.className} ${className}`}
    >
      {children}
      {/* Looking for a team that delivers real results? Let’s make your
            vision a reality. Book a time with us now, and let’s start building
            your success together. */}
    </span>
    // <h2
    //   {...props}
    //   className={`heading-primary ${senFont.className} ${className}`}
    // >
    //   {children}
    // </h2>
  );
};

export default SecondHeading;
