import { makeIcon } from ".";

const Arrow = makeIcon(({ size, color }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 41 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M25.2172 24.7152V15.2871M25.2172 15.2871H15.7891M25.2172 15.2871L15.7895 24.7147"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export default Arrow;
