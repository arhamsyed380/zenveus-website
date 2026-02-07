import React, { ReactNode } from "react";
import Badge from "./Badge";
import Heading from "./Heading";
import SecondHeading from "./SecondHeading";
import Container from "./Container";
import Image from "next/image";

type SectionProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  title: string;
  heading: string;
  secondHeading?: string;
  children?: ReactNode;
};

const Section = ({
  title = "",
  heading = "",
  secondHeading = "",
  children,
  ...props
}: SectionProps) => {
  return (
    <Container
      {...props}
      className={`${props.className} relative section py-12 ${
        title === "FAQs"
          ? "lg:flex lg:flex-row rounded-[44px] bg-[#2F313D] p-6 lg:p-12 lg:gap-x-16"
          : ""
      }`}
    >
      <div
        className={`flex flex-col ${
          title === "FAQs"
            ? "lg:w-1/3 items-start"
            : title === "Case Study" || heading === "Up To Date With The Latest News And Technology."
            ? "w-full items-start"
            : "lg:w-3/5 lg:justify-self-center justify-center items-center"
        } gap-y-5`}
      >
        <Badge>{title}</Badge>
        <Heading
          className={`title ${title === "FAQs" || title === "Case Study" || heading === "Up To Date With The Latest News And Technology." ? "text-start" : "text-center"}`}
        >
          {heading}
        </Heading>
        {title === "FAQs" ? (
          <Image
            src={"Group 1321314430.png"}
            width={353.92}
            height={361}
            alt="FAQ Group Image"
            className="text-center w-[268px] h-[273.36px] lg:w-[353.92px] lg:h-[361px] pb-6"
          />
        ) : (
          <></>
        )}
        {secondHeading ? (
          <SecondHeading
            className={`description ${
              title === "Case Study"
                ? "text-start w-full"
                : "text-center lg:w-3/4"
            }`}
          >
            {secondHeading}
          </SecondHeading>
        ) : (
          <></>
        )}
      </div>
      {children}
    </Container>
  );
};

export default Section;
