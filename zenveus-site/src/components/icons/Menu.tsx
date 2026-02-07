import { makeIcon } from ".";

const Menu = makeIcon(({ size, color }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 25 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M24 1H9.625M24 11H1M24 21H1"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export default Menu;
