import "./Input.css";

import type { ComponentProps } from "react";

export function Input({
  className,
  children,
  ...props
}: ComponentProps<"input">) {
  return (
    <div className={`pk-input ${className || ""}`}>
      <input className="pk-input__field" {...props} />
      {children}
    </div>
  );
}
