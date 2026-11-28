import { ViewTransition } from "react";

/** Re-mounts on every navigation, so each route change cross-fades through the View Transitions API. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
