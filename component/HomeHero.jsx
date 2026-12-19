
"use client";

import { LazyMotion, domAnimation, m } from "framer-motion";

export default function HomeHero() {
  return (
    <div className="flex flex-col justify-center md:justify-center items-center h-[60%] text-amber-50">
      <LazyMotion features={domAnimation}>
        <m.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
          className="flex flex-col justify-center items-center leading-8"
        >
          <p className="lg:text-9xl text-shadow-lg/50 text-6xl md:text-3xl ">
            Asmine
          </p>
          <p className="lg:text-4xl text-shadow-lg/50 text-xl mt-4 ">
            Designing with feeling
          </p>
        </m.div>
      </LazyMotion>
    </div>
  );
}
