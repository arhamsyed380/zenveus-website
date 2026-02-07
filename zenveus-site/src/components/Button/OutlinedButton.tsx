import { ButtonProps } from ".";

const OutlinedButton = ({
  icon: Icon,
  children,
  rotateOnHover,
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <button
      {...props}
      className={`${className} w-fit disabled:opacity-40 group bg-transparent  flex items-center gap-x-4 border hover:border-foreground border-secondary-gray h-[57px] pl-9 ${
        Icon ? "pr-3" : "pr-9"
      } rounded-full gap-5`}
    >
      <span className="font-bold flex-1 text-foreground  text-sm lg:text-base">
        {children}
      </span>
      {Icon ? (
        <span
          className={`h-8 w-8 bg-primary transition-all duration-300 ease-in-out group-hover:bg-white rounded-full text-white group-hover:text-primary float-right ${
            rotateOnHover && "group-hover:rotate-45"
          }`}
        >
          <Icon size={32} />
        </span>
      ) : null}
    </button>
  );
};

export default OutlinedButton;
