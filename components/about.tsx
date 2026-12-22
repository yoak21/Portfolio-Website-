"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3 text-left">
        I'm passionate about solving real-world problems through
        technology and building solutions that make a meaningful
        impact. I enjoy exploring new technologies, understanding
        how things work and turning complex challenges into
        practical solutions.
      </p>
       <p className="mb-3 text-left">
        A quick learner who adapts to changing environments
        and enjoys taking on new challenges. I believe in
        continuous learning, collaborating with others and
        constantly improving my engineering skills.
      </p>
    </motion.section>
  );
}
