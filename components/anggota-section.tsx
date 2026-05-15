"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const anggotaData = [
  {
    id: "01",
    role: "KETUA",
    name: "Rakha Fauzan Nugraha",
    linkedin: "https://www.linkedin.com/in/rakha-nugraha-3131413a7?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/asrakkiww",
    photo: "rakha.jpeg"
  },
  {
    id: "02",
    role: "Anggota",
    name: "Alif Farhanul Hakim",
    linkedin: "https://www.linkedin.com/in/alif-farhanul-hakim-b9530133b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/alifff.py",
    photo: "alif.jpg.jpeg"
  },
  {
    id: "03",
    role: "Anggota",
    name: "Diwa Nisfiya Sya'bani",
    linkedin: "https://www.linkedin.com/in/diwa-nisfiya-sya-bani-018a6a403?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/dnisfiyaa_?igsh=MWI0ZzF4ZnllN2s0eQ==",
    photo: "diwa.jpeg"
  },
  {
    id: "04",
    role: "Anggota",
    name: "Muhammad Fatan Labiba",
    linkedin: "https://www.linkedin.com/in/muhammad-fatan-labiba-09b805375?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    instagram: "https://www.instagram.com/fatanlabibaa",
    photo: "fatan.jpeg"
  },
  {
    id: "05",
    role: "Anggota",
    name: "Hasna Nazma Syahidah",
    linkedin: "https://www.linkedin.com/in/hasna-nazma-syahidah-62634340a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/hnzsyy",
    photo: "hasna.jpeg"
  },
  {
    id: "06",
    role: "Anggota",
    name: "Hifzan",
    linkedin: "https://www.linkedin.com/in/muhammad-ilyas-maulana-62634340a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/mhmmadilyas.m",
    photo: "hifzan.jpg"
  },
  {
    id: "07",
    role: "Anggota",
    name: "Muhammad Ilyas Maulana",
    linkedin: "https://www.linkedin.com/in/muhammad-ilyas-maulana-62634340a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/mhmmadilyas.m",
    photo: "ilyas.jpeg"
  },
  {
    id: "08",
    role: "Anggota",
    name: "Diwanti Najma Tsaqib",
    linkedin: "https://www.linkedin.com/in/diwanti-najma-tsaqib",
    instagram: "https://www.instagram.com/dnjtsqb?igsh=azc5c2k0ZnN0b3Rx",
    photo: "najma.png"
  },
  {
    id: "09",
    role: "Anggota",
    name: "Silfa Fauzani",
    linkedin: "https://www.linkedin.com/in/silfa-fauzani-4ab653392?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    instagram: "https://www.instagram.com/Silfafb_",
    photo: "Silfa.jpeg"
  }
];

function Card({ project, index, progress, range, targetScale }: { project: any, index: number, progress: any, range: number[], targetScale: number }) {
  const containerRef = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={containerRef} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ scale, top: `calc(-5vh + ${index * 25}px)` }} 
        className="relative flex flex-col gap-6 transform-origin-top w-full max-w-5xl rounded-[60px] border-2 border-[#D7E2EA]/20 bg-black/50 backdrop-blur-xl p-8"
      >
        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-6">
            <span className="font-black text-white" style={{ fontSize: "clamp(3rem, 8vw, 100px)", lineHeight: 0.8 }}>{project.id}</span>
            <div className="flex flex-col">
              <span className="text-white/60 uppercase text-xs tracking-widest">{project.role}</span>
              <h3 className="text-white font-medium text-2xl md:text-4xl">{project.name}</h3>
            </div>
          </div>
          <button className="rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-[#D7E2EA] uppercase tracking-widest text-sm font-medium hover:bg-[#D7E2EA]/10 transition-colors">
            View Profile
          </button>
        </div>

        {/* Bottom Row - Image Grid */}
        <div className="flex flex-col md:flex-row gap-4 h-full">
          {/* Left Column (40%) */}
          <div className="w-full md:w-[40%] flex flex-col gap-4">
            {project.linkedin ? (
              <a href={project.linkedin} target="_blank" rel="noreferrer" className="w-full relative overflow-hidden rounded-[50px] group bg-[#0077b5] flex items-center justify-center hover:bg-[#0077b5]/80 transition-colors" style={{ height: "clamp(130px, 16vw, 230px)" }}>
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" alt="LinkedIn" className="w-16 h-16 md:w-24 md:h-24 object-contain transition-transform duration-700 ease-out group-hover:scale-110" />
              </a>
            ) : (
              <div className="w-full relative overflow-hidden rounded-[50px] bg-white/5 flex items-center justify-center" style={{ height: "clamp(130px, 16vw, 230px)" }}>
                <span className="text-white/30 font-medium tracking-widest text-sm uppercase">No LinkedIn</span>
              </div>
            )}
            
            {project.instagram ? (
              <a href={project.instagram} target="_blank" rel="noreferrer" className="w-full relative overflow-hidden rounded-[50px] group flex items-center justify-center" style={{ height: "clamp(160px, 22vw, 340px)" }}>
                <img src="/3c0b5296e29c391d50a7580b3e949a34.jpg" alt="Instagram" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
              </a>
            ) : (
              <div className="w-full relative overflow-hidden rounded-[50px] bg-white/5 flex items-center justify-center" style={{ height: "clamp(160px, 22vw, 340px)" }}>
                <span className="text-white/30 font-medium tracking-widest text-sm uppercase">No Instagram</span>
              </div>
            )}
          </div>
          {/* Right Column (60%) */}
          <div className="w-full md:w-[60%] relative overflow-hidden rounded-[50px] group h-[300px] md:h-auto">
            <img src={project.photo} alt={project.name} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
          </div>
        </div>

      </motion.div>
    </div>
  );
}

export function AnggotaSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section id="anggota" className="relative z-20 bg-[#0C0C0C] rounded-t-[60px] -mt-14 px-5 sm:px-10 py-32">
      <h2 className="font-heading text-white text-center mb-20" style={{ fontSize: "clamp(3rem, 12vw, 120px)", lineHeight: 1 }}>
        Anggota Kelompok
      </h2>

      <div ref={containerRef} className="relative w-full pb-[10vh]">
        {anggotaData.map((project, i) => {
          const targetScale = 1 - ((anggotaData.length - 1 - i) * 0.02);
          const rangeStart = i * (1 / anggotaData.length);
          return (
            <Card 
              key={project.id} 
              index={i} 
              project={project} 
              progress={scrollYProgress} 
              range={[rangeStart, 1]} 
              targetScale={targetScale} 
            />
          );
        })}
      </div>
    </section>
  );
}
