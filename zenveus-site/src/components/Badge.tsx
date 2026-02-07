import { senFont } from "@/app/fonts";
import React from "react";

const Badge = ({
  className,
  children,
  ...props
}: React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>) => {
  return (
    <div
      className={`badge ${senFont.className} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Badge;
