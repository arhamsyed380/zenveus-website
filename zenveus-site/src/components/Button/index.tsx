import React, { PropsWithChildren } from "react";

import { Icon } from "../icons";
import OutlinedButton from "./OutlinedButton";
import TransparentButton from "./TransparentButton";

export type ButtonProps = PropsWithChildren &
  React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > & {
    icon?: Icon;
    rotateOnHover?: boolean;
    variant?: "primary" | "outlined" | "transparent";
  };

const Button = ({
  children,
  icon: Icon,
  variant = "primary",
  className = "",
  rotateOnHover,
  ...props
}: ButtonProps) => {
  if (variant === "outlined") {
    return (
      <OutlinedButton
        className={className}
        children={children}
        rotateOnHover={rotateOnHover}
        icon={Icon}
        {...props}
      />
    );
  } else if (variant === "transparent") {
    return (
      <TransparentButton
        className={className}
        children={children}
        rotateOnHover={rotateOnHover}
        icon={Icon}
        {...props}
      />
    );
  }

  return (
    <button
      {...props}
      className={`${className} w-fit disabled:opacity-40 flex items-center justify-center group hover:bg-primary-gray bg-secondary-gray h-[57px] pl-3 lg:pl-9 ${
        Icon ? "pr-1 lg:pr-3" : "pr-9"
      } rounded-full gap-5`}
    >
      <span className="font-bold flex-1 text-white">{children}</span>

      {Icon ? (
        <span
          className={`h-8 w-8 transition-all duration-300 ease-in-out bg-primary group-hover:bg-white rounded-full flex items-center justify-center group-hover:text-primary text-foreground ${
            rotateOnHover && "group-hover:rotate-45"
          }`}
        >
          <Icon size={20} />
        </span>
      ) : null}
    </button>
  );
};

export default Button;
