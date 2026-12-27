import './Projects.css';

const PROJECTS = [
  {
    meta: 'FEB – JUL 2026 · COMPLETED',
    title: 'DropRoom',
    desc:
      'Anonymous real-time file-sharing workspace with instant 6-character room code generation, zero-signup encrypted uploads up to 5MB, and Supabase Row Level Security (RLS) policies protecting fine-grained cloud storage.',
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Crypto-JS (AES)', 'JSZip', 'Lucide'],
    demo: 'https://droproom.vercel.app/',
    source: 'https://github.com/im-apratap/DropRoom',
  },
  {
    meta: 'V0.9 · WEB3 · ACTIVE',
    title: 'SolShare',
    desc:
      'A Web3 bill-splitting mobile app built on Solana featuring AI receipt scanning, on-chain settlements, and a modern React Native + Bun architecture.',
    tags: ['React Native', 'Solana', 'TypeScript', 'Bun', 'Web3'],
    demo: 'https://www.youtube.com/shorts/hNDvW_cN51s',
    source: 'https://github.com/im-apratap/SolShare',
  },
  {
    meta: 'V0.8 · MOBILE & AI · ACTIVE',
    title: 'OmniSplit',
    desc:
      'Expense splitter settling group debts through real-money UPI payment links, paired with a Gemini Vision AI receipt scanner and a Node.js + PostgreSQL + Prisma backend.',
    tags: ['React Native', 'Expo', 'Gemini AI', 'PostgreSQL', 'Prisma'],
    demo: 'https://bill-spliting.vercel.app',
    source: 'https://github.com/im-apratap/OmniSplit',
  },
  {
    meta: 'WIP · MOBILE · ACTIVE',
    title: 'Vibe-Verse',
    desc:
      'Social platform supporting photo/video posts, real-time feed, comments, likes, follows, direct messaging, content moderation, and secure authentication.',
    tags: ['React Native', 'Expo', 'Node.js', 'MongoDB'],
    demo: null,
    source: 'https://github.com/im-apratap/Vibe-Verse',
  },
];

const Projects = () => (
  <section id="projects" className="bp-projects">
    <div className="bp-projects-head">
      <div>
        <h2>Selected projects</h2>
        <p className="bp-projects-sub">Open source, deployed, and engineered end-to-end.</p>
      </div>
      <a
        href="https://github.com/im-apratap?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className="bp-four-link bp-all-repos"
      >
        <span>All 18 repos</span>
        <span aria-hidden="true">→</span>
      </a>
    </div>

    <div className="bp-news-grid">
      {PROJECTS.map((project) => (
        <article key={project.title} className="bp-news-card">
          <p className="bp-news-meta tnum">{project.meta}</p>
          <h3 className="bp-news-title">{project.title}</h3>
          <p className="bp-news-desc">{project.desc}</p>
          <div className="bp-news-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="bp-chip">
                {tag}
              </span>
            ))}
          </div>
          <div className="bp-news-actions">
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="bp-four-link"
              >
                <span>Live demo</span>
                <span aria-hidden="true">→</span>
              </a>
            ) : null}
            <a
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
              className="bp-news-source"
            >
              View source
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
