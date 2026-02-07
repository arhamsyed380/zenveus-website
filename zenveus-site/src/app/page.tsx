import CompanyWorkedWith from "@/components/CompanyWorkedWith";
import WhyUs from "@/components/WhyUs";
import ClientTestimonials from "@/components/ClientTestimonials";
import HowWeWork from "@/components/HowWeWork";
import OurServices from "@/components/OurServices";
import OurApproach from "@/components/OurApproach";

import HeroSection from "@/components/HeroSection";

import Image from "next/image";
import BookaMeetingSection from "@/components/BookaMeeting";
import BlogSection from "@/components/Blog";
import FAQSection from "@/components/FAQ";
import BookaCall from "@/components/BookaCall";
import { ContactUsFAQs } from "@/data/faq";

//

export default function Home() {
  return (
    <div className="py-10">

      

      <HeroSection />
      <OurApproach />
      <OurServices />

      <ClientTestimonials />
      <CompanyWorkedWith />
      <WhyUs />
      <HowWeWork />
      <BookaMeetingSection />
      {/* <BlogSection /> */}
      <FAQSection qAnswers={ContactUsFAQs} />
      <BookaCall />
    </div>
  );
}
