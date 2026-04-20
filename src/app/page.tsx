import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Packages } from "@/components/sections/Packages";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <Packages />
      <Footer />
    </main>
  );
}
