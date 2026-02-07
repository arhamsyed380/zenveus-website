import { footerLinks, contactInfo } from "@/data/footer";
import React from "react";
import Heading from "../Heading";
import SocialLinks from "./SocialLinks";
import Link from "next/link";

const LinksContainer = () => {
  return (
    <nav
      className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 lg:gap-x-32"
      aria-label="Footer Navigation"
    >
      <div className="col-start-1 col-end-3 lg:col-end-1">
        <Link
          href="/"
          className="block w-fit transition-opacity hover:opacity-90"
          aria-label="Go to homepage"
        >
          <img
            className="mb-3 lg:mb-5 h-auto"
            src="/Zenveus Logo.png"
            alt="Zenveus Logo"
            width={150}
            height={40}
          />
        </Link>
        <p className="text-sm lg:text-base tracking-[2%] text-[#CFCFD0]">
        One of the fastest-growing tech agencies, powering scalable solutions for startups and enterprises worldwide.
        </p>
        <div className="flex mt-7 lg:mt-6 gap-x-4 lg:gap-x-6">
          <img
            src="/images/footer/clutch-cert.png"
            alt="Clutch Certification 1"
            width={150}
            height={150}
            className="h-auto"
          />
          
        </div>
      </div>

      {footerLinks.map(({ links, title }, idx) => (
        <div key={idx} className="quick-links-container">
          <Heading className="title">{title}</Heading>
          <ul className="flex flex-col gap-y-2">
            {links.map(({ label, href }, index) => (
              <li key={index}>
                <Link
                  href={href}
                  className="link hover:text-white transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="quick-links-container contact-info">
        <Heading className="title">Contact Info</Heading>
        <div>
          <h3 className="link">Drop us a line</h3>
          <a
            href={`mailto:${contactInfo.email}`}
            className="hover:opacity-90 transition-opacity"
          >
            {contactInfo.email}
          </a>
        </div>
        <div>
          <h3 className="link">Call us</h3>
          <a
            href={`tel:${contactInfo.phone}`}
            className="hover:opacity-90 transition-opacity"
          >
            {contactInfo.phone}
          </a>
        </div>
      </div>

      <SocialLinks className="lg:hidden self-end" />
    </nav>
  );
};

export default LinksContainer;
