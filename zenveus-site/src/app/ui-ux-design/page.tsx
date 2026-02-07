
// import VideoSection from "@/components/Services/VideoSection";
import ServiceHero from "@/components/Services/ServicesHero";


import ScrollableTextSection from "@/components/Services/ScrollableTextSection";

import AdvanceYourCareer from "@/components/Services/AdvanceYourCareer";


import RecentProjects from "@/components/Services/RecentProjects";


import Testimonial from "@/components/Services/Testimonials";
import CompanyWorkedWith from "@/components/CompanyWorkedWith";
import HowWeWork from "@/components/HowWeWork";
import FAQSection from "@/components/FAQ";
import { ContactUsFAQs } from "@/data/faq";
import BookaCall from "@/components/BookaCall";
import { ourApproach } from "@/data/ourApproach";
import { uiUxDesignApproach } from "@/data/uiUxDesignApproach";
import { uiUxCareerBenefits } from "@/data/uiUxCareerBenefits";
import { uiUxCareerSectionHeadings } from "@/data/uiUxCareerBenefits";
import { uiUxHero } from "@/data/uiUxHero";


export default function Home() {
  return (
    <div className="py-10">
        <ServiceHero {...uiUxHero} />
        {/* <VideoSection /> */}
        <ScrollableTextSection content={uiUxDesignApproach} />
        <AdvanceYourCareer
          careerBenefits={uiUxCareerBenefits}
          {...uiUxCareerSectionHeadings}
        />
        <RecentProjects />
        <CompanyWorkedWith />
        <HowWeWork />
        <Testimonial />
        <FAQSection qAnswers={ContactUsFAQs} />
        <BookaCall />
    </div>
  );
}

