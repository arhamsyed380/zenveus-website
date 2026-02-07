import React from "react";
import Facebook from "../icons/social/Facebook";
import Instagram from "../icons/social/Instagram";
import Mail from "../icons/social/Mail";
import X from "../icons/social/X";
import Link from "next/link";

const SocialLinks = ({
  className = "",
  ...props
}: React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>) => {
  return (
    <div {...props} className={`flex gap-x-4 lg:gap-x-5 ${className}`}>
      <Link
        href="https://facebook.com/zenveus"
        target="_blank"
        className="bg-white text-primary rounded-full w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center"
      >
        <Facebook />
      </Link>
      <Link
        href="https://instagram.com/zenveus.online"
        target="_blank"
        className="bg-white text-primary rounded-full w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center"
      >
        <Instagram />
      </Link>
      <Link
        href="mailto:info@zenveus.com"
        target="_blank"
        className="bg-white text-primary rounded-full w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center"
      >
        <Mail />
      </Link>
      <Link
        href="#"
        className="bg-white text-primary rounded-full w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center"
      >
        <X />
      </Link>
    </div>
  );
};

export default SocialLinks;
