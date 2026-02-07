import React from "react";
import Section from "./Section";
import { services } from "../data/services";

function OurServices() {
  const mainService = services[0]; // Extract the first service

  return (
    <Section title="Our Services" heading="What We Bring to the Table">
      {/* Desktop View */}
      <div className="hidden md:flex gap-6 mt-12 ">
        {/* Large Box */}
        <div className="bg-[#494B55] p-6 rounded-2xl flex-1 flex flex-col items-center group hover:bg-primary transition-all duration-300">
          <mainService.Icon size={256} className="text-primary group-hover:text-primary-gray transition-all duration-300" />
          <h3 className="text-2xl font-semibold mb-4 text-center">{mainService.title}</h3>
          <p className="text-gray-400 text-center">{mainService.description}</p>
        </div>

        {/* Small Boxes */}
        <div className="flex flex-col gap-6 flex-1">
          {services.slice(1).map((service, index) => (
            <div
              key={index}
              className="bg-[#494B55] p-6 rounded-2xl flex items-center group hover:bg-primary transition-all duration-300"
            >
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
              <service.Icon size={148} className="text-primary group-hover:text-primary-gray transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden space-y-6 px-4 mt-12 mb-12">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[#494B55] p-6 rounded-2xl text-center flex flex-col items-center justify-between h-full max-h-fit group hover:bg-primary transition-all duration-300"
          >
            <service.Icon size={148} className="text-primary group-hover:text-primary-gray transition-all duration-300" />
            <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
            <p className="text-gray-400">{service.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default OurServices;
