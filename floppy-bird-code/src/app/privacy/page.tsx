import Link from 'next/link'
import type { Metadata } from 'next'
import SubpageNav from '@/components/ui/subpage-nav'

export const metadata: Metadata = {
  title: 'Privacy Policy — Flappy Bird Skybound',
  description: 'Privacy Policy for Flappy Bird. 100% offline-ready, zero tracking, zero personal data collection, COPPA and Google Play Families Policy compliant.',
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Unified Sticky Header */}
      <SubpageNav />

      {/* Decorative ambient background glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-emerald-500/10 blur-[130px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-indigo-500/10 blur-[140px]" />
      </div>

      <main className="relative flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-28 sm:pb-32">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-950/90 border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 border border-emerald-400/25 px-3 py-1 mb-3">
                <span className="text-base">🛡️</span>
                <span className="text-[11px] font-black uppercase tracking-widest text-emerald-300">Privacy & Safety</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow">
                Zero-Tracking Privacy Guarantee
              </h1>
              <p className="mt-2 text-sm text-slate-400 max-w-xl">
                Last Updated: October 2026 • 100% Offline • Family & Kid Safe • Zero Third-Party Analytics
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] hover:from-amber-300 hover:to-amber-400 transition shrink-0"
            >
              <span>🚀 Take Flight</span>
            </Link>
          </div>

          <div className="mt-8 space-y-8 text-slate-300 text-sm leading-relaxed">
            {/* Quick Summary Hero */}
            <section className="rounded-3xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-emerald-600/15 border border-emerald-400/30 p-6 sm:p-8 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/20 text-emerald-300 text-2xl font-black shrink-0 border border-emerald-400/30">
                  ✓
                </div>
                <div>
                  <h2 className="text-lg font-black text-emerald-300">100% Private, On-Device, & Kid-Safe</h2>
                  <p className="mt-2 text-slate-300 text-xs sm:text-sm leading-relaxed">
                    Floppy Bird was constructed with a foundational promise: <strong className="text-white">your device is your private domain</strong>. We do not collect, transmit, sell, or share personal data, geographic location, or unique hardware identifiers. All records remain exclusively on your device.
                  </p>
                </div>
              </div>
            </section>

            {/* Privacy Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {[
                { icon: '🚫', label: 'Zero Analytics', desc: 'No tracking SDKs' },
                { icon: '🔒', label: 'On-Device Only', desc: 'Local localStorage' },
                { icon: '👨‍👩‍👧‍👦', label: 'Family Certified', desc: 'COPPA compliant' },
                { icon: '📡', label: '100% Offline', desc: 'No external pings' },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-slate-900/60 border border-white/10 p-4 text-center">
                  <div className="text-3xl mb-1.5">{item.icon}</div>
                  <div className="text-sm font-bold text-white">{item.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
                </div>
              ))}
            </div>

            {/* What we never collect */}
            <section className="rounded-3xl bg-slate-900/50 border border-white/10 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-400/20 text-rose-300 font-black text-sm">1</span>
                <h2 className="text-xl font-black text-white">Information We Do Not Collect</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-400">
                You never need to log in, link an account, or share an email address to enjoy the full game:
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  'No personal identification (names, emails, passwords)',
                  'No GPS or approximate location data',
                  'No device advertising IDs (GAID, IDFA)',
                  'No financial or credit card transaction logs',
                  'No microphone or camera permissions',
                  'No contact lists or social graph data',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-white/5">
                    <span className="text-rose-400 font-black text-sm">✕</span>
                    <span className="text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Local Storage details */}
            <section className="rounded-3xl bg-slate-900/50 border border-white/10 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300 font-black text-sm">2</span>
                <h2 className="text-xl font-black text-white">What is Stored on Your Device</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-400">
                To keep your high score intact and remember your favorite bird skin, Floppy Bird uses standard browser <code className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-xs">localStorage</code>:
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-amber-400">★</span>
                  <span><strong>High Scores & Streaks:</strong> Your best scores for each difficulty setting.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-400">★</span>
                  <span><strong>Customization Choices:</strong> Your chosen flyer skin and visual theme world.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-400">★</span>
                  <span><strong>Audio Settings:</strong> Sound Effects, Background Music, and Haptics toggles.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-400">★</span>
                  <span><strong>Lifetime Coins & Badges:</strong> Collected coins and unlocked achievements.</span>
                </li>
              </ul>
              <div className="mt-4 p-3.5 rounded-2xl bg-amber-400/10 border border-amber-400/20 text-xs text-amber-300 flex items-center gap-2.5">
                <span>💡</span>
                <span>You can clear all stored records anytime via the Settings (⚙️) menu or by resetting app storage.</span>
              </div>
            </section>

            {/* COPPA & Family Policy */}
            <section className="rounded-3xl bg-slate-900/50 border border-white/10 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-400/20 text-indigo-300 font-black text-sm">3</span>
                <h2 className="text-xl font-black text-white">Children&apos;s Privacy (COPPA & Play Store)</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Floppy Bird is certified suitable for all ages, including children under 13 years old. We strictly comply with COPPA (Children&apos;s Online Privacy Protection Act) and the Google Play Families Policy:
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 flex items-center gap-2 text-emerald-400">
                  <span>✓</span> No behavioral profiling of minors
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 flex items-center gap-2 text-emerald-400">
                  <span>✓</span> No forced registration or age gates
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 flex items-center gap-2 text-emerald-400">
                  <span>✓</span> No deceptive timers or paywalls
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 flex items-center gap-2 text-emerald-400">
                  <span>✓</span> Safe for family and classroom devices
                </div>
              </div>
            </section>
          </div>

          {/* Footer Navigation */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <Link href="/how-to-play" className="hover:text-amber-400 transition">How to Play</Link>
              <span>•</span>
              <Link href="/achievements" className="hover:text-amber-400 transition">Achievements</Link>
              <span>•</span>
              <Link href="/about" className="hover:text-amber-400 transition">About</Link>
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
