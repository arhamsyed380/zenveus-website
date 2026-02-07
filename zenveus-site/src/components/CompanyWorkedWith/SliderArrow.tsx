"use client";
import React from "react";

interface SliderArrowProps
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLDivElement>,
    HTMLDivElement
  > {
  direction: "next" | "prev";
}

export const SliderArrow: React.FC<SliderArrowProps> = ({
  direction,
  className,
  style,
}) => {
  const isNext = direction === "next";
  return (
    <div
      className={`${className} slide-${direction} !h-full !w-20 lg:!w-40 lg:!h-28 before:!content-none 
        ${
          isNext
            ? "[transform:translate(-2%,-50%)_!important]"
            : "[transform:translate(20px,-50%)_!important]"
        }
      `}
      style={style}
    />
  );
};
