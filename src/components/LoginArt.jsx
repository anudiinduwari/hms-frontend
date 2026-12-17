import { useEffect, useRef } from 'react';

/* Falling snow on a full-screen canvas. Skipped if the user prefers reduced motion. */
export function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = ref.current;
    const ctx = c.getContext('2d');
    let w, h, raf;
    const flakes = Array.from({ length: 140 }, () => ({
      x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.8,
      v: 0.4 + Math.random() * 1.1, d: Math.random() * 6.28
    }));
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    size();
    addEventListener('resize', size);
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,.88)';
      ctx.beginPath();
      for (const f of flakes) {
        f.y += (f.v * 1.1) / h;
        f.d += 0.01;
        f.x += (Math.sin(f.d) * 0.35) / w;
        if (f.y > 1) { f.y = -0.02; f.x = Math.random(); }
        ctx.moveTo(f.x * w + f.r, f.y * h);
        ctx.arc(f.x * w, f.y * h, f.r, 0, 6.283);
      }
      ctx.fill();
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}

const Deer = ({ x, nose }) => (
  <g transform={`translate(${x} 0)`}>
    <ellipse cx="30" cy="70" rx="26" ry="13" fill="#8a5a36" />
    <path d="M12 78V104M24 82V106M40 82V104M50 78V102" stroke="#6e4527" strokeWidth="4" strokeLinecap="round" />
    <path d="M50 62L66 44" stroke="#8a5a36" strokeWidth="7" strokeLinecap="round" />
    <circle cx="70" cy="42" r="8" fill="#8a5a36" />
    <circle cx="76" cy="44" r="3.5" fill={nose ? '#e53935' : '#3b2a1c'} />
    <path d="M66 36L62 20M62 20L55 24M62 20L66 12M72 35L78 19M78 19L85 22" stroke="#6e4527" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </g>
);

/* Santa, sleigh and two reindeer flying left to right */
export function Santa() {
  return (
    <div className="santa-fly" aria-hidden="true">
      <svg className="santa" viewBox="0 0 380 130">
        <path d="M120 70L215 64M120 76L290 66" stroke="#e8c36a" strokeWidth="1.5" fill="none" />
        <path d="M18 70H120Q116 98 90 100H40Q20 98 18 70Z" fill="#c62f3a" />
        <path d="M10 108Q60 114 118 104Q128 100 126 90" stroke="#e0b64a" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M44 100V108M92 100V106" stroke="#e0b64a" strokeWidth="3" />
        <circle cx="42" cy="58" r="17" fill="#8a5a36" />
        <path d="M36 44Q42 38 48 44" stroke="#e8c36a" strokeWidth="3" fill="none" />
        <circle cx="84" cy="62" r="16" fill="#d9363e" />
        <circle cx="86" cy="40" r="9" fill="#f2c9a5" />
        <path d="M77 43Q86 64 95 43Q86 49 77 43Z" fill="#fff" />
        <path d="M77 35Q86 16 96 35Z" fill="#d9363e" />
        <rect x="76" y="33" width="20" height="5" rx="2" fill="#fff" />
        <circle cx="97" cy="20" r="4" fill="#fff" />
        <Deer x={190} />
        <Deer x={275} nose />
      </svg>
    </div>
  );
}

/* Snowy hospital illustration */
export function Scene() {
  const stars = [[60, 170], [140, 230], [250, 180], [330, 250], [400, 160], [540, 300], [90, 320], [300, 150], [200, 120]];
  const trees = [[60, 520, 1], [150, 548, 0.8], [470, 530, 1.1], [560, 552, 0.85]];
  return (
    <svg className="scene" viewBox="0 0 600 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="490" cy="200" r="36" fill="#f4f1d8" />
      <circle cx="504" cy="192" r="32" fill="#0f2a43" />
      {stars.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="#fff" opacity=".8" />)}
      <path d="M0 560Q150 500 300 545T600 530V700H0Z" fill="#d7e3ee" />
      <rect x="170" y="390" width="260" height="190" fill="#f4f7fa" />
      <rect x="150" y="374" width="300" height="22" rx="4" fill="#fff" />
      <rect x="265" y="310" width="70" height="66" fill="#f4f7fa" />
      <rect x="291" y="322" width="18" height="44" fill="#d64550" />
      <rect x="278" y="335" width="44" height="18" fill="#d64550" />
      {[0, 1].flatMap((r) => [0, 1, 2, 3].map((c) => (
        <rect key={`${r}${c}`} x={190 + c * 58} y={412 + r * 52} width="34" height="30" fill="#ffd98a" />
      )))}
      <rect x="280" y="520" width="40" height="60" fill="#2a5b84" />
      <path d="M0 580Q300 556 600 580V700H0Z" fill="#fff" />
      {trees.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x="-5" y="40" width="10" height="24" fill="#5b3a29" />
          <polygon points="0,-60 -34,0 34,0" fill="#1e5a45" />
          <polygon points="0,-30 -44,42 44,42" fill="#24694f" />
          <polygon points="0,-60 -12,-38 12,-38" fill="#fff" />
          <polygon points="0,-30 -16,-6 16,-6" fill="#fff" />
        </g>
      ))}
      <circle cx="110" cy="640" r="28" fill="#fff" />
      <circle cx="110" cy="596" r="19" fill="#fff" />
      <circle cx="104" cy="592" r="2.2" fill="#222" /><circle cx="116" cy="592" r="2.2" fill="#222" />
      <polygon points="110,598 128,602 110,606" fill="#f08a24" />
      <rect x="92" y="610" width="36" height="7" rx="3" fill="#d64550" />
    </svg>
  );
}