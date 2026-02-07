"use client"

import { useState, useEffect } from "react"
import Heading from "../Heading"
import Image from "next/image"
import { senFont, urbanist } from "@/app/fonts"

const statsData = [
  {
    title: "06+ Years",
    description: "Years of Designing Products That Captivate and Convert!",
    progress: 33,
  },
  {
    title: "40+",
    description: "Satisfied Customers in 40+ Countries Worldwide!",
    progress: 66,
  },
  {
    title: "20+",
    description: "Passionate Team Members Making Magic Happen!",
    progress: 100,
  },
]

const HeroStats = () => {
  const [currentStatIndex, setCurrentStatIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)

      setTimeout(() => {
        setCurrentStatIndex((prevIndex) => (prevIndex === statsData.length - 1 ? 0 : prevIndex + 1))
        setIsTransitioning(false)
      }, 150) // Half of transition duration for smooth effect
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const currentStat = statsData[currentStatIndex]

  return (
    <div className="w-full grid grid-rows-2 grid-cols-2 gap-2.5 lg:gap-5" style={{ gridTemplateRows: "auto 200px" }}>
      <Image
        src="/images/hero-section/bannerimg.png"
        alt="banner-img"
        width={0}
        height={0}
        sizes="100vw"
        className="col-span-1"
        style={{ width: "100%", height: "auto", objectFit: "cover" }}
      />

      <div className="p-3 lg:p-5 flex flex-col col-span-1 justify-between rounded-xl bg-secondary-gray h-full">
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div
              className={`transition-all duration-300 ease-in-out ${
                isTransitioning ? "opacity-0 transform translate-y-2" : "opacity-100 transform translate-y-0"
              }`}
              style={{ height: "60px" }} // Fixed height for heading area
            >
              <Heading className="!text-2xl lg:!text-5xl pb-3 lg:pb-4 border-b border-white/20 leading-tight">
                {currentStat.title}
              </Heading>
            </div>

            <div
              className={`mt-2.5 lg:mt-5 transition-all duration-300 ease-in-out ${
                isTransitioning ? "opacity-0 transform translate-y-2" : "opacity-100 transform translate-y-0"
              }`}
              style={{ height: "80px", display: "flex", alignItems: "flex-start" }} // Fixed height for description
            >
              <p className="text-gray text-sm lg:text-xl tracking-[2%] font-semibold leading-tight">
                {currentStat.description}
              </p>
            </div>
          </div>

          <div className="h-1 lg:h-1.5 bg-dark w-full">
            <div
              className="bg-primary h-1 lg:h-1.5 transition-all duration-500 ease-out"
              style={{ width: `${currentStat.progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div
        className="relative px-6 py-5 rounded-xl bg-primary col-span-2"
        style={{
          backgroundImage: "url(/images/hero-section/fund-raised.png)",
          backgroundSize: "cover",
          backgroundPosition: "right",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="w-[55%] lg:w-1/2">
          <Heading className={`${senFont.className} !text-xl lg:!text-3xl mb-2.5 !font-extrabold capitalize`}>
            €1M+ in funding raised
          </Heading>
          <p className={`${urbanist.className} text-sm lg:text-xl font-semibold capitalize`}>
            by partner founders who chose our development expertise.
          </p>
        </div>
      </div>
    </div>
  )
}

export default HeroStats
