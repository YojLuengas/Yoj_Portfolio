import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Dust from './components/Dust';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Cert from './components/Cert';
import Contact from './components/Contact';
import Intro from './components/Intro';

function App() {
  const [introShown, setIntroShown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroShown(true);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);

  if (!introShown) {
    return <Intro />;
  }

  return (
    <div className="bg-gray-950 text-white font-sans scroll-smooth transition-opacity duration-1000">
      <Dust />
       <div className="background-glow" /> 
      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-6">

        <section id="home" className="min-h-screen flex items-center">
          <Home />
        </section>

        <section id="about" className="py-20" data-aos="fade-up">
          <About />
        </section>

        <section id="projects" className="py-20">
          <Projects />
        </section>
        <section id="certs" className="py-20">
          <Cert />
        </section>
        <section id="contact" className="py-20" data-aos="fade-up">
          <Contact />
        </section>

      </main>

    </div>
  );
}

export default App;