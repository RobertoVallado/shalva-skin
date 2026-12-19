import type { Variant } from "./config/pages";
import { VariantContext } from "./hooks/useVariant";
import ContactBubble from "./components/layout/ContactBubble";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import GiftCard from "./components/full/GiftCard";
import Intent from "./components/full/Intent";
import Process from "./components/full/Process";
import PromoStrip from "./components/full/PromoStrip";

export default function App({ variant }: { variant: Variant }) {
  const full = variant === "full";

  return (
    <VariantContext.Provider value={variant}>
      {full && <PromoStrip />}
      <Header />
      <main>
        <Hero />
        {full && <Intent />}
        <Services />
        {full && <Process />}
        <About />
        {full && <GiftCard />}
        <Contact />
      </main>
      <Footer />
      <ContactBubble />
    </VariantContext.Provider>
  );
}
