import { setRequestLocale } from "next-intl/server";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import { ContactModalProvider } from "@/components/ContactModal";
import Footer from "@/components/Footer";
import GitMarquee from "@/components/GitMarquee";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PixelBanner from "@/components/PixelBanner";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import WhoWeAre from "@/components/WhoWeAre";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ContactModalProvider>
      <Header />
      <main>
        <Hero />
        <GitMarquee />
        <Services />
        <WhoWeAre />
        <PixelBanner />
        <Projects />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </ContactModalProvider>
  );
}
