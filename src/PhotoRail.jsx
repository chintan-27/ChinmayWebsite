import { useEffect, useRef, useState } from "react";

function advance(rail, direction) {
  const [first, second] = rail.children;
  if (!second || rail.scrollWidth <= rail.clientWidth) return;

  const end = rail.scrollWidth - rail.clientWidth;
  const atEnd = rail.scrollLeft >= end - 2;
  const atStart = rail.scrollLeft <= 2;
  const step = second.offsetLeft - first.offsetLeft;

  if (direction > 0 && atEnd) rail.scrollTo({ left: 0, behavior: "instant" });
  else if (direction < 0 && atStart) rail.scrollTo({ left: end, behavior: "instant" });
  else rail.scrollBy({ left: direction * step, behavior: "instant" });
}

export default function PhotoRail({ label, children, link }) {
  const rail = useRef(null);
  const [playing, setPlaying] = useState(() => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const [railFocused, setRailFocused] = useState(false);

  useEffect(() => {
    if (!playing || hovered || railFocused) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) advance(rail.current, 1);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [playing, hovered, railFocused]);

  function move(direction) {
    setPlaying(false);
    advance(rail.current, direction);
  }

  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div
        className="photo-rail"
        role="region"
        aria-label={label}
        tabIndex={0}
        ref={rail}
        onFocus={() => setRailFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setRailFocused(false);
        }}
        onPointerDown={() => setPlaying(false)}
      >
        {children}
      </div>
      <div className="featured-controls">
        <button type="button" className="button button-outline" onClick={() => move(-1)} aria-label={`Previous ${label.toLowerCase()}`}>←</button>
        {link}
        <button type="button" className="button button-outline" onClick={() => move(1)} aria-label={`Next ${label.toLowerCase()}`}>→</button>
        <button type="button" className="rail-playback" onClick={() => setPlaying(!playing)} aria-label={`${playing ? "Pause" : "Play"} ${label.toLowerCase()}`}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}
