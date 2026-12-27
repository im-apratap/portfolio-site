import { BlueprintDivider, CopyButton } from '../ui/Blueprint';
import './Research.css';

const HIGHLIGHTS = [
  {
    title: '9,900 Trials',
    eyebrow: 'LM-SHIELD ’26',
    desc: 'Five inference-time safeguards evaluated across six open-source LLMs; peak vulnerability fell from 77.7% to 1.2% (−98.5%).',
    linkLabel: 'ACM DL',
    href: 'https://dl.acm.org/doi/10.1145/3803628.3807972',
  },
  {
    title: '13,800 Audits',
    eyebrow: 'WEBCONF ’27',
    desc: 'Six input-side defenses audited across 13,800 semantic jailbreak conversations using Wilson intervals and chi-square tests.',
    linkLabel: 'Read PDF',
    href: 'https://arxiv.org/pdf/2608.21895',
  },
  {
    title: 'FinReflectKG',
    eyebrow: 'ACTIVE TRACK',
    desc: 'Reproduced financial RAG knowledge-graph pipelines under controlled poisoning, verified against primary SEC filings.',
    linkLabel: 'IIT (BHU)',
    href: '#about',
  },
  {
    title: '18 Repos',
    eyebrow: 'OPEN SOURCE',
    desc: 'Production full-stack, mobile, and Web3 builds spanning DropRoom, SolShare, OmniSplit, and Vibe-Verse.',
    linkLabel: 'View GitHub',
    href: 'https://github.com/im-apratap',
  },
];

const PIPELINE = [
  {
    step: '1 · CURATE',
    title: 'Attack Scenarios',
    desc: '91 prompt-injection & 74 jailbreak prompts curated from papers, benchmarks, and real-world variants.',
  },
  {
    step: '2 · BENCHMARK',
    title: 'Local Evaluation',
    desc: '9,900 defended trials and 13,800 semantic conversations run across locally hosted open-weight LLMs.',
  },
  {
    step: '3 · VERIFY',
    title: 'Statistical Rigor',
    desc: 'Per-model ASR, Wilson score intervals, chi-square tests, and manual SEC filing ground-truth auditing.',
  },
  {
    step: '4 · PUBLISH',
    title: 'Open Artifacts',
    desc: 'Published at LM-SHIELD ’26 (ACM AsiaCCS) with a second manuscript under review at ACM WebConf ’27.',
  },
];

const PAPERS = [
  {
    venue: 'LM-SHIELD ’26 · ACM AsiaCCS 2026 (pp. 10–21)',
    status: 'Published',
    arxiv: '2602.22242',
    title: 'Analysis of LLMs Against Prompt Injection and Jailbreak Attacks',
    authors: 'Piyush Jaiswal*, Aaditya Pratap*, Shreyansh Saraswati, Harsh Kasyap, Somanath Tripathy (*equal contribution)',
    bars: [
      { label: 'Unprotected baseline vulnerability', value: '77.7%', pct: 77.7, color: 'var(--tangerine)' },
      { label: 'Orthogonal jailbreak failure (0% PI model)', value: '69.2%', pct: 69.2, color: 'var(--moon-light)' },
      { label: 'Best inference safeguard (−98.5%)', value: '1.2%', pct: 2.5, color: 'var(--success)' },
    ],
    primaryLabel: 'ACM DL',
    primaryHref: 'https://dl.acm.org/doi/10.1145/3803628.3807972',
    absHref: 'https://arxiv.org/abs/2602.22242',
  },
  {
    venue: 'ACM Web Conference 2027 · May – Aug 2026',
    status: 'Under review',
    arxiv: '2608.21895',
    title: 'Breaking the Assumptions: Auditing Input-Side Jailbreak Defenses Against Semantic Attacks',
    authors: 'Aaditya Pratap, Harsh Kasyap, Somanath Tripathy',
    bars: [
      { label: 'SmoothLLM attack success rate (ASR)', value: '15.17%', pct: 32, color: 'var(--tangerine)' },
      { label: 'Perplexity filtering (0 / 346 detected)', value: '0%', pct: 1.5, color: 'var(--proto-light)' },
      { label: 'Smoothing variants certified cases', value: '0%', pct: 1.5, color: 'var(--moon-light)' },
    ],
    primaryLabel: 'Read PDF',
    primaryHref: 'https://arxiv.org/pdf/2608.21895',
    absHref: 'https://arxiv.org/abs/2608.21895',
  },
];

const Research = () => (
  <section id="research" className="bp-research">
    <div className="bp-section-title-band">
      <h2>Research &amp; publications</h2>
      <p>
        Primary research based at IIT (BHU), Varanasi alongside LLM security work at IIT
        Patna.
      </p>
    </div>

    <BlueprintDivider />

    {/* 50/50 Split Showcase modeled after titon.dev MOON | PROTO */}
    <div className="bp-split-two">
      {/* Left: IIT (BHU), Varanasi (PRIMARY LAB — Moon Violet theme) */}
      <div className="bp-pillar theme-moon">
        <div className="bp-pillar-head">
          <div className="bp-pillar-logo">
            <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <circle cx="32" cy="32" r="24" fill="var(--moon)" fillOpacity="0.18" stroke="var(--moon-light)" strokeWidth="2.5" />
              <circle cx="38" cy="26" r="14" fill="var(--bg)" />
              <circle cx="23" cy="21" r="5" fill="var(--moon-light)" />
              <circle cx="20" cy="40" r="3" fill="var(--tangerine)" />
            </svg>
            <span className="bp-pillar-wordmark">IIT (BHU)</span>
          </div>
          <span className="bp-chip bp-chip-moon">Primary Lab</span>
        </div>

        <BlueprintDivider />

        <div className="bp-pillar-body">
          <p className="bp-eyebrow">AI Security Intern · Dec 2025 – Present</p>
          <h3 className="bp-pillar-title">Security audits that break assumptions</h3>
          <p className="bp-pillar-desc">
            My main research center in Varanasi — spanning prompt-injection &amp; jailbreak
            benchmarking, input-side defense auditing, and financial RAG knowledge-graph
            poisoning verified against primary corporate SEC filings.
          </p>

          <ul className="bp-check-list">
            <li>
              <span className="bp-check-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>Co-led 10-model evaluation (91 PI + 74 jailbreak, 9,900 defended trials)</span>
            </li>
            <li>
              <span className="bp-check-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>Audited 6 defenses across 13,800 conversations (ACM WebConf ’27 review)</span>
            </li>
            <li>
              <span className="bp-check-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>Reproduced FinReflectKG pipelines under controlled KG data poisoning</span>
            </li>
          </ul>

          <div className="bp-codebox">
            <pre>
              <span className="bp-code-kw">doi</span>{' '}
              10.1145/3803628.3807972{' '}
              <span className="bp-code-num">--arxiv 2602.22242</span>
            </pre>
            <CopyButton
              text="https://dl.acm.org/doi/10.1145/3803628.3807972"
              label="Copy ACM DOI URL"
            />
          </div>

          <div className="bp-pillar-actions">
            <a
              href="https://dl.acm.org/doi/10.1145/3803628.3807972"
              target="_blank"
              rel="noopener noreferrer"
              className="bp-btn sm moon"
            >
              <span>Read ACM DL</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="https://arxiv.org/abs/2602.22242"
              target="_blank"
              rel="noopener noreferrer"
              className="bp-link"
            >
              Cite on arXiv
            </a>
          </div>
        </div>
      </div>

      {/* Right: IIT Patna (Proto Pink theme) */}
      <div className="bp-pillar theme-proto">
        <div className="bp-pillar-head">
          <div className="bp-pillar-logo">
            <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path
                d="M32 8 Q37 27 56 32 Q37 37 32 56 Q27 37 8 32 Q27 27 32 8 Z"
                fill="var(--proto)"
                fillOpacity="0.24"
                stroke="var(--proto-light)"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <circle cx="32" cy="32" r="5" fill="var(--proto-light)" />
            </svg>
            <span className="bp-pillar-wordmark">IIT PATNA</span>
          </div>
          <span className="bp-chip">Active</span>
        </div>

        <BlueprintDivider />

        <div className="bp-pillar-body">
          <p className="bp-eyebrow">LLM Security Intern · Nov 2026 – Present</p>
          <h3 className="bp-pillar-title">Multi-turn jailbreaks across horizons</h3>
          <p className="bp-pillar-desc">
            Investigating how evolving multi-turn adversarial conversations bypass modern
            safety guardrails — testing open-weight and aligned LLMs over extended stateful
            dialogue tracks.
          </p>

          <ul className="bp-check-list">
            <li>
              <span className="bp-check-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>Benchmarking DAMON &amp; ActorAttack multi-turn strategies</span>
            </li>
            <li>
              <span className="bp-check-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>Stress-testing conversational safety guardrails over long horizons</span>
            </li>
            <li>
              <span className="bp-check-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>Mapping structural failure modes in stateful dialogue tracking</span>
            </li>
          </ul>

          <div className="bp-codebox">
            <pre>
              <span className="bp-code-kw">arxiv</span>{' '}
              2608.21895{' '}
              <span className="bp-code-num">--venue webconf-2027</span>
            </pre>
            <CopyButton
              text="https://arxiv.org/abs/2608.21895"
              label="Copy arXiv 2608.21895 URL"
            />
          </div>

          <div className="bp-pillar-actions">
            <a
              href="https://arxiv.org/pdf/2608.21895"
              target="_blank"
              rel="noopener noreferrer"
              className="bp-btn sm proto"
            >
              <span>Read WebConf PDF</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="https://arxiv.org/abs/2608.21895"
              target="_blank"
              rel="noopener noreferrer"
              className="bp-link"
            >
              Cite on arXiv
            </a>
          </div>
        </div>
      </div>
    </div>

    <BlueprintDivider />

    {/* 4-column Highlights Row */}
    <div className="bp-four-grid">
      {HIGHLIGHTS.map((item) => (
        <div key={item.title} className="bp-four-cell">
          <div className="bp-four-head">
            <span className="bp-four-title">{item.title}</span>
          </div>
          <p className="bp-four-eyebrow">{item.eyebrow}</p>
          <p className="bp-four-desc">{item.desc}</p>
          <a
            href={item.href}
            className="bp-four-link"
            {...(item.href.startsWith('http')
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            <span>{item.linkLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      ))}
    </div>

    <BlueprintDivider />

    {/* "Better together" 4-step pipeline + Publications benchmark cards */}
    <div className="bp-pipeline-section">
      <h3 className="bp-sub-display">How every audit runs</h3>

      <div className="bp-pipeline-grid">
        {PIPELINE.map((item, idx) => (
          <div key={item.step} className="bp-pipeline-step-wrap">
            <div className="bp-pipeline-card">
              <p className="bp-pipeline-step">{item.step}</p>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
            {idx < PIPELINE.length - 1 ? (
              <span className="bp-pipeline-arrow" aria-hidden="true">
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>

      <div className="bp-papers-grid">
        {PAPERS.map((paper) => (
          <article key={paper.arxiv} className="bp-paper-card">
            <div className="bp-paper-top">
              <span className={`bp-chip ${paper.status === 'Published' ? 'bp-chip-moon' : ''}`}>
                {paper.status}
              </span>
              <span className="bp-paper-arxiv tnum">arXiv:{paper.arxiv}</span>
            </div>
            <p className="bp-paper-venue">{paper.venue}</p>
            <h4 className="bp-paper-title">{paper.title}</h4>
            <p className="bp-paper-authors">{paper.authors}</p>

            <div className="bp-bench">
              {paper.bars.map((bar) => (
                <div key={bar.label} className="bp-bench-row">
                  <div className="bp-bench-meta">
                    <span>{bar.label}</span>
                    <strong className="tnum">{bar.value}</strong>
                  </div>
                  <div className="bp-bench-track" aria-hidden="true">
                    <div
                      className="bp-bench-fill"
                      style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bp-paper-actions">
              <a
                href={paper.primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bp-btn sm secondary"
              >
                {paper.primaryLabel}
              </a>
              <a
                href={paper.absHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bp-link"
              >
                arXiv abstract
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Research;
