import { makeIcon } from ".";

const Telephone = makeIcon(({ size, color }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        stroke={color}
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M2 5.666a11.667 11.667 0 0 0 11.667 11.667"
      ></path>
      <path
        stroke={color}
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M2 5.666a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0ZM11.168 14.833a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1-5 0Z"
      ></path>
    </svg>
  );
});

export default Telephone;
