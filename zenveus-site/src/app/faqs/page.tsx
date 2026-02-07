import BookaCall from "@/components/BookaCall";
import { ContactUsFAQs } from "@/data/faq";
import FAQAccordianSection from "@/components/FaqAccordian";

const Faqs = () => {
  return (
    <div className="py-10">
      <FAQAccordianSection qAnswers={ContactUsFAQs} />
      <BookaCall />
    </div>
  );
};

export default Faqs;