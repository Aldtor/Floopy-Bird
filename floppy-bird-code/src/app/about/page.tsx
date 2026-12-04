import Link from 'next/link'
import type { Metadata } from 'next'
import SubpageNav from '@/components/ui/subpage-nav'

export const metadata: Metadata = {
  title: 'About — Flappy Bird Skybound Adventure',
  description: 'Learn about Flappy Bird v2.0, procedural Web Audio synthesis, Capacitor Android native integration, offline readiness, and family safety.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Unified Sticky Header */}
      <SubpageNav />

      {/* Decorative ambient background glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-amber-500/10 blur-[140px]" />
      </div>

      <main className="relative flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-28 sm:pb-32">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-950/90 border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-cyan-400/10 border border-cyan-400/25 px-3 py-1">
                <span className="text-base">ℹ️</span>
                <span className="text-[11px] font-black uppercase tracking-widest text-cyan-300">About the Game</span>
              </div>
              <div className="flex items-center gap-4">
                <img
                  src="/game-title.png"
                  alt="Flappy Bird Logo"
                  className="h-12 sm:h-14 w-auto object-contain filter drop-shadow"
                />
              </div>
              <p className="text-sm text-slate-400 max-w-xl">
                A love letter to classic arcade gaming, re-engineered for modern mobile devices with 60+ FPS physics, procedural audio, 5 handcrafted cinematic worlds, and 16 flyers.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <img
                src="/assets/bird.png"
                alt="Flappy Bird Character"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-xl animate-pulse"
              />
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] hover:from-amber-300 hover:to-amber-400 transition shrink-0"
              >
                <span>🚀 Take Flight</span>
              </Link>
            </div>
          </div>

          <div className="mt-8 space-y-8 text-slate-300 text-sm leading-relaxed">
            {/* The Vision & Architecture */}
            <section className="rounded-3xl bg-slate-900/50 border border-white/10 p-6 sm:p-8">
              <h2 className="text-xl font-black text-white flex items-center gap-2 mb-3">
                <span className="text-2xl">🌟</span> The Skybound Philosophy
              </h2>
              <p className="text-slate-300">
                Most modern mobile games are bogged down with forced video ads, aggressive micro-transactions, and constant telemetry. Floppy Bird returns to the pure joy of pick-up-and-play gaming: zero ads, instant startup, and silky-smooth responsiveness.
              </p>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-slate-950/60 border border-white/10 p-4 text-center">
                  <div className="text-3xl mb-2">⚡</div>
                  <div className="text-sm font-bold text-white">60-120 FPS Fluidity</div>
                  <p className="text-xs text-slate-400 mt-1">Sub-pixel precision rendering with zero frame jitter.</p>
                </div>
                <div className="rounded-2xl bg-slate-950/60 border border-white/10 p-4 text-center">
                  <div className="text-3xl mb-2">🎨</div>
                  <div className="text-sm font-bold text-white">16 Diverse Worlds</div>
                  <p className="text-xs text-slate-400 mt-1">Day, night, cyber grid, and fantasy atmospheres with unique weather.</p>
                </div>
                <div className="rounded-2xl bg-slate-950/60 border border-white/10 p-4 text-center">
                  <div className="text-3xl mb-2">🐤</div>
                  <div className="text-sm font-bold text-white">16 Custom Flyers</div>
                  <p className="text-xs text-slate-400 mt-1">Unique wings, squashes, hats, and custom particle sparks.</p>
                </div>
              </div>
            </section>

            {/* Technical Highlights */}
            <section className="rounded-3xl bg-slate-900/50 border border-white/10 p-6 sm:p-8">
              <h2 className="text-xl font-black text-white flex items-center gap-2 mb-4">
                <span className="text-2xl">⚙️</span> Technical Innovations
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-slate-950/60 border border-white/10 p-5">
                  <div className="text-amber-400 text-2xl mb-2">🔊</div>
                  <div className="text-sm font-bold text-white">Web Audio Synthesizer</div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Zero static sound files. Oscillators and biquad filters dynamically generate every wing flap, coin chime, fanfare, and retro bassline on the fly.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950/60 border border-white/10 p-5">
                  <div className="text-cyan-400 text-2xl mb-2">📱</div>
                  <div className="text-sm font-bold text-white">Android Native Bridge</div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Integrated hardware back-button navigation, safe-area camera notch adjustments, and haptic vibration motors for tactile impact.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950/60 border border-white/10 p-5">
                  <div className="text-emerald-400 text-2xl mb-2">🔒</div>
                  <div className="text-sm font-bold text-white">Zero-Cloud Storage</div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    All high scores, unlocked skins, lifetime coins, and preferences stay 100% on your device. Works completely offline on flights or trains.
                  </p>
                </div>
              </div>
            </section>

            {/* Version 2.0 Changelog */}
            <section className="rounded-3xl bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-amber-600/10 border border-amber-400/20 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <h2 className="text-xl font-black text-amber-300 flex items-center gap-2">
                  <span>🚀</span> Version 2.0 Major Upgrade
                </h2>
                <span className="text-xs font-black text-slate-950 bg-amber-400 px-2.5 py-1 rounded-xl">
                  CURRENT RELEASE
                </span>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-amber-400 font-bold">★</span>
                  <span><strong>16 Dynamic Visual Worlds:</strong> Added Sugar Wonderland, Digital Grid, Desert Mirage, Retro Arcade, Brass Steamworks, and Nebula Rift.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-amber-400 font-bold">★</span>
                  <span><strong>16 Bird Flyer Skins:</strong> Added Shadow Shinobi, Cosmic Zog, Mystic Merlin, Royal Sovereign, Count Flappula, and Aqua Puffer.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-amber-400 font-bold">★</span>
                  <span><strong>Instant Filter Tabs:</strong> Filter themes and flyers by category (Classic, Mythic, Sci-Fi, Element, Day, Night, Fantasy).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-amber-400 font-bold">★</span>
                  <span><strong>Trophy Hall & Milestones:</strong> 13 trackable achievements with coin bonuses and real-time completion bars.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-amber-400 font-bold">★</span>
                  <span><strong>Flight Academy:</strong> Comprehensive interactive guide for controls, physics, and pro tips.</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Footer Navigation */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <Link href="/how-to-play" className="hover:text-amber-400 transition">How to Play</Link>
              <span>•</span>
              <Link href="/achievements" className="hover:text-amber-400 transition">Achievements</Link>
              <span>•</span>
              <Link href="/privacy" className="hover:text-amber-400 transition">Privacy Policy</Link>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] hover:from-amber-300 hover:to-amber-400 transition"
            >
              ← Back to Game
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
