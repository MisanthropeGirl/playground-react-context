import type { JSX } from "react";

interface ChildProps {
  children?: JSX.Element;
}

function Child({ children }: ChildProps) {
  return <div>{children}</div>;
}

export default Child;
