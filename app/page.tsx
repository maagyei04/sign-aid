import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Solutions } from "@/components/landing/solutions";
import { Features } from "@/components/landing/features";
import { Security } from "@/components/landing/security";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Solutions />
        <Features />
        <Security />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
