"use client";
import { useState, useEffect } from "react";

// Custom hook to get the window size
const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: 0,
  });

  useEffect(() => {
    // Function to handle window resize
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
      });
    };

    // Listen for resize event
    window.addEventListener("resize", handleResize);

    // Initial window size
    handleResize();

    // Clean up event listener
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
};

export default useWindowSize;
