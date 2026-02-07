import React from "react";
import CareersAtZenveus from "@/components/Careers/CareersAtZenveus";
import StartYourAdventure from "@/components/Careers/StartYourAdventure";
import CurrentPositions from "@/components/Careers/CurrentPositions";
import CareerBenefits from "@/components/Careers/CareerBenefits";
import OurCulture from "@/components/Careers/OurCulture";
import OurHiringProcess from "@/components/career/OurHiringProcess";

const CareersPage = () => {
  return (
    <>
      <CareersAtZenveus />
      <StartYourAdventure />
      <CareerBenefits />
      <OurCulture />
      <OurHiringProcess />
      <CurrentPositions />
    </>
  );
};

export default CareersPage;
