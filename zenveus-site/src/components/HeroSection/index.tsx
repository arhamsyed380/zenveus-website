import React from "react";
import Container from "../Container";
import Heading from "../Heading";
import Button from "../Button";
import ArrowLink from "../icons/ArrowLink";
import HeroStats from "./HeroStats";
import Link from "next/link";

const HeroSection = () => {
  return (
    <Container className="hero-section items-center flex py-12 justify-between flex-col lg:flex-row gap-9">
      <div className="flex flex-col gap-y-5 lg:gap-y-11">
        <div>
          <Heading className="mb-2.5 lg:mb-4 capitalize">
            Growth Sauce <span className="font-normal">For Hungry</span>{" "}
            Startups!!
          </Heading>
          <p className="text-gray text-sm lg:text-base">
            Why settle for average when you could have a brand that actually
            gets noticed? We turn brands into experiences that keep customers
            coming back for more and gets them to yell "Take My Money"
          </p>
        </div>

        <div className="flex items-center gap-x-4 lg:gap-x-8">
          <Link href="/contact-us">
          <Button
            className="text-sm lg:text-base gap-x-4 lg:gap-x-5"
            icon={ArrowLink}
            rotateOnHover
          >
            Book a Meeting
          </Button>
          </Link>
          <Link href="/web-app-development">
          <Button
            className="text-sm lg:text-base"
            variant="transparent"
            icon={ArrowLink}
            rotateOnHover
          >
            View Services
          </Button>
          </Link>
        </div>

        <div className="mt-1 flex flex-col lg:flex-row gap-y-7 gap-x-7">
          <Heading className="text-[#8D8F95] font-bold !text-base lg:!text-lg">
            Trusted By Founders Incubators:
          </Heading>
          <div className="flex flex-wrap gap-y-2 items-center gap-x-9">
            <img src="/images/hero-section/incubators-1.png" alt="img1" />
            <img src="/images/hero-section/incubators-2.png" alt="img2" />
            <img src="/images/hero-section/incubators-3.png" alt="img3" />
          </div>
        </div>
      </div>
      <HeroStats />
    </Container>
  );
};

export default HeroSection;
