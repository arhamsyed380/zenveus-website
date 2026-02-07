"use client";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Container from "@/components/Container";
import Heading from "@/components/Heading";
import Arrow from "@/components/icons/Arrow";

const CareersAtZenveus = () => {
  return (
    <Container className="py-20 flex flex-col lg:flex-row gap-20 mt-16">
      <div className="w-full lg:w-1/2 flex flex-col  justify-between gap-5">
        <Badge className="text-base font-bold">Careers At Zenveus</Badge>
        <Heading className="lg:text-6xl text-[37px] leading-[40px] font-bold">
          Build <span className="font-normal">Meaningful</span> Connections
        </Heading>
        <p className="lg:text-base text-sm font-normal text-gray">
          We believe that in order to deliver happiness to our  customers, our
          employees should be happy at work. That’s  why  we focus on
          cultivating a culture around our value of Care.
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
      <div className="w-full lg:w-1/2">
        {/* <video
          preload=""
          controls
          muted
          disablePictureInPicture
          className={` inset-0 w-full transition-all duration-1000 ease-in-out object-cover h-full z-10 rounded-2xl lg:rounded-[20px] `}
          src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4"
        ></video> */}
      </div>
    </Container>
  );
};

export default CareersAtZenveus;
