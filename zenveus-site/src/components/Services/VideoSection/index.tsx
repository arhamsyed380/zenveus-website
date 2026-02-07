"use client";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Container from "@/components/Container";
import Heading from "@/components/Heading";
import Arrow from "@/components/icons/Arrow";

const CareersAtZenveus = () => {
  return (
    <Container className="py-20 flex flex-col lg:flex-row gap-20">
      
       
        <video
          preload=""
          controls
          muted
          disablePictureInPicture
          className={` inset-0 w-full transition-all duration-1000 ease-in-out object-cover h-full z-10 rounded-2xl lg:rounded-[20px] `}
          src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4"
        ></video>
    </Container>
  );
};

export default CareersAtZenveus;