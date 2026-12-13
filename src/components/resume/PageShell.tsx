import type { ReactElement, ReactNode } from "react";

import { SkipLink } from "./SkipLink";

export function PageShell({
  children,
  home,
}: {
  children: ReactNode;
  home?: boolean;
}): ReactElement {
  return (
    <>
      <SkipLink />
      <div
        className={
          home
            ? "portfolio"
            : "mx-auto max-w-[43.5rem] px-6 py-16 sm:px-10 lg:max-w-[58rem] lg:py-28"
        }
      >
        <main className="outline-none" id="main" tabIndex={-1}>
          {children}
        </main>
      </div>
    </>
  );
}
