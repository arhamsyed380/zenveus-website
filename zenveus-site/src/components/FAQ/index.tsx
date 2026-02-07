import Headline from "../Headline";
import QAnswers from "./QAnswers";
import Image from "next/image";
import { senFont } from "@/app/fonts";
import Section from "../Section";

const FAQSection = ({ qAnswers }: { qAnswers: any }) => {
  return (
    <Section title="FAQs" heading="You Have Quetions, We have Answers" className="mt-12">
      <div className="w-full mt lg:w-8/12">
        <div className="lg:max-w-full">
          <QAnswers qAnswers={qAnswers} />
        </div>
      </div>
    </Section>
  );
};

export default FAQSection;
