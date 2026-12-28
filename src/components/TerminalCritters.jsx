import { useEffect, useRef, useState } from 'react';
import { playHoverTick } from '../utils/audio';

function OrigamiFoxSvg({ sitting }) {
  return (
    <svg width="42" height="32" viewBox="0 0 42 32" fill="none" className={`critter-svg critter-paper ${sitting ? 'is-sitting' : 'is-walking'}`}>
      {/* Folded Paper Tail */}
      <g className="critter-tail">
        <polygon points="10,20 2,13 6,9 12,17" fill="#EA8000" />
        <polygon points="10,20 2,13 7,17" fill="#B85D00" />
        <polygon points="6,9 2,13 4.5,14.5 7.5,11" fill="#F5F3EF" />
      </g>
      {/* Back Geometric Paper Legs */}
      <polygon className="critter-leg leg-a" points="12,21 15,21 13.5,29 11,29" fill="#272B36" />
      <polygon className="critter-leg leg-b" points="16.5,21 19,21 18,29 15.8,29" fill="#C46600" />
      {/* Faceted Body */}
      <polygon points="10,18 22,15 26,22 12,22" fill="#EA8000" />
      <polygon points="10,18 22,15 16,22" fill="#F59E0B" opacity="0.35" />
      <polygon points="18,22 26,18 27,22" fill="#F5F3EF" />
      {/* Front Geometric Paper Legs */}
      <polygon className="critter-leg leg-b" points="22.5,21 25,21 24.5,29 22,29" fill="#272B36" />
      <polygon className="critter-leg leg-a" points="25.5,21 28,21 28.2,29 25.8,29" fill="#C46600" />
      {/* Faceted Origami Head */}
      <g className="critter-head">
        {/* Ears */}
        <polygon points="24,11 26.5,2.5 30,9.5" fill="#EA8000" />
        <polygon points="25.2,9.5 26.6,4.5 28.6,9" fill="#272B36" />
        <polygon points="30.5,10 34,2.5 35.5,11" fill="#F59E0B" />
        <polygon points="31.5,9.5 33.7,4.5 34.6,10" fill="#F5F3EF" />
        {/* Head Facets */}
        <polygon points="23.5,11 30.5,8.5 37.5,13.5 30,17.5" fill="#EA8000" />
        <polygon points="23.5,11 30.5,8.5 30,17.5" fill="#FFB347" opacity="0.28" />
        <polygon points="25,15 30,17.5 37.5,13.5 34,18.5" fill="#F5F3EF" />
        <polygon points="30,17.5 37.5,13.5 34,18.5" fill="#DDD7CD" />
        {/* Crisp Nose & Eye */}
        <polygon points="36.2,13 38.2,13.6 36.6,14.8" fill="#08090B" />
        <polygon className="critter-eye" points="31.5,11.6 33,12 31.8,13" fill="#08090B" />
      </g>
    </svg>
  );
}

function OrigamiCatSvg({ sitting }) {
  return (
    <svg width="38" height="30" viewBox="0 0 38 30" fill="none" className={`critter-svg critter-paper ${sitting ? 'is-sitting' : 'is-walking'}`}>
      {/* Folded Upright Tail */}
      <g className="critter-tail">
        <polygon points="10,20 4,14 6.5,6.5 9.5,8 7.5,14 11.5,18" fill="#2A2F3D" />
        <polygon points="6.5,6.5 9.5,8 8.5,10.5 6,9" fill="#F5F3EF" />
      </g>
      {/* Folded Legs */}
      <polygon className="critter-leg leg-a" points="11,21 13.5,21 12.8,28 10.5,28" fill="#F5F3EF" />
      <polygon className="critter-leg leg-b" points="15,21 17.5,21 17,28 14.8,28" fill="#1E222D" />
      <polygon className="critter-leg leg-b" points="21,21 23.5,21 23.2,28 21,28" fill="#F5F3EF" />
      <polygon className="critter-leg leg-a" points="24.5,21 27,21 27.2,28 25,28" fill="#1E222D" />
      {/* Body Facets */}
      <polygon points="10,19 20,14 27,19 22,22 12,22" fill="#2C3240" />
      <polygon points="10,19 20,14 16,22" fill="#3D4456" />
      <polygon points="21.5,15 27,19 23.5,22" fill="#F5F3EF" />
      {/* Amber Paper Collar Tag */}
      <polygon points="23.5,14.5 26.5,16.5 24.8,18.2" fill="#EA8000" />
      {/* Origami Cat Head */}
      <g className="critter-head">
        <polygon points="22.5,10 23.5,3 27.5,8.5" fill="#2C3240" />
        <polygon points="23.5,9 24,5 26.2,8" fill="#EA8000" />
        <polygon points="28,8.5 31.8,3 33,10" fill="#1E222D" />
        <polygon points="29.2,8 31.2,5 32,9" fill="#EA8000" />
        <polygon points="22.2,10 28,8 33.8,10 31.5,16 24.5,16" fill="#2C3240" />
        <polygon points="28,8 33.8,10 31.5,16 28,13" fill="#3B4254" />
        <polygon points="25.5,13 31.5,13 29,16.2" fill="#F5F3EF" />
        {/* Sharp Origami Eyes & Nose */}
        <polygon className="critter-eye" points="25.8,11.2 27.4,11.5 26.4,12.5" fill="#EA8000" />
        <polygon className="critter-eye" points="30,11.5 31.6,11.2 31,12.5" fill="#EA8000" />
        <polygon points="28.3,13.2 29.7,13.2 29,14.2" fill="#EA8000" />
      </g>
    </svg>
  );
}

function OrigamiRabbitSvg({ sitting }) {
  return (
    <svg width="36" height="32" viewBox="0 0 36 32" fill="none" className={`critter-svg critter-paper critter-bunny ${sitting ? 'is-sitting' : 'is-walking'}`}>
      {/* Paper Puff Tail */}
      <polygon className="critter-tail" points="6,20 9.5,18 10,23 6.5,24" fill="#F5F3EF" />
      <polygon className="critter-tail" points="6,20 10,23 6.5,24" fill="#D4CEC3" />
      {/* Paper Feet */}
      <polygon className="critter-leg leg-a" points="11,26 17,26 16,29 10,29" fill="#E3DDD3" />
      <polygon className="critter-leg leg-b" points="20.5,26 25,26 25,29 20,29" fill="#F5F3EF" />
      {/* Faceted Rabbit Body */}
      <polygon points="9,22 15,15 23,18 22,26 11,26" fill="#F5F3EF" />
      <polygon points="9,22 15,15 17,26 11,26" fill="#E3DDD3" />
      <polygon points="15,15 23,18 19,24" fill="#FAF8F5" />
      {/* Origami Ears & Head */}
      <g className="critter-head">
        {/* Back & Front Folded Ears */}
        <polygon points="17.5,12 15,2 19,4.5 20.5,11" fill="#D4CEC3" />
        <polygon points="20.5,11.5 22,1.5 25.5,4.5 23.5,12" fill="#F5F3EF" />
        <polygon points="21.5,10 22.6,4 24.2,5.5 23,10.5" fill="#EA8000" opacity="0.85" />
        {/* Head */}
        <polygon points="18,13 24,10.5 29,14.5 25,18.5 19,17" fill="#F5F3EF" />
        <polygon points="18,13 24,10.5 23,17.5 19,17" fill="#E3DDD3" />
        <polygon className="critter-eye" points="24.5,13.2 26,13.5 25,14.5" fill="#08090B" />
        <polygon points="28,14 29.6,14.6 28.2,15.5" fill="#EA8000" />
      </g>
    </svg>
  );
}

function OrigamiDogSvg({ sitting }) {
  return (
    <svg width="40" height="30" viewBox="0 0 40 30" fill="none" className={`critter-svg critter-paper ${sitting ? 'is-sitting' : 'is-walking'}`}>
      {/* Upright Curled Paper Tail */}
      <polygon className="critter-tail" points="8,18 4,11 8,9 11,16" fill="#F59E0B" />
      <polygon className="critter-tail" points="4,11 8,9 7.5,12.5" fill="#F5F3EF" />
      {/* Paper Legs */}
      <polygon className="critter-leg leg-a" points="10.5,21 13.5,21 12.5,28 10,28" fill="#B85D00" />
      <polygon className="critter-leg leg-b" points="15,21 17.5,21 17,28 14.8,28" fill="#EA8000" />
      <polygon className="critter-leg leg-b" points="21.5,21 24,21 23.5,28 21.2,28" fill="#F5F3EF" />
      <polygon className="critter-leg leg-a" points="25,21 27.5,21 27.8,28 25.5,28" fill="#DDD7CD" />
      {/* Geometric Body */}
      <polygon points="9,18 19,14 27,16 25,22 11,22" fill="#F59E0B" />
      <polygon points="9,18 19,14 15,22 11,22" fill="#EA8000" />
      <polygon points="20,16 27,16 25,22 21,22" fill="#F5F3EF" />
      {/* Origami Shiba Head */}
      <g className="critter-head">
        <polygon points="23.5,11 24.5,4.5 28,9" fill="#EA8000" />
        <polygon points="29,9.5 32,4.5 33.5,10.5" fill="#F59E0B" />
        <polygon points="23,11 29,8.5 35.5,13 31,17.5 24,16" fill="#F59E0B" />
        <polygon points="25.5,14 31,12.5 35.5,13 31,17.5 25,16.5" fill="#F5F3EF" />
        <polygon points="34.2,12.6 36.2,13.2 34.5,14.2" fill="#08090B" />
        <polygon className="critter-eye" points="30.2,11.2 31.6,11.6 30.6,12.5" fill="#08090B" />
      </g>
    </svg>
  );
}

function OrigamiCraneSvg() {
  return (
    <svg width="34" height="24" viewBox="0 0 34 24" fill="none" className="critter-svg critter-paper critter-air">
      {/* Folded Paper Tail */}
      <polygon points="2,11 11,13 7,17" fill="#D6D0C6" />
      {/* Body Diamond */}
      <polygon points="9,13 17,10 23,13 16,17" fill="#F5F3EF" />
      <polygon points="9,13 16,17 23,13" fill="#DDD7CD" />
      {/* Flapping Origami Wing */}
      <g className="critter-wing-flap">
        <polygon points="11,12 16,2 21,11" fill="#F5F3EF" />
        <polygon points="14,11 16,2 21,11" fill="#EA8000" opacity="0.88" />
      </g>
      {/* Long Neck & Beak */}
      <polygon points="21,12 27,6 28.5,8.5 23,14" fill="#F5F3EF" />
      <polygon points="27,6 32,7.5 28.5,8.5" fill="#EA8000" />
    </svg>
  );
}

function OrigamiButterflySvg() {
  return (
    <svg width="26" height="24" viewBox="0 0 26 24" fill="none" className="critter-svg critter-paper critter-air">
      <g className="butterfly-wings">
        {/* Sharp Origami Faceted Wings */}
        <polygon points="13,11 3,4 5,13" fill="#EA8000" />
        <polygon points="13,11 5,13 9,16" fill="#FFB347" />
        <polygon points="13,11 23,4 21,13" fill="#EA8000" />
        <polygon points="13,11 21,13 17,16" fill="#F5F3EF" />
        <polygon points="13,13 6,14 9,20" fill="#F5F3EF" />
        <polygon points="13,13 20,14 17,20" fill="#D6D0C6" />
      </g>
      {/* Crisp Fold Center Spine */}
      <polygon points="12.2,7 13,5.5 13.8,7 13.5,18 12.5,18" fill="#1F2430" />
    </svg>
  );
}

const INITIAL_GROUND_CRITTERS = [
  { id: 'fox', kind: 'fox', xPct: 16, dir: 1, speed: 30, label: 'Paper Fox', say: 'yip!', state: 'walk', timer: 3.6 },
  { id: 'cat', kind: 'cat', xPct: 43, dir: -1, speed: 22, label: 'Paper Cat', say: 'meow~', state: 'walk', timer: 4.5 },
  { id: 'rabbit', kind: 'rabbit', xPct: 68, dir: 1, speed: 34, label: 'Paper Rabbit', say: 'hop!', state: 'walk', timer: 3.1 },
  { id: 'dog', kind: 'dog', xPct: 86, dir: -1, speed: 26, label: 'Paper Shiba', say: 'woof!', state: 'walk', timer: 4.0 }
];

const INITIAL_AIR_CRITTERS = [
  { id: 'crane', kind: 'crane', xPct: 26, yPct: 20, vx: 34, vy: 11, phase: 0.5, label: 'Paper Crane', say: 'flutter~' },
  { id: 'butterfly', kind: 'butterfly', xPct: 78, yPct: 32, vx: -26, vy: 14, phase: 2.0, label: 'Origami Butterfly', say: '*rustle*' }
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
              next.timer = 1.8 + Math.random() * 2.4;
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
          } else if (next.yPct >= 72) {
            next.yPct = 72;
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
      case 'dog':
        return <OrigamiDogSvg sitting={sitting} />;
      case 'crane':
        return <OrigamiCraneSvg />;
      case 'butterfly':
        return <OrigamiButterflySvg />;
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
