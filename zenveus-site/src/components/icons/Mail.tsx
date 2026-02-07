import { makeIcon } from ".";

const Mail = makeIcon(({ size, color }) => {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.8 3.95898H15.2C15.9837 3.95898 16.625 4.60023 16.625 5.38398V13.934C16.625 14.7177 15.9837 15.359 15.2 15.359H3.8C3.01625 15.359 2.375 14.7177 2.375 13.934V5.38398C2.375 4.60023 3.01625 3.95898 3.8 3.95898Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.625 5.38477L9.5 10.3723L2.375 5.38477"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export default Mail;
