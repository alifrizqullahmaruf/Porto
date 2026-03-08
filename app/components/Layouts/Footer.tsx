"use client";
import Image from "next/image";
import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-background overflow-hidden pt-24 pb-10">
      {/* Main brand — "ALIF RIZM" dua baris besar sesuai desain */}
      <div className="relative px-28.25 flex items-end justify-between">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-white font-extrabold font-(family-name:--font-integral) leading-none text-[120px] xl:text-[160px] z-10 relative"
        >
          ALIF<br />RIZM
        </motion.h2>

        {/* Shapes cluster — kanan bawah, sesuai desain */}
        <div className="relative w-64 h-64 shrink-0 mb-4">
          {/* Star kiri atas */}
          <motion.div
            className="absolute top-0 left-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          >
            <Image src="/Star.png" alt="Star" width={90} height={90} />
          </motion.div>

          {/* Circle tengah kanan */}
          <motion.div
            className="absolute top-8 right-0"
            animate={{ rotate: -360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          >
            <Image src="/Circle.png" alt="Circle" width={80} height={80} />
          </motion.div>

          {/* Square bawah kiri */}
          <motion.div
            className="absolute bottom-0 left-10"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <Image src="/Square.png" alt="Square" width={80} height={80} />
          </motion.div>

          {/* Star kecil bawah kanan */}
          <motion.div
            className="absolute bottom-4 right-4"
            animate={{ rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Image src="/Star.png" alt="Star2" width={55} height={55} />
          </motion.div>
        </div>
      </div>

      {/* Divider + copyright row */}
      <div className="border-t border-white/10 mt-10 pt-6 px-28.25 flex items-center justify-between">
        <p className="text-white/30 text-xs tracking-widest font-(family-name:--font-integral)">
          © {new Date().getFullYear()} ALIF RIZM. ALL RIGHTS RESERVED.
        </p>
        <p className="text-white/30 text-xs tracking-widest font-(family-name:--font-integral)">
          WEB3 FRONT END DEVELOPER
        </p>
      </div>
    </footer>
  );
}
