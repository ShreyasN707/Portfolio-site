import { useEffect, useRef, useState } from 'react';
import { playHoverTick } from '../utils/audio';

function OrigamiFoxSvg({ sitting }) {
  return (
    <svg width="42" height="32" viewBox="0 0 42 32" fill="none" className={`critter-svg critter-paper ${sitting ? 'is-sitting' : 'is-walking'}`}>
      <g className="critter-tail">
        <polygon points="10,20 2,13 6,9 12,17" fill="#EA8000" />
        <polygon points="10,20 2,13 7,17" fill="#B85D00" />
        <polygon points="6,9 2,13 4.5,14.5 7.5,11" fill="#F5F3EF" />
      </g>
      <polygon className="critter-leg leg-a" points="12,21 15,21 13.5,30 11,30" fill="#1F2933" />
      <polygon className="critter-leg leg-b" points="16.5,21 19,21 18,30 15.8,30" fill="#C46600" />
      <polygon points="10,18 22,15 26,22 12,22" fill="#EA8000" />
      <polygon points="10,18 22,15 16,22" fill="#F59E0B" opacity="0.35" />
      <polygon points="18,22 26,18 27,22" fill="#F5F3EF" />
      <polygon className="critter-leg leg-b" points="22.5,21 25,21 24.5,30 22,30" fill="#1F2933" />
      <polygon className="critter-leg leg-a" points="25.5,21 28,21 28.2,30 25.8,30" fill="#C46600" />
      <g className="critter-head">
        <polygon points="24,11 26.5,2.5 30,9.5" fill="#EA8000" />
        <polygon points="25.2,9.5 26.6,4.5 28.6,9" fill="#1F2933" />
        <polygon points="30.5,10 34,2.5 35.5,11" fill="#F59E0B" />
        <polygon points="31.5,9.5 33.7,4.5 34.6,10" fill="#F5F3EF" />
        <polygon points="23.5,11 30.5,8.5 37.5,13.5 30,17.5" fill="#EA8000" />
        <polygon points="23.5,11 30.5,8.5 30,17.5" fill="#FFB347" opacity="0.28" />
        <polygon points="25,15 30,17.5 37.5,13.5 34,18.5" fill="#F5F3EF" />
        <polygon points="30,17.5 37.5,13.5 34,18.5" fill="#DDD7CD" />
        <polygon points="36.2,13 38.2,13.6 36.6,14.8" fill="#08090B" />
        <polygon className="critter-eye" points="31.5,11.6 33,12 31.8,13" fill="#08090B" />
      </g>
    </svg>
  );
}

function OrigamiCatSvg({ sitting }) {
  return (
    <svg width="38" height="30" viewBox="0 0 38 30" fill="none" className={`critter-svg critter-paper ${sitting ? 'is-sitting' : 'is-walking'}`}>
      <g className="critter-tail">
        <polygon points="10,20 4,14 6.5,6.5 9.5,8 7.5,14 11.5,18" fill="#1E293B" />
        <polygon points="6.5,6.5 9.5,8 8.5,10.5 6,9" fill="#34D399" />
      </g>
      <polygon className="critter-leg leg-a" points="11,21 13.5,21 12.8,29 10.5,29" fill="#F5F3EF" />
      <polygon className="critter-leg leg-b" points="15,21 17.5,21 17,29 14.8,29" fill="#1E293B" />
      <polygon className="critter-leg leg-b" points="21,21 23.5,21 23.2,29 21,29" fill="#F5F3EF" />
      <polygon className="critter-leg leg-a" points="24.5,21 27,21 27.2,29 25,29" fill="#1E293B" />
      <polygon points="10,19 20,14 27,19 22,22 12,22" fill="#273244" />
      <polygon points="10,19 20,14 16,22" fill="#334155" />
      <polygon points="21.5,15 27,19 23.5,22" fill="#F5F3EF" />
      <polygon points="23.5,14.5 26.5,16.5 24.8,18.2" fill="#34D399" />
      <g className="critter-head">
        <polygon points="22.5,10 23.5,3 27.5,8.5" fill="#273244" />
        <polygon points="23.5,9 24,5 26.2,8" fill="#34D399" />
        <polygon points="28,8.5 31.8,3 33,10" fill="#1E293B" />
        <polygon points="29.2,8 31.2,5 32,9" fill="#34D399" />
        <polygon points="22.2,10 28,8 33.8,10 31.5,16 24.5,16" fill="#273244" />
        <polygon points="28,8 33.8,10 31.5,16 28,13" fill="#334155" />
        <polygon points="25.5,13 31.5,13 29,16.2" fill="#F5F3EF" />
        <polygon className="critter-eye" points="25.8,11.2 27.4,11.5 26.4,12.5" fill="#34D399" />
        <polygon className="critter-eye" points="30,11.5 31.6,11.2 31,12.5" fill="#34D399" />
        <polygon points="28.3,13.2 29.7,13.2 29,14.2" fill="#F59E0B" />
      </g>
    </svg>
  );
}

function OrigamiRabbitSvg({ sitting }) {
  return (
    <svg width="36" height="32" viewBox="0 0 36 32" fill="none" className={`critter-svg critter-paper critter-bunny ${sitting ? 'is-sitting' : 'is-walking'}`}>
      <polygon className="critter-tail" points="6,20 9.5,18 10,23 6.5,24" fill="#F5F3EF" />
      <polygon className="critter-tail" points="6,20 10,23 6.5,24" fill="#D4CEC3" />
      <polygon className="critter-leg leg-a" points="11,26 17,26 16,30 10,30" fill="#E3DDD3" />
      <polygon className="critter-leg leg-b" points="20.5,26 25,26 25,30 20,30" fill="#F5F3EF" />
      <polygon points="9,22 15,15 23,18 22,26 11,26" fill="#F5F3EF" />
      <polygon points="9,22 15,15 17,26 11,26" fill="#E3DDD3" />
      <polygon points="15,15 23,18 19,24" fill="#FAF8F5" />
      <g className="critter-head">
        <polygon points="17.5,12 15,2 19,4.5 20.5,11" fill="#D4CEC3" />
        <polygon points="20.5,11.5 22,1.5 25.5,4.5 23.5,12" fill="#F5F3EF" />
        <polygon points="21.5,10 22.6,4 24.2,5.5 23,10.5" fill="#6EE7B7" opacity="0.9" />
        <polygon points="18,13 24,10.5 29,14.5 25,18.5 19,17" fill="#F5F3EF" />
        <polygon points="18,13 24,10.5 23,17.5 19,17" fill="#E3DDD3" />
        <polygon className="critter-eye" points="24.5,13.2 26,13.5 25,14.5" fill="#08090B" />
        <polygon points="28,14 29.6,14.6 28.2,15.5" fill="#F59E0B" />
      </g>
    </svg>
  );
}

function OrigamiDeerSvg({ sitting }) {
  return (
    <svg width="40" height="34" viewBox="0 0 40 34" fill="none" className={`critter-svg critter-paper ${sitting ? 'is-sitting' : 'is-walking'}`}>
      <polygon className="critter-tail" points="8,20 4,17 7.5,15.5 10,18.5" fill="#F5F3EF" />
      <polygon className="critter-leg leg-a" points="10.5,23 13,23 12.2,32 10,32" fill="#A16207" />
      <polygon className="critter-leg leg-b" points="14.5,23 17,23 16.5,32 14.2,32" fill="#D97706" />
      <polygon className="critter-leg leg-b" points="21,23 23.5,23 23,32 20.8,32" fill="#A16207" />
      <polygon className="critter-leg leg-a" points="24.5,23 27,23 27.2,32 25,32" fill="#D97706" />
      <polygon points="8.5,19 18,16 26,18 24.5,24 10,24" fill="#D97706" />
      <polygon points="8.5,19 18,16 14,24 10,24" fill="#F59E0B" />
      <polygon points="15,19 17.2,18 16.5,20.2" fill="#F5F3EF" />
      <polygon points="19,19.8 21,18.8 20.2,21" fill="#F5F3EF" />
      <polygon points="22,18.5 26,18 24.5,24 21.5,24" fill="#F5F3EF" opacity="0.88" />
      <g className="critter-head">
        {/* Origami Neck & Antlers */}
        <polygon points="22,18 26,10 29,12 25.5,20" fill="#F59E0B" />
        <path d="M27 7 L25.5 2 M26.2 4.5 L28 3" stroke="#E2E8F0" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M30 7.5 L31.5 2 M30.8 4.8 L33 3.5" stroke="#F5F3EF" strokeWidth="1.4" strokeLinecap="round" />
        <polygon points="25.5,9.5 30.5,8 36,11.5 31.5,14.5 26,13.5" fill="#F59E0B" />
        <polygon points="30.5,12 36,11.5 32.5,14.5" fill="#F5F3EF" />
        <polygon points="34.8,11 36.4,11.5 35,12.4" fill="#08090B" />
        <polygon className="critter-eye" points="30,10 31.4,10.3 30.4,11.2" fill="#08090B" />
      </g>
    </svg>
  );
}

function OrigamiCraneSvg() {
  return (
    <svg width="36" height="26" viewBox="0 0 34 24" fill="none" className="critter-svg critter-paper critter-air">
      <polygon points="2,11 11,13 7,17" fill="#A7F3D0" />
      <polygon points="9,13 17,10 23,13 16,17" fill="#F5F3EF" />
      <polygon points="9,13 16,17 23,13" fill="#CBD5E1" />
      <g className="critter-wing-flap">
        <polygon points="11,12 16,2 21,11" fill="#F5F3EF" />
        <polygon points="14,11 16,2 21,11" fill="#34D399" opacity="0.9" />
      </g>
      <polygon points="21,12 27,6 28.5,8.5 23,14" fill="#F5F3EF" />
      <polygon points="27,6 32,7.5 28.5,8.5" fill="#F59E0B" />
    </svg>
  );
}

function OrigamiButterflySvg() {
  return (
    <svg width="28" height="26" viewBox="0 0 26 24" fill="none" className="critter-svg critter-paper critter-air">
      <g className="butterfly-wings">
        <polygon points="13,11 3,4 5,13" fill="#F59E0B" />
        <polygon points="13,11 5,13 9,16" fill="#FDE047" />
        <polygon points="13,11 23,4 21,13" fill="#F59E0B" />
        <polygon points="13,11 21,13 17,16" fill="#FDE047" />
        <polygon points="13,13 6,14 9,20" fill="#34D399" opacity="0.92" />
        <polygon points="13,13 20,14 17,20" fill="#6EE7B7" opacity="0.92" />
      </g>
      <polygon points="12.2,7 13,5.5 13.8,7 13.5,18 12.5,18" fill="#064E3B" />
    </svg>
  );
}

function JungleCanopyDetails() {
  return (
    <div className="jungle-canopy-layer" aria-hidden="true">
      {/* Top-Left Swaying Hanging Vines + Monstera Leaf */}
      <svg className="jungle-vine jungle-vine-left" width="210" height="190" viewBox="0 0 210 190" fill="none">
        <path d="M18 0 Q24 55 12 108 Q6 140 16 172" stroke="#15803D" strokeWidth="2.2" fill="none" opacity="0.65" />
        <path d="M56 0 Q64 40 50 86 Q44 108 52 132" stroke="#166534" strokeWidth="1.8" fill="none" opacity="0.55" />
        <path d="M122 0 Q128 24 118 52" stroke="#15803D" strokeWidth="1.5" fill="none" opacity="0.45" />
        {/* Vine Leaves */}
        <path d="M18 32 Q34 26 30 44 Q18 46 18 32 Z" fill="#15803D" opacity="0.7" />
        <path d="M15 70 Q0 64 4 82 Q15 84 15 70 Z" fill="#10B981" opacity="0.5" />
        <path d="M11 112 Q28 108 24 126 Q12 126 11 112 Z" fill="#166534" opacity="0.75" />
        <path d="M13 150 Q-1 146 3 162 Q13 164 13 150 Z" fill="#34D399" opacity="0.45" />
        <path d="M57 30 Q74 26 68 42 Q58 43 57 30 Z" fill="#10B981" opacity="0.45" />
        <path d="M50 76 Q34 72 39 88 Q50 89 50 76 Z" fill="#15803D" opacity="0.6" />
        <path d="M51 118 Q65 114 60 128 Q51 128 51 118 Z" fill="#34D399" opacity="0.4" />
        <path d="M121 26 Q135 22 130 36 Q121 37 121 26 Z" fill="#15803D" opacity="0.5" />
        {/* Corner Palm Silhouette */}
        <path d="M0 0 L84 0 Q55 34 0 56 Z" fill="#0B3B28" opacity="0.75" />
        <path d="M0 16 Q48 28 74 60 Q32 52 0 42 Z" fill="#0F5137" opacity="0.55" />
      </svg>

      {/* Top-Right Swaying Hanging Vines + Palm Frond */}
      <svg className="jungle-vine jungle-vine-right" width="210" height="175" viewBox="0 0 210 175" fill="none">
        <path d="M190 0 Q182 52 194 102 Q198 134 188 162" stroke="#15803D" strokeWidth="2.2" fill="none" opacity="0.65" />
        <path d="M148 0 Q140 36 154 78 Q158 100 148 122" stroke="#166534" strokeWidth="1.8" fill="none" opacity="0.55" />
        <path d="M96 0 Q92 22 100 48" stroke="#15803D" strokeWidth="1.5" fill="none" opacity="0.4" />
        <path d="M188 28 Q172 22 176 40 Q188 42 188 28 Z" fill="#15803D" opacity="0.7" />
        <path d="M191 68 Q206 62 202 80 Q191 82 191 68 Z" fill="#10B981" opacity="0.5" />
        <path d="M194 108 Q178 104 182 122 Q193 122 194 108 Z" fill="#166534" opacity="0.7" />
        <path d="M190 142 Q204 138 200 154 Q190 156 190 142 Z" fill="#34D399" opacity="0.45" />
        <path d="M147 34 Q130 30 136 46 Q147 47 147 34 Z" fill="#10B981" opacity="0.45" />
        <path d="M153 74 Q169 70 164 86 Q153 87 153 74 Z" fill="#15803D" opacity="0.6" />
        <path d="M210 0 L124 0 Q154 34 210 54 Z" fill="#0B3B28" opacity="0.75" />
        <path d="M210 14 Q162 26 136 58 Q178 50 210 40 Z" fill="#0F5137" opacity="0.55" />
      </svg>

      {/* Soft Twinkling Jungle Fireflies */}
      <span className="jungle-firefly ff-1" />
      <span className="jungle-firefly ff-2" />
      <span className="jungle-firefly ff-3" />
      <span className="jungle-firefly ff-4" />
      <span className="jungle-firefly ff-5" />
      <span className="jungle-firefly ff-6" />
    </div>
  );
}

function renderMeadowBlades(front = false) {
  const step = front ? 26 : 14;
  const count = Math.ceil(1240 / step);
  const items = [];
  for (let i = 0; i < count; i++) {
    const x = i * step;
    const hVar = front
      ? 10 + ((i * 17) % 13)
      : 18 + ((i * 23) % 20);
    const lean = ((i * 7) % 11) - 5;
    const yBase = 48;
    const tipY = yBase - hVar;
    const width = front ? 5 : 7;
    const fill = front
      ? (i % 3 === 0 ? '#34D399' : i % 2 === 0 ? '#10B981' : '#15803D')
      : (i % 3 === 0 ? '#14532D' : i % 2 === 0 ? '#064E3B' : '#0B3B28');
    items.push(
      <path
        key={i}
        d={`M${x} ${yBase} Q${x + lean * 0.5} ${yBase - hVar * 0.55} ${x + lean} ${tipY} Q${x + width * 0.65 + lean * 0.3} ${yBase - hVar * 0.5} ${x + width} ${yBase} Z`}
        fill={fill}
      />
    );
  }
  return items;
}

const BACK_GRASS_BLADES = renderMeadowBlades(false);
const FRONT_GRASS_BLADES = renderMeadowBlades(true);

function JungleMeadowBack() {
  return (
    <div className="jungle-meadow-back" aria-hidden="true">
      <svg viewBox="0 0 1240 48" preserveAspectRatio="none" className="jungle-meadow-svg">
        {/* Mossy Floor Mound Base */}
        <path d="M0 36 Q180 28 360 35 T740 33 T1100 36 L1240 34 L1240 48 L0 48 Z" fill="#072D1F" />
        {/* Deep Grown Grass Blades */}
        {BACK_GRASS_BLADES}
        {/* Left & Right Jungle Fern Clusters */}
        <path d="M18 46 Q6 26 22 14 Q28 28 24 46 Z" fill="#10B981" opacity="0.65" />
        <path d="M26 46 Q38 24 52 18 Q44 34 32 46 Z" fill="#059669" opacity="0.7" />
        <path d="M1195 46 Q1182 22 1200 12 Q1208 26 1202 46 Z" fill="#10B981" opacity="0.65" />
        <path d="M1204 46 Q1218 22 1230 16 Q1222 34 1210 46 Z" fill="#059669" opacity="0.7" />
        {/* Small Decorative Pebbles & Moss Rock */}
        <ellipse cx="322" cy="43" rx="14" ry="5" fill="#1E293B" />
        <ellipse cx="321" cy="41.5" rx="9" ry="2.5" fill="#15803D" opacity="0.75" />
        <ellipse cx="892" cy="44" rx="11" ry="4" fill="#1E293B" />
        <ellipse cx="890" cy="42.5" rx="7" ry="2" fill="#10B981" opacity="0.65" />
        {/* Tiny Forest Mushrooms */}
        <rect x="210" y="38" width="3" height="6" rx="1" fill="#F5F3EF" />
        <path d="M206 39 Q211.5 31 217 39 Z" fill="#F59E0B" />
        <circle cx="210" cy="36.5" r="0.9" fill="#F5F3EF" />
        <rect x="974" y="37" width="3.4" height="7" rx="1" fill="#F5F3EF" />
        <path d="M969 38 Q975.5 29 982 38 Z" fill="#FB7185" />
        <circle cx="974" cy="35" r="0.9" fill="#F5F3EF" />
        <circle cx="978" cy="36" r="0.8" fill="#F5F3EF" />
        {/* Tiny Wildflowers */}
        <circle cx="486" cy="30" r="2.6" fill="#FDE047" />
        <circle cx="486" cy="30" r="1" fill="#EA8000" />
        <circle cx="718" cy="32" r="2.4" fill="#FB7185" />
        <circle cx="718" cy="32" r="0.9" fill="#FDE047" />
        <circle cx="1095" cy="29" r="2.5" fill="#FDE047" />
        <circle cx="1095" cy="29" r="1" fill="#EA8000" />
      </svg>
    </div>
  );
}

function JungleMeadowFront() {
  return (
    <div className="jungle-meadow-front" aria-hidden="true">
      <svg viewBox="0 0 1240 48" preserveAspectRatio="none" className="jungle-meadow-svg">
        {FRONT_GRASS_BLADES}
        {/* Tiny foreground clovers & daisies */}
        <circle cx="132" cy="39" r="2" fill="#F5F3EF" />
        <circle cx="132" cy="39" r="0.8" fill="#F59E0B" />
        <circle cx="628" cy="40" r="2.2" fill="#FDE047" />
        <circle cx="628" cy="40" r="0.9" fill="#EA8000" />
        <circle cx="842" cy="38" r="2" fill="#F5F3EF" />
        <circle cx="842" cy="38" r="0.8" fill="#34D399" />
      </svg>
    </div>
  );
}

const INITIAL_GROUND_CRITTERS = [
  { id: 'fox', kind: 'fox', xPct: 14, dir: 1, speed: 30, label: 'Paper Fox', say: 'yip!', state: 'walk', timer: 3.6 },
  { id: 'cat', kind: 'cat', xPct: 39, dir: -1, speed: 22, label: 'Paper Panther Cat', say: 'meow~', state: 'walk', timer: 4.5 },
  { id: 'rabbit', kind: 'rabbit', xPct: 64, dir: 1, speed: 35, label: 'Paper Rabbit', say: 'hop!', state: 'walk', timer: 3.1 },
  { id: 'deer', kind: 'deer', xPct: 86, dir: -1, speed: 25, label: 'Paper Fawn', say: '*rustle*', state: 'walk', timer: 4.2 }
];

const INITIAL_AIR_CRITTERS = [
  { id: 'crane', kind: 'crane', xPct: 24, yPct: 18, vx: 34, vy: 11, phase: 0.5, label: 'Paper Crane', say: 'chirp~' },
  { id: 'butterfly', kind: 'butterfly', xPct: 78, yPct: 28, vx: -26, vy: 15, phase: 2.0, label: 'Jungle Butterfly', say: 'flutter~' }
];

export default function TerminalCritters() {
  const containerRef = useRef(null);
  const groundRef = useRef(INITIAL_GROUND_CRITTERS.map((c) => ({ ...c })));
  const airRef = useRef(INITIAL_AIR_CRITTERS.map((c) => ({ ...c })));
  const [groundList, setGroundList] = useState(INITIAL_GROUND_CRITTERS);
  const [airList, setAirList] = useState(INITIAL_AIR_CRITTERS);
  const [bubbles, setBubbles] = useState({});

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      const el = containerRef.current;
      const width = el ? el.clientWidth : 1000;
      const height = el ? el.clientHeight : 540;
      const marginPx = 28;
      const usableW = Math.max(width - marginPx * 2, 120);

      groundRef.current = groundRef.current.map((c) => {
        const next = { ...c };
        next.timer -= dt;
        if (next.timer <= 0) {
          if (next.state === 'walk') {
            next.state = 'sit';
            next.timer = 1.8 + Math.random() * 2.5;
          } else {
            next.state = 'walk';
            next.timer = 2.8 + Math.random() * 4.2;
            if (Math.random() < 0.35) next.dir *= -1;
          }
        }

        if (next.state === 'walk') {
          const pctDelta = ((next.speed * next.dir) / usableW) * 100 * dt;
          next.xPct += pctDelta;
          if (next.xPct <= 4) {
            next.xPct = 4;
            next.dir = 1;
          } else if (next.xPct >= 95) {
            next.xPct = 95;
            next.dir = -1;
          }
        }
        return next;
      });
      setGroundList(groundRef.current);

      const safeW = Math.max(width, 200);
      const safeH = Math.max(height, 200);
      airRef.current = airRef.current.map((c) => {
        const next = { ...c };
        next.phase += dt * 2.1;
        const driftY = Math.sin(next.phase) * 16;
        next.xPct += (next.vx / safeW) * 100 * dt;
        next.yPct += ((next.vy + driftY) / safeH) * 100 * dt;

        if (next.xPct <= 6) {
          next.xPct = 6;
          next.vx = Math.abs(next.vx);
        } else if (next.xPct >= 93) {
          next.xPct = 93;
          next.vx = -Math.abs(next.vx);
        }

        if (next.yPct <= 8) {
          next.yPct = 8;
          next.vy = Math.abs(next.vy);
        } else if (next.yPct >= 70) {
          next.yPct = 70;
          next.vy = -Math.abs(next.vy);
        }
        return next;
      });
      setAirList(airRef.current);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCritterClick = (id, say) => {
    playHoverTick();
    groundRef.current = groundRef.current.map((c) =>
      c.id === id ? { ...c, state: 'walk', timer: 3.2, dir: -c.dir } : c
    );
    setBubbles((prev) => ({ ...prev, [id]: say }));
    setTimeout(() => {
      setBubbles((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }, 1500);
  };

  const renderSprite = (critter) => {
    const sitting = critter.state === 'sit';
    switch (critter.kind) {
      case 'fox':
        return <OrigamiFoxSvg sitting={sitting} />;
      case 'cat':
        return <OrigamiCatSvg sitting={sitting} />;
      case 'rabbit':
        return <OrigamiRabbitSvg sitting={sitting} />;
      case 'deer':
        return <OrigamiDeerSvg sitting={sitting} />;
      case 'crane':
        return <OrigamiCraneSvg />;
      case 'butterfly':
        return <OrigamiButterflySvg />;
      default:
        return null;
    }
  };

  return (
    <div ref={containerRef} className="mac-critters-stage" aria-hidden="true">
      <JungleCanopyDetails />
      <JungleMeadowBack />

      {airList.map((critter) => {
        const facingLeft = critter.vx < 0;
        return (
          <button
            key={critter.id}
            type="button"
            className="mac-critter-actor mac-critter-air-actor"
            style={{
              left: `${critter.xPct}%`,
              top: `${critter.yPct}%`,
              transform: `translate(-50%, -50%) scaleX(${facingLeft ? -1 : 1})`
            }}
            onClick={() => handleCritterClick(critter.id, critter.say)}
            title={critter.label}
            tabIndex={-1}
          >
            {bubbles[critter.id] && (
              <span
                className="critter-bubble"
                style={{ transform: `scaleX(${facingLeft ? -1 : 1})` }}
              >
                {bubbles[critter.id]}
              </span>
            )}
            {renderSprite(critter)}
          </button>
        );
      })}

      {groundList.map((critter) => {
        const facingLeft = critter.dir < 0;
        return (
          <button
            key={critter.id}
            type="button"
            className={`mac-critter-actor mac-critter-ground-actor ${critter.state === 'sit' ? 'is-paused' : ''}`}
            style={{
              left: `${critter.xPct}%`,
              transform: `translate(-50%, 0) scaleX(${facingLeft ? -1 : 1})`
            }}
            onClick={() => handleCritterClick(critter.id, critter.say)}
            title={critter.label}
            tabIndex={-1}
          >
            {bubbles[critter.id] && (
              <span
                className="critter-bubble"
                style={{ transform: `scaleX(${facingLeft ? -1 : 1})` }}
              >
                {bubbles[critter.id]}
              </span>
            )}
            {renderSprite(critter)}
          </button>
        );
      })}

      <JungleMeadowFront />
    </div>
  );
}
