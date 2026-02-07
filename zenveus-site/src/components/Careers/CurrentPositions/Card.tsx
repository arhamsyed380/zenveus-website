import Button from "@/components/Button";
import Heading from "@/components/Heading";
import ArrowLink from "@/components/icons/ArrowLink";
import Clock from "@/components/icons/Clock";
import LocationOutlined from "@/components/icons/LocationOutlined";
import Image from "next/image";
import Link from "next/link";
import Pill from "./Pill";

interface CardProps {
  title: string;
  type: string;
  location: string;
  applyLink: string;
  buttonText: string;
  imageSrc: string;
}

const Card = ({
  title,
  type,
  location,
  applyLink,
  buttonText,
  imageSrc,
}: CardProps) => {
  return (
    <div className="bg-gray-fill rounded-3xl p-7 lg:gap-7 gap-5 flex flex-col">
      <div className="flex items-center gap-4">
        <Image src={imageSrc} alt={title} width={75} height={75} />
        <Heading className="text-white ">{title}</Heading>
      </div>
      <div className="flex items-center gap-4">
        <Pill text={type} Icon={Clock} />
        <Pill text={location} Icon={LocationOutlined} />
      </div>
      <Link href={applyLink} className="w-full">
        <Button icon={ArrowLink} rotateOnHover  className="w-full">
          {buttonText}
        </Button>
      </Link>
    </div>
  );
};

export default Card;
