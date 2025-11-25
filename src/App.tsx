import "./index.css";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";
import { Achievements } from "./components/sections/Achievements";
import { Contact } from "./components/sections/Contact";
import { Experience } from "./components/sections/Experience";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { RootLayout } from "./layouts/RootLayout";

function App() {
  return (
    <RootLayout>
      <Navigation />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />
    </RootLayout>
  );
}

export default App;
