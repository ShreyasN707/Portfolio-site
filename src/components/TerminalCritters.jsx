import { useEffect, useRef, useState } from 'react';
import { playHoverTick } from '../utils/audio';

function FoxSvg({ sitting }) {
  return (
    <svg width="42" height="32" viewBox="0 0 42 32" fill="none" className={`critter-svg ${sitting ? 'is-sitting' : 'is-walking'}`}>
      {/* Fluffy Tail */}
      <g className="critter-tail">
        <path d="M9 21 C3 20 1 13 6 10 C10 12 12 17 12 21 Z" fill="#EA8000" />
        <path d="M5 10.5 C3.5 11.5 2.8 13.5 4 15.2 L7.5 12.2 Z" fill="#F5F3EF" />
      </g>
      {/* Back Legs */}
      <rect className="critter-leg leg-a" x="12" y="23" width="3.2" height="7" rx="1.6" fill="#1F2430" />
      <rect className="critter-leg leg-b" x="17" y="23" width="3.2" height="7" rx="1.6" fill="#C25900" />
      {/* Body */}
      <ellipse cx="20" cy="20.5" rx="9.5" ry="5.5" fill="#FB923C" />
      <ellipse cx="23" cy="22" rx="5.5" ry="3.2" fill="#F5F3EF" />
      {/* Front Legs */}
      <rect className="critter-leg leg-b" x="23.5" y="23" width="3.2" height="7" rx="1.6" fill="#1F2430" />
      <rect className="critter-leg leg-a" x="27" y="23" width="3.2" height="7" rx="1.6" fill="#EA8000" />
      {/* Head */}
      <g className="critter-head">
        {/* Ears */}
        <polygon points="24,10 26.5,2 30.5,9" fill="#EA8000" />
        <polygon points="25.2,9 26.7,4 29,8.5" fill="#1F2430" />
        <polygon points="30.5,9.5 34.5,2.5 36,10.5" fill="#FB923C" />
        <polygon points="31.5,9 34,4.2 35,9.5" fill="#FDA4AF" />
        {/* Face */}
        <ellipse cx="30.5" cy="14" rx="7" ry="5.8" fill="#FB923C" />
        <path d="M26 15.5 Q31 19.5 37.5 15 Q34 19.8 29 19.5 Z" fill="#F5F3EF" />
        {/* Snout */}
        <ellipse cx="35.5" cy="15.2" rx="3.2" ry="2.2" fill="#F5F3EF" />
        <circle cx="38.2" cy="14.6" r="1.3" fill="#08090B" />
        {/* Eye */}
        <circle className="critter-eye" cx="32.2" cy="12.6" r="1.25" fill="#08090B" />
        <circle cx="32.6" cy="12.2" r="0.45" fill="#F5F3EF" />
        <ellipse cx="29.8" cy="14.8" rx="1.3" ry="0.7" fill="#FDA4AF" opacity="0.65" />
      </g>
    </svg>
  );
}

function CatSvg({ sitting }) {
  return (
    <svg width="38" height="30" viewBox="0 0 38 30" fill="none" className={`critter-svg ${sitting ? 'is-sitting' : 'is-walking'}`}>
      {/* Tall Curved Tail */}
      <g className="critter-tail">
        <path d="M9 19 C4 18 3 9 8 7 C10 6.5 10.5 8.5 9 9.5 C6.5 11 7 16 11 18 Z" fill="#334155" />
        <circle cx="8.3" cy="7.9" r="1.6" fill="#F5F3EF" />
      </g>
      {/* Legs */}
      <rect className="critter-leg leg-a" x="11.5" y="21.5" width="3" height="6.5" rx="1.5" fill="#F5F3EF" />
      <rect className="critter-leg leg-b" x="16" y="21.5" width="3" height="6.5" rx="1.5" fill="#475569" />
      <rect className="critter-leg leg-b" x="21.5" y="21.5" width="3" height="6.5" rx="1.5" fill="#F5F3EF" />
      <rect className="critter-leg leg-a" x="25" y="21.5" width="3" height="6.5" rx="1.5" fill="#475569" />
      {/* Body */}
      <ellipse cx="19" cy="19" rx="8.5" ry="5.2" fill="#334155" />
      <ellipse cx="22.5" cy="20.5" rx="4.5" ry="3" fill="#F5F3EF" />
      {/* Collar */}
      <path d="M23.5 14.5 Q26.5 16 27.5 18.5" stroke="#FB7185" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="27.2" cy="19" r="1.3" fill="#FACC15" />
      {/* Head */}
      <g className="critter-head">
        <polygon points="22.5,10 24,3.5 27.5,8.5" fill="#334155" />
        <polygon points="23.6,9 24.4,5.2 26.5,8.2" fill="#FDA4AF" />
        <polygon points="28,8.5 31.5,3.5 33,10" fill="#334155" />
        <polygon points="29,8.2 31.1,5.2 32,9" fill="#FDA4AF" />
        <ellipse cx="28" cy="12.5" rx="6.2" ry="5.2" fill="#334155" />
        <ellipse cx="29.8" cy="14" rx="4" ry="3.2" fill="#F5F3EF" />
        {/* Emerald Eyes */}
        <circle className="critter-eye" cx="26.5" cy="11.8" r="1.25" fill="#34D399" />
        <circle className="critter-eye" cx="31.2" cy="11.8" r="1.25" fill="#34D399" />
        <circle cx="26.7" cy="11.5" r="0.5" fill="#08090B" />
        <circle cx="31.4" cy="11.5" r="0.5" fill="#08090B" />
        {/* Nose & Whiskers */}
        <polygon points="28.7,13.4 29.9,13.4 29.3,14.3" fill="#FB7185" />
      </g>
    </svg>
  );
}

function BunnySvg({ sitting }) {
  return (
    <svg width="34" height="32" viewBox="0 0 34 32" fill="none" className={`critter-svg critter-bunny ${sitting ? 'is-sitting' : 'is-walking'}`}>
      {/* Fluffy Puff Tail */}
      <circle className="critter-tail" cx="7.5" cy="21" r="3" fill="#F5F3EF" />
      {/* Hind & Front Paws */}
      <ellipse className="critter-leg leg-a" cx="13" cy="27.5" rx="3.8" ry="2.1" fill="#C084FC" />
      <ellipse className="critter-leg leg-b" cx="22.5" cy="27.5" rx="2.6" ry="2.1" fill="#E9D5FF" />
      {/* Body */}
      <ellipse cx="16.2" cy="21.5" rx="7.6" ry="5.8" fill="#D8B4FE" />
      <ellipse cx="18.2" cy="22.5" rx="4.2" ry="3.8" fill="#F5F3EF" />
      {/* Head + Tall Ears */}
      <g className="critter-head">
        <ellipse cx="19" cy="6.8" rx="2.1" ry="6.2" transform="rotate(-10 19 6.8)" fill="#D8B4FE" />
        <ellipse cx="19.1" cy="7.2" rx="1" ry="4.2" transform="rotate(-10 19.1 7.2)" fill="#FDA4AF" />
        <ellipse cx="23.5" cy="6.6" rx="2.1" ry="6.2" transform="rotate(8 23.5 6.6)" fill="#C084FC" />
        <ellipse cx="23.4" cy="7" rx="1" ry="4.2" transform="rotate(8 23.4 7)" fill="#FDA4AF" />
        <circle cx="22.5" cy="14.5" r="5.5" fill="#D8B4FE" />
        <circle className="critter-eye" cx="24.5" cy="13.8" r="1.2" fill="#08090B" />
        <circle cx="24.8" cy="13.4" r="0.45" fill="#F5F3EF" />
        <circle cx="27.7" cy="15.1" r="1.1" fill="#FB7185" />
        <ellipse cx="23.2" cy="16" rx="1.4" ry="0.8" fill="#FDA4AF" opacity="0.7" />
      </g>
    </svg>
  );
}

function DucklingSvg({ sitting }) {
  return (
    <svg width="30" height="28" viewBox="0 0 30 28" fill="none" className={`critter-svg ${sitting ? 'is-sitting' : 'is-walking'}`}>
      {/* Feet */}
      <path className="critter-leg leg-a" d="M12 22 L12 25.5 L15 25.5" stroke="#EA8000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="critter-leg leg-b" d="M16.5 22 L16.5 25.5 L19.5 25.5" stroke="#EA8000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Tail Feather */}
      <polygon points="5,16 8,14 9,18" fill="#FACC15" />
      {/* Round Body */}
      <ellipse cx="14.2" cy="17.5" rx="7.2" ry="5.5" fill="#FACC15" />
      {/* Little Wing */}
      <ellipse className="critter-wing-small" cx="13" cy="17.8" rx="4" ry="2.6" fill="#FDE047" />
      {/* Head */}
      <g className="critter-head">
        <circle cx="19" cy="11" r="5" fill="#FACC15" />
        {/* Tuft */}
        <path d="M18 6 Q17 3 19.5 5.2" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
        {/* Beak */}
        <polygon points="23.2,10.5 28,11.6 23.2,13.2" fill="#EA8000" />
        {/* Eye */}
        <circle className="critter-eye" cx="20.5" cy="10.2" r="1.15" fill="#08090B" />
        <circle cx="20.8" cy="9.9" r="0.4" fill="#F5F3EF" />
        <ellipse cx="18.8" cy="12" rx="1.2" ry="0.7" fill="#FB7185" opacity="0.55" />
      </g>
    </svg>
  );
}

function BluebirdSvg() {
  return (
    <svg width="30" height="24" viewBox="0 0 30 24" fill="none" className="critter-svg critter-air">
      {/* Tail */}
      <polygon points="2,12 9,10 9,15" fill="#0284C7" />
      {/* Body */}
      <ellipse cx="14.5" cy="13" rx="6.8" ry="4.6" fill="#38BDF8" />
      <ellipse cx="15.8" cy="14.2" rx="4.2" ry="2.8" fill="#E0F2FE" />
      {/* Flapping Wing */}
      <path className="critter-wing-flap" d="M10 12 Q14 3 19 10 Q14 14 10 12 Z" fill="#7DD3FC" />
      {/* Head & Beak */}
      <circle cx="20.5" cy="10.5" r="4" fill="#38BDF8" />
      <polygon points="24,9.8 28.2,11 24,12.4" fill="#FFB347" />
      <circle cx="21.6" cy="9.8" r="1.05" fill="#08090B" />
      <circle cx="21.9" cy="9.5" r="0.35" fill="#F5F3EF" />
    </svg>
  );
}

function ButterflySvg() {
  return (
    <svg width="26" height="24" viewBox="0 0 26 24" fill="none" className="critter-svg critter-air">
      {/* Wings */}
      <g className="butterfly-wings">
        <ellipse cx="9" cy="9.5" rx="6.2" ry="5" transform="rotate(-24 9 9.5)" fill="#FB7185" />
        <ellipse cx="17" cy="9.5" rx="6.2" ry="5" transform="rotate(24 17 9.5)" fill="#FB7185" />
        <ellipse cx="9.5" cy="15.5" rx="4.2" ry="3.5" transform="rotate(20 9.5 15.5)" fill="#FFB347" />
        <ellipse cx="16.5" cy="15.5" rx="4.2" ry="3.5" transform="rotate(-20 16.5 15.5)" fill="#FFB347" />
        <circle cx="8" cy="9" r="1.6" fill="#F5F3EF" opacity="0.7" />
        <circle cx="18" cy="9" r="1.6" fill="#F5F3EF" opacity="0.7" />
      </g>
      {/* Body & Antennae */}
      <rect x="12.1" y="7" width="1.8" height="11" rx="0.9" fill="#08090B" />
      <path d="M12.6 7 Q10 3.5 8.5 4.2" stroke="#F5F3EF" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M13.4 7 Q16 3.5 17.5 4.2" stroke="#F5F3EF" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

const INITIAL_GROUND_CRITTERS = [
  { id: 'fox', kind: 'fox', xPct: 14, dir: 1, speed: 34, label: 'Rusty Fox', say: 'yip! 🦊', state: 'walk', timer: 3.5, bounceOffset: 0 },
  { id: 'cat', kind: 'cat', xPct: 42, dir: -1, speed: 24, label: 'Mochi Cat', say: 'meow~', state: 'walk', timer: 4.8, bounceOffset: 0 },
  { id: 'bunny', kind: 'bunny', xPct: 68, dir: 1, speed: 38, label: 'Pebble Bunny', say: 'hop! hop!', state: 'walk', timer: 2.9, bounceOffset: 0 },
  { id: 'duck', kind: 'duck', xPct: 86, dir: -1, speed: 27, label: 'Sunny Duck', say: 'quack!', state: 'walk', timer: 3.8, bounceOffset: 0 }
];

const INITIAL_AIR_CRITTERS = [
  { id: 'bird', kind: 'bird', xPct: 24, yPct: 22, vx: 38, vy: 12, phase: 0.4, label: 'Sky Bluebird', say: 'chirp!' },
  { id: 'butterfly', kind: 'butterfly', xPct: 76, yPct: 34, vx: -28, vy: 16, phase: 2.1, label: 'Coral Butterfly', say: 'flutter~' }
];

export default function TerminalCritters({ layer = 'all' }) {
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

      if (layer === 'ground' || layer === 'all') {
        const marginPx = 28;
        const usableW = Math.max(width - marginPx * 2, 120);
        groundRef.current = groundRef.current.map((c) => {
          const next = { ...c };
          next.timer -= dt;
          if (next.timer <= 0) {
            if (next.state === 'walk') {
              next.state = 'sit';
              next.timer = 1.6 + Math.random() * 2.4;
            } else {
              next.state = 'walk';
              next.timer = 2.8 + Math.random() * 4.2;
              if (Math.random() < 0.35) next.dir *= -1;
            }
          }

          if (next.state === 'walk') {
            const pctDelta = ((next.speed * next.dir) / usableW) * 100 * dt;
            next.xPct += pctDelta;
            if (next.xPct <= 3) {
              next.xPct = 3;
              next.dir = 1;
            } else if (next.xPct >= 95) {
              next.xPct = 95;
              next.dir = -1;
            }
          }
          return next;
        });
        setGroundList(groundRef.current);
      }

      if (layer === 'air' || layer === 'all') {
        const safeW = Math.max(width, 200);
        const safeH = Math.max(height, 200);
        airRef.current = airRef.current.map((c) => {
          const next = { ...c };
          next.phase += dt * 2.2;
          const driftY = Math.sin(next.phase) * 18;
          next.xPct += (next.vx / safeW) * 100 * dt;
          next.yPct += ((next.vy + driftY) / safeH) * 100 * dt;

          if (next.xPct <= 5) {
            next.xPct = 5;
            next.vx = Math.abs(next.vx);
          } else if (next.xPct >= 93) {
            next.xPct = 93;
            next.vx = -Math.abs(next.vx);
          }

          if (next.yPct <= 8) {
            next.yPct = 8;
            next.vy = Math.abs(next.vy);
          } else if (next.yPct >= 76) {
            next.yPct = 76;
            next.vy = -Math.abs(next.vy);
          }
          return next;
        });
        setAirList(airRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [layer]);

  const handleCritterClick = (id, say) => {
    playHoverTick();
    // Make clicked ground critter turn & dart slightly with a speech bubble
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
        return <FoxSvg sitting={sitting} />;
      case 'cat':
        return <CatSvg sitting={sitting} />;
      case 'bunny':
        return <BunnySvg sitting={sitting} />;
      case 'duck':
        return <DucklingSvg sitting={sitting} />;
      case 'bird':
        return <BluebirdSvg />;
      case 'butterfly':
        return <ButterflySvg />;
      default:
        return null;
    }
  };

  return (
    <div ref={containerRef} className={`mac-critters-stage mac-critters-${layer}`} aria-hidden="true">
      {(layer === 'air' || layer === 'all') &&
        airList.map((critter) => {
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

      {(layer === 'ground' || layer === 'all') &&
        groundList.map((critter) => {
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
    </div>
  );
}
