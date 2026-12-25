'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { JELLY_THEMES } from '@/config/jellyThemes';

const EXCLUDED_PREFIXES = ['/subdomain/', '/custom-domain/', '/published/'];
const TRAIL_LENGTH = 14;
const SPARK_COUNT = 10;
const SPARK_DURATION = 520;
const SPARK_RADIUS = 54;

function hexToRgba(hex, alpha) {
  const clean = (hex || '#FF5E3A').replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, '$1$1') : clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function isMainAppHost() {
  if (typeof window === 'undefined') return false;
  const hostname = (window.location.hostname || '').toLowerCase();
  const appDomain = (process.env.NEXT_PUBLIC_APP_DOMAIN || 'aboutwebsite.in')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '')
    .split(':')[0];

  const isLocalRoot = hostname === 'localhost' || hostname === '127.0.0.1';
  const isVercelPreview = hostname.endsWith('.vercel.app');
  const isMainDomain =
    hostname === appDomain ||
    hostname === `www.${appDomain}` ||
    hostname === 'aboutwebsite.in' ||
    hostname === 'www.aboutwebsite.in';

  return isLocalRoot || isVercelPreview || isMainDomain;
}

export default function GhostClickEffects() {
  const pathname = usePathname() || '/';
  const canvasRef = useRef(null);
  const [allowedHost, setAllowedHost] = useState(false);

  const isExcludedPath = EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  useEffect(() => {
    setAllowedHost(isMainAppHost());
  }, []);

  const enabled = allowedHost && !isExcludedPath;

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const getAccentColor = () => {
      try {
        const rootEl = document.querySelector('.jc-root');
        if (rootEl) {
          const cssDot = getComputedStyle(rootEl).getPropertyValue('--jc-dot').trim();
          if (cssDot) return cssDot;
        }
        const savedIdx = parseInt(localStorage.getItem('jc_theme_idx') || '0', 10);
        const theme = JELLY_THEMES[savedIdx] || JELLY_THEMES[0];
        return theme.dot;
      } catch {
        return '#FF5E3A';
      }
    };

    // Ghost cursor state
    let pointerX = -200;
    let pointerY = -200;
    let pointerVisible = false;
    let hoveringInteractive = false;
    let headScale = 1;
    const trail = Array.from({ length: TRAIL_LENGTH }, () => ({ x: -200, y: -200 }));

    // Click spark state
    const sparks = [];

    let rafId = null;
    let running = false;

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(render);
      }
    };

    const isInteractive = (el) =>
      Boolean(el?.closest?.('a, button, [role="button"], input, textarea, select'));

    const onMove = (e) => {
      if (!finePointer) return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      hoveringInteractive = isInteractive(e.target);

      if (!pointerVisible) {
        pointerVisible = true;
        for (let i = 0; i < trail.length; i += 1) {
          trail[i].x = pointerX;
          trail[i].y = pointerY;
        }
      }
      startLoop();
    };

    const onLeave = () => {
      pointerVisible = false;
      startLoop();
    };

    const onPointerDown = (e) => {
      const now = performance.now();
      const color = getAccentColor();
      const baseAngle = Math.random() * Math.PI * 2;
      for (let i = 0; i < SPARK_COUNT; i += 1) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          angle: baseAngle + (Math.PI * 2 * i) / SPARK_COUNT + (Math.random() - 0.5) * 0.2,
          startTime: now,
          color,
          lengthScale: 0.78 + Math.random() * 0.44,
        });
      }
      startLoop();
    };

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);
      const accent = getAccentColor();
      let stillActive = false;

      // 1. Render Ghost Cursor (desktop fine pointers)
      if (finePointer && pointerVisible) {
        trail[0].x += (pointerX - trail[0].x) * 0.34;
        trail[0].y += (pointerY - trail[0].y) * 0.34;
        for (let i = 1; i < trail.length; i += 1) {
          const ease = 0.28 + (1 - i / trail.length) * 0.08;
          trail[i].x += (trail[i - 1].x - trail[i].x) * ease;
          trail[i].y += (trail[i - 1].y - trail[i].y) * ease;
        }

        const targetScale = hoveringInteractive ? 1.55 : 1;
        headScale += (targetScale - headScale) * 0.18;

        for (let i = trail.length - 1; i >= 1; i -= 1) {
          const t = 1 - i / trail.length;
          const radius = (3.5 + t * 11) * (hoveringInteractive ? 1.15 : 1);
          const alpha = t * t * 0.26;
          const grad = ctx.createRadialGradient(
            trail[i].x,
            trail[i].y,
            0,
            trail[i].x,
            trail[i].y,
            radius
          );
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 1.15})`);
          grad.addColorStop(0.55, hexToRgba(accent, alpha));
          grad.addColorStop(1, hexToRgba(accent, 0));

          ctx.beginPath();
          ctx.arc(trail[i].x, trail[i].y, radius, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        const headRadius = 15 * headScale;
        const headGrad = ctx.createRadialGradient(
          trail[0].x - headRadius * 0.28,
          trail[0].y - headRadius * 0.28,
          1,
          trail[0].x,
          trail[0].y,
          headRadius
        );
        headGrad.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
        headGrad.addColorStop(0.5, hexToRgba(accent, 0.28));
        headGrad.addColorStop(1, hexToRgba(accent, 0));

        ctx.beginPath();
        ctx.arc(trail[0].x, trail[0].y, headRadius, 0, Math.PI * 2);
        ctx.fillStyle = headGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(trail[0].x, trail[0].y, 11 * headScale, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${hoveringInteractive ? 0.85 : 0.65})`;
        ctx.lineWidth = hoveringInteractive ? 2 : 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pointerX, pointerY, hoveringInteractive ? 3.5 : 2.8, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(accent, 0.9);
        ctx.fill();

        const tailDelta = Math.hypot(
          pointerX - trail[trail.length - 1].x,
          pointerY - trail[trail.length - 1].y
        );
        if (tailDelta > 0.35 || Math.abs(targetScale - headScale) > 0.01) {
          stillActive = true;
        }
      }

      // 2. Render Click Sparks
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i];
        const elapsed = now - spark.startTime;
        if (elapsed >= SPARK_DURATION) {
          sparks.splice(i, 1);
          continue;
        }

        stillActive = true;
        const p = elapsed / SPARK_DURATION;
        const eased = 1 - Math.pow(1 - p, 3);
        const dist = eased * SPARK_RADIUS * spark.lengthScale;
        const lineLen = (1 - eased) * 16 * spark.lengthScale;

        const x1 = spark.x + Math.cos(spark.angle) * dist;
        const y1 = spark.y + Math.sin(spark.angle) * dist;
        const x2 = spark.x + Math.cos(spark.angle) * (dist + lineLen);
        const y2 = spark.y + Math.sin(spark.angle) * (dist + lineLen);

        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = hexToRgba(spark.color, (1 - p) * 0.95);
        ctx.lineWidth = (1 - p * 0.65) * 3.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - p) * 0.9})`;
        ctx.lineWidth = (1 - p * 0.7) * 1.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      }

      if (stillActive) {
        rafId = requestAnimationFrame(render);
      } else {
        running = false;
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9998]"
      aria-hidden="true"
    />
  );
}
