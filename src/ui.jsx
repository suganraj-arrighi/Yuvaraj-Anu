import { useEffect, useRef, useState } from "react";
import invite from "./invite.js";
import { dayNumber, monthYear, weekday } from "./format.js";

// Fades its content in the first time it scrolls into view
export function Reveal({ as: Tag = "div", className = "", ...props }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: .12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`${className} reveal${seen ? " in" : ""}`} {...props} />;
}

export const Rule = () => <div className="rule"><span /></div>;

export const Names = () => <>{invite.groom} <i>&amp;</i> {invite.bride}</>;

// One line on wide screens; on phones style.css turns the dot into a line break
export const WeddingDate = () => <>{weekday(invite.wedding)}<span className="dot"> · </span>{dayNumber(invite.wedding)} {monthYear(invite.wedding)}</>;

export function Section({ look, label, title, children }) {
  return (
    <section className={look}>
      <div className="wrap">
        <Reveal as="p" className="caps">{label}</Reveal>
        <Reveal as="h2">{title}</Reveal>
        <Rule />
        {children}
      </div>
    </section>
  );
}
