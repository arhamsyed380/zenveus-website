"use client";
import { Testimonial } from "@/data/testimonials";
import Review from "./Review";
import { useRef, useState } from "react";

const Card = ({ thumbnail, ...props }: Testimonial) => {
  const [open, setOpen] = useState(false);
  const toggleOpen = () => setOpen(!open);
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <div
      className={`group overflow-hidden testimonial-card flex flex-col justify-between p-5 w-full relative bg-no-repeat h-full bg-cover rounded-2xl lg:rounded-[20px] bg-center ${
        !!thumbnail &&
        "before:h-full group before:pointer-events-none before:select-none before:w-full thumbnail before:absolute before:inset-0 before:bg-blue before:opacity-30"
      }`}
      {...(thumbnail
        ? {
            style: {
              backgroundImage: `url('${thumbnail}')`,
            },
          }
        : {})}
    >
      {thumbnail && (
        <>
          <div className="p-10"></div>
          <img
            onClick={() => ref.current!.play()}
            src="/images/icons/playicon.png"
            className="play-icon cursor-pointer self-center rounded-full"
          />
        </>
      )}

      <div
        className={`${
          open
            ? "opacity-0 scale-105 select-none translate-y-20 pointer-events-none"
            : "translate-y-0"
        } transition-all duration-300 ease-in-out`}
      >
        <Review {...props} />
      </div>
      <video
        preload=""
        controls
        muted
        ref={ref}
        disablePictureInPicture
        className={`absolute inset-0 w-full transition-all duration-1000 ease-in-out object-cover h-full z-10 rounded-2xl lg:rounded-[20px] ${
          !open ? "opacity-0 select-none pointer-events-none" : "opacity-100"
        }`}
        onPlay={toggleOpen}
        onPause={toggleOpen}
        src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4"
      ></video>
    </div>
  );
};

export default Card;
