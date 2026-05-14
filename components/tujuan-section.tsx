"use client";

import { motion } from "framer-motion";
import { AnimatedScrollText } from "./ui/animated-scroll-text";
import { FadeIn } from "./ui/fade-in";
import Image from "next/image";

export function TujuanSection() {
  return (
    <section id="tujuan" className="relative min-h-screen bg-[#0C0C0C] px-10 py-20 flex flex-col items-center justify-center overflow-hidden z-20">
      
      {/* Decorative 3D Corners */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute top-[4%] left-[4%] w-[120px] sm:w-[160px] md:w-[210px] opacity-80"
      >
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" alt="Moon 3D" className="w-full h-auto object-contain" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute bottom-[8%] left-[10%] w-[100px] sm:w-[140px] md:w-[180px] opacity-80"
      >
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" alt="Abstract 3D" className="w-full h-auto object-contain" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
        className="absolute top-[4%] right-[4%] w-[120px] sm:w-[160px] md:w-[210px] opacity-80"
      >
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" alt="Lego 3D" className="w-full h-auto object-contain" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
        className="absolute bottom-[8%] right-[10%] w-[130px] sm:w-[170px] md:w-[220px] opacity-80"
      >
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" alt="Shapes 3D" className="w-full h-auto object-contain" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 md:gap-24">
        <FadeIn y={40} duration={1}>
          <h2 className="font-heading italic text-white text-center" style={{ fontSize: "clamp(3rem, 12vw, 120px)", lineHeight: 1 }}>
            Tujuan LKM
          </h2>
        </FadeIn>

        <div className="max-w-[800px] text-center">
          <AnimatedScrollText 
            text="Tujuan utama Latihan Kepemimpinan Mahasiswa adalah membentuk karakter pemimpin masa depan yang berintegritas, tangguh, dan mampu membawa perubahan positif. Kami berdedikasi untuk mencetak generasi yang tidak hanya unggul dalam akademik, tetapi juga memiliki soft skill yang luar biasa. Melalui materi intensif, peserta dilatih berpikir kritis, memecahkan masalah, dan berkolaborasi secara optimal."
            className="text-[#D7E2EA] font-medium leading-relaxed justify-center"
            style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
            offset={["start 0.85", "start 0.3"]}
          />
        </div>
      </div>

    </section>
  );
}
