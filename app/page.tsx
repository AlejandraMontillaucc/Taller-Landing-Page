import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Products from "@/components/Products";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#fdf6f3] min-h-screen">
  <Navbar />
  <Hero />
  <Menu />
  <Footer />
</main>
  );
}