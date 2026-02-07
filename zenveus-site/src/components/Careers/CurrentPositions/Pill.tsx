import { Icon } from "@/components/icons";
import Location from "@/components/icons/Location";
import React from "react";

const Pill = ({ text ,Icon}: { text: string ,Icon:Icon }) => {
  return (
    <div className="bg-white rounded-full px-4 py-2 flex items-center gap-1">
      <Icon color="black"  />
      <p className="text-black text-sm">{text}</p>
    </div>
  );
};

export default Pill;
