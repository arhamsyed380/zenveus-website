import BookaCall from "@/components/BookaCall";
import TocHeroSection from "@/components/Policies";
import { termsAndConditions } from "@/data/policies";

const Toc = () => {
  return (
    <div className="py-10">
      <TocHeroSection
        heading={"Terms and Conditions"}
        secondHeading={
          "Welcome to Zenveus. We're dedicated to providing you with exceptional digital services, tailored to elevate your brand in the digital world. Our Terms and Conditions outline the guidelines and legal agreements for using our website and services. By accessing SNTCT’s website and utilizing our services, you agree to be bound by these terms, ensuring a transparent and trustworthy partnership. Please read them carefully."
        }
        policies={termsAndConditions}
      />
      <BookaCall />
    </div>
  );
};

export default Toc;
