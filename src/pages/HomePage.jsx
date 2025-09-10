import Navbar from "../components/Navbar";
import About from "../sections/About";
import Art from "../sections/Art";
import Cocktails from "../sections/Cocktails";
import Contact from "../sections/Contact";
import Hero from "../sections/Hero";
import Menu from "../sections/Menu";

const HomePage = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Cocktails/>
      <About/>
      <Art/>
      <Menu/>
      <Contact/>
    </main>
  );
};

export default HomePage;
