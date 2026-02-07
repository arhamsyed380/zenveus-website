"use client";
import Button from "@/components/Button";
import Heading from "@/components/Heading";
import Facebook from "@/components/icons/social/Facebook";
import Instagram from "@/components/icons/social/Instagram";
import Linkedin from "@/components/icons/social/Linkedin";
import Image from "next/image";
import React, { useState } from "react";

const primaryColor = "#eb393c";

const Card = ({
  name,
  position,
  imageSrc,
  linkedin,
  facebook,
  instagram,
  description,
}: {
  name: string;
  position: string;
  imageSrc: string;
  linkedin: string;
  facebook: string;
  instagram: string;
  description: string;
}) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group transition-all duration-300 hover:bg-primary bg-primary-gray rounded-3xl min-h-[514px] max-w-[388px] flex flex-col items-center justify-center p-5"
    >
      <Image
        src={imageSrc}
        alt={name}
        width={180}
        height={180}
        className="rounded-full mb-6"
      />
      <Heading className="mb-3">{name}</Heading>
      <p className="text-base mb-5 font-semibold">{position}</p>
      <p className="text-base text-gray   group-hover:text-white text-center ">
        {description}
      </p>
      {/* <div className="flex flex-row items-center justify-center gap-5 ">
        <Button className="rounded-lg w-16 group-hover:bg-white">
          <Facebook color={`${isHovered ? "black" : "white"}`} />
        </Button>
        <Button className="rounded-lg w-16 group-hover:bg-white ">
          <Linkedin color={`${isHovered ? primaryColor : "white"}`} />
        </Button>
        <Button className="rounded-lg w-16 group-hover:bg-white">
          <Instagram color={`${isHovered ? "black" : "white"}`} />
        </Button>
      </div> */}
    </div>
  );
};

export default Card;
