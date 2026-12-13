import type { ReactElement } from "react";

export function Arrow({ direction = "forward" }: { direction?: "back" | "forward" }): ReactElement {
  return <span aria-hidden="true">{direction === "back" ? "←" : "→"}</span>;
}

export function DiagonalArrow(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="inline-block align-baseline"
      fill="none"
      height=".76em"
      stroke="currentColor"
      strokeWidth="1.6"
      viewBox="0 0 16 16"
      width=".76em"
    >
      <path d="M1 15 14 2M2 2h12v12" />
    </svg>
  );
}
