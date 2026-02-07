import Headline from "../Headline";
import QAnswers from "./QAnswers";
import Image from "next/image";
import { senFont } from "@/app/fonts";
import Section from "../Section";

const FAQAccordianSection = ({ qAnswers }: { qAnswers: any }) => {
  return (
    <Section title="Faqs" heading="You Have Quetions, We have Answers">
      <div className="w-full ">
        <div className="lg:max-w-full  mt-12 ">
          <QAnswers qAnswers={qAnswers} />
        </div>
      </div>
    </Section>
  );
};

export default FAQAccordianSection;
