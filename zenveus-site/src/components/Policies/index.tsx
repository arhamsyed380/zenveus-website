import Container from "../Container";
import Heading from "../Heading";
import SecondHeading from "../SecondHeading";
import { senFont, urbanist } from "@/app/fonts";

const Policies = ({
  heading,
  secondHeading,
  policies,
}: {
  heading: string;
  secondHeading: string;
  policies: any;
}) => {
  return (
    <Container className={`relative section py-12`}>
      <div
        className={`flex flex-col lg:w-3/5 lg:justify-self-center justify-center items-center gap-y-5`}
      >
        <Heading
          className={`${senFont.className} text-4xl lg:text-6xl font-bold text-white text-center`}
        >
          {heading}
        </Heading>
        <SecondHeading
          className={`${urbanist.className} mt-2 text-sm lg:text-base font-normal text-[#C1C1C5] text-center lg:w-full`}
        >
          {secondHeading}
        </SecondHeading>
      </div>
      {policies.map((section: any, index: number) => (
        <div className="mt-[30px] lg:mt-[55px] space-y-4" key={index}>
          <h3
            className={`${senFont.className} text-xl lg:text-3xl font-bold text-white`}
          >
            {`${index + 1}. ${section.title}`}
          </h3>
          <p
            className={`${urbanist.className} text-sm lg:text-base font-normal text-[#C1C1C5] whitespace-pre-line`}
          >
            {section.text}
          </p>
        </div>
      ))}
    </Container>
  );
};

export default Policies;
