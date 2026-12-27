import type { ReactNode } from "react";

/** Remounts on every navigation, which replays the page change: rungs that part left and right. */
export default function Template({ children }: { children: ReactNode }) {
  return <><div className="opening" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>{children}</>;
}
