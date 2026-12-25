'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import {
  Play,
  Pause,
  RefreshCw,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Rocket,
  Globe2,
  Palette,
  Eye,
  LayoutDashboard,
  Menu,
  X,
  Hand,
  Check,
  ExternalLink,
  Briefcase,
  Stethoscope,
  Dumbbell,
} from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '@/config/subscriptionPlans';

const THEMES = [
  {
    id: 'portfolio',
    mode: 'Portfolio',
    colorName: 'Peach Coral',
    headline: 'Your story. Your site.',
    accentWord: 'Purely effortless.',
    subtitle: 'Show projects, skills, and bio on one juicy single-page link that stands out everywhere.',
    bg: 'radial-gradient(circle at 20% 15%, #FFE7D8 0%, #FFD2B8 48%, #FFC0A6 100%)',
    blobA: 'rgba(255, 128, 78, 0.45)',
    blobB: 'rgba(255, 198, 122, 0.5)',
    splash: '#FF7D4E',
    ink: '#3A190E',
    muted: '#7A3C26',
    dot: '#FF5E3A',
    jellyGrad: 'radial-gradient(circle at 30% 25%, #FFF2E8 0%, #FFA070 32%, #FF5E3A 72%, #D42C1F 100%)',
    shadow: 'rgba(255, 94, 58, 0.52)',
    radius: '58% 42% 46% 54% / 52% 44% 56% 48%',
    pillBg: '#2B140C',
  },
  {
    id: 'ecommerce',
    mode: 'E-commerce',
    colorName: 'Mint Teal',
    headline: 'Sell your best work.',
    accentWord: 'Skip the clutter.',
    subtitle: 'Showcase products, pricing, and instant WhatsApp orders on a silky-fast mobile page.',
    bg: 'radial-gradient(circle at 80% 15%, #DDFFF1 0%, #B8F5DF 50%, #96EBD0 100%)',
    blobA: 'rgba(16, 185, 129, 0.4)',
    blobB: 'rgba(94, 234, 212, 0.48)',
    splash: '#10B981',
    ink: '#0B3329',
    muted: '#246353',
    dot: '#10B981',
    jellyGrad: 'radial-gradient(circle at 30% 25%, #EDFFF8 0%, #5CE3B5 32%, #10B981 72%, #047857 100%)',
    shadow: 'rgba(16, 185, 129, 0.48)',
    radius: '44% 56% 62% 38% / 48% 58% 42% 52%',
    pillBg: '#092A22',
  },
  {
    id: 'saas',
    mode: 'SaaS App',
    colorName: 'Lavender Pop',
    headline: 'Launch bold ideas.',
    accentWord: 'In just minutes.',
    subtitle: 'Turn your startup concept into a glossy landing page with live preview and instant SSL.',
    bg: 'radial-gradient(circle at 22% 82%, #F3EBFF 0%, #E0CFFF 48%, #CEB6FF 100%)',
    blobA: 'rgba(139, 92, 246, 0.4)',
    blobB: 'rgba(216, 180, 254, 0.55)',
    splash: '#8B5CF6',
    ink: '#241145',
    muted: '#54368A',
    dot: '#8B5CF6',
    jellyGrad: 'radial-gradient(circle at 30% 25%, #F8F3FF 0%, #B894FF 32%, #7C3AED 72%, #5B21B6 100%)',
    shadow: 'rgba(124, 58, 237, 0.48)',
    radius: '38% 62% 42% 58% / 58% 38% 62% 42%',
    pillBg: '#1E0F38',
  },
  {
    id: 'startup',
    mode: 'Startup',
    colorName: 'Sky Breeze',
    headline: 'One crisp link.',
    accentWord: 'Big first impression.',
    subtitle: 'Grab yourname.aboutwebsite.in or connect your custom domain with zero server setup.',
    bg: 'radial-gradient(circle at 75% 80%, #E2F4FF 0%, #BEE6FF 50%, #99D7FF 100%)',
    blobA: 'rgba(14, 165, 233, 0.42)',
    blobB: 'rgba(125, 211, 252, 0.5)',
    splash: '#0EA5E9',
    ink: '#0B2D4A',
    muted: '#275B87',
    dot: '#0EA5E9',
    jellyGrad: 'radial-gradient(circle at 30% 25%, #F0FAFF 0%, #63C5FF 32%, #0284C7 72%, #075985 100%)',
    shadow: 'rgba(2, 132, 199, 0.48)',
    radius: '52% 48% 38% 62% / 44% 56% 44% 56%',
    pillBg: '#0A233A',
  },
  {
    id: 'agency',
    mode: 'Agency',
    colorName: 'Butter Glow',
    headline: 'Crafted for makers.',
    accentWord: 'Zero coding needed.',
    subtitle: 'Freelancers, studios, and CAs customize colors, sections, and reviews live in seconds.',
    bg: 'radial-gradient(circle at 30% 20%, #FFFBE0 0%, #FFF0AD 50%, #FFE375 100%)',
    blobA: 'rgba(245, 158, 11, 0.36)',
    blobB: 'rgba(253, 224, 71, 0.52)',
    splash: '#F59E0B',
    ink: '#3B2804',
    muted: '#7A5612',
    dot: '#F59E0B',
    jellyGrad: 'radial-gradient(circle at 30% 25%, #FFFDF2 0%, #FFD644 32%, #F59E0B 72%, #B45309 100%)',
    shadow: 'rgba(217, 119, 6, 0.46)',
    radius: '46% 54% 52% 48% / 62% 40% 60% 38%',
    pillBg: '#2B1D03',
  },
  {
    id: 'booking',
    mode: 'Booking',
    colorName: 'Bubblegum Pop',
    headline: 'Turn clicks into calls.',
    accentWord: 'Right from your page.',
    subtitle: 'Doctors, clinics, and salons share timings, services, and instant booking links effortlessly.',
    bg: 'radial-gradient(circle at 70% 22%, #FFE7F3 0%, #FFC7E2 50%, #FFA8D2 100%)',
    blobA: 'rgba(236, 72, 153, 0.4)',
    blobB: 'rgba(249, 168, 212, 0.52)',
    splash: '#EC4899',
    ink: '#420E28',
    muted: '#852957',
    dot: '#EC4899',
    jellyGrad: 'radial-gradient(circle at 30% 25%, #FFF2F8 0%, #FF8BC2 32%, #EC4899 72%, #BE185D 100%)',
    shadow: 'rgba(219, 39, 119, 0.48)',
    radius: '62% 38% 58% 42% / 46% 54% 46% 54%',
    pillBg: '#330A1F',
  },
];

const MILESTONES = [
  {
    tag: 'Minute 1',
    title: 'Claim Your Subdomain',
    desc: 'Pick your business name and lock in yourname.aboutwebsite.in instantly.',
    icon: Globe2,
    grad: 'radial-gradient(circle at 30% 25%, #FFE7D8, #FF7D4E 55%, #D92D20)',
    radius: '58% 42% 48% 52% / 48% 58% 42% 52%',
  },
  {
    tag: 'Minute 5',
    title: 'Style With Live Preview',
    desc: 'Pick colors, drag sections, upload photos, and write your story in English or Hinglish.',
    icon: Palette,
    grad: 'radial-gradient(circle at 30% 25%, #EDFFF8, #34D399 55%, #047857)',
    radius: '38% 34% 38% 32% / 32% 38% 32% 38%',
  },
  {
    tag: 'Go Live',
    title: 'Publish + Auto SSL',
    desc: 'One click takes your page live on fast cloud hosting with built-in HTTPS security.',
    icon: Rocket,
    grad: 'radial-gradient(circle at 30% 25%, #F8F3FF, #A78BFA 55%, #5B21B6)',
    radius: '54% 46% 62% 38% / 46% 56% 44% 54%',
  },
  {
    tag: 'Grow Big',
    title: 'Connect Custom Domain',
    desc: 'Ready to level up? Link your own .com or .in domain and manage everything from one hub.',
    icon: LayoutDashboard,
    grad: 'radial-gradient(circle at 30% 25%, #EFF9FF, #38BDF8 55%, #075985)',
    radius: '46% 54% 42% 58% / 58% 42% 58% 42%',
  },
];

const FAQS = [
  {
    q: 'Do I need coding or design skills?',
    a: 'Not at all! AboutWebsite gives you ready-made sections and themes. Just fill in your details, drag sections into the order you like, and hit Publish.',
  },
  {
    q: 'Can I use my own custom domain?',
    a: 'Yes! You start with a free yourname.aboutwebsite.in link and can connect your own .com or .in domain anytime from your dashboard with live DNS checks.',
  },
  {
    q: 'Can I edit my site after publishing?',
    a: 'Anytime you want. Update prices, photos, offers, or contact links from the live editor and your site refreshes immediately.',
  },
  {
    q: 'Does it look good on mobile phones?',
    a: 'Every AboutWebsite page is mobile-first, lightweight, and loads fast — perfect for Instagram bios, WhatsApp shares, resumes, and visiting cards.',
  },
  {
    q: 'How much does it cost to publish?',
    a: 'Building and previewing is free. Publishing plans start from ₹199/month via Razorpay with instant SSL included and bigger savings on 3, 6, 12, or 24-month plans.',
  },
];

const LIVE_DEMOS = [
  {
    name: 'Nova Studio',
    tag: 'Creative Agency',
    subdomain: 'demo.aboutwebsite.in',
    url: 'https://demo.aboutwebsite.in',
    desc: 'Bold branding studio site with services, showcase portfolio, and WhatsApp lead capture.',
    icon: Briefcase,
    grad: 'radial-gradient(circle at 30% 25%, #FFE7D8, #FF7D4E 55%, #D92D20)',
    radius: '58% 42% 46% 54% / 52% 44% 56% 48%',
    pillColor: '#FF5E3A',
  },
  {
    name: 'SmileCraft Dental',
    tag: 'Dental Clinic',
    subdomain: 'demo1.aboutwebsite.in',
    url: 'https://demo1.aboutwebsite.in',
    desc: 'Clean patient-friendly clinic page with treatments, doctor profile, timings & easy booking.',
    icon: Stethoscope,
    grad: 'radial-gradient(circle at 30% 25%, #EDFFF8, #34D399 55%, #047857)',
    radius: '38% 34% 40% 32% / 32% 40% 32% 38%',
    pillColor: '#10B981',
  },
  {
    name: 'Apex Fitness Club',
    tag: 'Gym & Coaching',
    subdomain: 'demo2.aboutwebsite.in',
    url: 'https://demo2.aboutwebsite.in',
    desc: 'High-energy fitness club landing page with programs, membership pricing, and reviews.',
    icon: Dumbbell,
    grad: 'radial-gradient(circle at 30% 25%, #F8F3FF, #A78BFA 55%, #5B21B6)',
    radius: '52% 48% 60% 40% / 44% 56% 44% 56%',
    pillColor: '#7C3AED',
  },
];

const FEATURED_PLAN_KEYS = ['1month', '12month', '6month'];

const AUTO_INTERVAL_MS = 4000;

export default function LandingPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [swapTick, setSwapTick] = useState(0); // forces splash + progress bar reset
  const [splashKey, setSplashKey] = useState(0);
  const [splashColor, setSplashColor] = useState(THEMES[0].splash);
  const [showSplash, setShowSplash] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPoked, setIsPoked] = useState(false);
  const [droplets, setDroplets] = useState([]);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDraggingJelly, setIsDraggingJelly] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isSplit, setIsSplit] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const jellyDragStartRef = useRef(null);
  const heroSwipeStartRef = useRef(null);
  const pokeTimerRef = useRef(null);
  const dropletIdRef = useRef(0);

  const theme = THEMES[activeIdx];

  // Restore saved pastel vibe so /, /auth, /dashboard stay synced
  useEffect(() => {
    try {
      const saved = parseInt(localStorage.getItem('jc_theme_idx') || '0', 10);
      if (!Number.isNaN(saved) && saved >= 0 && saved < THEMES.length) {
        setActiveIdx(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const triggerThemeChange = useCallback((nextIdx) => {
    const safeIdx = ((nextIdx % THEMES.length) + THEMES.length) % THEMES.length;
    setSplashColor(THEMES[safeIdx].splash);
    setSplashKey((k) => k + 1);
    setShowSplash(true);
    setActiveIdx(safeIdx);
    setSwapTick((t) => t + 1);
    try {
      localStorage.setItem('jc_theme_idx', String(safeIdx));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSwapNext = useCallback(() => {
    triggerThemeChange(activeIdx + 1);
  }, [activeIdx, triggerThemeChange]);

  const handleSwapPrev = useCallback(() => {
    triggerThemeChange(activeIdx - 1);
  }, [activeIdx, triggerThemeChange]);

  // Automatic 4-second theme cycling
  useEffect(() => {
    if (!autoPlay) return;
    const id = setTimeout(() => {
      triggerThemeChange(activeIdx + 1);
    }, AUTO_INTERVAL_MS);
    return () => clearTimeout(id);
  }, [autoPlay, activeIdx, swapTick, triggerThemeChange]);

  // Hide splash overlay after animation finishes
  useEffect(() => {
    if (!showSplash) return;
    const id = setTimeout(() => setShowSplash(false), 900);
    return () => clearTimeout(id);
  }, [showSplash, splashKey]);

  // Track subtle eye gaze across desktop pointer movement
  useEffect(() => {
    const onMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight * 0.44;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.4)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.4)));
      setEyeOffset({ x: dx * 9, y: dy * 6 });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Spawn glossy droplet burst on poke/release
  const emitDroplets = useCallback((count = 10) => {
    const batch = Array.from({ length: count }, (_, i) => {
      dropletIdRef.current += 1;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 110 + Math.random() * 95;
      return {
        id: dropletIdRef.current,
        dx: `${Math.round(Math.cos(angle) * dist)}px`,
        dy: `${Math.round(Math.sin(angle) * dist - 18)}px`,
        size: `${Math.round(10 + Math.random() * 14)}px`,
      };
    });
    setDroplets((prev) => [...prev.slice(-12), ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map((d) => d.id));
      setDroplets((prev) => prev.filter((d) => !ids.has(d.id)));
    }, 780);
  }, []);

  const triggerPoke = useCallback(() => {
    setIsPoked(false);
    requestAnimationFrame(() => {
      setIsPoked(true);
    });
    emitDroplets(10);
    if (pokeTimerRef.current) clearTimeout(pokeTimerRef.current);
    pokeTimerRef.current = setTimeout(() => setIsPoked(false), 700);
  }, [emitDroplets]);

  // Pull-to-Stretch handlers on the 3D Jelly Mascot
  const onJellyPointerDown = (e) => {
    e.stopPropagation();
    jellyDragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setIsDraggingJelly(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onJellyPointerMove = (e) => {
    if (!jellyDragStartRef.current) return;
    const rawX = e.clientX - jellyDragStartRef.current.x;
    const rawY = e.clientY - jellyDragStartRef.current.y;
    if (Math.hypot(rawX, rawY) > 6) {
      jellyDragStartRef.current.moved = true;
    }
    // Elastic rubber damping
    const damp = (v) => Math.sign(v) * Math.min(Math.abs(v) * 0.52, 92);
    setDragOffset({ x: damp(rawX), y: damp(rawY) });
  };

  const onJellyPointerUp = (e) => {
    if (!jellyDragStartRef.current) return;
    const dist = Math.hypot(dragOffset.x, dragOffset.y);
    const wasTap = !jellyDragStartRef.current.moved || dist < 10;
    jellyDragStartRef.current = null;
    setIsDraggingJelly(false);
    setDragOffset({ x: 0, y: 0 });
    if (wasTap) {
      triggerPoke();
    } else if (dist > 34) {
      triggerPoke();
    }
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  // Swipe Navigation on the hero stage
  const onHeroPointerDown = (e) => {
    if (e.target.closest('button, a, .jc-mascot-shell')) return;
    heroSwipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const onHeroPointerUp = (e) => {
    if (!heroSwipeStartRef.current) return;
    const dx = e.clientX - heroSwipeStartRef.current.x;
    const dy = e.clientY - heroSwipeStartRef.current.y;
    heroSwipeStartRef.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) handleSwapNext();
      else handleSwapPrev();
    }
  };

  // Compute elastic stretch transform from pull offset
  const dragDist = Math.hypot(dragOffset.x, dragOffset.y);
  const stretchRatio = Math.min(dragDist / 160, 0.36);
  const dragAngle = dragDist > 4 ? Math.atan2(dragOffset.y, dragOffset.x) * (180 / Math.PI) : 0;
  const jellyInteractiveTransform = isDraggingJelly
    ? `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${dragAngle * 0.25}deg) scale(${1 + stretchRatio}, ${1 - stretchRatio * 0.55})`
    : 'translate3d(0, 0, 0) scale(1, 1)';

  const handleGetStarted = () => {
    router.push(isAuthenticated ? '/dashboard' : '/auth');
  };

  const themeVars = {
    '--jc-bg': theme.bg,
    '--jc-ink': theme.ink,
    '--jc-muted': theme.muted,
    '--jc-jelly-grad': theme.jellyGrad,
    '--jc-shadow': theme.shadow,
    '--jc-jelly-radius': theme.radius,
    '--jc-pill-bg': theme.pillBg,
  };

  return (
    <div className="jc-root min-h-screen" style={themeVars}>
      {/* Expanding Liquid Transition Splash Wave */}
      {showSplash && (
        <div
          key={splashKey}
          className="jc-splash-wave"
          style={{ background: splashColor }}
          aria-hidden="true"
        />
      )}

      {/* Soft Ambient Pastel Backdrop Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <div
          className="jc-ambient-blob w-[420px] h-[380px] -top-24 -left-20"
          style={{ background: theme.blobA }}
        />
        <div
          className="jc-ambient-blob w-[460px] h-[400px] top-1/3 -right-28"
          style={{ background: theme.blobB, animationDelay: '-6s' }}
        />
        <div
          className="jc-ambient-blob w-[380px] h-[340px] bottom-10 left-1/4"
          style={{ background: theme.blobA, animationDelay: '-11s' }}
        />
      </div>

      {/* Minimal Floating Pill Navbar */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <nav className="jc-nav-pill rounded-full px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center flex-shrink-0">
              <Image
                src="/logo.PNG"
                alt="AboutWebsite Logo"
                width={120}
                height={42}
                className="w-24 sm:w-28 h-10 object-contain"
                unoptimized={true}
              />
            </Link>

            <div className="hidden md:flex items-center gap-7 text-sm font-semibold" style={{ color: theme.muted }}>
              <a href="#growth" className="hover:opacity-70 transition-opacity">Growth</a>
              <a href="#demos" className="hover:opacity-70 transition-opacity">Demos</a>
              <a href="#pricing" className="hover:opacity-70 transition-opacity">Pricing</a>
              <a href="#faq" className="hover:opacity-70 transition-opacity">FAQ</a>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://demo.aboutwebsite.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex jc-btn-soft px-4 py-2 text-sm"
              >
                Live Demo
              </a>
              <button
                type="button"
                onClick={handleGetStarted}
                className="hidden md:inline-flex jc-btn-primary px-5 py-2 text-sm"
              >
                <span>{isAuthenticated ? 'Dashboard' : 'Get Started'}</span>
                <ArrowRight className="w-4 h-4 relative z-10" />
              </button>

              <div className="md:hidden">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle menu"
                  className="jc-btn-soft w-10 h-10 p-0"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </nav>

          {mobileMenuOpen && (
            <div className="md:hidden mt-3 jc-soft-pill-card p-5 space-y-2">
              {[
                { label: 'Growth Timeline', href: '#growth' },
                { label: 'Live Demos', href: '#demos' },
                { label: 'Pricing', href: '#pricing' },
                { label: 'Splitting Jelly', href: '#split-jelly' },
                { label: 'FAQ', href: '#faq' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-2xl font-semibold hover:bg-white/40 transition-colors"
                  style={{ color: theme.ink }}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href="https://demo.aboutwebsite.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="jc-btn-soft w-full py-3 text-sm"
                >
                  Live Demo
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleGetStarted();
                  }}
                  className="jc-btn-primary w-full py-3 text-sm"
                >
                  {isAuthenticated ? 'Go to Dashboard' : 'Start Building Free'}
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        {/* ================================================================
            1. Interactive 3D Jelly Hero Stage
            ================================================================ */}
        <section
          className="relative min-h-[100svh] flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-32 touch-pan-y select-none"
          onPointerDown={onHeroPointerDown}
          onPointerUp={onHeroPointerUp}
        >
          {/* Side Swipe Arrows (desktop) */}
          <button
            type="button"
            onClick={handleSwapPrev}
            aria-label="Previous theme"
            className="hidden lg:inline-flex jc-btn-soft w-12 h-12 p-0 absolute left-8 top-1/2 -translate-y-1/2 z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleSwapNext}
            aria-label="Next theme"
            className="hidden lg:inline-flex jc-btn-soft w-12 h-12 p-0 absolute right-8 top-1/2 -translate-y-1/2 z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Eyebrow Mode Pill */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border-2 border-white/80 text-xs sm:text-sm font-bold shadow-sm mb-5"
              style={{ color: theme.ink }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: theme.dot }}
              />
              <span>AboutWebsite · {theme.mode} Mode</span>
            </div>

            {/* Chunky Fredoka Headline */}
            <h1
              className="jc-display text-4xl sm:text-6xl lg:text-[4.6rem] font-bold leading-[1.04] mb-4 transition-all duration-500"
              style={{ color: theme.ink }}
            >
              {theme.headline}
              <span className="block opacity-85 mt-1">{theme.accentWord}</span>
            </h1>

            <p
              className="text-base sm:text-lg lg:text-xl font-medium max-w-xl mx-auto mb-7 leading-relaxed"
              style={{ color: theme.muted }}
            >
              {theme.subtitle}
            </p>

            {/* Interactive 3D Translucent Jelly Mascot */}
            <div className="relative flex flex-col items-center mb-7">
              <div
                className="jc-mascot-shell"
                onPointerDown={onJellyPointerDown}
                onPointerMove={onJellyPointerMove}
                onPointerUp={onJellyPointerUp}
                onPointerCancel={onJellyPointerUp}
                role="button"
                tabIndex={0}
                aria-label="Interactive 3D Jelly mascot — tap to poke or drag to stretch"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerPoke();
                  }
                }}
                style={{
                  transform: jellyInteractiveTransform,
                  transition: isDraggingJelly
                    ? 'none'
                    : 'transform 0.62s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                {/* Droplet Burst Particles */}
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

                {/* Idle / Poke Layer */}
                <div className={`w-full h-full ${isPoked ? 'jc-mascot-poke' : isDraggingJelly ? '' : 'jc-mascot-idle'}`}>
                  <div className="jc-mascot-body">
                    {/* Tiny glossy secondary bubble highlight */}
                    <span
                      className="absolute top-[28%] right-[17%] w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/65 pointer-events-none"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute top-[37%] right-[13%] w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-white/50 pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Cute Minimal Expression Tracking Pointer */}
                    <div
                      className="relative z-10 flex flex-col items-center gap-3 pointer-events-none"
                      style={{
                        transform: `translate3d(${eyeOffset.x + dragOffset.x * 0.14}px, ${eyeOffset.y + dragOffset.y * 0.14}px, 0)`,
                        transition: isDraggingJelly ? 'none' : 'transform 0.18s ease-out',
                      }}
                    >
                      <div className="flex items-center gap-9 sm:gap-12">
                        <span className={`jc-eye ${isPoked || dragDist > 38 ? 'jc-eye-surprised' : ''}`} />
                        <span className={`jc-eye ${isPoked || dragDist > 38 ? 'jc-eye-surprised' : ''}`} />
                      </div>
                      <div className="flex items-center gap-16 sm:gap-20">
                        <span className="w-6 h-3 sm:w-7 sm:h-3.5 rounded-full bg-white/40 blur-[1px]" />
                        <span className="w-6 h-3 sm:w-7 sm:h-3.5 rounded-full bg-white/40 blur-[1px]" />
                      </div>
                      {/* Subtle tiny smile */}
                      <svg
                        width="32"
                        height="16"
                        viewBox="0 0 32 16"
                        fill="none"
                        className="-mt-6"
                        aria-hidden="true"
                      >
                        <path
                          d={isPoked || dragDist > 38 ? 'M8 10 Q16 2 24 10' : 'M6 4 Q16 14 26 4'}
                          stroke="#1e1218"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ground Contact Shadow */}
              <div
                className="w-44 sm:w-56 h-7 rounded-full blur-xl opacity-30 -mt-3 transition-transform duration-300"
                style={{
                  backgroundColor: theme.ink,
                  transform: `translateX(${dragOffset.x * 0.55}px) scale(${Math.max(0.55, 1 - dragOffset.y * -0.004)})`,
                }}
                aria-hidden="true"
              />

              {/* Subtle Interactive Hint */}
              <div
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold mt-3 opacity-80"
                style={{ color: theme.muted }}
              >
                <Hand className="w-4 h-4" />
                <span>Poke, drag to stretch, or swipe to swap vibes</span>
              </div>
            </div>

            {/* Hero Primary & Secondary Squishy Pill CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleGetStarted}
                className="jc-btn-primary px-8 py-4 text-base sm:text-lg w-full sm:w-auto"
              >
                <Rocket className="w-5 h-5 relative z-10" />
                <span className="relative z-10">
                  {isAuthenticated ? 'Open Dashboard' : 'Start Building Free'}
                </span>
              </button>
              <a
                href="https://demo.aboutwebsite.in"
                target="_blank"
                rel="noopener noreferrer"
                className="jc-btn-soft px-7 py-4 text-base sm:text-lg w-full sm:w-auto"
              >
                <Eye className="w-5 h-5" />
                <span>View Live Demo</span>
              </a>
            </div>
          </div>

          {/* ================================================================
              2. Floating Bottom Control Bar ("Swap" Pill)
              ================================================================ */}
          <div className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-md">
            <div className="jc-swap-bar px-3.5 sm:px-4 py-2.5 flex items-center justify-between gap-2.5">
              {/* Mode indicator */}
              <div className="flex items-center gap-2.5 min-w-0 pl-1">
                <span
                  className="w-3.5 h-3.5 rounded-full flex-shrink-0 shadow-md ring-2 ring-white/30 transition-colors duration-500"
                  style={{ backgroundColor: theme.dot }}
                />
                <div className="min-w-0">
                  <div className="text-white text-xs sm:text-sm font-bold truncate leading-tight">
                    {theme.mode}
                  </div>
                  <div className="text-white/60 text-[10px] sm:text-[11px] font-medium leading-tight">
                    {activeIdx + 1} / {THEMES.length} · {theme.colorName}
                  </div>
                </div>
              </div>

              {/* Swap + Play/Pause Controls */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={handleSwapNext}
                  className="jc-display inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-slate-950 bg-white hover:scale-105 active:scale-95 transition-transform shadow-md cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Swap</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlay((p) => !p);
                    setSwapTick((t) => t + 1);
                  }}
                  aria-label={autoPlay ? 'Pause auto swap' : 'Play auto swap'}
                  title={autoPlay ? 'Pause auto swap' : 'Play auto swap'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 active:scale-90 transition-all cursor-pointer"
                >
                  {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
              </div>

              {/* Live 4-second Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
                {autoPlay && (
                  <div
                    key={swapTick}
                    className="jc-progress-fill h-full"
                    style={{ backgroundColor: theme.dot }}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            3. Timeline / Growth Section ("It grows with your business")
            ================================================================ */}
        <section id="growth" className="px-4 sm:px-6 py-24 sm:py-28">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border-2 border-white/80 text-xs font-bold uppercase tracking-wider mb-4"
                style={{ color: theme.ink }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simple Journey</span>
              </div>
              <h2
                className="jc-display text-3xl sm:text-5xl font-bold mb-4"
                style={{ color: theme.ink }}
              >
                It grows with your business
              </h2>
              <p
                className="text-base sm:text-lg font-medium max-w-xl mx-auto"
                style={{ color: theme.muted }}
              >
                Start tiny in one minute. Stretch, customize, and scale whenever you&apos;re ready.
              </p>
            </div>

            <div className="relative">
              {/* Vertical / Center Curved Guide Line */}
              <div
                className="hidden md:block absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-1 rounded-full opacity-25"
                style={{ backgroundColor: theme.ink }}
                aria-hidden="true"
              />
              <div
                className="md:hidden absolute top-6 bottom-6 left-9 w-1 rounded-full opacity-25"
                style={{ backgroundColor: theme.ink }}
                aria-hidden="true"
              />

              <div className="space-y-8 sm:space-y-10">
                {MILESTONES.map((step, i) => {
                  const Icon = step.icon;
                  const isEven = i % 2 === 0;
                  return (
                    <div
                      key={step.title}
                      className={`relative flex items-center gap-5 md:gap-0 ${
                        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                      }`}
                    >
                      {/* Mobile & Center Jelly Node */}
                      <div className="md:hidden flex-shrink-0 z-10">
                        <div
                          className="jc-orb-gloss w-18 h-16 text-white"
                          style={{ background: step.grad, borderRadius: step.radius }}
                        >
                          <Icon className="w-7 h-7 relative z-10" />
                        </div>
                      </div>

                      <div className={`flex-1 md:w-[44%] ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                        <div className="jc-soft-pill-card p-6 sm:p-7 inline-block w-full">
                          <span
                            className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/70 mb-3"
                            style={{ color: theme.ink }}
                          >
                            {step.tag}
                          </span>
                          <h3
                            className="jc-display text-xl sm:text-2xl font-bold mb-2"
                            style={{ color: theme.ink }}
                          >
                            {step.title}
                          </h3>
                          <p
                            className="text-sm sm:text-base font-medium leading-relaxed"
                            style={{ color: theme.muted }}
                          >
                            {step.desc}
                          </p>
                        </div>
                      </div>

                      <div className="hidden md:flex w-[12%] justify-center z-10">
                        <div
                          className="jc-orb-gloss w-18 h-16 text-white transition-transform duration-300 hover:scale-110 hover:rotate-6"
                          style={{ background: step.grad, borderRadius: step.radius }}
                        >
                          <Icon className="w-7 h-7 relative z-10" />
                        </div>
                      </div>

                      <div className="hidden md:block flex-1 md:w-[44%]" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            4. Live Demo Showcase Section
            ================================================================ */}
        <section id="demos" className="px-4 sm:px-6 py-20 sm:py-24">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border-2 border-white/80 text-xs font-bold uppercase tracking-wider mb-4"
                style={{ color: theme.ink }}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Real Live Sites</span>
              </div>
              <h2
                className="jc-display text-3xl sm:text-5xl font-bold mb-4"
                style={{ color: theme.ink }}
              >
                Built right here. Live right now.
              </h2>
              <p
                className="text-base sm:text-lg font-medium max-w-xl mx-auto"
                style={{ color: theme.muted }}
              >
                Tap any card to explore real single-page websites created on AboutWebsite.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {LIVE_DEMOS.map((demo) => {
                const Icon = demo.icon;
                return (
                  <a
                    key={demo.subdomain}
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jc-soft-pill-card p-7 flex flex-col group"
                  >
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className="jc-orb-gloss w-16 h-15 text-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                        style={{ background: demo.grad, borderRadius: demo.radius }}
                      >
                        <Icon className="w-7 h-7 relative z-10" />
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-white/75"
                        style={{ color: demo.pillColor }}
                      >
                        <span
                          className="w-2 h-2 rounded-full animate-pulse"
                          style={{ backgroundColor: demo.pillColor }}
                        />
                        {demo.tag}
                      </span>
                    </div>

                    <h3
                      className="jc-display text-2xl font-bold mb-2"
                      style={{ color: theme.ink }}
                    >
                      {demo.name}
                    </h3>
                    <p
                      className="text-sm font-medium leading-relaxed mb-5 flex-1"
                      style={{ color: theme.muted }}
                    >
                      {demo.desc}
                    </p>

                    <div
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-full bg-white/70 text-xs sm:text-sm font-bold"
                      style={{ color: theme.ink }}
                    >
                      <span className="truncate">{demo.subdomain}</span>
                      <ExternalLink className="w-4 h-4 flex-shrink-0 ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            5. Simple Jelly Pricing Preview Section
            ================================================================ */}
        <section id="pricing" className="px-4 sm:px-6 py-20 sm:py-24">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border-2 border-white/80 text-xs font-bold uppercase tracking-wider mb-4"
                style={{ color: theme.ink }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Honest Pricing</span>
              </div>
              <h2
                className="jc-display text-3xl sm:text-5xl font-bold mb-4"
                style={{ color: theme.ink }}
              >
                Build free. Pay when you go live.
              </h2>
              <p
                className="text-base sm:text-lg font-medium max-w-xl mx-auto"
                style={{ color: theme.muted }}
              >
                Zero surprise bills. SSL, hosting, and live editing included in every publishing plan.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 items-stretch">
              {FEATURED_PLAN_KEYS.map((planKey) => {
                const plan = SUBSCRIPTION_PLANS[planKey];
                const isPopular = plan.popular;
                return (
                  <div
                    key={planKey}
                    className={`jc-soft-pill-card p-7 sm:p-8 flex flex-col relative ${
                      isPopular ? 'md:-translate-y-3 ring-2 ring-white' : ''
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span
                          className="jc-display inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg"
                          style={{ background: theme.pillBg }}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Best Value
                        </span>
                      </div>
                    )}

                    <div className="mb-5 pt-1">
                      <h3
                        className="jc-display text-2xl font-bold"
                        style={{ color: theme.ink }}
                      >
                        {plan.name}
                      </h3>
                      <p className="text-xs font-bold uppercase tracking-wider mt-1" style={{ color: theme.muted }}>
                        {plan.days} Days Publishing
                      </p>
                    </div>

                    <div className="flex items-baseline gap-2 mb-5">
                      <span
                        className="jc-display text-4xl sm:text-5xl font-bold"
                        style={{ color: theme.ink }}
                      >
                        ₹{plan.price}
                      </span>
                      {plan.savings > 0 && (
                        <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-900">
                          Save ₹{plan.savings}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-2.5 mb-8 flex-1">
                      {plan.features.slice(0, 5).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-sm font-semibold"
                          style={{ color: theme.muted }}
                        >
                          <span
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-white"
                            style={{ background: theme.dot }}
                          >
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={handleGetStarted}
                      className={`${isPopular ? 'jc-btn-primary' : 'jc-btn-soft'} w-full py-3.5 text-sm sm:text-base`}
                    >
                      <span className="relative z-10">
                        {isAuthenticated ? 'Choose in Dashboard' : 'Start Free Preview'}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-8">
              <div
                className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-5 py-2.5 rounded-full bg-white/55 backdrop-blur-md border-2 border-white/80 text-xs sm:text-sm font-semibold"
                style={{ color: theme.muted }}
              >
                <span>Also available in Dashboard:</span>
                <span className="font-bold" style={{ color: theme.ink }}>
                  3 Months (₹{SUBSCRIPTION_PLANS['3month'].price})
                </span>
                <span>·</span>
                <span className="font-bold" style={{ color: theme.ink }}>
                  2 Years (₹{SUBSCRIPTION_PLANS['24month'].price})
                </span>
                <span>·</span>
                <span className="font-bold" style={{ color: theme.ink }}>
                  Custom duration
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            6. Splitting Jelly Interaction Section
            ================================================================ */}
        <section id="split-jelly" className="px-4 sm:px-6 py-20 sm:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border-2 border-white/80 text-xs font-bold uppercase tracking-wider mb-4"
              style={{ color: theme.ink }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>One Simple Hub</span>
            </div>
            <h2
              className="jc-display text-3xl sm:text-5xl font-bold mb-4"
              style={{ color: theme.ink }}
            >
              Everything inside one jelly
            </h2>
            <p
              className="text-base sm:text-lg font-medium max-w-lg mx-auto mb-6"
              style={{ color: theme.muted }}
            >
              Hover or tap the glossy jelly egg to pop it open into the 3 pillars that power your site.
            </p>

            <div
              className="jc-split-stage mx-auto max-w-xl"
              onMouseEnter={() => setIsSplit(true)}
              onMouseLeave={() => setIsSplit(false)}
              onClick={() => setIsSplit((s) => !s)}
              role="button"
              tabIndex={0}
              aria-label="Tap or hover to split the jelly into 3 features"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsSplit((s) => !s);
                }
              }}
            >
              {/* Whole Glossy Jelly Egg */}
              <div
                className={`jc-orb-gloss jc-egg-whole flex flex-col items-center justify-center text-white ${
                  isSplit ? 'jc-egg-split' : ''
                }`}
                style={{ background: theme.jellyGrad }}
              >
                <Sparkles className="w-10 h-10 relative z-10 mb-2" />
                <span className="jc-display text-lg font-bold relative z-10">Tap Me!</span>
              </div>

              {/* 3 Split Bouncy Jellies */}
              {[
                {
                  label: 'Subdomain',
                  sub: 'Free URL',
                  icon: Globe2,
                  grad: 'radial-gradient(circle at 30% 25%, #FFE7D8, #FF7D4E 55%, #D92D20)',
                  radius: '58% 42% 46% 54% / 52% 44% 56% 48%',
                  tx: 'calc(var(--jc-split-spread) * -1)',
                  ty: '16px',
                  delay: '0s',
                },
                {
                  label: 'Live Editor',
                  sub: 'Drag & Drop',
                  icon: Palette,
                  grad: 'radial-gradient(circle at 30% 25%, #EDFFF8, #34D399 55%, #047857)',
                  radius: '38% 34% 40% 32% / 32% 40% 32% 38%',
                  tx: '0px',
                  ty: '-46px',
                  delay: '0.25s',
                },
                {
                  label: 'Your Domain',
                  sub: 'Auto SSL',
                  icon: Rocket,
                  grad: 'radial-gradient(circle at 30% 25%, #F8F3FF, #A78BFA 55%, #5B21B6)',
                  radius: '52% 48% 60% 40% / 44% 56% 44% 56%',
                  tx: 'var(--jc-split-spread)',
                  ty: '16px',
                  delay: '0.5s',
                },
              ].map((mini) => {
                const Icon = mini.icon;
                return (
                  <div
                    key={mini.label}
                    className="jc-split-mini"
                    style={{
                      transform: isSplit
                        ? `translate(${mini.tx}, ${mini.ty}) scale(1)`
                        : 'translate(0%, 0px) scale(0.2)',
                      opacity: isSplit ? 1 : 0,
                      pointerEvents: isSplit ? 'auto' : 'none',
                    }}
                  >
                    <div
                      className="jc-split-mini-inner jc-orb-gloss flex flex-col items-center justify-center text-white p-2"
                      style={{
                        background: mini.grad,
                        borderRadius: mini.radius,
                        animationDelay: mini.delay,
                      }}
                    >
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 relative z-10 mb-1" />
                      <span className="jc-display text-xs sm:text-sm font-bold leading-tight relative z-10">
                        {mini.label}
                      </span>
                      <span className="text-[10px] sm:text-xs text-white/85 font-semibold relative z-10">
                        {mini.sub}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsSplit((s) => !s)}
              className="jc-btn-soft px-6 py-2.5 text-sm mt-2"
            >
              {isSplit ? 'Merge Back Together' : 'Split the Jelly'}
            </button>
          </div>
        </section>

        {/* ================================================================
            5. Rounded Pill FAQ Accordion
            ================================================================ */}
        <section id="faq" className="px-4 sm:px-6 py-20 sm:py-24">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="jc-display text-3xl sm:text-5xl font-bold mb-3"
                style={{ color: theme.ink }}
              >
                Quick questions
              </h2>
              <p className="text-base sm:text-lg font-medium" style={{ color: theme.muted }}>
                Short, sweet, zero-jargon answers.
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="jc-faq-pill overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 sm:px-7 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span
                        className="jc-display text-lg sm:text-xl font-semibold"
                        style={{ color: theme.ink }}
                      >
                        {item.q}
                      </span>
                      <span
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-white/75 transition-transform duration-300"
                        style={{
                          color: theme.ink,
                          transform: isOpen ? 'rotate(180deg) scale(1.08)' : 'rotate(0deg)',
                        }}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="jc-faq-answer px-6 sm:px-7 pb-6 pt-0">
                        <p
                          className="text-sm sm:text-base font-medium leading-relaxed"
                          style={{ color: theme.muted }}
                        >
                          {item.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            6. Bold Playful Footer CTA
            ================================================================ */}
        <section className="px-4 sm:px-6 pt-12 pb-16">
          <div className="max-w-4xl mx-auto jc-soft-pill-card px-6 sm:px-12 py-14 sm:py-16 text-center relative overflow-hidden">
            <div
              className="jc-orb-gloss w-20 h-18 mx-auto mb-6 text-white"
              style={{
                background: theme.jellyGrad,
                borderRadius: theme.radius,
              }}
            >
              <Rocket className="w-9 h-9 relative z-10" />
            </div>

            <h2
              className="jc-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] mb-4"
              style={{ color: theme.ink }}
            >
              Ready to pop your site live?
            </h2>
            <p
              className="text-base sm:text-lg font-medium max-w-lg mx-auto mb-9"
              style={{ color: theme.muted }}
            >
              Create your free AboutWebsite page today — customize live, share everywhere, zero headaches.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleGetStarted}
                className="jc-btn-primary px-10 py-4 text-base sm:text-lg w-full sm:w-auto"
              >
                <Sparkles className="w-5 h-5 relative z-10" />
                <span className="relative z-10">
                  {isAuthenticated ? 'Go to Dashboard' : 'Start Building Free'}
                </span>
              </button>
              <a
                href="https://demo.aboutwebsite.in"
                target="_blank"
                rel="noopener noreferrer"
                className="jc-btn-soft px-8 py-4 text-base sm:text-lg w-full sm:w-auto"
              >
                <Eye className="w-5 h-5" />
                <span>View Live Demo</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Compact Clean Footer */}
      <footer className="relative z-10 px-4 sm:px-6 pb-12 pt-4">
        <div
          className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-semibold"
          style={{ color: theme.muted }}
        >
          <p>&copy; 2026 AboutWebsite · Made with ❤️ in India</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:opacity-70 transition-opacity">Privacy</Link>
            <Link href="/terms-of-service" className="hover:opacity-70 transition-opacity">Terms</Link>
            <Link href="/refund-policy" className="hover:opacity-70 transition-opacity">Refund</Link>
            <Link href="/shipping-policy" className="hover:opacity-70 transition-opacity">Shipping</Link>
            <Link href="/cancellation-policy" className="hover:opacity-70 transition-opacity">Cancellation</Link>
            <Link href="/contact" className="hover:opacity-70 transition-opacity">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
