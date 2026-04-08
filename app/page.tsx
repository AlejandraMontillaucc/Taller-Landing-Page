import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#fdf6f3] min-h-screen">

      <Navbar />
      <Hero />
      <Menu />
      <section className="bg-[#b91c1c] text-white px-10 py-10 text-center rounded-[30px] mx-10 mt-10">
        
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Dakingo – Your Celebration Partner
        </h2>

        <p className="mt-3 text-white/80 text-sm md:text-base max-w-2xl mx-auto">
          Making every moment sweeter with freshly baked delights crafted with love.
        </p>

      </section>

      <Footer />

    </main>
  );
}