import { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import Reveal, { SectionHead } from '../ui/Reveal';
import './Skills.css';

const SKILL_CATEGORIES = [
  {
    group: 'security',
    title: 'LLM Security',
    skills: [
      'Prompt Injection',
      'Jailbreak Evaluation',
      'Multi-Turn Attacks',
      'Adversarial Testing',
      'Defense Benchmarking',
    ],
  },
  {
    group: 'security',
    title: 'AI / ML & Research',
    skills: [
      'PyTorch & TensorFlow',
      'Hugging Face & Transformers',
      'RAG & Knowledge Graphs',
      'Wilson Score Intervals',
      'Chi-Square Hypothesis Tests',
    ],
  },
  {
    group: 'fullstack',
    title: 'Backend & Data',
    skills: [
      'Node.js & Express',
      'PostgreSQL & Prisma ORM',
      'Supabase (RLS)',
      'MongoDB',
      'REST APIs & WebSockets',
    ],
  },
  {
    group: 'fullstack',
    title: 'Frontend & Mobile',
    skills: ['React', 'React Native', 'TypeScript', 'Tailwind CSS', 'Next.js'],
  },
  {
    group: 'infra',
    title: 'Web3 & Systems',
    skills: ['Solana Web3.js', 'Anchor Framework', 'Rust', 'C++', 'Python'],
  },
  {
    group: 'infra',
    title: 'Infra & Tooling',
    skills: ['Docker', 'Kubernetes', 'Linux', 'Git & GitHub', 'Speech Processing'],
  },
];

const TECH_MARQUEE = [
  'PyTorch', 'TensorFlow', 'Hugging Face', 'Transformers', 'scikit-learn',
  'RAG', 'React', 'Node.js', 'Supabase', 'PostgreSQL', 'Prisma ORM',
  'MongoDB', 'React Native', 'Solana Web3.js', 'Anchor', 'Docker',
  'Kubernetes', 'Linux', 'Git',
];

const LANG_MARQUEE = ['Python', 'C++', 'TypeScript', 'JavaScript', 'Rust'];

const SKILL_FILTERS = [
  { id: 'all', label: 'All (6)' },
  { id: 'security', label: 'Security & AI' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'infra', label: 'Web3 & Infra' },
];

const MarqueeBand = ({ items, reverse = false, speed = 36 }) => {
  const doubled = [...items, ...items];
  return (
    <div className="marquee mask-fade-x">
      <div
        className={`marquee-track ${reverse ? 'reverse' : ''}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="marquee-item">
            {item}
            <span className="marquee-sep" aria-hidden>·</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const [filter, setFilter] = useState('all');

  const visibleCategories =
    filter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.group === filter);

  return (
    <section id="skills" className="skills">
      <div className="skills-inner">
        <div className="skills-top-bar">
          <SectionHead
            index="04"
            eyebrow="Skills"
            title={
              <>
                Every tool ships in real projects —{' '}
                <span className="serif-hi">not a roadmap.</span>
              </>
            }
            description="The research stack, statistical tooling, and production systems I reach for across LLM safety audits and full-stack builds."
          />

          <div className="skills-filters" role="tablist" aria-label="Filter skill domains">
            {SKILL_FILTERS.map((f) => (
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

        <div className={`skills-grid ${visibleCategories.length === 2 ? 'two-up' : ''}`}>
          {visibleCategories.map((category, index) => (
            <Reveal key={category.title} delay={(index % 3) * 0.05}>
              <GlassCard className="skill-card">
                <div className="skill-pad">
                  <div className="skill-head">
                    <span className="skill-index tnum">{String(index + 1).padStart(2, '0')}</span>
                    <h3 className="skill-title">{category.title}</h3>
                  </div>
                  <div className="skill-list">
                    {category.skills.map((skill) => (
                      <div key={skill} className="skill-row">
                        <span className="skill-name">{skill}</span>
                        <span className="skill-glyph" aria-hidden>▸</span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="marquee-block glass">
            <p className="marquee-label">Technologies I work with</p>
            <MarqueeBand items={TECH_MARQUEE} speed={42} />
            <p className="marquee-label">Languages I know</p>
            <MarqueeBand items={LANG_MARQUEE} reverse speed={24} />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
