import BookaCall from "@/components/BookaCall";
import PrivacyPolicyHeroSection from "@/components/Policies";
import { privacyPolicies } from "@/data/policies";

const PrivacyPolicy = () => {
  return (
    <div className="py-10">
      <PrivacyPolicyHeroSection
        heading={"Privacy Policy"}
        secondHeading={
          "At Zenveus, we are committed to protecting the privacy and security of our clients, partners, and visitors. This Privacy Policy outlines how we collect, use, and safeguard your personal information when you interact with our website and services."
        }
        policies={privacyPolicies}
      />
      <BookaCall />
    </div>
  );
};

export default PrivacyPolicy;
