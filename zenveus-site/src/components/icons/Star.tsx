import React from "react";
import { makeIcon } from ".";

const Star = makeIcon(({ size, color, ...props }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 15 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M7.41066 0L9.11458 5.24413L14.6286 5.24413L10.1677 8.48518L11.8716 13.7293L7.41066 10.4883L2.94974 13.7293L4.65366 8.48518L0.192739 5.24413L5.70674 5.24413L7.41066 0Z"
        fill={color}
      />
    </svg>
  );
});

export default Star;
