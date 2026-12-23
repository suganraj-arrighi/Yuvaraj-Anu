import { useEffect, useState } from "react";
import { Reveal, Section } from "./ui.jsx";

const split = ms => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
};
if (import.meta.env.DEV) console.assert(split(90061000).join() === "1,1,1,1" && split(-5).join() === "0,0,0,0", "countdown maths is wrong");

export default function Countdown({ to }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = new Date(to) - now, parts = split(left);
  return (
    <Section look="dark framed" label="Almost time" title={left > 0 ? "Counting Down" : "The Day Has Come"}>
      <Reveal id="count">
        {["Days", "Hours", "Minutes", "Seconds"].map((unit, i) =>
          <div key={unit}><b>{String(parts[i]).padStart(2, "0")}</b><span>{unit}</span></div>)}
      </Reveal>
    </Section>
  );
}
