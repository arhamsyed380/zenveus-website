import Link from "next/link";
import Button from "../Button";
import Container from "../Container";
import OrbitingImages from "../OrbitingImages";
import { senFont, urbanist } from "@/app/fonts";
import ArrowLink from "@/components/icons/ArrowLink";

const BookaCall = () => {
  return (
    <section>
      <Container className="relative section py-12">
        <div className="relative h-[200px] md:h-[650px] overflow-hidden flex items-end justify-center">
          {/* Orbiting Images (Takes Full Space) */}
          <div className="relative w-full h-full">
            <OrbitingImages />
          </div>

          {/* Centered Content for Large Screen (hidden on small screens) */}
          <div className="absolute flex-col justify-center items-center w-[50%] max-w-[500px] h-auto text-center p-4 rounded-lg shadow-lg hidden lg:block">
            <h1
              className={`${senFont.className} font-bold text-2xl md:text-5xl text-white`}
            >
              No more ‘thinking’—{" "}
              <span className="text-[43px]">just click it.</span>
            </h1>
            <span
              className={`${urbanist.className} mt-2 text-lg md:text-lg font-semibold text-[#C1C1C5]`}
            >
             Your next big move starts here—click and let’s make it real.
            </span>
          </div>
        </div>

        {/* Centered Content for Small Screen (hidden on large screens) */}
        <div className="relative flex flex-col justify-center items-center w-full max-w-[500px] h-auto text-center p-4 rounded-lg shadow-lg lg:hidden">
          <h1
            className={`${senFont.className} font-bold text-2xl md:text-5xl text-white`}
          >
            <span className="text-[32px]">Ready To Discuss</span> Your Project
            With Us?
          </h1>
          <span
            className={`${urbanist.className} mt-2 text-sm md:text-lg font-semibold text-[#C1C1C5]`}
          >
            Have more questions? Book a <strong>FREE intro call</strong>.
          </span>
        </div>

        {/* Call-to-Action Button (Below Orbits) */}
        <div className="mx-auto w-[220px] lg:w-[257px] flex justify-center text-xs md:text-base mt-2">
          <Link href="/book-a-meeting">
            <Button icon={ArrowLink} rotateOnHover>Snag Your Free 30 Minutes!</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default BookaCall;
