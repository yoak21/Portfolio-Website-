
"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { skillsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.04 * index,
      duration: 0.3,
    },
  }),
};

export default function Skills() {
  const { ref } = useSectionInView("Skills");

  return (
    <section
      id="skills"
      ref={ref}
      className="mb-28 max-w-[53rem] scroll-mt-28 sm:mb-40"
    >
      <SectionHeading>Technical Skills</SectionHeading>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        {skillsData.map((group, groupIndex) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: groupIndex * 0.08 }}
            className={`rounded-2xl border border-black/[0.08]
              bg-white p-5 shadow-sm
              dark:border-white/10 dark:bg-white/[0.05]
              ${
                group.category === "Backend & Databases" ||
                group.category === "AI & Generative AI"
                  ? "sm:col-span-2"
                  : ""
              }`}
          >
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {group.category}
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {group.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  variants={fadeInAnimationVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  custom={index}
                  className="rounded-lg border border-black/[0.08]
                    bg-gray-50 px-3 py-2 text-sm text-gray-700
                    transition hover:-translate-y-0.5 hover:bg-gray-100
                    dark:border-white/10 dark:bg-white/[0.06]
                    dark:text-white/80 dark:hover:bg-white/10"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
