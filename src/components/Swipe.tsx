import { useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';

/** Scroll-snap card strip: swipe, arrow keys, prev/next buttons and dot buttons. */
export function Swipe({ count, label, children }: { count: number; label: string; children: ComponentChildren }) {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const goTo = (n: number) => {
    const el = track.current; if (!el) return;
    const k = Math.max(0, Math.min(count - 1, n));
    setI(k);
    el.scrollTo({ left: k * el.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => { const el = track.current; if (el && el.clientWidth) setI(Math.round(el.scrollLeft / el.clientWidth)); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(i - 1); }
    else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); goTo(count - 1); }
  };
  return (
    <>
      <div class="schem-track" ref={track} onScroll={onScroll} onKeyDown={onKey} tabIndex={0} role="region" aria-label={`${label} — use the arrow keys to change step`}>
        {children}
      </div>
      {count > 1 && (
        <div class="schem-nav">
          <button aria-label="Previous step" disabled={i === 0} onClick={() => goTo(i - 1)}>‹</button>
          <div class="dots">{Array.from({ length: count }, (_, n) => (
            <button class={n === i ? 'on' : ''} aria-label={`Go to step ${n + 1}`} aria-current={n === i ? 'step' : undefined} onClick={() => goTo(n)} />
          ))}</div>
          <button aria-label="Next step" disabled={i === count - 1} onClick={() => goTo(i + 1)}>›</button>
        </div>
      )}
    </>
  );
}
