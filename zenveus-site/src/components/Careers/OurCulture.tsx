"use client";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Container from "@/components/Container";
import Heading from "@/components/Heading";
import Arrow from "@/components/icons/Arrow";
import Image from "next/image";

const OurCulture = () => {
  return (
    <Container className="py-16 -mb-36 flex flex-col lg:flex-row gap-20">
      {/* Left Side */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center gap-5">
        <Badge className="text-base font-bold">Company Culture</Badge>
        <Heading className="lg:text-6xl text-[37px] leading-[40px] font-bold">
          Life <span className="font-normal">At</span> Zenveus
        </Heading>
        <p className="lg:text-base text-sm font-normal text-gray">
          At Zenveus, we believe happy employees create happy customers—it’s as
          simple as that. That’s why we’ve built a workplace where care isn’t
          just a value; it’s a way of life. From collaborative teams to a
          culture that puts people first, we’re here to help you prosper, grow,
          and influence. Ready to build something extraordinary? Let’s grow
          together.
        </p>
        <div className="flex items-center gap-x-0 lg:gap-x-8">
          <Button
            className="text-sm gap-x-4 lg:gap-x-5"
            icon={Arrow}
            rotateOnHover
          >
            View Open Roles
          </Button>
          <Button variant="transparent" icon={Arrow}>
            Looking For Internships?
          </Button>
        </div>
      </div>

      {/* Right Side - Image Grid (80vh height) */}
      <div className="w-full lg:w-1/2 min-h-[70vh] grid grid-cols-2 grid-rows-3 gap-0">
        <div className="relative w-full h-full">
          <Image
            src="/images/company-culture/image1.png"
            alt="Team at work"
            layout="fill"
            className="object-cover"
          />
        </div>
        <div className="relative w-full h-full">
          <Image
            src="/images/company-culture/image2.png"
            alt="Team brainstorming"
            layout="fill"
            className="object-cover"
          />
        </div>
        <div className="relative w-full h-full col-span-2">
          <Image
            src="/images/company-culture/image3.png"
            alt="Professional team"
            layout="fill"
            className="object-cover"
          />
        </div>
        <div className="relative w-full h-full">
          <Image
            src="/images/company-culture/image4.png"
            alt="Team celebrating"
            layout="fill"
            className="object-cover"
          />
        </div>
        <div className="relative w-full h-full">
          <Image
            src="/images/company-culture/image5.png"
            alt="Casual meeting"
            layout="fill"
            className="object-cover"
          />
        </div>
      </div>
    </Container>
  );
};

export default OurCulture;
