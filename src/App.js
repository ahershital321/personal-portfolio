import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Education from "./components/Education/Education";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Certificates from "./components/Certificates/Certificates";
import Contact from "./components/Contact/Contact";

function App() {
  return (
    <div className="container">

      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Experience />

      <Education />

      <Projects />

      <Certificates />

      <Contact />

    </div>
  );
}

export default App;
