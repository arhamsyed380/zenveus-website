import React, { SVGProps } from "react";

type IconProps = {
  color: string;
  size: number;
};

export type Icon = React.FC<Partial<IconProps> & SVGProps<SVGSVGElement>>;

export const makeIcon = (IconInner: Icon) => {
  const icon: Icon = (props) => {
    const { size = 24, color = "currentColor", ...rest } = props;

    return (
      <i
        className="flex items-center justify-center"
        style={{ height: size, width: size }}
      >
        <IconInner size={size} color={color} {...rest} />
      </i>
    );
  };

  return icon;
};
