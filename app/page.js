import Hero from "@/app/components/hero";
import FirmSection from "@/app/components/firmSection";
import LexLedgerSection from "@/app/components/lexledgerSection";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FirmSection />
      <LexLedgerSection />
    </main>
  );
}