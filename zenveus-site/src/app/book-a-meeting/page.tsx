import React from "react";
import FAQSection from "@/components/FAQ";
import CasestudyPDFs from "@/components/CasestudyPDFs";
import { ContactUsFAQs } from "@/data/faq";
import BookaCall from "@/components/BookaCall";
import BookaMeetingHeroSection from "@/components/BookaMeetingHeroSection";

const BookAMeeting = () => {
  return (
    <div className="py-10">
      <BookaMeetingHeroSection />
      <CasestudyPDFs />
      <FAQSection qAnswers={ContactUsFAQs} />
      <BookaCall />
    </div>
  );
};

export default BookAMeeting;
