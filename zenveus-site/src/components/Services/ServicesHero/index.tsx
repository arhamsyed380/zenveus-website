import React from "react";
import Heading from "../../Heading";
import Container from "../../Container";
import Badge from "../../Badge";
import StatsShow from "./StatsShow";

type Stat = { number: string; text: string };
type Props = {
  badge: string;
  heading: string;
  description: string;
  stats: Stat[];
};

const ServiceHero = ({ badge, heading, description, stats }: Props) => {
  return (
    <Container className="hero-section flex flex-col gap-y-6 pt-14 lg:pt-36">
      <Badge className="hidden lg:block">{badge}</Badge>
      <Heading className="mt-4 w-full lg:w-[64%]">{heading}</Heading>
      <p className="text-gray text-sm w-full lg:text-base lg:w-[50%]">{description}</p>
      <div className="flex flex-col w-full gap-8 lg:flex-row lg:w-[60%] lg:gap-12 ">
        {stats.map((stat, index) => (
          <StatsShow
            key={index}
            number={stat.number}
            text={stat.text}
            isVertical={false}
          />
        ))}
      </div>
    </Container>
  );
};

export default ServiceHero;
