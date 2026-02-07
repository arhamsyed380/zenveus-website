import Achievements from "./Achievements";
import AboutUs from "./AboutUs";

const WhyUs = () => {
  return (
    <div className="why-us mt-24 container mx-auto max-lg:px-4 flex flex-col lg:flex-row lg:gap-x-8 xl:gap-x-12">
      <AboutUs />
      <Achievements />
    </div>
  );
};

export default WhyUs;
