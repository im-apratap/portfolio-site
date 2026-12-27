import {
  SiPython,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiPytorch,
  SiSupabase,
  SiPostgresql,
  SiSolana,
  SiRust,
} from 'react-icons/si';
import { RESUME_CONFIG } from '../config/resume.config';
import './About.css';

const ECOSYSTEM = [
  { name: 'Python', Icon: SiPython },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'React', Icon: SiReact },
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'PyTorch', Icon: SiPytorch },
  { name: 'Supabase', Icon: SiSupabase },
  { name: 'PostgreSQL', Icon: SiPostgresql },
  { name: 'Solana', Icon: SiSolana },
  { name: 'Rust', Icon: SiRust },
];

const About = () => (
  <section id="about" className="bp-about">
    <div className="bp-eco-copy">
      <h2 className="bp-eco-title">One researcher, full stack</h2>
      <p className="bp-eco-text">
        I’m a B.Tech Electrical &amp; Electronics Engineering undergrad at{' '}
        <strong>Nalanda College of Engineering, Chandi</strong> (2024–2028 · CPI 7.8/10).
        My primary research base is <strong>IIT (BHU), Varanasi</strong> (Dec 2025 –
        Present), alongside LLM security research at <strong>IIT Patna</strong> (Nov 2026
        – Present).
      </p>
      <p className="bp-eco-text">
        From statistical jailbreak evaluations and financial knowledge-graph audits to
        zero-signup encrypted workspaces and Solana mobile apps, I care about systems
        whose claims hold up under adversarial testing.
      </p>

      <div className="bp-eco-meta">
        <span>
          <strong className="bp-inline-code">ROLE</strong> AI &amp; LLM Security Intern
        </span>
        <span>
          <strong className="bp-inline-code">PRIMARY</strong> IIT (BHU), Varanasi
        </span>
        <span>
          <strong className="bp-inline-code">BASE</strong> Chandi, Bihar · Remote-ready
        </span>
      </div>

      <div className="bp-eco-actions">
        <a
          href={RESUME_CONFIG.RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="bp-btn sm secondary"
        >
          Download Resume
        </a>
        <a
          href="https://github.com/im-apratap"
          target="_blank"
          rel="noopener noreferrer"
          className="bp-btn sm secondary"
        >
          GitHub Profile
        </a>
      </div>
    </div>

    <div className="bp-eco-grid" aria-label="Core technologies">
      {ECOSYSTEM.map((item) => (
        <div key={item.name} className="bp-eco-tile">
          <item.Icon className="bp-eco-icon" aria-hidden="true" />
          <span className="bp-eco-name">{item.name}</span>
        </div>
      ))}
    </div>
  </section>
);

export default About;
