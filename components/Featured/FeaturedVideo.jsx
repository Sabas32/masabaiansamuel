import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";

const FeaturedVideo = ({ sectionRef }) => {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
    layoutEffect: false,
  });

  const [zoomed, setZoomed] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setZoomed(value > 0.5);
  });

  return (
    <div className="relative mx-auto aspect-[856/1024] w-full max-w-[22rem] overflow-hidden rounded-3xl lg:max-w-none">
      <motion.div className="absolute inset-0" initial={false} animate={{ scale: zoomed ? 1.08 : 1 }}>
        <Image
          src="/images/profile/masaba-ian-samuel.jpg"
          alt="Portrait of Masaba Ian Samuel"
          fill
          priority
          sizes="(max-width: 399px) calc(100vw - 3rem), (max-width: 1023px) 352px, 28.5vw"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
};

export default FeaturedVideo;
