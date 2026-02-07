import React from "react";
import Heading from "../../Heading";
import Container from "../../Container";
import Badge from "../../Badge";
import StatsShow from "./StatsShow";
const stats = [
  { number: "100+", text: "Projects Completed" },
  { number: "30+", text: "Team Members" },
  { number: "6+", text: "Years of Success" },
];
const AboutUsHero = () => {
  return (
    <Container className="hero-section flex flex-col gap-y-6 pt-14 lg:pt-36">
      <Badge className="hidden lg:block">About Us</Badge>
      <Heading className="mt-4 w-full lg:w-[50%]">
        At Zenveus, People Come First, and Success Follows
      </Heading>
      <p className="text-gray text-sm w-full lg:text-base lg:w-[35%]">
        Let us do all tech-savvy dirty works for you so that you can only do
        what you love and grow. We're a team of experts always be there as a
        partner.
      </p>
      <div className="flex flex-col w-full gap-8 lg:flex-row lg:w-[45%] lg:gap-12 ">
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

export default AboutUsHero;
