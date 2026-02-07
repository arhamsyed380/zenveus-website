"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";

// Components
import Container from "./Container";
import Button from "./Button";
import Telephone from "@icons/Telephone";
import MobileNav from "./MobileNav";

//
import { navItems } from "@/data";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 300); // 1.5 seconds delay
  };

  return (
    <header className="fixed top-0 w-full z-50 p-3.5 bg-[#1b1e2a]">
      <Container>
        <div className="hidden lg:flex items-center justify-between relative">
          <div>
            <Link href="/">
              <img src="/Zenveus Logo.png" alt="Zenveus Logo" />
            </Link>
          </div>
          <nav className="hidden lg:block absolute left-1/2 -translate-x-1/2">
            <ul className="flex items-center gap-[50px]">
              {navItems.map(({ label, path, subItems }) => (
                <li key={path} className="relative">
                  {subItems ? (
                    <div
                      className="relative"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <button className="text-base font-semibold leading-6 text-gray hover:text-white flex items-center gap-1">
                        {label}
                        <svg
                          className={`w-3 h-3 transition-transform ${
                            isDropdownOpen ? "rotate-180" : ""
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                      {isDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 min-w-[260px] rounded-2xl bg-[#3c3f4a] shadow-lg border border-transparent py-3">
                          {subItems.map((subItem, index) => (
                            <React.Fragment key={subItem.path}>
                              <Link
                                href={subItem.path}
                                className="block px-6 py-3 text-base transition-colors rounded-xl font-semibold text-gray-300 hover:text-red-600"
                              >
                                {subItem.label}
                              </Link>
                              {index < subItems.length - 1 && (
                                <div className="mx-4 border-t border-gray-500 opacity-40" />
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={path}
                      className="text-base font-semibold leading-6 text-gray hover:underline decoration-primary hover:text-white"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <Link href={"/contact-us"}>
            <Button icon={Telephone}>Contact Us</Button>
          </Link>
        </div>
        <div className="lg:hidden">
          <MobileNav />
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
