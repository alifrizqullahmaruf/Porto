"use client";
import { motion } from "motion/react";

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-background py-24 px-28.25">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Left: Heading */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="lg:w-1/2 shrink-0"
        >
          <h2 className="text-white text-7xl font-extrabold font-(family-name:--font-integral) leading-none">
            LET&apos;S<br />GET IN<br />TOUCH
          </h2>
          <p className="text-white/50 mt-6 text-sm leading-relaxed max-w-xs">
            Have a project in mind? Send a message and let&apos;s build something
            bold together.
          </p>
          <p className="text-fuchsia-400 mt-4 text-sm">alif@example.com</p>
        </motion.div>

        {/* Right: Form */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 flex flex-col gap-4 w-full"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-fuchsia-500 transition-colors duration-200"
            />
            <input
              type="email"
              placeholder="Email"
              className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-fuchsia-500 transition-colors duration-200"
            />
          </div>
          <input
            type="tel"
            placeholder="Phone"
            className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-fuchsia-500 transition-colors duration-200"
          />
          <textarea
            placeholder="Message"
            rows={5}
            className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-fuchsia-500 transition-colors duration-200 resize-none"
          />
          <button
            type="submit"
            className="btn-gradient-border self-start px-10 py-4 text-white font-bold font-(family-name:--font-integral) tracking-widest text-sm hover:opacity-90 transition-opacity duration-200"
          >
            SEND
          </button>
        </motion.form>
      </div>
    </section>
  );
}
