"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "./ui/fade-in";

const materiData = [
  {
    num: "01",
    title: "KEPEMIMPINAN DASAR",
    desc: [
      "Mempelajari dasar-dasar kepemimpinan, bagaimana memimpin diri sendiri sebelum memimpin orang lain, dan memahami gaya kepemimpinan yang efektif.",
      "Materi ini mencakup pengenalan berbagai teori kepemimpinan, mulai dari kepemimpinan otoriter hingga transformasional, serta bagaimana menerapkannya di berbagai situasi organisasi.",
      "Peserta juga akan diajak untuk merefleksikan kelebihan dan kelemahan diri melalui analisis SWOT pribadi, sehingga mampu menyusun rencana pengembangan diri sebagai seorang pemimpin masa depan."
    ],
  },
  {
    num: "02",
    title: "MANAJEMEN ORGANISASI",
    desc: [
      "Strategi mengelola organisasi, mulai dari perencanaan, pengorganisasian, hingga evaluasi untuk mencapai tujuan bersama dengan efisien.",
      "Pembahasan berfokus pada pentingnya struktur organisasi yang jelas, pembagian tugas yang adil, serta pengelolaan sumber daya (manusia, dana, waktu) secara optimal.",
      "Simulasi studi kasus akan diberikan untuk mengasah kemampuan peserta dalam menyusun program kerja (proker), mengawasi jalannya kepanitiaan, serta menangani konflik internal secara profesional."
    ],
  },
  {
    num: "03",
    title: "KOMUNIKASI EFEKTIF",
    desc: [
      "Teknik menyampaikan ide dengan jelas, mendengarkan secara aktif, dan menghindari miskomunikasi dalam kerja tim dan publik.",
      "Peserta akan berlatih cara berkomunikasi asertif, yaitu mengemukakan pendapat dengan percaya diri tanpa menyinggung perasaan lawan bicara, yang sangat penting dalam lobi dan negosiasi.",
      "Selain komunikasi verbal, bahasa tubuh (body language) dan komunikasi tulisan (seperti menyusun proposal atau email formal) juga akan dikupas secara tuntas."
    ],
  },
  {
    num: "04",
    title: "PROBLEM SOLVING",
    desc: [
      "Melatih kemampuan berpikir kritis dan analitis dalam menghadapi masalah serta menemukan solusi yang inovatif dan tepat sasaran.",
      "Materi ini memperkenalkan metode pemecahan masalah terstruktur seperti Design Thinking dan Root Cause Analysis (mencari akar masalah lewat metode 5 Why).",
      "Melalui *focus group discussion* (FGD), peserta akan ditantang memecahkan masalah krisis fiktif dalam waktu singkat, melatih insting dalam pengambilan keputusan di bawah tekanan."
    ],
  },
  {
    num: "05",
    title: "PERSONAL BRANDING",
    desc: [
      "Membangun citra diri yang profesional dan positif di era digital untuk meningkatkan peluang karir dan relasi yang bermakna.",
      "Membahas cara memanfaatkan media sosial secara bijak, merapikan portofolio digital (seperti LinkedIn), serta menciptakan *elevator pitch* yang kuat untuk memperkenalkan diri.",
      "Sesi ini bertujuan agar peserta memahami *value* unik mereka sendiri dan mampu memproyeksikannya dengan kredibel kepada audiens publik atau *stakeholders*."
    ],
  },
];

export function MateriSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="materi" className="relative z-10 bg-white rounded-t-[60px] px-10 py-32 flex flex-col items-center">
      <FadeIn y={30} duration={0.8}>
        <h2 className="font-heading text-[#0C0C0C] text-center mb-28" style={{ fontSize: "clamp(3rem, 12vw, 120px)", lineHeight: 1 }}>
          Materi LKM
        </h2>
      </FadeIn>

      <div className="w-full max-w-5xl flex flex-col">
        {materiData.map((item, index) => {
          const isExpanded = expandedId === item.num;

          return (
            <FadeIn key={item.num} delay={index * 0.15} y={40}>
              <motion.div
                whileHover="hover"
                initial="initial"
                onClick={() => setExpandedId(isExpanded ? null : item.num)}
                className="cursor-pointer flex flex-col md:flex-row items-start md:items-center py-10 md:py-12 border-b border-[#0C0C0C]/15 transition-colors duration-500 ease-out hover:bg-gray-100 rounded-2xl px-6 -mx-6"
              >
                <div className="w-full md:w-1/3 mb-4 md:mb-0">
                  <motion.span
                    variants={{
                      initial: { x: 0, scale: 1 },
                      hover: { x: 20, scale: 1.05 },
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="font-black text-[#0C0C0C] block"
                    style={{ fontSize: "clamp(3rem, 10vw, 140px)", lineHeight: 0.8 }}
                  >
                    {item.num}
                  </motion.span>
                </div>
                
                <div className="w-full md:w-2/3 flex flex-col gap-2 overflow-hidden">
                  <h3 className="font-medium uppercase text-[#0C0C0C]" style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}>
                    {item.title}
                  </h3>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: "0.5rem" }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="flex flex-col gap-4 overflow-hidden"
                      >
                        {item.desc.map((paragraph, pIdx) => (
                          <p key={pIdx} className="font-light text-[#0C0C0C]/60 leading-relaxed max-w-2xl" style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}>
                            {paragraph}
                          </p>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
