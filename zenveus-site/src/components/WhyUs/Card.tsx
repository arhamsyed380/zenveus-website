import Heading from "../Heading";
import { Icon } from "../icons";
import Paint from "../icons/Paint";

interface CardProps {
  title: string;
  description: string;
  Icon?: Icon;
  alignment?: "left" | "right" | "center";
  shape?: "circle" | "rectangle";
}

const Card = ({
  title,
  description,
  Icon = Paint,
  alignment = "left",
  shape = "rectangle",
}: CardProps) => {
  return (
    <div
      className={`card group transition-all duration-300 flex flex-col ${
        alignment === "right"
          ? "items-end justify-end"
          : alignment === "center"
          ? "items-center justify-center"
          : ""
      }`}
    >
      <div
        className={`h-10 mb-1.5 ${
          shape === "circle" ? "rounded-full" : "rounded-lg lg:rounded-2xl"
        } lg:mb-4 lg:w-16 lg:h-16 bg-background group-hover:bg-white place-items-center content-center w-10 `}
      >
        <Icon
          size={22}
          className="lg:w-8 lg:h-8 lg:min-w-8 text-primary "
        />
      </div>
      <Heading className="card-title mb-1.5 lg:mb-2">{title}</Heading>
      <p className="card-description group-hover:text-white">{description}</p>
    </div>
  );
};

export default Card;