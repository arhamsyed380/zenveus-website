import React from "react";

const images = {
  inner: [
    "/reactLogo.png",
    "/astroLogo.png",
    "/nextLogo.png",
    "/pythonLogo.png",
  ],
  middle: [
    "/kubernetesLogo.png",
    "/figmaLogo.png",
    "/adobeLogo.png",
    "/devOpsLogo.png",
    "/scssLogo.png",
    "/wLogo.png",
  ],
  outer: [
    "/wixLogo.png",
    "/gLogo.png",
    "/awsLogo.png",
    "/dockerLogo.png",
    "/wordpressLogo.png",
    "/wordpressLogo.png",
    "/chatgptLogo.png",
    "/serverlessLogo.png",
    "/cubeLogo.png",
    "/deepseekLogo.png",
  ],
};
const OrbitingImages = () => {
  return (
    <div className="relative w-full h-[370px] md:h-[1200px] flex items-center justify-center">
      {/* Outer Orbit */}
      <div
        className="absolute w-[90vw] max-w-[1100px] h-[90vw] max-h-[1100px] border-2 border-dashed border-[#494B55] rounded-full animate-spin-slowest"
        style={
          {
            "--orbit-size": "90vw",
            "--max-size": "1100px",
          } as React.CSSProperties
        }
      >
        {images.outer.map((src, index) => (
          <img
            key={`outer-orbit-${index}`}
            src={src}
            className="absolute w-12 sm:w-16 md:w-[110px] transform -translate-x-1/2 -translate-y-1/2"
            style={getPosition(index, images.outer.length)}
            alt={`Outer orbit ${index}`}
          />
        ))}
      </div>

      {/* Middle Orbit */}
      <div
        className="absolute w-[70vw] max-w-[800px] h-[70vw] max-h-[800px] border-2 border-dashed border-[#494B55] rounded-full animate-spin-medium"
        style={
          {
            "--orbit-size": "70vw",
            "--max-size": "800px",
          } as React.CSSProperties
        }
      >
        {images.middle.map((src, index) => (
          <img
            key={`middle-orbit-${index}`}
            src={src}
            className="absolute w-12 sm:w-14 md:w-[90px] transform -translate-x-1/2 -translate-y-1/2"
            style={getPosition(index, images.middle.length)}
            alt={`Middle orbit ${index}`}
          />
        ))}
      </div>

      {/* Inner Orbit */}
      <div
        className="absolute w-[50vw] max-w-[600px] h-[50vw] max-h-[600px] border-2 border-dashed border-[#494B55] rounded-full animate-spin-slow"
        style={
          {
            "--orbit-size": "50vw",
            "--max-size": "600px",
          } as React.CSSProperties
        }
      >
        {images.inner.map((src, index) => (
          <img
            key={`inner-orbit-${index}`}
            src={src}
            className="absolute w-10 sm:w-12 md:w-[70px] transform -translate-x-1/2 -translate-y-1/2"
            style={getPosition(index, images.inner.length)}
            alt={`Inner orbit ${index}`}
          />
        ))}
      </div>
    </div>
  );
};

// 🛠️ Correct Image Positioning along the Orbit
const getPosition = (index: number, total: number) => {
  const angle = (2 * Math.PI * index) / total; // Convert index to radians

  return {
    top: `calc(54% + min(var(--orbit-size), var(--max-size)) / 2 * sin(${angle}))`,
    left: `calc(50% + min(var(--orbit-size), var(--max-size)) / 2 * cos(${angle}))`,
  };
};

export default OrbitingImages;
