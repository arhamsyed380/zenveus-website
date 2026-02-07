"use client";
import { contributionSteps } from "@/data/how-we-work";
import Section from "../Section";
import StepCard from "./StepCard";
import { useEffect, useRef, useState } from "react";

const HowWeWork = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const sectionTop = rect.top;
      const windowHeight = window.innerHeight;
      
      // Calculate which step should be visible based on scroll position
      const scrollProgress = -sectionTop / (sectionHeight - windowHeight);
      const stepIndex = Math.min(
        Math.max(Math.floor(scrollProgress * contributionSteps.length), 0),
        contributionSteps.length - 1
      );
      
      setActiveStep(stepIndex);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Section
      title="How We Work"
      heading="How Will Our Cooperation Go After The Start Of Work"
      className="mt-12"
    >
      <div 
        ref={sectionRef}
        className="relative min-h-[200vh]"
      >
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          {contributionSteps.map((step, idx) => (
            <div 
              key={idx}
              className="w-full flex-shrink-0"
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '100%'
              }}
            >
              <StepCard 
                id={idx + 1} 
                {...step} 
                isActive={idx === activeStep}
                direction={idx < activeStep ? 'left' : 'right'}
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default HowWeWork;
