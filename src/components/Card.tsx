import "./Card.css";

import type { ComponentProps } from "react";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="card" className={`pk-card ${className || ""}`} {...props} />
  );
}
