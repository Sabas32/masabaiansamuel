import { a, useSpring } from "@react-spring/web";
import { Trail } from "./TrailText";
import React from "react";

const Header = () => {
  const [horizontal, api] = useSpring(() => ({
    transform: "translateX(0%)",
  }));

  const slideFirstLine = (open) =>
    api.start({ transform: `translateX(${open ? "20%" : "0%"})` });
  return (
    <h2
      id="about-heading"
      className="relative z-10 text-center text-[clamp(2.5rem,9.5vw,9rem)] font-semibold leading-none tracking-[-0.07em] lg:text-left"
    >
      <Trail callback={slideFirstLine}>
        <a.span className="block w-fit max-lg:mx-auto max-lg:!transform-none" style={horizontal}>
          Designing Clear
        </a.span>
        <span>Digital Experiences</span>
      </Trail>
    </h2>
  );
};

export default Header;
