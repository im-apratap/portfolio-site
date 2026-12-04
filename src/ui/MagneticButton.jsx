import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Magnetic CTA with rAF-throttled pointer tracking and cached bounds
 * to avoid layout thrashing on mouse movement.
 */
const MagneticButton = ({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  strength = 5,
  type,
  disabled,
  external,
  download,
}) => {
  const wrapRef = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handleEnter = useCallback((e) => {
    setHovered(true);
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (wrapRef.current) {
      rectRef.current = wrapRef.current.getBoundingClientRect();
    }
  }, []);

  const handleMove = useCallback(
    (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const el = wrapRef.current;
      if (!el) return;
      const rect = rectRef.current || el.getBoundingClientRect();
      rectRef.current = rect;
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        const wrap = wrapRef.current;
        if (!wrap) return;
        wrap.style.setProperty('--bmx', `${localX}px`);
        wrap.style.setProperty('--bmy', `${localY}px`);
        const btn = wrap.querySelector('.btn');
        if (btn && strength > 0) {
          const nx = (localX / rect.width - 0.5) * 2;
          const ny = (localY / rect.height - 0.5) * 2;
          btn.style.transform = `translate3d(${nx * strength}px, ${ny * strength}px, 0)`;
        }
      });
    },
    [strength]
  );

  const handleLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    rectRef.current = null;
    setHovered(false);
    const el = wrapRef.current;
    if (!el) return;
    el.style.setProperty('--bmx', '-200px');
    el.style.setProperty('--bmy', '-200px');
    const btn = el.querySelector('.btn');
    if (btn) btn.style.transform = '';
  }, []);

  const surface = `btn ${variant} ${className}`;

  return (
    <span
      ref={wrapRef}
      className="btn-wrap"
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {variant === 'primary' ? (
        <span className={`btn-halo ${hovered ? 'lit' : ''}`} aria-hidden />
      ) : null}
      {href ? (
        <a
          href={href}
          className={surface}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          {...(download ? { download: '' } : {})}
        >
          <span className="btn-highlight" aria-hidden />
          <span className="btn-inner">{children}</span>
        </a>
      ) : (
        <button type={type || 'button'} onClick={onClick} disabled={disabled} className={surface}>
          <span className="btn-highlight" aria-hidden />
          <span className="btn-inner">{children}</span>
        </button>
      )}
    </span>
  );
};

export default MagneticButton;
