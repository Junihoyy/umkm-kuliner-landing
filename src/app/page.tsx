import Footer from "@/components/home/Footer";
import Hero from "@/components/home/Hero";
import Layanan from "@/components/home/Layanan";
import MenuFavorit from "@/components/home/MenuFavorit";
import MenuReguler from "@/components/home/MenuReguler";
import Testimoni from "@/components/home/Testimoni";
import Welcome from "@/components/home/Welcome";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Welcome />
        <MenuFavorit />
        <Layanan />
        <MenuReguler />
        <Testimoni />
      </main>
      <Footer />
    </>
  );
}
