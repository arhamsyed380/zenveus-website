"use client";
import Link from "next/link";
import { senFont, urbanist } from "@/app/fonts";
import useWindowSize from "./useWindowSize";
import EmailIcon from "@/components/icons/Email";
import PhoneIcon from "@/components/icons/Phone";
import LocationIcon from "@/components/icons/Location";

const ContactItem = ({
  icon = <LocationIcon />,
  title,
  description,
  linkText,
  href,
  target = "_blank",
}: {
  icon?: any;
  title: string;
  description: string;
  linkText: string;
  href: string;
  target?: string;
}) => {
  const { width } = useWindowSize(); // Get window width from the custom hook

  // Dynamically set size based on screen width
  const iconSize = width < 768 ? 40 : 60;
  return (
    <div
      className={`flex flex-col ${
        title === "Location" ? "w-full mt-6" : "w-[50%]"
      } lg:w-full`}
    >
      <div className="flex items-center space-x-4">
        {title === "Email" ? (
          <EmailIcon size={iconSize} />
        ) : title === "Phone" ? (
          <PhoneIcon size={iconSize} />
        ) : title === "Location" ? (
          <LocationIcon size={iconSize} />
        ) : (
          icon
        )}
        <span
          className={`${senFont.className} font-bold text-base lg:text-2xl text-white`}
        >
          {title}
        </span>
      </div>
      <span className="text-[#C1C1C5] text-sm lg:text-lg mt-4 mb-2 font-semibold">
        {description}
      </span>
      <Link
        href={href}
        target={target}
        className={`${urbanist.className} text-primary underline text-lg lg:text-xl font-bold`}
      >
        {linkText}
      </Link>
    </div>
  );
};

export default ContactItem;
