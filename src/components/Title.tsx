import { Fragment, type ElementType } from "react";

/** Heading whose words rise into place (GSAP, see Motion.tsx). */
export default function Title({
  as: Tag = "h2",
  children,
  className = "",
  id,
}: {
  as?: ElementType;
  children: string;
  className?: string;
  id?: string;
}) {
  const words = children.split(" ");
  return (
    <Tag className={`title ${className}`} data-words id={id} aria-label={children}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
