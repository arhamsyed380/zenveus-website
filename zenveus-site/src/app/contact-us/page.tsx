import React from "react";
import FAQSection from "@/components/FAQ";
import ContactUsHeroSection from "@/components/ContactUsHeroSection";
import ClientTestimonials from "@/components/ClientTestimonials";
import { ContactUsFAQs } from "@/data/faq";
import BookaCall from "@/components/BookaCall";

const ContactUs = () => {
  return (
    <div className="py-10">
      <ContactUsHeroSection />
      <ClientTestimonials onlyReview={true} />
      <FAQSection qAnswers={ContactUsFAQs} />
      <BookaCall />
    </div>
  );
};

export default ContactUs;
