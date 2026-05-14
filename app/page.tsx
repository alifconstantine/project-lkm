import { HeroSection } from "@/components/hero-section";
import { TujuanSection } from "@/components/tujuan-section";
import { MateriSection } from "@/components/materi-section";
import { AnggotaSection } from "@/components/anggota-section";

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <TujuanSection />
      <MateriSection />
      <AnggotaSection />
    </main>
  );
}
