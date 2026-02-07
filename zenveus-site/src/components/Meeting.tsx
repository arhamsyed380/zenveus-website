"use client";
import { useState, useEffect } from "react";

import { InlineWidget } from "react-calendly";

export default function Meeting() {
  // useEffect(() => {
  //     const head = document.querySelector("head");
  //     const script = document.createElement("script");
  //     script.setAttribute(
  //       "src",
  //       "https://assets.calendly.com/assets/external/widget.js"
  //     );
  //     head?.appendChild(script);
  //   }, []);
  const [height, setHeight] = useState(686); // Default height for larger screens
  useEffect(() => {
    const handleResize = () => {
      // Set height to 980px on small screens (below 640px)
      if (window.innerWidth < 640) {
        setHeight(980);
      } else {
        setHeight(686); // Reset to default height on larger screens
      }
    };

    // Initial check on mount
    handleResize();

    // Add resize event listener to update height dynamically
    window.addEventListener("resize", handleResize);

    // Cleanup the event listener when the component is unmounted
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    //     <div
    //   className="calendly-inline-widget h-[1021px] lg:h-[686px] rounded-full bg-[#2F313D]"
    //   data-url={"https://calendly.com/musab-hussain-zenveus/30min?hide_gdpr_banner=1"}
    // ></div>
    <InlineWidget
      url="https://calendly.com/musab-hussain-zenveus/30min?hide_gdpr_banner=1"
      styles={{
        height: height,
        minWidth: 320,
        maxHeight: 1021,
      }}
      pageSettings={{
        backgroundColor: "2F313D",
        hideEventTypeDetails: false,
        hideLandingPageDetails: false,
        primaryColor: "549BFF",
        textColor: "FFFFFF",
      }}
    />
  );
}
