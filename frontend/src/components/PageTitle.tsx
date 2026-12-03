import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  hero?: boolean;
  className?: string;
}

export function PageTitle({ children, hero = false, className = "" }: Props) {
  return (
    <h1
      className={`${hero ? "text-hero" : "text-display"} wrap-break-word text-balance uppercase ${className}`}
    >
      {children}
    </h1>
  );
}
