import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Showreel } from './components/Showreel';
import { AccensaFilm } from './components/AccensaFilm';
import { AccensaCase } from './components/AccensaCase';
import { Projects } from './components/Projects';
import { Products } from './components/Products';
import { WorkIndex } from './components/WorkIndex';
import { Showcase } from './components/Showcase';
import { HowItWorks } from './components/HowItWorks';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useReveal } from './lib/hooks';

export function App() {
  useReveal();

  return (
    <>
      <Header />
      <main id="top">
        <Hero />

        <section className="section section--field-deep" id="reel" aria-label="Showreel">
          <div className="wrap" data-reveal>
            <Showreel />
          </div>
        </section>

        <section className="section section--field-surface" id="accensa-film" aria-label="Accensa case film">
          <div className="wrap" data-reveal>
            <AccensaFilm />
          </div>
        </section>

        <AccensaCase />
        <Projects />
        <Products />
        <WorkIndex />
        <Showcase />
        <HowItWorks />
        <Stats />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
