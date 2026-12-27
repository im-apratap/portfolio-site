import { BlueprintDivider } from '../ui/Blueprint';
import './Skills.css';

const CAPABILITIES = [
  {
    title: 'LLM Security',
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    desc: 'Prompt injection, jailbreak evaluation, multi-turn attacks (DAMON, ActorAttack), adversarial testing, and safety guardrail benchmarking.',
  },
  {
    title: 'AI / ML & Research',
    icon: 'M9 3h6v4H9zM5 17h14M12 7v10M4 11h16',
    desc: 'PyTorch, TensorFlow, Hugging Face, Transformers, scikit-learn, RAG pipelines, FinReflectKG knowledge graphs, NLP, and speech processing.',
  },
  {
    title: 'Statistical Rigor',
    icon: 'M3 3v18h18M7 16l4-5 4 3 5-7',
    desc: 'Experimental design, Wilson score intervals, chi-square hypothesis tests, per-model ASR reporting, and manual SEC ground-truth auditing.',
  },
  {
    title: 'Backend & Data',
    icon: 'M4 6h16M4 12h16M4 18h16',
    desc: 'Node.js, Express, REST APIs, WebSockets, PostgreSQL, Prisma ORM, Supabase (RLS policies & buckets), and MongoDB.',
  },
  {
    title: 'Frontend & Mobile',
    icon: 'M3 5h18v14H3zM8 21h8M12 19v2',
    desc: 'React, React Native, Expo, TypeScript, JavaScript, Tailwind CSS, Next.js, and responsive drafting/interface architecture.',
  },
  {
    title: 'Web3, Systems & Infra',
    icon: 'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
    desc: 'Solana Web3.js, Anchor Framework, Rust, C++, Python, Docker, Kubernetes, Linux, Git, and GitHub.',
  },
];

const Skills = () => (
  <section id="skills" className="bp-skills">
    <div className="bp-section-title-band">
      <h2>What I build with</h2>
      <p>
        Every capability below ships in published research audits or deployed software.
      </p>
    </div>

    <BlueprintDivider />

    <div className="bp-three-grid">
      {CAPABILITIES.map((cap) => (
        <div key={cap.title} className="bp-three-cell">
          <div className="bp-three-head">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d={cap.icon} />
            </svg>
            <h3>{cap.title}</h3>
          </div>
          <p>{cap.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
