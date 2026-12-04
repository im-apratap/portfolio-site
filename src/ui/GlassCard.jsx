import { useCallback, useEffect, useRef } from 'react';

/**
 * Elevated Bento panel with pointer specular edge lighting.
 * Caches bounding rect on pointerenter and throttles updates to rAF so
 * moving across cards never triggers synchronous layout reflows.
 */
const GlassCard = ({ children, className = '', as = 'div' }) => {
  const Tag = as;
  const ref = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(0);
  const coordsRef = useRef({ x: -400, y: -400 });

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const onPointerEnter = useCallback((e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
  }, []);

  const onPointerMove = useCallback((e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const node = ref.current;
    if (!node) return;
    const rect = rectRef.current || node.getBoundingClientRect();
    rectRef.current = rect;
    coordsRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const n = ref.current;
      if (!n) return;
      n.style.setProperty('--mx', `${coordsRef.current.x}px`);
      n.style.setProperty('--my', `${coordsRef.current.y}px`);
    });
  }, []);

  const onPointerLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    rectRef.current = null;
    const node = ref.current;
    if (!node) return;
    node.style.setProperty('--mx', '-400px');
    node.style.setProperty('--my', '-400px');
  }, []);

  return (
    <Tag
      ref={ref}
      className={`panel ${className}`}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span className="spec-wash" aria-hidden />
      <span className="spec-edge" aria-hidden />
      <span className="spec-top" aria-hidden />
      <div className="panel-content">{children}</div>
    </Tag>
  );
};

export default GlassCard;
