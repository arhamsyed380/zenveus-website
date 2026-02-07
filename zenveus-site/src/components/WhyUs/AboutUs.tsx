import React from "react";
import Badge from "../Badge";
import Heading from "../Heading";
import { aboutUsCounts } from "@/data/why-us";
import StatsShow from "../AboutUs/AboutUsHero/StatsShow";
const AboutUs = () => {
  return (
    <div className="h-fit w-full">
      <Badge className="mb-3 lg:mb-5">Why Zenveus</Badge>
      <Heading className="mb-3 lg:mb-5 heading-large">
        The Ultimate Partner for Business Growth That Doesn’t Quit
      </Heading>
      <p className="mb-3 lg:mb-[25px] text-body font-semibold text-gray">
        Bringing bold ideas to life with speed, precision, and passion—so you
        can focus on what you do best.
      </p>
      <p className="mb-4 lg:mb-[25px] text-body-small text-gray">
        At Zenveus, we don’t just talk the talk; we walk the walk. Our team is
        committed to providing practical solutions that actually work for your
        business. We take the time to understand your goals, challenges, and
        dreams, then roll up our sleeves to deliver real, measurable results.
        Whether it’s a new project or enhancing what you already have, we’ve got
        your back every step of the way. With us, you’re not just getting a
        service; you’re gaining a committed ally.
      </p>
      <div className=" flex flex-col w-full gap-8 lg:flex-col lg:gap-12 ">
        {aboutUsCounts.map(({ label, number }, idx) => (
          <StatsShow key={idx} number={number} text={label} isVertical={true} />
          // <li
          //   className="border-b border-white/20 last:border-0 py-3 lg:py-4"
          //   key={idx}
          // >
          //   <div className="w-3/4 lg:w-1/2 flex items-center justify-between">
          //     <Heading className="stats-number">{number}</Heading>
          //     <p className="max-w-14 lg:max-w-24 stats-label font-semibold text-gray">
          //       {label}
          //     </p>
          //   </div>
          // </li>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
