import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered reveal. Fires immediately if `immediate` is set or if the
 * element is already at/above the fold (including hash-link jumps), and uses
 * IntersectionObserver for elements further down the page.
 */
const Reveal = ({
  children,
  className = '',
  delay = 0,
  distance = 22,
  as = 'div',
  immediate = false,
}) => {
  const Tag = as;
  const ref = useRef(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const checkInOrAboveView = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkInOrAboveView()) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -12px 0px' }
    );
    observer.observe(node);

    const onScroll = () => {
      if (checkInOrAboveView()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [immediate]);

  return (
    <Tag
      ref={ref}
      className={immediate ? className : `reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={
        immediate
          ? undefined
          : {
              '--reveal-delay': `${delay}s`,
              '--reveal-distance': `${distance}px`,
            }
      }
    >
      {children}
    </Tag>
  );
};

/** Section heading block used by every major section for vertical rhythm. */
export const SectionHead = ({ index, eyebrow, title, description }) => (
  <div className="section-head">
    {eyebrow ? (
      <Reveal>
        <span className="eyebrow glass">
          <span className="dot" />
          {index ? <span className="eyebrow-index tnum">{index}</span> : null}
          {eyebrow}
        </span>
      </Reveal>
    ) : null}
    <Reveal delay={0.05}>
      <h2>{title}</h2>
    </Reveal>
    {description ? (
      <Reveal delay={0.1}>
        <p>{description}</p>
      </Reveal>
    ) : null}
  </div>
);

export default Reveal;
