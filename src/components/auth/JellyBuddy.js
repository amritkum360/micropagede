'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Sparkles } from 'lucide-react';

export default function JellyBuddy({
  variant = 'login', // 'login' | 'signup'
  isLookingDown = false,
  isCoveringEyes = false,
  isPeeking = false,
  hasError = false,
}) {
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isPoked, setIsPoked] = useState(false);
  const [droplets, setDroplets] = useState([]);
  const boxRef = useRef(null);
  const dropletIdRef = useRef(0);
  const pokeTimerRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      const el = boxRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 260));
      setEyeOffset({ x: dx * 5.5, y: dy * 4 });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const handlePoke = useCallback(() => {
    setIsPoked(false);
    requestAnimationFrame(() => setIsPoked(true));

    const batch = Array.from({ length: 7 }, (_, i) => {
      dropletIdRef.current += 1;
      const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.4;
      const dist = 54 + Math.random() * 44;
      return {
        id: dropletIdRef.current,
        dx: `${Math.round(Math.cos(angle) * dist)}px`,
        dy: `${Math.round(Math.sin(angle) * dist - 14)}px`,
        size: `${Math.round(7 + Math.random() * 8)}px`,
      };
    });
    setDroplets((prev) => [...prev.slice(-7), ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map((d) => d.id));
      setDroplets((prev) => prev.filter((d) => !ids.has(d.id)));
    }, 760);

    if (pokeTimerRef.current) clearTimeout(pokeTimerRef.current);
    pokeTimerRef.current = setTimeout(() => setIsPoked(false), 680);
  }, []);

  const gazeX = isLookingDown ? eyeOffset.x * 0.55 : eyeOffset.x;
  const gazeY = isLookingDown ? 5.5 : eyeOffset.y;

  const isSignup = variant === 'signup';
  const bodyShape = isSignup
    ? '46% 54% 48% 52% / 58% 52% 48% 42%'
    : '58% 42% 48% 52% / 52% 46% 54% 48%';

  return (
    <div className="relative inline-flex flex-col items-center justify-center mb-3 select-none">
      {/* Droplet Burst on Poke */}
      {droplets.map((drop) => (
        <span
          key={drop.id}
          className="jc-droplet"
          style={{
            '--jc-dx': drop.dx,
            '--jc-dy': drop.dy,
            '--jc-size': drop.size,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Little status bubble when covering/peeking */}
      {(isCoveringEyes || isPeeking) && (
        <div
          className="absolute -top-3 -right-12 sm:-right-14 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-extrabold jc-ink shadow-md border border-white z-30 whitespace-nowrap jc-toast-pop"
        >
          {isCoveringEyes ? 'Not looking!' : 'Just a peek'}
        </div>
      )}

      {/* Signup Crown Sparkle */}
      {isSignup && !isCoveringEyes && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 jc-ink animate-bounce"
          aria-hidden="true"
        >
          <Sparkles className="w-5 h-5 drop-shadow-sm" />
        </div>
      )}

      {/* Interactive Glossy Jelly Body */}
      <button
        ref={boxRef}
        type="button"
        onClick={handlePoke}
        aria-label="Cute jelly buddy — tap to poke"
        className={`relative w-[112px] h-[100px] sm:w-[126px] sm:h-[112px] cursor-pointer focus:outline-none ${
          isPoked ? 'jc-mascot-poke' : 'jc-mascot-idle'
        }`}
      >
        {/* Main Translucent 3D Jelly Blob */}
        <span
          className="jc-orb-gloss block w-full h-full relative"
          style={{
            background: 'var(--jc-jelly-grad)',
            borderRadius: bodyShape,
            boxShadow:
              '0 20px 38px -14px var(--jc-shadow, rgba(255,94,58,0.5)), inset 0 12px 20px rgba(255,255,255,0.48), inset 0 -12px 20px rgba(0,0,0,0.2)',
          }}
        >
          {/* Cute Face Container */}
          <span
            className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
            style={{
              transform: `translate3d(${gazeX}px, ${gazeY}px, 0)`,
              transition: 'transform 0.18s ease-out',
            }}
          >
            {/* Eyes */}
            <span className="flex items-center gap-5 sm:gap-6">
              <span
                className="block rounded-full bg-[#1e1218] relative transition-all duration-200"
                style={{
                  width: isPoked || hasError ? 13 : 12,
                  height: isPoked ? 6 : isCoveringEyes ? 4 : 16,
                  transform: isPeeking ? 'scaleY(0.8)' : undefined,
                }}
              >
                {!isPoked && !isCoveringEyes && (
                  <span className="absolute top-[2px] left-[2.5px] w-1.5 h-1.5 rounded-full bg-white block" />
                )}
              </span>
              <span
                className="block rounded-full bg-[#1e1218] relative transition-all duration-200"
                style={{
                  width: isPoked || hasError ? 13 : 12,
                  height: isPoked ? 6 : isCoveringEyes ? 4 : 16,
                }}
              >
                {!isPoked && !isCoveringEyes && (
                  <span className="absolute top-[2px] left-[2.5px] w-1.5 h-1.5 rounded-full bg-white block" />
                )}
              </span>
            </span>

            {/* Rosy Cheeks + Expressive Mouth */}
            <span className="flex items-center justify-center gap-2 mt-1">
              <span className="w-3.5 h-2 rounded-full bg-white/45 blur-[0.6px] block" />
              <svg width="24" height="14" viewBox="0 0 24 14" fill="none" aria-hidden="true">
                {isPoked ? (
                  <circle cx="12" cy="7" r="4" fill="#1e1218" />
                ) : hasError ? (
                  <path d="M5 10 Q12 3 19 10" stroke="#1e1218" strokeWidth="2.8" strokeLinecap="round" />
                ) : isCoveringEyes ? (
                  <path d="M6 7 Q12 10 18 7" stroke="#1e1218" strokeWidth="2.8" strokeLinecap="round" />
                ) : isPeeking ? (
                  <path d="M6 8 Q14 12 19 5" stroke="#1e1218" strokeWidth="2.8" strokeLinecap="round" />
                ) : isSignup ? (
                  <path d="M4 4 Q12 13 20 4" stroke="#1e1218" strokeWidth="2.8" strokeLinecap="round" />
                ) : (
                  <path d="M5 5 Q12 11.5 19 5" stroke="#1e1218" strokeWidth="2.8" strokeLinecap="round" />
                )}
              </svg>
              <span className="w-3.5 h-2 rounded-full bg-white/45 blur-[0.6px] block" />
            </span>
          </span>
        </span>

        {/* Cute Floating Jelly Hands that Cover Eyes on Password Input */}
        <span
          className="absolute w-9 h-8 sm:w-10 sm:h-9 rounded-[54%_46%_48%_52%/56%_44%_56%_44%] border-2 border-white/80 shadow-md z-20 pointer-events-none transition-all duration-300"
          style={{
            background: 'var(--jc-jelly-grad)',
            top: isCoveringEyes ? '30%' : isPeeking ? '44%' : '70%',
            left: isCoveringEyes ? '16%' : isPeeking ? '10%' : '-6%',
            transform: isCoveringEyes
              ? 'rotate(-16deg) scale(1.08)'
              : isPeeking
              ? 'rotate(-28deg) scale(0.95)'
              : 'rotate(18deg) scale(0.92)',
          }}
          aria-hidden="true"
        >
          <span className="block w-3 h-2 rounded-full bg-white/75 mt-1 ml-1.5 -rotate-12" />
        </span>

        <span
          className="absolute w-9 h-8 sm:w-10 sm:h-9 rounded-[46%_54%_52%_48%/44%_56%_44%_56%] border-2 border-white/80 shadow-md z-20 pointer-events-none transition-all duration-300"
          style={{
            background: 'var(--jc-jelly-grad)',
            top: isCoveringEyes ? '30%' : isPeeking ? '30%' : '70%',
            right: isCoveringEyes ? '16%' : isPeeking ? '15%' : '-6%',
            transform: isCoveringEyes
              ? 'rotate(16deg) scale(1.08)'
              : isPeeking
              ? 'rotate(14deg) scale(1.06)'
              : 'rotate(-18deg) scale(0.92)',
          }}
          aria-hidden="true"
        >
          <span className="block w-3 h-2 rounded-full bg-white/75 mt-1 ml-1.5 -rotate-12" />
        </span>
      </button>

      {/* Soft Contact Shadow */}
      <span
        className="block w-20 h-3 rounded-full blur-md opacity-25 -mt-1"
        style={{ backgroundColor: 'var(--jc-ink, #3a190e)' }}
        aria-hidden="true"
      />
    </div>
  );
}
