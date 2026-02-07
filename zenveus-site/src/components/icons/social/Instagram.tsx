import React from "react";
import { makeIcon } from "..";

const Instagram = makeIcon(({ color, size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16.5 3L7.5 3C5.01472 3 3 5.01472 3 7.5L3 16.5C3 18.9853 5.01472 21 7.5 21H16.5C18.9853 21 21 18.9853 21 16.5V7.5C21 5.01472 18.9853 3 16.5 3Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.5995 11.4328C15.7106 12.1819 15.5827 12.9468 15.2339 13.619C14.8852 14.2911 14.3334 14.8361 13.657 15.1766C12.9806 15.517 12.2141 15.6355 11.4665 15.5152C10.719 15.3949 10.0283 15.0419 9.4929 14.5065C8.95747 13.9711 8.6045 13.2804 8.4842 12.5328C8.3639 11.7852 8.4824 11.0187 8.82283 10.3424C9.16327 9.66601 9.70831 9.11421 10.3804 8.76546C11.0525 8.41671 11.8175 8.28877 12.5665 8.39984C13.3306 8.51314 14.0379 8.86916 14.5841 9.41532C15.1302 9.96148 15.4862 10.6688 15.5995 11.4328Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.9502 7.04999H16.9592"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export default Instagram;
