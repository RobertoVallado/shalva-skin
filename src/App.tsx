import ContactBubble from "./components/layout/ContactBubble";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import Appointment from "./components/sections/Appointment";
import Contact from "./components/sections/Contact";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Appointment />
        <Contact />
      </main>
      <Footer />
      <ContactBubble />
    </>
  );
}
