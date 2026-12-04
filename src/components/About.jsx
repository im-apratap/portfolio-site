import GlassCard from '../ui/GlassCard';
import Reveal, { SectionHead } from '../ui/Reveal';
import './About.css';

const HIGHLIGHTS = [
  { icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', label: 'LLM Safety' },
  { icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0013 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z', label: 'Defense Auditing' },
  { icon: 'M13 10V3L4 14h7v7l9-11h-7z', label: 'Systems Builder' },
  { icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z', label: 'Reproducible Science' },
];

const FACTS = [
  { k: 'ROLE', v: 'AI & LLM Security Research Intern' },
  { k: 'PRIMARY LAB', v: 'IIT (BHU), Varanasi (Dec 2025 – Present)' },
  { k: 'ALSO AT', v: 'IIT Patna (Nov 2026 – Present)' },
  { k: 'FOCUS', v: 'Defenses · FinReflectKG · Multi-turn Jailbreaks' },
  { k: 'PAPERS', v: 'ACM AsiaCCS ’26 · WebConf ’27 (review)' },
  { k: 'DEGREE', v: 'NCE Chandi · B.Tech EEE (2024–2028 · 7.8 CPI)' },
  { k: 'STACK', v: 'Python · PyTorch · TypeScript · Supabase · Solana' },
  { k: 'STATUS', v: 'Open to research & engineering roles', lit: true },
];

const About = () => (
  <section id="about" className="about">
    <div className="about-inner">
      <SectionHead
        index="02"
        eyebrow="About"
        title={
          <>
            Built in the engine room, <span className="serif-hi">not the brochure.</span>
          </>
        }
        description="Electrical & Electronics Engineering undergrad at NCE Chandi researching AI & LLM security at IIT (BHU), Varanasi and IIT Patna, while shipping full-stack and Web3 systems."
      />

      <div className="about-grid">
        <Reveal>
          <GlassCard className="about-card about-story">
            <div className="about-card-pad">
              <div className="about-card-head">
                <p className="about-eyebrow">/whoami</p>
                <span className="about-tag">B.Tech EEE · 2024–2028</span>
              </div>
              <p className="about-para">
                I'm an Electrical &amp; Electronics Engineering undergraduate at Nalanda
                College of Engineering, Chandi working at the intersection of AI security
                research and production software engineering.
              </p>
              <p className="about-para">
                My primary research base is{' '}
                <strong>IIT (BHU), Varanasi</strong> (Dec 2025 – Present), where I co-led a
                9,900-trial evaluation of inference-time safeguards published at
                LM-SHIELD ’26 (ACM AsiaCCS), audited six input-side jailbreak defenses
                across 13,800 conversations (under review at ACM Web Conference 2027),
                and investigate data-poisoning attacks on FinReflectKG knowledge graphs
                verified against primary corporate SEC filings.
              </p>
              <p className="about-para">
                Alongside this, I also intern in LLM Security at{' '}
                <strong>IIT Patna</strong> (Nov 2026 – Present), benchmarking multi-turn
                adversarial attack strategies such as DAMON and ActorAttack against
                conversational safety guardrails across extended dialogue horizons.
              </p>
              <p className="about-para">
                On the engineering side, I ship full-stack and Web3 applications using
                React, TypeScript, Node.js, Supabase (RLS), PostgreSQL, and Solana.
              </p>

              <div className="about-highlights">
                {HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="about-highlight">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d={item.icon} />
                    </svg>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.06}>
          <GlassCard className="about-card">
            <div className="about-card-pad">
              <div className="about-card-head">
                <p className="about-eyebrow">--telemetry-spec</p>
                <span className="about-tag tnum">CPI 7.8 / 10</span>
              </div>
              <ul className="about-facts">
                {FACTS.map((fact) => (
                  <li key={fact.k}>
                    <span className="fact-key">{fact.k}</span>
                    <span className={`fact-val ${fact.lit ? 'lit' : ''}`}>{fact.v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
