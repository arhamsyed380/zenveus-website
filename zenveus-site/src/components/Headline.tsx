import React, { PropsWithChildren } from "react";

import { Icon } from "./icons";

type HeadlineProps = PropsWithChildren & {
  icon?: Icon;
};

const Headline = ({ children, icon: Icon }: HeadlineProps) => {
  return (
    <div
      className={`flex items-center justify-center bg-primary h-[30px] lg:h-[39px] pl-2 ${
        Icon ? "pr-3" : `pr-2`
      } rounded-lg gap-5`}
    >
      <span className="font-bold text-white">{children}</span>

      {Icon ? (
        <span className="h-[32px] w-[32px] bg-dark rounded-full flex items-center justify-center text-primary">
          <Icon size={20} />
        </span>
      ) : null}
    </div>
  );
};

export default Headline;