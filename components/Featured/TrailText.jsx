import React from "react";
import { useTrail, a } from "@react-spring/web";
import { useInView } from "react-intersection-observer";

export const Trail = ({ children, callback, ...props }) => {
  const items = React.Children.toArray(children);
  const [ref, open] = useInView({ rootMargin: "-50px 0px" });
  const trail = useTrail(items.length, {
    config: { mass: 5, tension: 1000, friction: 200 },
    opacity: open ? 1 : 0,
    y: open ? 0 : 20,
    from: { opacity: 0, y: 20 },
    onRest: () => callback(open),
  });

  return (
    <span className="block" {...props} ref={ref}>
      {trail.map((style, index) => (
        <a.span key={index} className="block" style={style}>
          {items[index]}
        </a.span>
      ))}
    </span>
  );
};
