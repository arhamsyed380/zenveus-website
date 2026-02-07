import React from "react";
import Image from "next/image";
import { caseStudies } from "@/data/caseStudy";
import Link from "next/link";
import Section from "../Section";
import { senFont } from "@/app/fonts";
import ArrowLink from "@icons/ArrowLink";
import Downloads from "@icons/Downloads";
import Button from "@/components/Button";

const CasestudyPDFs = () => {
  return (
    <Section
      title="Casestudy PDFs"
      heading="Dig a Little Deeper In Who We Are, Our Expertise And What You Can
              Expect When You Work With Us."
    >
      <ul className="flex mt-[30px] lg:mt-[55px] sm:flex-row flex-col justify-between">
        {caseStudies.map((cStudy) => (
          <li key={cStudy.id} className="lg:w-[591px] lg:h-[608px]">
            <Link href={`/case-studies/${cStudy.id}`}>
              <Image
                src={cStudy.imgSrc}
                width={591}
                height={411}
                alt={cStudy.label}
              />
            </Link>
            <div className="my-6">
              <span className="h-[27px] w-[137px] lg:w-[175px] text-sm lg:text-base flex items-center justify-between text-[#C1C1C5]">
                <Downloads size={20} />
                {cStudy.downloads} Downloads
              </span>
              <span
                className={`${senFont.className} mx-auto h-[34px] text-2xl lg:text-3xl mt-2 my-6 font-bold text-[#FFFFFF]`}
              >
                {cStudy.label}
              </span>
            </div>
            <div className="mb-6 lg:mx-auto w-[196px] text-sm lg:text-base lg:w-[211px] lg:items-center">
              <Link href={cStudy.path}>
                <Button icon={ArrowLink} rotateOnHover>
                  Download PDF
                </Button>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default CasestudyPDFs;
