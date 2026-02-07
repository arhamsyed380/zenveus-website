import Section from "@/components/Section";
import Card from "./Card";
import { currentlyOpenPositions } from "@/data/currently-open-positions";

const CurrentPositions = () => {
  return (
    <div className="py-12 -mt-36 gap-16 lg:px-28 px-8">
      <Section heading="Open Roles at Zenveus" title="Jobs Available">
        <p className="text-gray text-base text-center pt-4">
          If nothing’s listed right now, don’t sweat it. We’re always on the
          lookout for sharp minds and good energy. Drop us a line at {""}
          <span className="text-gray font-bold">career@zenveus.com</span> — we’d
          love to hear from you.
        </p>
      </Section>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {currentlyOpenPositions.map((position, index) => (
          <Card key={index} {...position} />
        ))}
      </div>
    </div>
  );
};

export default CurrentPositions;
