"use client";
import Image from "next/image";
import { motion } from "motion/react";

const projects = [
  {
    num: "01",
    title: "KOCHENG",
    tag: "Branding",
    images: [1, 2, 3, 4, 5, 6],
  },
  {
    num: "02",
    title: "PETLOVE",
    tag: "Web Design",
    images: [7, 8, 9, 10, 11, 12],
  },
  {
    num: "03",
    title: "FAKE ANGEL",
    tag: "NFT",
    images: [13, 14, 15, 16, 17, 18],
  },
  {
    num: "04",
    title: "VAN GO",
    tag: "Web3",
    images: [19, 20, 21, 22, 23, 24],
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      viewport={{ once: true }}
      className="group border border-white/10 rounded-2xl p-6 hover:border-fuchsia-500/40 transition-colors duration-300 cursor-pointer"
    >
      {/* Header row */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-4">
          <span className="text-white/30 text-sm font-bold font-(family-name:--font-integral)">
            {project.num}
          </span>
          <h3 className="text-white text-2xl font-extrabold font-(family-name:--font-integral) group-hover:text-fuchsia-400 transition-colors duration-300">
            {project.title}
          </h3>
          <span className="text-fuchsia-500 text-xs font-(family-name:--font-integral) uppercase tracking-widest border border-fuchsia-500/40 rounded-full px-3 py-1">
            {project.tag}
          </span>
        </div>
        <span className="text-white/30 text-xs font-(family-name:--font-integral) uppercase tracking-widest group-hover:text-fuchsia-400 transition-colors duration-300">
          VIEW PROJECT →
        </span>
      </div>

      {/* Thumbnail grid: 3 kolom × 2 baris */}
      <div className="grid grid-cols-3 gap-2 rounded-xl overflow-hidden">
        {project.images.map((id) => (
          <div key={id} className="relative aspect-4/3 overflow-hidden rounded-lg">
            <Image
              src={`https://picsum.photos/400/300?random=${id}`}
              alt={`${project.title} preview ${id}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="w-full bg-background py-24 px-28.25">
      {/* Section header */}
      <div className="flex items-center justify-between mb-12">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-white text-8xl font-extrabold font-(family-name:--font-integral) leading-none"
        >
          PROJECTS
        </motion.h2>

        <motion.button
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="btn-gradient-border px-8 py-3 text-white font-bold font-(family-name:--font-integral) tracking-widest text-sm hover:opacity-90 transition-opacity duration-200"
        >
          VIEW ALL PROJECTS →
        </motion.button>
      </div>

      {/* 2-column card grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.num} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
