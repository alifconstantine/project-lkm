"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BlurText } from "./ui/blur-text";
import { FadeIn } from "./ui/fade-in";
import { MagnetButton } from "./ui/magnet-button";

export function HeroSection() {
  return (
    <section className="relative w-full h-[100dvh] flex flex-col justify-between overflow-hidden z-10 bg-black">
      {/* Background Video */}
      <video
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260317_100335_dc625816-c3c1-4b00-b93e-4cb301cf5ea5.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Navbar */}
      <nav className="fixed top-8 left-0 right-0 z-50 flex flex-row items-center justify-between px-8 lg:px-16 w-full">
        <div className="flex-1">
          <span className="font-heading text-2xl text-white tracking-tight">LKM 2026</span>
        </div>

        <div className="hidden md:flex liquid-glass rounded-full px-6 py-2.5 items-center gap-8">
          {["Beranda", "Tujuan", "Materi", "Anggota"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/90 hover:scale-105 transition-transform"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex-1 flex justify-end">
          <div className="flex liquid-glass rounded-full px-6 py-2.5 items-center">
            <span className="text-sm font-medium text-white/90 hover:scale-105 transition-transform">
              Informatika 2025
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pt-24 pb-[200px]">
        <FadeIn y={20} delay={0.2}>
          <div className="liquid-glass rounded-full px-4 py-1.5 mb-6">
            <span className="text-sm text-white/90 font-medium">Kelompok 1 - LKM 2026</span>
          </div>
        </FadeIn>

        <h1 className="font-heading text-white text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.85] tracking-tight max-w-4xl mb-6">
          <BlurText text="Latihan Kepemimpinan Mahasiswa" delay={0.4} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-[calc(1rem+3px)] md:text-[calc(1.125rem+3px)] text-white/80 max-w-2xl leading-tight tracking-[-0.05em] mb-10"
        >
          Melalui Latihan Kepemimpinan Mahasiswa, kami hadir untuk melatih integritas, kolaborasi, dan visi strategis di era digital. Jangan lewatkan kesempatan untuk mengembangkan potensi terbaikmu.
        </motion.p>
      </div>
    </section>
  );
}
