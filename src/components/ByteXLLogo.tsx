/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface ByteXLLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function ByteXLLogo({ className = "", size = "md" }: ByteXLLogoProps) {
  // Determine text sizes based on prop
  const getSizes = () => {
    switch (size) {
      case "sm":
        return {
          byteClass: "text-[#20a4f3] font-sans font-black tracking-tight leading-none lowercase text-lg",
          xlClass: "text-[#f15a24] font-sans font-black uppercase leading-none text-[8px] relative -top-2 ml-[1px]"
        };
      case "lg":
        return {
          byteClass: "text-[#20a4f3] font-sans font-black tracking-tight leading-none lowercase text-3xl",
          xlClass: "text-[#f15a24] font-sans font-black uppercase leading-none text-sm relative -top-3.5 ml-[2px]"
        };
      case "xl":
        return {
          byteClass: "text-[#20a4f3] font-sans font-black tracking-tight leading-none lowercase text-4xl",
          xlClass: "text-[#f15a24] font-sans font-black uppercase leading-none text-lg relative -top-5 ml-[2px]"
        };
      case "md":
      default:
        return {
          byteClass: "text-[#20a4f3] font-sans font-black tracking-tight leading-none lowercase text-2xl",
          xlClass: "text-[#f15a24] font-sans font-black uppercase leading-none text-[11px] relative -top-2.5 ml-[1px]"
        };
    }
  };

  const { byteClass, xlClass } = getSizes();

  return (
    <div className={`inline-flex items-center select-none font-sans ${className}`} id="bytexl-logo-element">
      <span className={byteClass} style={{ letterSpacing: "-0.06em" }}>
        byte
      </span>
      <span className={xlClass} style={{ fontStyle: "normal" }}>
        XL
      </span>
    </div>
  );
}
