'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Sparkles } from 'lucide-react';
import useJellyTheme from '@/hooks/useJellyTheme';
import JellyShell, { JellyPaletteButton } from '@/components/ui/JellyShell';

export default function LegalPageLayout({ title, lastUpdated, effectiveNote, children }) {
  const { theme, nextTheme } = useJellyTheme();

  return (
    <JellyShell theme={theme}>
      <header className="pt-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <nav className="jc-nav-pill rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
            <Link href="/" className="jc-btn-soft px-3.5 py-2 text-xs sm:text-sm gap-1.5">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back Home</span>
            </Link>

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

            <JellyPaletteButton theme={theme} onSwap={nextTheme} />
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border-2 border-white/80 text-xs font-bold uppercase tracking-wider mb-4"
            style={{ color: theme.ink }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Legal &amp; Policy</span>
          </div>
          <h1
            className="jc-display text-4xl sm:text-5xl font-bold mb-3"
            style={{ color: theme.ink }}
          >
            {title}
          </h1>
          <p className="text-sm sm:text-base font-semibold" style={{ color: theme.muted }}>
            Last updated: {lastUpdated}
          </p>
        </div>

        <article className="jc-soft-pill-card jc-legal-content p-6 sm:p-10 md:p-12">
          {children}
        </article>

        <footer className="text-center mt-10 space-y-4">
          {effectiveNote && (
            <p className="text-xs sm:text-sm font-medium max-w-2xl mx-auto" style={{ color: theme.muted }}>
              {effectiveNote}
            </p>
          )}
          <div
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold"
            style={{ color: theme.muted }}
          >
            <Link href="/privacy-policy" className="hover:opacity-70">Privacy</Link>
            <Link href="/terms-of-service" className="hover:opacity-70">Terms</Link>
            <Link href="/refund-policy" className="hover:opacity-70">Refund</Link>
            <Link href="/shipping-policy" className="hover:opacity-70">Shipping</Link>
            <Link href="/cancellation-policy" className="hover:opacity-70">Cancellation</Link>
            <Link href="/contact" className="hover:opacity-70">Contact</Link>
          </div>
        </footer>
      </main>
    </JellyShell>
  );
}
