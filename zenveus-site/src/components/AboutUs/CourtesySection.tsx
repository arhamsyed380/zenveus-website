import { clientsCourtesy } from "@/data/clients-courtesy";
import Image from "next/image";
import Container from "../Container";
import Heading from "../Heading";

const CourtesySection = () => {
  return (
    <Container className="flex mt-24  flex-col gap-y-4 bg-primary-gray p-12 rounded-[44px] ">
      <Heading className="text-white !text-4xl font-bold">
        Earned courtesy of our clients
      </Heading>
      <p className="text-gray text-sm lg:text-lg lg:w-[55%] ">
        Brand strategy ensures consistent, trust-building interactions across
        all touchpoints and adapts as your brand evolves.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 ">
        {clientsCourtesy.map(({ alt, src, width, height }) => (
          <div className="bg-secondary-gray col-span-1 w-full h-24 flex justify-center items-center rounded-xl">
            <Image
              src={src}
              alt={alt}
              width={width}
             
              height={height}
            />
          </div>
        ))}
      </div>
    </Container>
  );
};

export default CourtesySection;
