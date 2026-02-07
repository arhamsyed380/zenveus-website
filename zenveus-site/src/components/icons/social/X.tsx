import React from "react";
import { makeIcon } from "..";

const X = makeIcon(({ color, size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17.1687 3.32001H19.9157L13.9157 10.96L21 21.32H15.4337L11.0964 15.04L6.10843 21.32H3.36145L9.79518 13.16L3 3.32001H8.71084L12.6506 9.08001L17.1687 3.32001ZM16.1928 19.48H17.7108L7.87952 5.04001H6.21687L16.1928 19.48Z"
      fill={color}
    />
  </svg>
));

export default X;
