import { useState } from 'react';
import { RESUME_CONFIG } from '../config/resume.config';
import GlassCard from '../ui/GlassCard';
import MagneticButton from '../ui/MagneticButton';
import Odometer from '../ui/Odometer';
import Reveal from '../ui/Reveal';
import './Home.css';

const ACTIVE_TRACKS = {
  bhu: {
    id: 'bhu',
    tab: 'IIT (BHU)',
    role: 'Research Intern · AI Security (Primary)',
    period: 'Dec 2025 – Present',
    focus: 'Prompt Injection, Semantic Audits & FinReflectKG',
    summary:
      '9,900 defended LLM trials (LM-SHIELD ’26), 13,800 semantic defense audits (ACM WebConf ’27 under review), and financial KG poisoning vs. SEC filings.',
    chips: ['AsiaCCS ’26', 'WebConf ’27', 'FinReflectKG'],
  },
  patna: {
    id: 'patna',
    tab: 'IIT Patna',
    role: 'Research Intern · LLM Security',
    period: 'Nov 2026 – Present',
    focus: 'Multi-Turn Jailbreak Attacks & Defenses',
    summary:
      'Benchmarking DAMON & ActorAttack against conversational safety guardrails across extended dialogue horizons and stateful tracking.',
    chips: ['DAMON', 'ActorAttack', 'Stateful Guardrails'],
  },
};

const METRICS = [
  { code: '01', value: 9900, digits: 4, label: 'Defended LLM trials', foot: '98.5% peak drop' },
  { code: '02', value: 13800, digits: 5, label: 'Conversations audited', foot: '6 models · 6 defenses' },
  { code: '03', value: 2, digits: 1, label: 'AI security papers', foot: '1 pub · 1 under review' },
  { code: '04', value: 18, digits: 2, label: 'Public repositories', foot: 'MERN · Solana · ML' },
];

const Home = () => {
  const [activeTrack, setActiveTrack] = useState('bhu');
  const track = ACTIVE_TRACKS[activeTrack];

  return (
    <section id="home" className="hero">
      <div aria-hidden className="hero-ambient">
        <svg className="hero-hallows" viewBox="0 0 100 100" aria-hidden>
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M50 10 L92 94 L8 94 Z" />
            <circle cx="50" cy="62" r="22" />
            <line x1="50" y1="10" x2="50" y2="94" />
          </g>
        </svg>
      </div>

      <div className="hero-shell">
        <div className="hero-bento">
          {/* Left Editorial Stage */}
          <div className="hero-stage">
            <Reveal immediate>
              <div className="hero-kicker-row">
                <a href="#research" className="hero-pill glass">
                  <span className="hero-pill-dot">
                    <span />
                    <span className="ping" />
                  </span>
                  <span className="shimmer-text hero-pill-text">
                    AI Security Intern · IIT (BHU), Varanasi
                  </span>
                  <svg
                    className="hero-pill-arrow"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <span className="hero-coord tnum">M42 · ORION · 1,344 LY</span>
              </div>
            </Reveal>

            <Reveal immediate>
              <h1 className="hero-title">
                Auditing AI <span className="serif-accent">safety.</span>
                <br />
                Engineering <span className="serif-accent">at scale.</span>
              </h1>
            </Reveal>

            <Reveal immediate>
              <p className="hero-sub">
                I'm Aaditya Pratap — an Electrical &amp; Electronics Engineering undergrad
                researching AI &amp; LLM security primarily at IIT (BHU), Varanasi alongside
                IIT Patna, while building full-stack and Web3 systems. Published at
                LM-SHIELD ’26 (ACM AsiaCCS), with a second paper under review at ACM Web
                Conference 2027.
              </p>
            </Reveal>

            <Reveal immediate>
              <div className="hero-ctas">
                <MagneticButton
                  href={RESUME_CONFIG.RESUME_URL}
                  external
                  download
                  className="hero-cta-main"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" />
                    <polyline points="7 10 12 15 17 10" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="12" y1="15" x2="12" y2="3" strokeLinecap="round" />
                  </svg>
                  <span>Download Resume</span>
                  <span className="hero-cta-chip">PDF</span>
                </MagneticButton>

                <MagneticButton href="#research" variant="secondary">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Research Dossier</span>
                </MagneticButton>

                <a
                  href="https://github.com/im-apratap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-github-link"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                  <span>GitHub</span>
                  <span className="chip">18</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Interactive Bento Cluster */}
          <div className="hero-side">
            <Reveal immediate>
              <GlassCard className="dossier-card">
                <div className="dossier-inner">
                  <div className="dossier-top">
                    <span className="dossier-label">ACTIVE RESEARCH</span>
                    <div className="dossier-tabs" role="tablist" aria-label="Active research affiliations">
                      {Object.values(ACTIVE_TRACKS).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={activeTrack === item.id}
                          className={`dossier-tab ${activeTrack === item.id ? 'active' : ''}`}
                          onClick={() => setActiveTrack(item.id)}
                        >
                          {item.tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="dossier-body">
                    <div className="dossier-meta">
                      <span className="dossier-role">{track.role}</span>
                      <span className="dossier-period tnum">{track.period}</span>
                    </div>
                    <h2 className="dossier-title">{track.focus}</h2>
                    <p className="dossier-summary">{track.summary}</p>
                  </div>

                  <div className="dossier-foot">
                    <div className="dossier-chips">
                      {track.chips.map((c) => (
                        <span key={c} className="dossier-chip">
                          {c}
                        </span>
                      ))}
                    </div>
                    <a href="#research" className="dossier-more" aria-label="Jump to research details">
                      <span>Full log</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
              </GlassCard>
            </Reveal>

            <div className="hero-metrics-bento">
              {METRICS.map((m) => (
                <Reveal immediate key={m.code}>
                  <GlassCard className="bento-stat">
                    <div className="bento-stat-inner">
                      <div className="bento-stat-head">
                        <span className="bento-stat-value tnum">
                          <Odometer value={m.value} digits={m.digits} />
                        </span>
                        <span className="bento-stat-code tnum">{m.code}</span>
                      </div>
                      <p className="bento-stat-label">{m.label}</p>
                      <p className="bento-stat-foot">{m.foot}</p>
                    </div>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
