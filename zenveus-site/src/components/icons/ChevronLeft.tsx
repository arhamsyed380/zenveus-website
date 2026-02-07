import { makeIcon } from ".";

const ChevronLeft = makeIcon(({ size, color }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        opacity="0.4"
        d="M0.222656 10.3584L10.0562 20.1934L13.0119 17.2377L6.13116 10.3584L13.0119 3.47908L10.0562 0.523432L0.222656 10.3584Z"
        fill={color}
      />
    </svg>
  );
});

export default ChevronLeft;

// #EB393C