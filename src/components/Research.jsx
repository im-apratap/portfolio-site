import { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import Reveal, { SectionHead } from '../ui/Reveal';
import './Research.css';

const RESEARCH_EXPERIENCE = [
  {
    id: 'iit-bhu',
    institution: 'Indian Institute of Technology (BHU), Varanasi',
    role: 'Research Intern · AI Security',
    period: 'Dec 2025 – Present',
    status: 'Primary Lab',
    projects: [
      {
        title: 'Financial RAG Knowledge Graph Research (FinReflectKG)',
        period: 'Sep 2026 – Present',
        points: [
          'Reproduced FinReflectKG baseline pipelines and injected controlled data-poisoning perturbations across clean vs. poisoned datasets.',
          'Audited ground truth directly against primary corporate SEC filings to eliminate extraction artifacts and validate benchmark integrity.',
        ],
        tags: ['FinReflectKG', 'RAG Poisoning', 'SEC Filings'],
      },
      {
        title: 'Auditing Input-Side Jailbreak Defenses Against Semantic Attacks',
        period: 'May – Aug 2026 · ACM WebConf ’27 (under review)',
        points: [
          'Compiled 13,800 experimental conversations across 6 locally run open-weight LLMs and 6 input-side safeguards (SmoothLLM, Semantic/Self-Denoised Smoothing, Sequential Monitors, Erase-and-Check, Perplexity Filtering).',
          'Used Wilson score intervals and chi-square tests to expose assumption mismatches under adaptive semantic attacks.',
        ],
        tags: ['13,800 Trials', 'Wilson Intervals', 'Chi-Square'],
      },
      {
        title: 'Analysis of LLMs Against Prompt Injection & Jailbreak Attacks',
        period: 'Dec 2025 – Mar 2026 · LM-SHIELD ’26',
        points: [
          'Co-led evaluation of 10 open-source LLMs across 91 prompt-injection & 74 jailbreak scenarios plus 9,900 defended trials (77.7% → 1.2% peak drop).',
          'Demonstrated orthogonal failure modes (0% prompt-injection vs. 69.2% jailbreak vulnerability) and released curated dataset with full provenance.',
        ],
        tags: ['10 LLMs', '9,900 Trials', '98.5% Drop'],
      },
    ],
  },
  {
    id: 'iit-patna',
    institution: 'Indian Institute of Technology Patna',
    role: 'Research Intern · LLM Security',
    period: 'Nov 2026 – Present',
    status: 'Active',
    projects: [
      {
        title: 'Comprehensive Evaluation of Multi-Turn Jailbreak Attacks & Defenses',
        period: 'Aug 2026 – Present',
        points: [
          'Systematically benchmarking multi-turn adversarial attack strategies (DAMON, ActorAttack) against conversational safety guardrails across open-weight and aligned LLMs.',
          'Evaluating robustness and failure modes of multi-turn defenses across extended dialogue horizons in stateful conversation tracking.',
        ],
        tags: ['Multi-Turn Attacks', 'DAMON', 'ActorAttack', 'Stateful Guardrails'],
      },
    ],
  },
];

const PAPERS = [
  {
    arxivId: '2602.22242',
    title: 'Analysis of LLMs Against Prompt Injection and Jailbreak Attacks',
    status: 'published',
    statusLabel: 'Published',
    venue: 'LM-SHIELD ’26 · ACM AsiaCCS 2026 (pp. 10–21)',
    date: 'Jun 2026',
    abstract:
      'Evaluation of 10 open-source LLMs (Phi, Mistral, DeepSeek-R1, Llama 3.2, Qwen, Gemma) across 91 prompt-injection and 74 jailbreak scenarios, plus 9,900 defended trials spanning five inference-time safeguards.',
    authors: [
      { name: 'Piyush Jaiswal', me: false, star: true },
      { name: 'Aaditya Pratap', me: true, star: true },
      { name: 'Shreyansh Saraswati' },
      { name: 'Harsh Kasyap' },
      { name: 'Somanath Tripathy' },
    ],
    authorsNote: '*equal contribution',
    bars: [
      { label: 'Unprotected baseline vulnerability', value: '77.7%', pct: 77.7, tone: 'peach' },
      { label: 'Orthogonal jailbreak failure (0% PI model)', value: '69.2%', pct: 69.2, tone: 'lavender' },
      { label: 'Best safeguard vulnerability (−98.5%)', value: '1.2%', pct: 2.5, tone: 'rose' },
    ],
    topics: ['Prompt Injection', '9,900 Trials', 'Orthogonal Failures'],
    primaryLabel: 'ACM DL',
    primaryHref: 'https://dl.acm.org/doi/10.1145/3803628.3807972',
    abs: 'https://arxiv.org/abs/2602.22242',
  },
  {
    arxivId: '2608.21895',
    title:
      'Breaking the Assumptions: Auditing Input-Side Jailbreak Defenses Against Semantic Attacks',
    status: 'review',
    statusLabel: 'Under review',
    venue: 'ACM Web Conference 2027',
    date: 'May – Aug 2026',
    abstract:
      'Audit of six input-side safeguards across 13,800 conversations on six open-weight LLMs using Wilson score intervals and chi-square tests, exposing how token-space guarantees break under semantic jailbreaks.',
    authors: [
      { name: 'Aaditya Pratap', me: true },
      { name: 'Harsh Kasyap' },
      { name: 'Somanath Tripathy' },
    ],
    authorsNote: null,
    bars: [
      { label: 'SmoothLLM attack success rate (ASR)', value: '15.17%', pct: 32, tone: 'peach' },
      { label: 'Perplexity filtering (0 / 346 detected)', value: '0%', pct: 1.5, tone: 'lavender' },
      { label: 'Smoothing variants certified cases', value: '0%', pct: 1.5, tone: 'rose' },
    ],
    topics: ['13,800 Audits', 'Wilson & Chi-Square', 'Semantic Jailbreaks'],
    primaryLabel: 'Read PDF',
    primaryHref: 'https://arxiv.org/pdf/2608.21895',
    abs: 'https://arxiv.org/abs/2608.21895',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'internships', label: 'Internships (2)' },
  { id: 'publications', label: 'Publications (2)' },
];

const Research = () => {
  const [filter, setFilter] = useState('all');

  const showInternships = filter === 'all' || filter === 'internships';
  const showPublications = filter === 'all' || filter === 'publications';

  return (
    <section id="research" className="research">
      <div className="research-inner">
        <div className="research-top-bar">
          <SectionHead
            index="03"
            eyebrow="Research"
            title={
              <>
                Published, <span className="serif-hi">not just pushed.</span>
              </>
            }
            description="AI & LLM security research led at IIT (BHU), Varanasi alongside IIT Patna, spanning peer-reviewed and submitted publications."
          />

          <div className="research-filters" role="tablist" aria-label="Filter research work">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`filter-pill ${filter === f.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {showInternships ? (
          <div className="research-group">
            <div className="research-subhead">
              <span className="research-subindex tnum">03.1</span>
              <span>Research Internships</span>
            </div>

            <div className="exp-bento">
              {RESEARCH_EXPERIENCE.map((exp, index) => (
                <Reveal key={exp.id} delay={index * 0.05}>
                  <GlassCard className="exp-card">
                    <div className="exp-pad">
                      <div className="pub-top">
                        <div className="pub-id">
                          <span className="pub-status published">{exp.status}</span>
                          <span className="pub-venue">{exp.role}</span>
                        </div>
                        <span className="pub-arxiv tnum">{exp.period}</span>
                      </div>

                      <h3 className="pub-title">{exp.institution}</h3>

                      <div className="exp-projects">
                        {exp.projects.map((proj) => (
                          <div key={proj.title} className="exp-project">
                            <div className="exp-project-head">
                              <h4 className="exp-project-title">{proj.title}</h4>
                              <span className="exp-project-period tnum">{proj.period}</span>
                            </div>
                            <ul className="exp-points">
                              {proj.points.map((pt) => (
                                <li key={pt}>{pt}</li>
                              ))}
                            </ul>
                            <div className="pub-topics">
                              {proj.tags.map((tag) => (
                                <span key={tag} className="pub-chip">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}

        {showPublications ? (
          <div className="research-group">
            <div className="research-subhead">
              <span className="research-subindex tnum">03.2</span>
              <span>Publications &amp; Benchmarks</span>
            </div>

            <div className="papers-bento">
              {PAPERS.map((paper, index) => (
                <Reveal key={paper.arxivId} delay={index * 0.05}>
                  <GlassCard className="pub-card">
                    <div className="pub-pad">
                      <div className="pub-top">
                        <div className="pub-id">
                          <span className={`pub-status ${paper.status}`}>{paper.statusLabel}</span>
                          <span className="pub-venue">{paper.venue}</span>
                        </div>
                        <span className="pub-arxiv tnum">arXiv:{paper.arxivId}</span>
                      </div>

                      <h3 className="pub-title">{paper.title}</h3>

                      <p className="pub-authors">
                        {paper.authors.map((author, i) => (
                          <span key={author.name}>
                            {i > 0 ? <span className="pub-author-sep"> · </span> : null}
                            <span className={`pub-author ${author.me ? 'me' : ''}`}>
                              {author.name}
                              {author.star ? '*' : ''}
                            </span>
                          </span>
                        ))}
                        {paper.authorsNote ? (
                          <span className="pub-authors-note"> — {paper.authorsNote}</span>
                        ) : null}
                      </p>

                      <p className="pub-abstract">{paper.abstract}</p>

                      {/* Benchmark Micro-Bars */}
                      <div className="bench-box">
                        {paper.bars.map((bar) => (
                          <div key={bar.label} className="bench-row">
                            <div className="bench-meta">
                              <span className="bench-label">{bar.label}</span>
                              <span className="bench-val tnum">{bar.value}</span>
                            </div>
                            <div className="bench-track" aria-hidden>
                              <div
                                className={`bench-fill ${bar.tone}`}
                                style={{ width: `${bar.pct}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pub-topics">
                        {paper.topics.map((topic) => (
                          <span key={topic} className="pub-chip">
                            {topic}
                          </span>
                        ))}
                      </div>

                      <div className="pub-actions">
                        <a
                          href={paper.primaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pub-link primary"
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden
                          >
                            <path
                              d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>{paper.primaryLabel}</span>
                        </a>
                        <a
                          href={paper.abs}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pub-link secondary"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>Cite on arXiv</span>
                        </a>
                      </div>
                    </div>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default Research;
