"use client";
import { motion } from "motion/react";

const services = [
  { num: "01", title: "FRONT DEVELOPMENT" },
  { num: "02", title: "WEB UI/UX DESIGN" },
  { num: "03", title: "SMART CONTRACT INTEGRATION" },
];

export default function Services() {
  return (
    <section className="w-full bg-white py-24 px-[113px]">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-black text-8xl font-extrabold font-(family-name:--font-integral) mb-16 leading-none"
      >
        SERVICES
      </motion.h2>

      <div className="flex flex-col divide-y divide-black/10">
        {services.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="group flex items-center gap-8 py-8 cursor-default"
          >
            <span className="text-black/20 text-2xl font-bold font-(family-name:--font-integral) group-hover:text-fuchsia-500 transition-colors duration-300">
              {s.num}
            </span>
            <h3 className="text-black text-4xl md:text-5xl font-extrabold font-(family-name:--font-integral) group-hover:translate-x-3 transition-transform duration-300">
              {s.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
