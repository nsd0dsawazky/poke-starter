import "./Button.css";

import type { ComponentProps, PointerEvent } from "react";

export function Button({
  className,
  onPointerMove,
  onPointerLeave,
  ...props
}: ComponentProps<"button">) {
  function handlePointerMove(e: PointerEvent<HTMLButtonElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--glow-x", `${e.clientX - left}px`);
    e.currentTarget.style.setProperty("--glow-y", `${e.clientY - top}px`);
    e.currentTarget.setAttribute("data-glow", "");
    onPointerMove?.(e);
  }

  function handlePointerLeave(e: PointerEvent<HTMLButtonElement>) {
    e.currentTarget.removeAttribute("data-glow");
    onPointerLeave?.(e);
  }

  return (
    <button
      data-slot="button"
      className={`pk-button ${className || ""}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    />
  );
}
