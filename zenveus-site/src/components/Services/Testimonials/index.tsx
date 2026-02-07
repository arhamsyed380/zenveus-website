"use client"

import { useState } from "react"
import Heading from "../../Heading"
import Container from "../../Container"
import Badge from "../../Badge"
import Image from "next/image"
import ChevronLeftIcon from "@/components/icons/ChevronLeft"
import ChevronRightIcon from "@/components/icons/ChevronRight"
import QuoteIcon from "@/components/icons/Quote"
import { testimonials } from "../../../data/testimonial"

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const currentTestimonial = testimonials[currentIndex]

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))
      setIsAnimating(false)
    }, 300)
  }

  const handlePrevious = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1))
      setIsAnimating(false)
    }, 300)
  }

  return (
    <Container className="hero-section flex flex-col gap-y-6 pb-14 pt-14 lg:pt-36 bg-gray-900 text-white">
      <Badge className="bg-red-500 text-white">Testimonials</Badge>

      {/* Mobile Layout */}
      <div className="flex flex-col gap-6 lg:hidden">
        <Heading className="text-white w-full">How it's like to work with Us?</Heading>

        {/* Platform Icons Section - Mobile */}
        <div className="flex items-center gap-4">
          {/* Red vertical bar */}
          <div className="w-[2px] h-12 bg-red-500"></div>

          <div className="flex items-center gap-4">
            <p className="text-gray-300 text-sm">
              Our Clients review us on
              <br />
              Clutch, Upwork and Fiverr
            </p>

            <div className="flex gap-2">
              <div className="flex items-center justify-center">
                <Image
                  src="/images/clutch_icon.png"
                  alt="clutch"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full"
                />
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/images/upwork_icon.png"
                  alt="upwork"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full"
                />
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/images/fiver_icon.png"
                  alt="fiver"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Profile and Quote Section - Mobile */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-4 min-w-0 flex-shrink-0">
            <div
              className={`transition-all duration-700 ease-out transform flex-shrink-0 ${
                isAnimating
                  ? "opacity-0 scale-85 -rotate-3 translate-y-4"
                  : "opacity-100 scale-100 rotate-0 translate-y-0"
              }`}
            >
              {/* <Image
                src={currentTestimonial.image || "/placeholder.svg"}
                alt={`${currentTestimonial.name} profile`}
                width={100}
                height={100}
                className="w-[100px] h-[100px] rounded-lg object-cover"
              /> */}
            </div>

            <div
              className={`text-white transition-all duration-600 ease-out transform delay-100 ${
                isAnimating ? "opacity-0 translate-y-4 scale-95" : "opacity-100 translate-y-0 scale-100"
              }`}
            >
              <h3 className="text-sm font-bold">{currentTestimonial.name},</h3>
              <p className="text-sm text-gray-300 break-words leading-tight">
                {currentTestimonial.position.length > 5 ? (
                  <>
                    {currentTestimonial.position}
                    <br />
                    {currentTestimonial.company}
                  </>
                ) : (
                  `${currentTestimonial.position} ${currentTestimonial.company}`
                )}
              </p>

              {/* Navigation Buttons - Mobile - positioned below CTO text */}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={handlePrevious}
                  disabled={isAnimating}
                  className="w-8 h-8 bg-primary-gray hover:bg-gray-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 disabled:opacity-30 disabled:hover:scale-100"
                >
                  <ChevronLeftIcon size={16} />
                </button>
                <button
                  onClick={handleNext}
                  disabled={isAnimating}
                  className="w-8 h-8 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 disabled:opacity-30 disabled:hover:scale-100"
                >
                  <ChevronRightIcon size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 flex-1">
            <div className="flex gap-2">
              <div
                className={`text-red-500 text-4xl font-bold leading-none flex-shrink-0 transition-all duration-500 ease-out transform ${
                  isAnimating ? "opacity-0 scale-75 rotate-12" : "opacity-100 scale-100 rotate-0"
                }`}
              >
                <QuoteIcon size={24} />
              </div>
              <div
                className={`flex flex-col gap-2 transition-all duration-800 ease-out transform delay-200 ${
                  isAnimating ? "opacity-0 translate-x-8 scale-95" : "opacity-100 translate-x-0 scale-100"
                }`}
              >
                {/* <blockquote
                  className={`text-sm font-light text-white leading-relaxed transition-opacity duration-800 ease-out delay-250 ${
                    isAnimating ? "opacity-0" : "opacity-100"
                  }`}
                >
                  "{currentTestimonial.quote}
                </blockquote> */}

                <p
                  className={`text-gray-300 text-xs font-light leading-relaxed transition-opacity duration-800 ease-out delay-300 ${
                    isAnimating ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {currentTestimonial.fullTestimonial}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex lg:flex-row lg:gap-12 w-full">
        {/* Left Section */}
        <div className="flex flex-col justify-between gap-6 lg:w-[40%]">
          <Heading className="mt-4 text-white w-full">How it's like to work with Us?</Heading>

          <div
            className={`transition-all duration-1000 ease-out transform ${
              isAnimating ? "opacity-0 scale-85 rotate-2 translate-y-6" : "opacity-100 scale-100 rotate-0 translate-y-0"
            }`}
          >
            {/* <Image
              src={currentTestimonial.image || "/placeholder.svg"}
              alt={`${currentTestimonial.name} profile`}
              width={200}
              height={200}
              className="w-full h-full max-h-[350px] max-w-[350px] rounded-lg"
            /> */}
          </div>

          <div
            className={`text-white transition-all duration-800 ease-out  transform delay-200 ${
              isAnimating ? "opacity-0 translate-y-6 scale-95 rotate-1" : "opacity-100 translate-y-0 scale-100 rotate-0"
            }`}
          >
            <h3 className="text-3xl font-bold">{currentTestimonial.name},</h3>
            {/* <p className="text-3xl text-gray-300">
              {currentTestimonial.position} {currentTestimonial.company}
            </p> */}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col justify-between gap-8 lg:w-[60%] lg:min-h-[400px]">
          {/* Platform Icons Section - positioned to the right */}
          <div className="flex items-center gap-4 ml-auto lg:w-[80%]">
            {/* Red vertical bar */}
            <div className="w-[1px] h-16 bg-red-500"></div>

            {/* Text and Icons container */}
            <div className="flex items-center justify-between w-full">
              <p className="text-gray-300 text-lg text-gray">
                Our Clients review us on Clutch,
                <br />
                Upwork and Fiverr
              </p>

              {/* Platform Icons - aligned to the right */}
              <div className="flex gap-4">
                {/* Clutch Icon */}
                <div className="flex items-center justify-center">
                  <Image
                    src="/images/clutch_icon.png"
                    alt="clutch"
                    width={200}
                    height={200}
                    className="w-full max-w-[300px] rounded-lg"
                  />
                </div>
                {/* Upwork Icon */}
                <div className="flex items-center justify-center">
                  <Image
                    src="/images/upwork_icon.png"
                    alt="upwork"
                    width={200}
                    height={200}
                    className="w-full max-w-[300px] rounded-lg"
                  />
                </div>
                {/* Fiverr Icon */}
                <div className="flex items-center justify-center">
                  <Image
                    src="/images/fiver_icon.png"
                    alt="fiver"
                    width={200}
                    height={200}
                    className="w-full max-w-[300px] rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Quote Section - positioned to the left */}
          <div className="relative -ml-8 lg:-ml mt-24">
            {/* Quote content with quote mark on the left */}
            <div className="flex gap-6">
              {/* Large Quote Mark - positioned on the left */}
              <div
                className={`text-red-500 text-8xl font-bold leading-none flex-shrink-0 transition-all duration-700 ease-out transform ${
                  isAnimating
                    ? "opacity-0 scale-75 rotate-15 translate-y-4"
                    : "opacity-100 scale-100 rotate-0 translate-y-0"
                }`}
              >
                <QuoteIcon size={50} />
              </div>

              {/* Quote and detailed text */}
              <div
                className={`flex flex-col gap-12 max-w-2xl transition-all duration-1000 ease-out transform delay-300 ${
                  isAnimating
                    ? "opacity-0 translate-x-12 scale-95 rotate-1"
                    : "opacity-100 translate-x-0 scale-100 rotate-0"
                }`}
              >
                {/* Quote Text */}
                {/* <blockquote
                  className={`text-xl lg:text-3xl font-light text-gray leading-relaxed transition-opacity duration-1000 ease-out delay-350 ${
                    isAnimating ? "opacity-0" : "opacity-100"
                  }`}
                >
                  "{currentTestimonial.quote}
                </blockquote> */}

                {/* Detailed Testimonial */}
                <p
                  className={`text-gray-300 text-lg lg:text-2xl font-light leading-relaxed text-gray transition-opacity duration-1000 ease-out delay-400 ${
                    isAnimating ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {currentTestimonial.fullTestimonial}"
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows - positioned to align with CTO text */}
          <div className="flex gap-4 justify-end mt-auto">
            <button
              onClick={handlePrevious}
              disabled={isAnimating}
              className="w-12 h-12 bg-primary-gray hover:bg-gray-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:shadow-lg disabled:opacity-30 disabled:hover:scale-100"
            >
              <ChevronLeftIcon />
            </button>
            <button
              onClick={handleNext}
              disabled={isAnimating}
              className="w-12 h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:shadow-lg disabled:opacity-30 disabled:hover:scale-100"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default Testimonial
