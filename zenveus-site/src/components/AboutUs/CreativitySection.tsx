import React from "react";
import Container from "../Container";
import Heading from "../Heading";
import Image from "next/image";

const CreativitySection = () => {
  return (
    <Container className="py-14  px-8 lg:px-0 flex flex-col md:flex-row items-start justify-between gap-11">
      <div className="w-full md:w-1/2 flex flex-col gap-4 mt-8">
        <Heading className="capitalize leading-[120%] text-[32px] md:text-[40px]">
          We mix creativity, strategy & passion to achieve your goals
        </Heading>
        <div className="text-base md:text-lg text-gray  flex flex-col gap-6 md:gap-8">
          <p>
            Let’s be honest. You don’t just need another team who churns out
            websites or apps like clockwork. What you need is a partner. A squad
            of strategists, creators, and doers who eat, sleep, and breathe your
            vision. That’s us—Zenveus.
          </p>
          <p>
            We don’t do boring. Nope. Not here. We mix creativity, strategy, and
            just the right dash of passion to whip up something extraordinary.
          </p>
          <p>
            Here’s the thing. Every project, no matter how big or small, it is?.
            We nurture it, work hard and smartly on it, and put our whole hearts
            into it because your success is our success.
          </p>
          <p>
            When you are working with us you are not just working with dedicated
            team __ you are collaborating with problem solvers who: ✨ Turn
            challenges into stepping stones.✨ And make the complicated look
            oh-so-simple.
          </p>
        </div>
      </div>

      <div className="w-full md:w-1/2">
        <Image
          src="/images/about-us/creativity.png"
          alt="Creativity concept with orange paper and icons"
          width={592}
          height={582}
          className="w-full h-auto"
        />
      </div>
    </Container>
  );
};

export default CreativitySection;
