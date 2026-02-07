import React from "react";
import Container from "../Container";
import Image from "next/image";
import Heading from "../Heading";

const StartYourAdventure = () => {
  return (
    <Container className="py-20 px-10">
      <div className="flex lg:flex-row flex-col lg:justify-between justify-center lg:items-center gap-5">
        <div className=" p-5 flex justify-center items-center ">
          <Image
            src="/images/careers/start-your-adventure.png"
            alt="Start Your Adventure"
            width={525}
            height={435}
            // className="min-w-[354px] min-h-[290px]"
          />
        </div>
        <div className="flex flex-col gap-5 justify-between lg:w-1/2 w-full">
          <Heading className="lg:text-5xl text-3xl">Why Zenveus? Because Work Shouldn’t Feel Like a WiFi Drop</Heading>
          {[
            "From the world's most iconic financial services brands to start-ups, our software helps businesses perform better every day.",
            "Our employee benefits are some of the best in the industry, supporting our people at every life stage. It means we work smarter, happier, and healthier with long weekends, flexible ways of working, and connected team culture.",
            "We think it's pretty amazing, and are sure you will too. If you want to be part of the team that's building the future of financial technology, we'd love to hear from you."
          ].map((text, index) => (
            <p key={index} className="text-gray lg:text-xl text-sm">
              {text}
            </p>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default StartYourAdventure;
