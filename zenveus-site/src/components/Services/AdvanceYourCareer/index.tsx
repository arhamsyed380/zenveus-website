
"use client";
import Section from '../../Section';
import Card from '../../WhyUs/Card';
import Ui from "@/components/icons/UI";
import Ux from "@/components/icons/UX";
import Prototyping from "@/components/icons/prototyping";
import Web from "@/components/icons/web";

const iconMap = {
  ui: Ui,
  ux: Ux,
  prototyping: Prototyping,
  web: Web,
};

export type CareerBenefit = {
  title: string;
  description: string;
  icon: keyof typeof iconMap;
};

type Props = {
  careerBenefits: CareerBenefit[];
  title: string;
  heading: string;
  secondHeading?: string;
};

const AdvanceYourCareer = ({ careerBenefits, title, heading, secondHeading }: Props) => {
  return (
    <div className='py-20'>
      <Section title={title} heading={heading} secondHeading={secondHeading}>
        <div className='grid grid-cols-4 gap-2.5 lg:gap-5 mt-10'>
          {careerBenefits.map((careerBenefit, idx) => {
            const { icon, ...rest } = careerBenefit;
            const Icon = iconMap[icon];
            return (
              <Card
                {...rest}
                Icon={Icon}
                alignment='center'
                shape='circle'
                key={idx}
              />
            );
          })}
        </div>
      </Section>
    </div>
  );
};

export default AdvanceYourCareer;