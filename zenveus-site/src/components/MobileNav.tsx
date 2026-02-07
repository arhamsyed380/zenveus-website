"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import Menu from "./icons/Menu";
import { navItems } from "@/data";
import { usePathname } from "next/navigation";

const MobileNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedService, setExpandedService] = useState(false);
  const pathname = usePathname();
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleService = () => {
    setExpandedService(!expandedService);
  };

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      const drawer = document.getElementById("drawer");
      const overlay = document.getElementById("overlay");

      if (
        drawer &&
        !drawer.contains(event.target) &&
        overlay &&
        !overlay.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className="flex justify-between items-center rounded-full bg-[#2F313D] pt-4 pb-4 pl-8 pr-8">
        <Link href="/">
          <Image
            src="/Zenveus Logo.png"
            alt="Zenveus Logo"
            width={123}
            height={25.87}
          />
        </Link>

        <button
          onClick={toggleMenu}
          className="lg:hidden block text-white focus:outline-none"
        >
          <Menu color="#CACACA" size={20} />
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="overlay"
          className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-40"
          onClick={toggleMenu}
        ></div>
      )}

      <div
        id="drawer"
        className={`fixed top-0 right-0 h-full w-full bg-[#1B1E2A] text-white transform transition-all duration-300 ease-in-out z-50 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="absolute top-10 right-6 text-white"
          onClick={toggleMenu}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>

        <Link href="/">
          <Image
            src="/ZenveusMobileLogo.png"
            alt="Zenveus Logo"
            width={72}
            height={72}
            className="space-y-4 m-6"
          />
        </Link>

        <ul className="space-y-4 p-6">
          {navItems.map(({ label, path, subItems }) => (
            <li key={path}>
              {subItems ? (
                <div>
                  <button
                    onClick={toggleService}
                    className="flex items-center justify-between w-full text-[#C1C1C5] text-lg font-bold"
                  >
                    {label}
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        expandedService ? "rotate-180" : ""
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
                  {expandedService && (
                    <ul className="pl-4 mt-2 space-y-2">
                      {subItems.map((subItem) => (
                        <li key={subItem.path}>
                          <Link
                            href={subItem.path}
                            className="block text-[#C1C1C5] text-base font-semibold hover:text-white"
                            onClick={toggleMenu}
                          >
                            {subItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  href={path}
                  className={`${
                    pathname === path ? "text-white" : "text-[#C1C1C5]"
                  } block text-lg font-bold leading-6 decoration-primary`}
                >
                  {label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default MobileNav;
