import { useEffect, useMemo, useRef, useState } from 'react';
import { RESUME_CONFIG } from '../config/resume.config';
import './CommandPalette.css';

const ITEMS = [
  { group: 'Navigate', label: 'Home', hint: 'Orbital hero & overview', href: '#home' },
  { group: 'Navigate', label: 'Research & Internships', hint: 'SEC 01 · IIT (BHU) & IIT Patna', href: '#research' },
  { group: 'Navigate', label: 'Skills Matrix', hint: 'SEC 02 · Security, ML, Stack', href: '#skills' },
  { group: 'Navigate', label: 'About & Ecosystem', hint: 'SEC 03 · NCE Chandi · Bio', href: '#about' },
  { group: 'Navigate', label: 'Selected Projects', hint: 'SEC 04 · DropRoom · SolShare', href: '#projects' },
  { group: 'Navigate', label: 'Contact & Q&A', hint: 'SEC 05 · Email · Phone · Form', href: '#contact' },
  {
    group: 'Publications',
    label: 'LM-SHIELD ’26 (ACM AsiaCCS)',
    hint: 'arXiv:2602.22242 · 9,900 trials',
    href: 'https://dl.acm.org/doi/10.1145/3803628.3807972',
    external: true,
  },
  {
    group: 'Publications',
    label: 'Breaking the Assumptions (WebConf ’27)',
    hint: 'arXiv:2608.21895 · 13,800 audits',
    href: 'https://arxiv.org/pdf/2608.21895',
    external: true,
  },
  {
    group: 'Projects',
    label: 'DropRoom',
    hint: 'Supabase RLS · AES · 6-char rooms',
    href: 'https://droproom.vercel.app/',
    external: true,
  },
  {
    group: 'Projects',
    label: 'SolShare',
    hint: 'Solana · React Native · OCR split',
    href: 'https://github.com/im-apratap/SolShare',
    external: true,
  },
  {
    group: 'Projects',
    label: 'OmniSplit',
    hint: 'Gemini Vision · UPI · Prisma PG',
    href: 'https://bill-spliting.vercel.app',
    external: true,
  },
  {
    group: 'Projects',
    label: 'Vibe-Verse',
    hint: 'Social platform · Expo · MongoDB',
    href: 'https://github.com/im-apratap/Vibe-Verse',
    external: true,
  },
  {
    group: 'Actions',
    label: 'Download Resume (PDF)',
    hint: 'Latest research & engineering CV',
    href: RESUME_CONFIG.RESUME_URL,
    external: true,
  },
  {
    group: 'Actions',
    label: 'GitHub Profile',
    hint: 'github.com/im-apratap',
    href: 'https://github.com/im-apratap',
    external: true,
  },
];

const CommandPalette = ({ open, onClose, theme, onToggleTheme }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const themeItem = {
      group: 'Actions',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`,
      hint: theme === 'dark' ? 'Warm drafting paper' : 'Graphite dark blueprint',
      action: () => {
        onToggleTheme();
        onClose();
      },
    };
    const pool = [...ITEMS, themeItem];
    if (!q) return pool;
    return pool.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query, theme, onToggleTheme, onClose]);

  if (!open) return null;

  const grouped = filtered.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <div className="cmdk-backdrop" onClick={handleClose} role="presentation">
      <div
        className="cmdk-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Quick search and navigation"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cmdk-input-row">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.34-4.34" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, paper, project, or action..."
          />
          <button type="button" className="bp-kbd cmdk-esc" onClick={handleClose}>
            ESC
          </button>
        </div>

        <div className="cmdk-list">
          {Object.keys(grouped).length === 0 ? (
            <p className="cmdk-empty">No matching results for &ldquo;{query}&rdquo;</p>
          ) : (
            Object.entries(grouped).map(([group, entries]) => (
              <div key={group} className="cmdk-group">
                <p className="cmdk-group-title">{group}</p>
                {entries.map((item) =>
                  item.action ? (
                    <button
                      key={item.label}
                      type="button"
                      className="cmdk-item"
                      onClick={() => {
                        setQuery('');
                        item.action();
                      }}
                    >
                      <span className="cmdk-item-label">{item.label}</span>
                      <span className="cmdk-item-hint">{item.hint}</span>
                    </button>
                  ) : (
                    <a
                      key={item.label}
                      href={item.href}
                      className="cmdk-item"
                      {...(item.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      onClick={handleClose}
                    >
                      <span className="cmdk-item-label">{item.label}</span>
                      <span className="cmdk-item-hint">{item.hint}</span>
                    </a>
                  )
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
