import { makeIcon } from ".";

const Arrow = makeIcon(({ size, color }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 59 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M54.7857 0H42.1429L33.7143 16.8V42H59V16.8H46.3571L54.7857 0ZM21.0714 0H8.42857L0 16.8V42H25.2857V16.8H12.6429L21.0714 0Z"
        fill="#EB393C"
      />
    </svg>
  );
});

export default Arrow;
