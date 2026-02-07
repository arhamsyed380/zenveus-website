"use client";
import React from "react";
import Image from "next/image";

interface CompanyLogoProps {
  src: string;
  alt: string;
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({ src, alt }) => {
  return (
    <div className="bg-secondary-gray rounded-xl w-full p-4 h-full company-logo">
      <Image
        src={src}
        alt={alt}
        width={150.91}
        height={48.41}
        className="w-full h-full justify-self-center"
        loading="lazy"
      />
    </div>
  );
};
