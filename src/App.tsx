import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import About from "./components/sections/About";
import GiftCard from "./components/sections/GiftCard";
import Hero from "./components/sections/Hero";
import Intent from "./components/sections/Intent";
import Process from "./components/sections/Process";
import Services from "./components/sections/Services";
import Visit from "./components/sections/Visit";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intent />
        <Services />
        <Process />
        <About />
        <GiftCard />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
