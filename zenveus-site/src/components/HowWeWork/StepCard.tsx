"use client";
import { motion } from "framer-motion";
import Badge from "../Badge";
import Button from "../Button";
import Heading from "../Heading";
import Arrow from "../icons/Arrow";

interface StepCardProps {
  id: number;
  title: string;
  description: string;
  points: string[];
  btnText: string;
  isActive: boolean;
  direction: 'left' | 'right';
}

const StepCard = ({
  id,
  title,
  description,
  points,
  btnText,
  isActive,
  direction,
}: StepCardProps) => {
  const variants = {
    enter: (direction: string) => ({
      x: direction === 'right' ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: string) => ({
      x: direction === 'right' ? -1000 : 1000,
      opacity: 0
    })
  };

  return (
    <motion.div 
      variants={variants}
      custom={direction}
      initial="enter"
      animate={isActive ? "center" : "enter"}
      exit="exit"
      transition={{ duration: 0.8 }}
      className={`flex contribution-step items-center flex-col-reverse lg:flex-row gap-y-[30px] gap-x-20 ${!isActive ? 'pointer-events-none' : ''}`}
    >
      <div className="px-14 py-12 lg:px-24 bg-primary-gray lg:py-20 rounded-3xl lg:rounded-[44px]">
        <img
          src="/images/how-we-work/illustration.png"
          alt=""
          className="w-full h-full"
        />
      </div>
      <div className="flex lg:py-[55px] content-container flex-col gap-y-[18px] lg:gap-y-5">
        <Badge className="lg:mb-2 !rounded-full">Step {id}</Badge>
        
        <div className="flex flex-col gap-y-3 lg:gap-y-5">
          <Heading className="title">{title}</Heading>
          
          <p
            className="description"
            dangerouslySetInnerHTML={{ __html: description }}
          />
          
          <ul>
            {points.map((point, idx) => (
              <li key={idx}>
                <b>{point}</b>
              </li>
            ))}
          </ul>
          
          <Button
            variant="outlined"
            icon={Arrow}
            rotateOnHover
            className="rounded-full w-fit pr-2 lg:pr-3"
          >
            {btnText}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default StepCard;
