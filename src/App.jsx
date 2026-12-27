import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Research from './components/Research';
import Skills from './components/Skills';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CommandPalette from './ui/CommandPalette';
import { BlueprintBand } from './ui/Blueprint';

const readInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark';
  try {
    return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

function App() {
  const [theme, setTheme] = useState(readInitialTheme);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#e6e7e1' : '#2e3131');
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="blueprint-shell">
      <div className="blueprint-frame">
        {/* Drafting ruler tick gutters along both dashed frame edges */}
        <div className="blueprint-ruler left" aria-hidden="true" />
        <div className="blueprint-ruler right" aria-hidden="true" />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main>
          <Home />
          <BlueprintBand label="SEC 01" patternId="bp-hatch-sec-01" />
          <Research />
          <BlueprintBand label="SEC 02" patternId="bp-hatch-sec-02" />
          <Skills />
          <BlueprintBand label="SEC 03" patternId="bp-hatch-sec-03" />
          <About />
          <BlueprintBand label="SEC 04" patternId="bp-hatch-sec-04" />
          <Projects />
          <BlueprintBand label="SEC 05" patternId="bp-hatch-sec-05" />
          <Contact />
        </main>
      </div>

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}

export default App;
