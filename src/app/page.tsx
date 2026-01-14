import { Navbar } from "@/components/Navbar";
import Hero from "@/components/HeroSection";
import Main from "@/components/Main";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="pt-24">
        <Hero />
        <Main />
        <Footer />
      </div>
    </>
  );
}
