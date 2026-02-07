import Section from "../Section";
import Image from "next/image";
import { senFont, urbanist } from "@/app/fonts";
import { keys, KEYS, CASESTUDIES } from "@/data/caseStudy";

const CaseStudyHeroSection = ({ caseStudy }: { caseStudy: CASESTUDIES }) => {
  return (
    <Section
      title="Case Study"
      heading={caseStudy.label}
      secondHeading={caseStudy.desc}
    >
      <div className="flex mt-[30px] lg:mt-[55px] sm:flex-row flex-col justify-between gap-6">
        <Image
          src={caseStudy.imgSrc}
          width={591}
          height={411}
          alt={caseStudy.label}
        />
        <Image
          src={caseStudy.imgSrc2}
          width={591}
          height={411}
          alt={caseStudy.label}
        />
      </div>
      {Object.keys(caseStudy.details).map((key: any, index) => (
        <div key={index} className="grid grid-cols-4 gap-2 py-10">
          <span
            className={`${senFont.className} font-bold text-white text-sm lg:text-4xl col-span-1`}
          >
            {(keys as any)[key]}:
          </span>
          <div className="col-span-3 space-y-6">
            {" "}
            {/* Add space-y-4 for vertical spacing */}
            {(caseStudy.details as any)[key].title && (
              <span
                className={`${urbanist.className} block w-full font-bold text-white text-sm lg:text-3xl`}
              >
                {(caseStudy.details as any)[key].title}:
              </span>
            )}
            {(caseStudy.details as any)[key].text && (
              <span
                className={`${urbanist.className} block w-full font-normal text-[#C1C1C5] text-sm lg:text-lg`}
              >
                {(caseStudy.details as any)[key].text}
              </span>
            )}
            {(caseStudy.details as any)[key].serviceWeProvide && (
              <div
                className={`${urbanist.className} block w-full font-bold bg-primary p-8 rounded-xl`}
              >
                <span className="text-white w-full opacity-70 text-sm lg:text-2xl">
                  Service We Provide:
                </span>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-2">
                  {(caseStudy.details as any)[key].serviceWeProvide.map(
                    (service: string) => (
                      <span className="text-white text-sm lg:text-lg">
                        {service}
                      </span>
                    )
                  )}
                </div>
              </div>
            )}
            {(caseStudy.details as any)[key].img && (
              <Image
                src={(caseStudy.details as any)[key].img}
                alt={(caseStudy.details as any)[key].title || caseStudy.label}
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: "100%", height: "auto" }}
              />
            )}
            {/* Second set of title, text, and image2 */}
            {(caseStudy.details as any)[key].title2 && (
              <span
                className={`${urbanist.className} block w-full font-bold text-white text-sm lg:text-3xl pt-8`}
              >
                {(caseStudy.details as any)[key].title2}:
              </span>
            )}
            {(caseStudy.details as any)[key].text2 && (
              <span
                className={`${urbanist.className} block w-full font-normal text-[#C1C1C5] text-sm lg:text-lg`}
              >
                {(caseStudy.details as any)[key].text2}
              </span>
            )}
            {(caseStudy.details as any)[key].img2 && (
              <Image
                src={(caseStudy.details as any)[key].img2}
                alt={(caseStudy.details as any)[key].title2 || caseStudy.label}
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: "100%", height: "auto" }}
              />
            )}
            {/* Third set of title, text, and image2 */}
            {(caseStudy.details as any)[key].title3 && (
              <span
                className={`${urbanist.className} block w-full font-bold text-white text-sm lg:text-3xl pt-8`}
              >
                {(caseStudy.details as any)[key].title3}:
              </span>
            )}
            {(caseStudy.details as any)[key].text3 && (
              <span
                className={`${urbanist.className} block w-full font-normal text-[#C1C1C5] text-sm lg:text-lg`}
              >
                {(caseStudy.details as any)[key].text3}
              </span>
            )}
            {(caseStudy.details as any)[key].img3 && (
              <Image
                src={(caseStudy.details as any)[key].img3}
                alt={(caseStudy.details as any)[key].title3 || caseStudy.label}
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: "100%", height: "auto" }}
              />
            )}
            {(keys as any)[key] === keys.cTestimonial && (
              <div className="w-full font-bold bg-[#2F313D] p-8 rounded-xl">
                <div className="flex flex-col lg:flex-row">
                  {/* Avatar Section */}
                  <div className="flex flex-col mb-6 lg:mb-0">
                    <Image
                      src={(caseStudy.details as any)[key].avatar}
                      alt="Avatar"
                      width={190}
                      height={197}
                    />
                    <span
                      className={`${senFont.className} mt-4 text-white text-sm lg:text-xl font-bold`}
                    >
                      {`${(caseStudy.details as any)[key].name}, `}
                    </span>
                    <span
                      className={`${senFont.className} text-white text-sm lg:text-lg font-normal`}
                    >
                      {`${(caseStudy.details as any)[key].role} ${
                        (caseStudy.details as any)[key].company
                      }`}
                    </span>
                  </div>

                  <div className="lg:ml-12 lg:mr-6 mb-2 lg:mb-6">
                    <Image
                      width={47}
                      height={33}
                      src={(caseStudy.details as any)[key].imgContent}
                      alt="Inverted Commas"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="lg:ml-6 flex flex-col">
                    {(() => {
                      const sentences = (caseStudy.details as any)[key].content
                        .split(/(?<=[.!?])/)
                        .map((sentence: string) => sentence.trim())
                        .filter(Boolean);

                      return (
                        <>
                          {sentences[0] && (
                            <p
                              className={`${urbanist.className} text-[#C1C1C5] text-sm font-normal lg:text-lg mb-4`}
                            >
                              {sentences[0]}
                            </p>
                          )}

                          {sentences.slice(1).length > 0 && (
                            <p
                              className={`${urbanist.className} text-[#C1C1C5] text-sm font-normal lg:text-lg`}
                            >
                              {sentences.slice(1).join(" ")}
                            </p>
                          )}
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </Section>
  );
};

export default CaseStudyHeroSection;
