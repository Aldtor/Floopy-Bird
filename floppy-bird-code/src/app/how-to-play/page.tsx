import Link from 'next/link'
import type { Metadata } from 'next'
import SubpageNav from '@/components/ui/subpage-nav'

export const metadata: Metadata = {
  title: 'How to Play — Flappy Bird Flight Academy',
  description: 'Master flight mechanics, tap cadence, squash-and-stretch aerodynamics, scoring, golden coins, and pro strategies in Flappy Bird.',
}

export default function HowToPlay() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Unified Sticky Header */}
      <SubpageNav />

      {/* Decorative ambient background glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-indigo-500/10 blur-[130px]" />
        <div className="absolute top-2/3 left-10 w-80 h-80 rounded-full bg-emerald-500/10 blur-[110px]" />
      </div>

      <main className="relative flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-28 sm:pb-32">
        {/* Hero Welcome Card */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-950/90 border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/10 border border-amber-400/25 px-3 py-1 mb-3">
                <span className="text-base">🎓</span>
                <span className="text-[11px] font-black uppercase tracking-widest text-amber-300">Official Flight Academy</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow">
                How to Play & Master the Skies
              </h1>
              <p className="mt-2 text-sm text-slate-400 max-w-xl">
                Everything you need to pilot like a grandmaster. Learn the physics engine, tap cadence rhythm, golden coin risk-reward, and obstacle avoidance.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] hover:from-amber-300 hover:to-amber-400 transition shrink-0"
            >
              <span>🚀 Launch Flight</span>
            </Link>
          </div>

          {/* Quick Stat Highlights */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
              <div className="text-2xl mb-1">🎮</div>
              <div className="text-base font-black text-white">3 Modes</div>
              <div className="text-[11px] text-slate-400">Relaxed • Classic • Hardcore</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
              <div className="text-2xl mb-1">🎨</div>
              <div className="text-base font-black text-white">5 HD Worlds</div>
              <div className="text-[11px] text-slate-400">Cinematic Skies & Magma</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
              <div className="text-2xl mb-1">🐤</div>
              <div className="text-base font-black text-white">16 Flyers</div>
              <div className="text-[11px] text-slate-400">Unique skins & trails</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
              <div className="text-2xl mb-1">🪙</div>
              <div className="text-base font-black text-amber-300">+5 Coins</div>
              <div className="text-[11px] text-slate-400">In-gap collectibles</div>
            </div>
          </div>

          <div className="mt-10 space-y-10 text-slate-300 text-sm leading-relaxed">
            {/* Visual Flight Infographic Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-sky-900/40 via-cyan-900/30 to-blue-900/40 border border-sky-400/25 p-5 sm:p-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="flex-1 space-y-2 text-center md:text-left">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 font-bold text-xs uppercase tracking-wider">
                  ✦ Visual Flight Guide
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white">Tap to Ascend, Guide Through Pipes</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                  Keep your flyer aloft by timing your taps. Clear every gate to rack up points and snatch floating golden coins for a massive score leap!
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0 bg-slate-950/60 p-4 rounded-2xl border border-white/10 shadow-inner">
                {/* Visual Bird & Pipe representation */}
                <div className="relative w-36 h-28 bg-gradient-to-b from-sky-400 to-sky-600 rounded-xl overflow-hidden border border-white/20 flex items-center justify-center">
                  {/* Top Pipe */}
                  <img
                    src="/assets/pipe-top.png"
                    alt="Top Pipe"
                    className="absolute -top-4 right-6 w-8 h-14 object-cover object-bottom"
                  />
                  {/* Bottom Pipe */}
                  <img
                    src="/assets/pipe-bottom.png"
                    alt="Bottom Pipe"
                    className="absolute -bottom-4 right-6 w-8 h-14 object-cover object-top"
                  />
                  {/* Bird Flyer */}
                  <img
                    src="/assets/bird.png"
                    alt="Bird Flyer"
                    className="absolute left-4 top-10 w-9 h-9 object-contain drop-shadow-md animate-bounce"
                  />
                  {/* Coin in gap */}
                  <div className="absolute right-8 top-11 text-sm animate-pulse">🪙</div>
                </div>

                <div className="flex flex-col items-center">
                  <img
                    src="/assets/get-ready.png"
                    alt="Get Ready"
                    className="w-28 sm:w-32 object-contain filter drop-shadow"
                  />
                </div>
              </div>
            </div>

            {/* 1. Universal Controls */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300 font-black text-sm">1</span>
                <h2 className="text-xl font-black text-white">Universal Cross-Platform Controls</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-2xl bg-slate-900/60 border border-white/10 p-5 hover:border-amber-400/40 transition">
                  <div className="text-3xl mb-2">📱</div>
                  <div className="text-base font-bold text-white">Mobile Touch</div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Tap anywhere on your phone screen with your thumb or finger. Every tap executes an instant wing stroke.
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-lg">
                    <span>⚡ Lowest latency touch response</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-900/60 border border-white/10 p-5 hover:border-amber-400/40 transition">
                  <div className="text-3xl mb-2">⌨️</div>
                  <div className="text-base font-bold text-white">Keyboard Inputs</div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Press <kbd className="px-2 py-0.5 rounded-lg bg-slate-800 border border-white/20 text-amber-300 font-mono text-xs">Spacebar</kbd>, <kbd className="px-2 py-0.5 rounded-lg bg-slate-800 border border-white/20 text-amber-300 font-mono text-xs">↑ Up</kbd>, or <kbd className="px-2 py-0.5 rounded-lg bg-slate-800 border border-white/20 text-amber-300 font-mono text-xs">W</kbd>.
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-indigo-400 bg-indigo-400/10 px-2.5 py-1 rounded-lg">
                    <span>⌨️ Press <kbd className="font-mono">P</kbd> to Pause</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-900/60 border border-white/10 p-5 hover:border-amber-400/40 transition">
                  <div className="text-3xl mb-2">🖱️</div>
                  <div className="text-base font-bold text-white">Mouse Clicks</div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Click the left mouse button anywhere inside the game frame to flap upwards.
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-lg">
                    <span>🎯 Perfect precision clicks</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Physics & Aerodynamics */}
            <section className="rounded-3xl bg-slate-900/50 border border-white/10 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300 font-black text-sm">2</span>
                <h2 className="text-xl font-black text-white">Spring Physics & Elastic Squash/Stretch</h2>
              </div>
              <p className="text-slate-300 text-sm">
                Floppy Bird features a custom high-refresh physics engine designed to replicate authentic arcade weight with modern tactile feedback:
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-950/60 border border-white/10 p-4 flex gap-4 items-start">
                  <img
                    src="/assets/bird.png"
                    alt="Squash and Stretch"
                    className="w-12 h-12 object-contain shrink-0 drop-shadow"
                  />
                  <div>
                    <div className="text-cyan-400 font-black text-sm mb-1.5">Instant Upward Impulse</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Tapping delivers immediate upward impulse velocity. The bird body squashes vertically by 25% and expands horizontally, triggering a burst of authentic feather puffs and star sparks.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-950/60 border border-white/10 p-4 flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-2xl shrink-0">
                    📐
                  </div>
                  <div>
                    <div className="text-cyan-400 font-black text-sm mb-1.5">Dynamic Aerodynamic Tilt</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      During ascent, the flyer pitches up to -22°. In downward freefall, constant gravity smoothly pitches the flyer toward a terminal +90° dive.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Golden Coins & Scoring Multipliers */}
            <section className="rounded-3xl bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-amber-600/10 border border-amber-400/20 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300 font-black text-sm">3</span>
                <h2 className="text-xl font-black text-amber-300">Golden Coins & Multiplier Streaks</h2>
              </div>
              <p className="text-sm text-slate-300">
                Passing through any pipe gate safely awards <strong className="text-white">+1 point</strong>. Keep an eye out for floating <strong className="text-amber-300">Golden Coins 🪙</strong> that appear inside tricky pipe gaps!
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-slate-900/80 border border-amber-400/20 p-4">
                  <div className="text-amber-400 text-xl font-black mb-1">🪙 +5 Score Leap</div>
                  <p className="text-xs text-slate-400">Collecting a golden coin instantly adds 5 points to your run score.</p>
                </div>
                <div className="rounded-2xl bg-slate-900/80 border border-amber-400/20 p-4">
                  <div className="text-amber-400 text-xl font-black mb-1">🏦 Permanent Bank</div>
                  <p className="text-xs text-slate-400">All collected coins are deposited into your permanent coin bank on your device.</p>
                </div>
                <div className="rounded-2xl bg-slate-900/80 border border-amber-400/20 p-4">
                  <div className="text-amber-400 text-xl font-black mb-1">🔥 Combo Streaks</div>
                  <p className="text-xs text-slate-400">Consecutive pipe passes build a streak counter, showing your sustained mastery.</p>
                </div>
              </div>
            </section>

            {/* 4. Difficulty Modes Comparison */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-400/20 text-purple-300 font-black text-sm">4</span>
                <h2 className="text-xl font-black text-white">3 Distinct Difficulty Tunings</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-2xl bg-slate-900/70 border border-emerald-500/30 p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-black text-emerald-400 uppercase tracking-wider">Relaxed</span>
                    <span className="text-xl">😌</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-400">
                    <div>• <strong>Pipe Gap:</strong> 215px (Very forgiving)</div>
                    <div>• <strong>Scroll Speed:</strong> 150px/sec</div>
                    <div>• <strong>Gravity:</strong> 1200 px/s²</div>
                  </div>
                  <p className="mt-3 text-[11px] text-slate-500 border-t border-slate-800 pt-2">
                    Great for beginners, children, and casual relaxing sessions.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-900/70 border border-amber-500/40 p-5 shadow-lg shadow-amber-500/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-black text-amber-300 uppercase tracking-wider">Classic</span>
                    <span className="text-xl">🎮</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-400">
                    <div>• <strong>Pipe Gap:</strong> 185px (Authentic)</div>
                    <div>• <strong>Scroll Speed:</strong> 180px/sec</div>
                    <div>• <strong>Gravity:</strong> 1400 px/s²</div>
                  </div>
                  <p className="mt-3 text-[11px] text-slate-500 border-t border-slate-800 pt-2">
                    The authentic arcade experience with balanced tension.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-900/70 border border-rose-500/30 p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-black text-rose-400 uppercase tracking-wider">Hardcore</span>
                    <span className="text-xl">💀</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-400">
                    <div>• <strong>Pipe Gap:</strong> 165px (Narrow razor)</div>
                    <div>• <strong>Scroll Speed:</strong> 215px/sec</div>
                    <div>• <strong>Gravity:</strong> 1550 px/s²</div>
                  </div>
                  <p className="mt-3 text-[11px] text-slate-500 border-t border-slate-800 pt-2">
                    For tournament veterans and daring high-score chasers!
                  </p>
                </div>
              </div>
            </section>

            {/* 5. Pro Flight Tips */}
            <section className="rounded-3xl bg-slate-900/50 border border-white/10 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-400/20 text-rose-300 font-black text-sm">5</span>
                <h2 className="text-xl font-black text-white">Grandmaster Flight Tips</h2>
              </div>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/5">
                  <span className="text-amber-400 text-lg">🎵</span>
                  <div>
                    <strong className="text-white">Master the Tap Cadence:</strong>
                    <p className="text-slate-400 text-xs mt-0.5">
                      Avoid panic multi-tapping. Let the bird fall naturally until its belly aligns with the lower pipe rim, then execute a single calculated flap.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/5">
                  <span className="text-cyan-400 text-lg">🎯</span>
                  <div>
                    <strong className="text-white">Aim for Mid-High Elevation:</strong>
                    <p className="text-slate-400 text-xs mt-0.5">
                      Entering the gap slightly higher than center gives you maximum downward tolerance if a steep dive follows.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/5">
                  <span className="text-purple-400 text-lg">⏸️</span>
                  <div>
                    <strong className="text-white">Use Pause & 3-2-1 Countdown:</strong>
                    <p className="text-slate-400 text-xs mt-0.5">
                      If interrupted, tap the pause icon (⏸️). When unpausing, the 3-second animated countdown lets your reflexes recalibrate before physics resume.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* CTA Footer */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400">
              Ready to test your wings? Jump back into the cockpit!
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] hover:from-amber-300 hover:to-amber-400 transition"
            >
              ← Back to Cockpit & Fly
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
