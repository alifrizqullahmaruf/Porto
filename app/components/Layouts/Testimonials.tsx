"use client";
import { motion } from "motion/react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Sarah K.",
    role: "Founder, Petlove",
    text: "Alif delivered a stunning Web3 interface that our users absolutely love. The attention to detail is unmatched.",
    avatar: "https://i.pravatar.cc/80?img=1",
  },
  {
    id: 2,
    name: "Marcus L.",
    role: "CEO, YO Studio",
    text: "Working with Alif was seamless. He understood our brand identity and translated it perfectly into code.",
    avatar: "https://i.pravatar.cc/80?img=3",
  },
  {
    id: 3,
    name: "Rina T.",
    role: "Art Director, Fake Angel NFT",
    text: "The NFT showcase he built for us went viral. Bold, clean, and perfectly decentralized.",
    avatar: "https://i.pravatar.cc/80?img=5",
  },
  {
    id: 4,
    name: "David W.",
    role: "Product Lead, Van Go",
    text: "Fast turnaround, great communication, and the final product exceeded expectations by a mile.",
    avatar: "https://i.pravatar.cc/80?img=7",
  },
  {
    id: 5,
    name: "Aisha M.",
    role: "Brand Strategist, Bochill",
    text: "Alif brings both design sensibility and technical depth — a rare combo in the Web3 space.",
    avatar: "https://i.pravatar.cc/80?img=9",
  },
  {
    id: 6,
    name: "Jono R.",
    role: "CTO, Broco",
    text: "Smart contract integration was flawless. The UI he built on top made the whole dApp feel premium.",
    avatar: "https://i.pravatar.cc/80?img=11",
  },
];

export default function Testimonials() {
  return (
    <section id="customers" className="w-full bg-background py-24 px-28.25">
      {/* Heading dengan emoji — sesuai desain */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-white text-6xl font-extrabold font-(family-name:--font-integral) mb-10 leading-tight"
      >
        What Clients<br />Are Saying{" "}
        <span className="not-italic text-5xl">😊</span>
      </motion.h2>

      {/* Avatar row — horizontal scroll of circles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="flex gap-3 mb-12 flex-wrap"
      >
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            viewport={{ once: true }}
            className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white/20 hover:border-fuchsia-500 transition-colors duration-300 shrink-0 cursor-pointer"
          >
            <Image src={t.avatar} alt={t.name} fill className="object-cover" />
          </motion.div>
        ))}
      </motion.div>

      {/* Review list — vertikal, setiap item adalah satu baris review */}
      <div className="flex flex-col divide-y divide-white/10">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
            viewport={{ once: true }}
            className="group flex items-center gap-6 py-6 hover:bg-white/2 transition-colors duration-300 rounded-xl px-2"
          >
            {/* Avatar kecil */}
            <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-white/10">
              <Image src={t.avatar} alt={t.name} fill className="object-cover" />
            </div>

            {/* Name + role */}
            <div className="w-48 shrink-0">
              <p className="text-white font-semibold text-sm">{t.name}</p>
              <p className="text-fuchsia-400 text-xs">{t.role}</p>
            </div>

            {/* Review text */}
            <p className="text-white/60 text-sm leading-relaxed flex-1">
              &ldquo;{t.text}&rdquo;
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
