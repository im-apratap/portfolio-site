import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Research from './components/Research';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AltitudeRail from './ui/AltitudeRail';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Static GPU-composited Orion Nebula backdrop stack — zero scroll repaints. */}
      <div className="backdrop" aria-hidden>
        <div className="layer-gradient" />
        <div className="layer-nebula" />
        <div className="layer-scrim" />
        <div className="layer-dots dot-matrix" />
        <div className="layer-grid grid-lines-strong" />
        <div className="layer-vignette" />
      </div>

      <AltitudeRail />
      <Navbar />
      <main>
        <Home />
        <About />
        <Research />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
