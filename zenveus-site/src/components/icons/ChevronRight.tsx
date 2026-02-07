import { makeIcon } from ".";

const ChevronRight = makeIcon(({ size, color }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.7773 10.3584L3.94377 20.1934L0.988129 17.2377L7.86884 10.3584L0.988129 3.47908L3.94377 0.523432L13.7773 10.3584Z"
        fill={color}
      />
    </svg>
  );
});

export default ChevronRight;
