import { useEffect, useRef, useState } from "react";

// Browsers only allow sound after a tap, so `start` must turn true from a click
export default function Music({ src, start }) {
  const ref = useRef(null);
  const [on, setOn] = useState(true);
  useEffect(() => {
    const a = ref.current;
    a.volume = .4;
    const sync = () => {
      if (!start || !on || document.hidden) return a.pause();
      // AbortError only means we paused before playback began
      a.play().catch(e => { if (e.name !== "AbortError") setOn(false); });
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [start, on]);

  return <>
    <audio ref={ref} src={src} loop />
    {start && <button id="music" onClick={() => setOn(!on)} aria-label={on ? "Mute music" : "Play music"}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9z" /><path d={on ? "M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" : "M17 9.5l5 5M22 9.5l-5 5"} />
      </svg>
    </button>}
  </>;
}
