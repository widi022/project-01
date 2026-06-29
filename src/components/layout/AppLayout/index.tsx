import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export function AppLayout({ children, compact = false }: { children: React.ReactNode; compact?: boolean }) {
  return (
    <main className="min-h-screen bg-white text-[#080b13]">
      <Navbar compact={compact} />
      {children}
      <Footer />
    </main>
  );
}

