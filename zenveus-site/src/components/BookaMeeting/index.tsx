import Meeting from "@/components/Meeting";
import ContactItem from "@/components/ContactItem";
import Section from "../Section";

export const BookaMeetingSection = () => {
  return (
    <Section
      title="Book a meeting"
      heading="Your Perfect Digital Partner Awaits"
      secondHeading="Looking for a team that delivers real results? Let’s make your vision a reality. Book a time with us now, and let’s start building your success together."
    >
      <div className="flex flex-col mt-[30px] lg:mt-[55px] lg:flex-row gap-6">
        <div className="bg-[#2F313D] pl-6 pr-6 pt-8 pb-8 lg:pl-8 lg:pr-8 lg:pt-16 lg:pb-12 rounded-2xl lg:w-1/3">
          <div className="flex flex-wrap lg:space-y-14">
            <ContactItem
              title="Email"
              description="Hate contact forms?"
              linkText="info@zenveus.com"
              href="mailto:info@zenveus.com"
            />
            <ContactItem
              title="Phone"
              description="Hate contact forms?"
              linkText="+92 341 0998962"
              href="tel:+923410998962"
            />
            <ContactItem
              title="Location"
              description="Office #2, 2-C, Street 1, DHA Phase 7 Ext., 7500, Karachi, Pakistan"
              linkText="View on Google Map"
              href="https://maps.app.goo.gl/5ScLu3XQwVzG73py8"
            />
          </div>
        </div>
        <div className="bg-[#2F313D] rounded-2xl lg:w-2/3 order-first lg:order-none">
          <Meeting />
        </div>
      </div>
    </Section>
  );
};

export default BookaMeetingSection;
