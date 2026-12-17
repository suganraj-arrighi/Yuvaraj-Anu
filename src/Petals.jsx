import { useEffect, useRef } from "react";

export default function Petals() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const c = ref.current, x = c.getContext("2d");
    const size = () => { c.width = innerWidth; c.height = innerHeight; };
    size();
    addEventListener("resize", size);
    const petals = Array.from({ length: innerWidth < 600 ? 10 : 24 }, (_, i) => ({
      x: Math.random(), y: -Math.random(), v: .05 + Math.random() * .06,
      r: 3 + Math.random() * 3, a: Math.random() * 6, c: i % 2 ? "#ee8426" : "#f2bb3b"
    }));
    let last = performance.now(), frame = requestAnimationFrame(function draw(t) {
      const dt = Math.min(.05, Math.max(0, (t - last) / 1000));
      last = t;
      x.clearRect(0, 0, c.width, c.height);
      for (const p of petals) {
        p.y += p.v * dt; p.a += dt;
        if (p.y > 1.05) { p.y = -.05; p.x = Math.random(); }
        x.save();
        x.translate(p.x * c.width + Math.sin(p.a) * 30, p.y * c.height);
        x.rotate(p.a);
        x.fillStyle = p.c; x.globalAlpha = .8;
        x.beginPath();
        x.ellipse(0, 0, p.r, p.r * 1.7 * (.6 + .4 * Math.abs(Math.cos(p.a))), 0, 0, 7);
        x.fill();
        x.restore();
      }
      frame = requestAnimationFrame(draw);
    });
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", size); };
  }, []);
  return <canvas id="petals" ref={ref} aria-hidden="true" />;
}
