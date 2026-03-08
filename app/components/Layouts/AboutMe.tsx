"use client";
import Image from "next/image";
import { motion } from "motion/react";
import BtnContact from "../BtnContact";

export default function AboutMe() {
  return (
    <section id="about" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-background">

      {/* Top-left: NextJS */}
      <motion.div
        className="absolute top-10 left-10"
        initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <Image src="/NextJS.png" alt="Next.js" width={140} height={140} className="drop-shadow-2xl" />
      </motion.div>

      {/* Top-right: React */}
      <motion.div
        className="absolute top-10 right-10"
        initial={{ opacity: 0, scale: 0.7, rotate: 20 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 12 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        viewport={{ once: true }}
      >
        <Image src="/React.png" alt="React" width={130} height={130} className="drop-shadow-2xl" />
      </motion.div>

      {/* Center content */}
      <div className="flex flex-col items-center text-center px-8 z-10 gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-8xl font-extrabold text-white font-(family-name:--font-integral) leading-none"
        >
          ABOUT ME
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true }}
          className="text-white/80 text-lg max-w-125 leading-relaxed"
        >
          With over two years of experience in WEB3, I specialize in building bold
          interfaces and decentralized user experiences. I love collaborating with
          projects that want to stand out and showcase the best of blockchain.
          Let&apos;s create something amazing together!
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <BtnContact />
        </motion.div>
      </div>

      {/* Bottom-left: Tailwind */}
      <motion.div
        className="absolute bottom-10 left-10"
        initial={{ opacity: 0, scale: 0.7, rotate: 20 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 12 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        viewport={{ once: true }}
      >
        <Image src="/Tailwinds.png" alt="Tailwind CSS" width={130} height={130} className="drop-shadow-2xl" />
      </motion.div>

      {/* Bottom-right: Figma */}
      <motion.div
        className="absolute bottom-10 right-10"
        initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true }}
      >
        <Image src="/Figma.png" alt="Figma" width={130} height={130} className="drop-shadow-2xl" />
      </motion.div>

    </section>
  );
}
