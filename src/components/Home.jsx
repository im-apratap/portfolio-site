import { RESUME_CONFIG } from '../config/resume.config';
import { HeroOrbitalArt } from '../ui/Blueprint';
import './Home.css';

const Home = () => (
  <section id="home" className="bp-hero">
    {/* Radial-masked drafting grid behind the hero copy */}
    <div className="bp-hero-grid" aria-hidden="true" />

    {/* Pure static hatched aerospace/orbital blueprint SVG */}
    <HeroOrbitalArt />

    <div className="bp-hero-content">
      <a href="#research" className="bp-announcement">
        <span className="bp-announcement-badge">New</span>
        <span className="bp-announcement-text">
          ACM AsiaCCS ’26 published · WebConf ’27 under review
        </span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

      <h1 className="bp-hero-title">
        Auditing AI safety for systems that keep scaling
      </h1>

      <p className="bp-hero-sub">
        I’m Aaditya Pratap — an AI &amp; LLM security research intern at{' '}
        <strong>IIT (BHU), Varanasi</strong> (and IIT Patna). I benchmark multi-turn
        jailbreaks, audit input-side defenses, and build full-stack &amp; Web3 software.
      </p>

      <div className="bp-hero-ctas">
        <a href="#research" className="bp-btn lg primary">
          <span>Explore the research</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        <a
          href={RESUME_CONFIG.RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="bp-btn lg secondary"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" />
            <polyline points="7 10 12 15 17 10" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="12" y1="15" x2="12" y2="3" strokeLinecap="round" />
          </svg>
          <span>Download Resume</span>
        </a>
      </div>
    </div>
  </section>
);

export default Home;
