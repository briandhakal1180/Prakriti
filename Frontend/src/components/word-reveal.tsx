import {
  cloneElement,
  Fragment,
  isValidElement,
  type ReactNode,
} from "react";
import WordAnimator from "@/components/word-animator";

const VOID_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "source",
  "track",
  "wbr",
]);

// Runs where the children are still plain text (server render or a client
// component). Text coming from the RSC payload is opaque on the client, so the
// split has to happen before it crosses that boundary.
function splitWords(
  node: ReactNode,
  key: string,
  counter: { i: number }
): ReactNode[] {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
      .split(/(\s+)/)
      .map((part, idx) => {
        if (!part) return null;
        if (!part.trim()) {
          return <Fragment key={`${key}-${idx}`}> </Fragment>;
        }
        return (
          <span className="word-mask" key={`${key}-${idx}`}>
            <span className="word" style={{ "--i": counter.i++ } as React.CSSProperties}>
              {part}
            </span>
          </span>
        );
      });
  }
  if (Array.isArray(node)) {
    return node.flatMap((child, idx) => splitWords(child, `${key}-${idx}`, counter));
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    if (typeof node.type === "string" && VOID_TAGS.has(node.type)) {
      return [node];
    }
    return [
      cloneElement(node, {
        key,
        children: splitWords(node.props.children ?? "", `${key}-c`, counter),
      }),
    ];
  }
  return [node];
}

export default function WordReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const counter = { i: 0 };
  return (
    <WordAnimator className={className}>
      {splitWords(children, "w", counter)}
    </WordAnimator>
  );
}
