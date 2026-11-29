import { useEffect, useRef, useState } from "react";

export function ContactPlayground({ lang }: { lang: "en" | "zh" }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: -1000, y: -1000 });
  const pulse = useRef(0);
  const [playing, setPlaying] = useState(false);
  const t = (en: string, zh: string) => lang === "en" ? en : zh;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let width = 0, height = 0, frame = 0, time = 0, visible = false;
    const points = Array.from({ length: 100 }, (_, i) => ({
      angle: i * 2.39996, radius: Math.sqrt((i + 1) / 100), x: 0, y: 0,
    }));
    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(width * .37, height * .39);
      points.forEach((p, i) => {
        const angle = p.angle + time * .0018;
        const x = width / 2 + Math.cos(angle) * radius * p.radius;
        const y = height / 2 + Math.sin(angle) * radius * p.radius * .8;
        const dx = x - pointer.current.x, dy = y - pointer.current.y;
        const distance = Math.hypot(dx, dy) || 1;
        const force = playing ? Math.max(0, 1 - distance / 115) * (28 + pulse.current * 65) : 0;
        const targetX = x + dx / distance * force;
        const targetY = y + dy / distance * force;
        p.x += (targetX - p.x) * (playing ? .09 : 1);
        p.y += (targetY - p.y) * (playing ? .09 : 1);
        if (i > 0) {
          const prev = points[i - 1];
          if (Math.hypot(p.x - prev.x, p.y - prev.y) < radius * .65) {
            ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = "#66087418"; ctx.lineWidth = .6; ctx.stroke();
          }
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, i % 13 === 0 ? 3 : 1.7, 0, Math.PI * 2);
        ctx.fillStyle = i % 13 === 0 ? "#cfad42" : "#66087499"; ctx.fill();
      });
      pulse.current *= .95;
    }
    function tick() {
      if (!playing || !visible || document.hidden) { frame = 0; return; }
      time++; draw(); frame = requestAnimationFrame(tick);
    }
    function resume() { if (!frame && playing && visible && !document.hidden) frame = requestAnimationFrame(tick); }
    const resize = new ResizeObserver(() => {
      width = el.clientWidth; height = el.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      el.width = Math.round(width * dpr); el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      points.forEach(p => { p.x = width / 2 + Math.cos(p.angle) * width * .3 * p.radius; p.y = height / 2 + Math.sin(p.angle) * height * .3 * p.radius; });
      draw(); resume();
    });
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); });
    resize.observe(el); observer.observe(el);
    document.addEventListener("visibilitychange", resume);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect(); document.removeEventListener("visibilitychange", resume); };
  }, [playing]);

  return <div className="contact-playground">
    <div className="playground-top"><span className="eyebrow">{t("A LITTLE CONNECTION / 连", "一点连接 / CONNECT")}</span><button onClick={() => setPlaying(!playing)} aria-pressed={playing}>{playing ? t("Pause", "暂停") : t("Play", "播放")}</button></div>
    <canvas ref={canvas} role="img" aria-label={t("Interactive particle constellation. Move your cursor to scatter the dots.", "互动粒子星群，移动指针可推开粒子。")}
      onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top }; }}
      onPointerLeave={() => { pointer.current = { x: -1000, y: -1000 }; }}
      onPointerDown={e => { const r = e.currentTarget.getBoundingClientRect(); pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top }; pulse.current = 1; }} />
    <div className="playground-bottom"><span>{t("Move to explore · tap to scatter", "移动探索 · 轻点散开")}</span><button disabled={!playing} onClick={() => { const el = canvas.current; if (el) pointer.current = { x: el.clientWidth / 2, y: el.clientHeight / 2 }; pulse.current = 1; }}>{t("Send a ripple", "泛起涟漪")}</button></div>
  </div>;
}
