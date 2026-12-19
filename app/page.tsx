import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Numeros from "./components/Numeros";
import Modelos from "./components/Modelos";
import Jornada from "./components/Jornada";
import Mapa from "./components/Mapa";
import Blueprint from "./components/Blueprint";
import Galeria from "./components/Galeria";
import Simulador from "./components/Simulador";
import Loja from "./components/Loja";
import Footer from "./components/Footer";
import AncoraAposCarga from "./components/AncoraAposCarga";

export default function Home() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Numeros />
        <Modelos />
        <Jornada />
        <Mapa />
        <Blueprint />
        <Galeria />
        <Simulador />
        <Loja />
      </main>
      <Footer />
      <AncoraAposCarga />
    </>
  );
}
