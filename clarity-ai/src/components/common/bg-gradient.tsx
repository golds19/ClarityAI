import React from "react";

export default function BgGradient({
  children,
  classname,
}: {
  children?: React.ReactNode;
  classname?: string;
}) {
  return (
    <div
      className={`absolute inset-0 -z-10 min-h-screen w-full bg-gradient-to-b from-[#fdfcf8] via-[#f9f6f0] to-[#f5f1e6] ${classname || ""}`}
    >
      {children}
    </div>
  );
}
