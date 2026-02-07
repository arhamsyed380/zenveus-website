"use client";

import React, { useState } from "react";
import { urbanist, senFont } from "@/app/fonts";

interface faq {
  question: string;
  answer: string;
}
const QAnswers = ({ qAnswers }: { qAnswers: faq[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index); // Toggle between null (closed) and index (open)
  };

  return (
    <div id="accordion-open" data-accordion="open">
      {qAnswers.map((faq: faq, index: number) => (
        <div
          className={`${openIndex === index ? "bg-[#41434F] rounded-xl" : ""}`}
          key={index}
        >
          <h2 id={`accordion-open-heading-${index}`}>
            <button
              type="button"
              className={`flex items-center justify-between w-full p-5 font-bold rtl:text-right text-gray-500 rounded-t-xl dark:border-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 gap-3`}
              onClick={() => handleToggle(index)}
              aria-expanded={openIndex === index}
              aria-controls={`accordion-open-body-${index}`}
            >
              <span
                className={`flex items-center text-xl ${senFont.className}`}
              >
                {faq.question}
              </span>
              <svg
                data-accordion-icon
                className={`w-3 h-3 text-primary shrink-0 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 10 6"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5 5 1 1 5"
                />
              </svg>
            </button>
          </h2>
          <div
            id={`accordion-open-body-${index}`}
            className={openIndex === index ? "" : "hidden"} // Toggle hidden class based on openIndex
            aria-labelledby={`accordion-open-heading-${index}`}
          >
            <div className="pl-5 pr-5 pb-5 pt-0">
              <p
                className={`mb-2 text-[#CFCFD0] text-base ${urbanist.className}`}
              >
                {faq.answer}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QAnswers;
