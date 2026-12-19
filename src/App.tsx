import Header from "./components/Header";
import Hero from "./components/Hero";
import Intent from "./components/Intent";
import Services from "./components/Services";
import Process from "./components/Process";
import About from "./components/About";
import GiftCard from "./components/GiftCard";
import Visit from "./components/Visit";
import Footer from "./components/Footer";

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
