import React from "react";
import Meeting from "@/components/Meeting";
import Section from "../Section";
import { senFont } from "@/app/fonts";
import { bookingSteps } from "@/data";
import SecondHeading from "../SecondHeading";
import Heading from "../Heading";

export const BookaMeetingHeroSection = () => {
  return (
    <Section
      title="Book a meeting"
      heading="Get your free 30-minute strategy"
      secondHeading="If you're a founder or decision-maker ready to stop guessing and start building smart, book your 30-minute session. We’ll talk strategy, tech, and how to turn your vision into a real product that scales."
    >
      {/* <div className="flex mt-[30px] lg:mt-[55px] rounded-full bg-[#2F313D] items-center pt-4 pb-4 pl-8 pr-8">
        {bookingSteps.map((step, index) => (
          <React.Fragment key={index}>
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full ${
                index === 0 ? "" : "hidden md:flex"
              } bg-[#99A3B9] text-white ${senFont.className}`}
            >
              <span>{index + 1}</span>
            </div>
            <span
              className={`ml-2 ${
                index === 0 ? "" : "hidden md:flex"
              } text-[#99A3B9] rounded-full ${senFont.className}`}
            >
              {step}
            </span>
            {index < bookingSteps.length - 1 && (
              <div
                className={`flex-grow border-t border-[#99A3B9] mx-4 ${
                  index !== 0 ? "hidden md:flex" : ""
                }`}
              ></div>
            )}
          </React.Fragment>
        ))}
      </div> */}
      <div className="flex flex-col mt-[30px] lg:mt-[55px] lg:flex-row gap-6">
        <div
          className={
            "bg-[#2F313D] rounded-2xl lg:w-full order-first lg:order-none"
          }
        >
          <Meeting />
        </div>
      </div>
    </Section>
  );
};

export default BookaMeetingHeroSection;
