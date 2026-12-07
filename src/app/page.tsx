import { Navbar } from "@/components/navbar";
import { Features } from "@/components/sections/features";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { ProCallout } from "@/components/sections/pro-callout";

// Reorder or remove sections here.
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Features />
        <ProCallout />
      </main>
      <Footer />
    </>
  );
}
