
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
import { devopsCloudHero } from "@/data/devopsCloudHero";
import { devopsCloudServicesApproach } from "@/data/devopsCloudServicesApproach";
import { devopsCloudCareerBenefits, devopsCloudCareerSectionHeadings } from "@/data/devopsCloudCareerBenefits";


export default function Home() {
  return (
    <div className="py-10">
        <ServiceHero  {...devopsCloudHero}/>
        {/* <VideoSection /> */}
        <ScrollableTextSection content={devopsCloudServicesApproach} />
        <AdvanceYourCareer
          careerBenefits={devopsCloudCareerBenefits}
          {...devopsCloudCareerSectionHeadings}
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

