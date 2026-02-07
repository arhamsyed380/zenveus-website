import { achievements } from "@/data/why-us";
import React from "react";
import Card from "./Card";

const Achievements = () => {
  return (
    <div className="w-full grid grid-cols-2 gap-2.5 lg:gap-5">
      {achievements.map((achievement, idx) => (
        <Card {...achievement} key={idx} />
      ))}
    </div>
  );
};

export default Achievements;
