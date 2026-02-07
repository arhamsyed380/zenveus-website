"use client";
import {
  companiesWorkedWith,
  sliderSettings,
} from "@/data/companies-worked-with";
import Slider from "react-slick";
import Container from "../Container";
import Heading from "../Heading";
import { CompanyLogo } from "./CompanyLogo";

const CompanyWorkedWith = () => {
  return (
    <Container className="companies-worked-with mt-20 lg:mt-20 px-6 py-10 bg-primary-gray">
      <Heading className="title text-center">
      Some amazing brands we’ve partnered with
      </Heading>

      <Slider {...sliderSettings}>
        {companiesWorkedWith.map(({ alt, src }, idx) => (
          <CompanyLogo key={idx} alt={alt} src={src} />
        ))}
      </Slider>
      <Slider
        {...sliderSettings}
        rtl
        className={`lg:!hidden mt-5 ${sliderSettings.className}`}
      >
        {companiesWorkedWith.reverse().map(({ alt, src }, idx) => (
          <CompanyLogo key={idx} alt={alt} src={src} />
        ))}
      </Slider>
    </Container>
  );
};

export default CompanyWorkedWith;
