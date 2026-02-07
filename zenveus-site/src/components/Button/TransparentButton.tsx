import { ButtonProps } from ".";

const TransparentButton = ({
  icon: Icon,
  children,
  rotateOnHover,
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <button
      {...props}
      className={`${className} disabled:opacity-40 pl-7 py-2 pr-1 group bg-transparent flex items-center gap-x-4`}
    >
      <span className="font-bold  text-white group-hover:border-b border-foreground text-sm lg:text-base">
        {children}
      </span>
      {Icon ? (
        <span
          className={`h-8 w-8 bg-[#2F313D] group-hover:bg-foreground transition-all duration-300 ease-in-out rounded-full  text-primary ${
            rotateOnHover && "group-hover:rotate-45"
          }`}
        >
          <Icon size={32} />
        </span>
      ) : null}
    </button>
  );
};

export default TransparentButton;
