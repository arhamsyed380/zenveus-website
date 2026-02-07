import Link from "next/link";
import ContactForm from "../ContactForm";
import Section from "../Section";
import Button from "@/components/Button";
import Image from "next/image";
import { urbanist } from "@/app/fonts";
import Mail from "../icons/Mail";
import Linkedin from "../icons/Linkedin";

const ContactUsHeroSection = () => {
  return (
    <Section
      title="Contact Form"
      heading="Slide Into Our Inbox"
      secondHeading="Whether it’s a billion-dollar idea or a baby startup, let’s talk. 
No pressure. No fluff. Just real conversations."
    >
      {/* Contact Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 mt-[30px] lg:mt-[55px] gap-4">
        <div className="bg-[#2F313D] pl-6 pr-6 pt-12 pb-12 rounded-2xl lg:col-span-1">
          <div className="flex items-center justify-center">
            {/* Image on the left */}{" "}
            <div className="space-y-4">
              <Image
                src="zenveus_icon.png" // Replace with your image URL
                alt="Sir Ehti Profile"
                width={74}
                height={74}
                className="rounded-full"
              />

              {/* Title */}
              <h3
                className={`${urbanist.className} text-2xl font-bold text-[#C1C1C5] w-[320px]`}
              >
                Hey, there! 👋We’d love to hear from you
              </h3>

              {/* Description */}
              <p className="text-lg text-[#C1C1C5] mt-2 font-normal w-[320px]">
                You can talk to us directly (no forms, no gatekeepers). Got an
                idea, a challenge, or just want to vibe about building cool
                stuff? We’re all ears.
              </p>

              <div className="flex flex-col gap-4">
                <Link href={`mailto:${process.env.EMAIL}`}>
                  <Button
                    className="w-full justify-between"
                    variant="outlined"
                    icon={Mail}
                  >
                    Email Ehti Directly
                  </Button>
                </Link>
                <Link href={`${process.env.LINKEDIN}`}>
                  <Button
                    className="bg-[#0076B2] w-full justify-between"
                    icon={Linkedin}
                  >
                    Contact us on LinkedIn
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
};

export default ContactUsHeroSection;
