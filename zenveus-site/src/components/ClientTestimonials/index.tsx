"use client";
import React, { useState } from "react";
import Section from "../Section";
import { clientTestimonials } from "@/data/testimonials";
import Card from "./Card";
import Review from "./Review";
import Arrow from "../icons/Arrow";
import Button from "../Button";

const ClientTestimonials = ({ onlyReview = false }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedTestimonials = showAll ? clientTestimonials : clientTestimonials.slice(0, 6);

  const toggleShow = () => {
    setShowAll(!showAll);
  };

  return (
    <Section
      title="Client Testimonials"
      heading="Want the real scoop? Hear directly from our clients about their journey with us!"
    >
      {!onlyReview ? (
        <div className="grid mt-[30px] lg:mt-[55px] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {/* {featuredTestimonials.map((testimonial, index) => (
            <Card {...testimonial} key={index} />
          ))} */}
        </div>
      ) : (
        <></>
      )}

      <div className="grid mt-[30px] lg:mt-[55px] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 ">
        {displayedTestimonials.map((testimonial, index) => (
          <Review {...testimonial} key={index} />
        ))}
      </div>

      {!onlyReview && clientTestimonials.length > 6 ? (
        <div className="z-20 flex items-end w-full justify-center -mb-12 pt-8">
          <Button rotateOnHover variant="outlined" icon={Arrow} onClick={toggleShow}>
            {showAll ? "Show Less" : "Show More"}
          </Button>
        </div>
      ) : (
        <></>
      )}
    </Section>
  );
};

export default ClientTestimonials;
