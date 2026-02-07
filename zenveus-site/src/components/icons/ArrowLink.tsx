import { makeIcon } from ".";

const ArrowLink = makeIcon(({ size, color = "#EB393C" }) => {
  return (
    <svg
      width="11"
      height="12"
      viewBox="0 0 11 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.2172 10.7152V1.28711M10.2172 1.28711H0.789062M10.2172 1.28711L0.789527 10.7147"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export default ArrowLink;
