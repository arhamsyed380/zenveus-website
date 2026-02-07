import timelineData from "@/data/our-story";
import Badge from "../Badge";
import Container from "../Container";
import Heading from "../Heading";
import Card from "./Card";

const OurStorySection = () => {
  return (
    <Container className="py-14 lg:px-0 px-8">
      <div className="flex flex-col py-12 items-center gap-5 bg-gray-fill rounded-2xl">
        <Badge>Our Journey</Badge>
        <Heading className="lg:text-[40px] text-3xl text-center">
        Started with Curiosity. Scaling with Code.
        </Heading>
        <p className="text-gray text-sm lg:text-base lg:w-[60%] w-[80%] text-center">
        Zenveus was born out of one simple question: “What if we just did things smarter?
        </p>

        <div className="lg:relative lg:gap-0 gap-8 flex w-full items-stretch justify-center flex-col lg:flex-row">
          {timelineData.map((item, index) => (
            <div
              key={item.year}
              className={`lg:-ml-[30px] z-[${index}] lg:flex-shrink-0 first:lg:ml-0 w-full lg:w-auto flex`}
            >
              <Card
                description={item.description}
                imageSrc={item.imageSrc}
                title={item.title}
                year={item.year}
              />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default OurStorySection;
