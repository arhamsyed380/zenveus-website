import Image from "next/image";
import React from "react";
import Heading from "../Heading";

interface CardProps {
  year?: string;
  title: string;
  description: string;
  imageSrc: string;
}

const Card: React.FC<CardProps> = ({
  year = "2024",
  title,
  description,
  imageSrc,
}) => {
  return (
    <div className="h-full flex flex-col justify-start cursor-default w-full lg:max-w-[180px] xl:max-w-[220px] 2xl:max-w-[250px] lg:p-0 lg:px-0 px-4 drop-shadow-card group hover:rotate-[-5deg] transition-all duration-300 hover:translate-y-[-35px]">
      {/* Year Label */}
      <div className="bg-primary-gray group-hover:bg-primary transition-all duration-300 group-hover:text-white rounded-2xl rounded-b-none w-1/3 text-center pt-2 text-primary font-extrabold">
        <p>{year}</p>
      </div>

      {/* Card Content */}
      <div className="bg-primary-gray transition-all duration-300 group-hover:bg-primary rounded-3xl rounded-tl-none flex flex-col flex-grow items-start p-2">
        <Image
          src={imageSrc}
          alt={title}
          width={200}
          height={200}
          className="w-full mb-5 object-cover rounded-lg"
        />
        <div className="p-2 flex flex-col justify-between flex-grow w-full">
          <Heading className="text-base mb-2">{title}</Heading>
          <p className="text-sm text-gray">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
