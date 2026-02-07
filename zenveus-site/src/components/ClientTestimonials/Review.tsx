import { Testimonial } from "@/data/testimonials";
import React from "react";
import Star from "../icons/Star";
import { senFont } from "@/app/fonts";

interface ReviewProps
  extends Omit<
      React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLDivElement>,
        HTMLDivElement
      >,
      "role"
    >,
    Partial<Testimonial> {}

const Review = ({
  company,
  content,
  name,
  rating = 5,
  role,
  avatar,
  className = "",
  ...props
}: ReviewProps) => {
  return (
    <div {...props} className={`review-card ${className}`}>
      <div className="flex items-center gap-x-3.5">
        {avatar && (
          <img
            className="avatar object-cover rounded-full"
            src={avatar}
            alt={name}
          />
        )}
        <h2
          className={`flex ${
            avatar ? "flex-col" : "flex-row"
          } gap-0.5 text-white font-bold text-base `}
        >
          <span>{name}</span>
          <span>{role}</span>
        </h2>
      </div>
      <p className="text-sm text-gray">{content}</p>
      <div className="flex items-center gap-x-1">
        {new Array(rating).fill("").map((_, idx) => (
          <Star size={14} key={idx} className="text-star-fill lg:w-4 lg:h-4" />
        ))}
        {rating < 5 &&
          new Array(5 - rating)
            .fill("")
            .map((_, idx) => (
              <Star size={14} key={idx} className="text-gray lg:w-4 lg:h-4" />
            ))}
        <p className={`font-bold lg:text-base text-sm ${senFont.className}`}>
          {rating.toFixed(1)}
        </p>
      </div>
    </div>
  );
};

export default Review;
