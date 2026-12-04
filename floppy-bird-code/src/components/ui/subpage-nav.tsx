'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavItem {
  href: string
  label: string
  icon: string
  badge?: string
}

const NAV_ITEMS: NavItem[] = [
  { href: '/how-to-play', label: 'How to Play', icon: '📖' },
  { href: '/achievements', label: 'Achievements', icon: '🏆', badge: '12' },
  { href: '/about', label: 'About Game', icon: 'ℹ️', badge: 'v2.0' },
  { href: '/privacy', label: 'Privacy', icon: '🛡️', badge: 'Safe' },
]

export default function SubpageNav() {
  const pathname = usePathname()
  const [highScore, setHighScore] = useState(0)
  const [coins, setCoins] = useState(0)

  useEffect(() => {
    try {
      const high = parseInt(window.localStorage.getItem('floppy_high_score') || '0', 10) || 0
      const c = parseInt(window.localStorage.getItem('floppy_coins') || '0', 10) || 0
      setHighScore(high)
      setCoins(c)
    } catch {
      /* ignore */
    }
  }, [])

  return (
    <header
      className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-slate-950/90 border-b border-white/10 shadow-2xl transition-all"
      style={{
        paddingTop: 'max(12px, env(safe-area-inset-top, 38px))',
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-2.5">
        <div className="flex items-center justify-between gap-3">
          {/* Back to Game Button */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 px-4 py-2 text-xs sm:text-sm font-black text-slate-950 shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] hover:from-amber-300 hover:to-amber-400 transition-all duration-150 shrink-0"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-xl bg-slate-950/20 group-hover:-translate-x-0.5 transition-transform">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </span>
            <span className="tracking-wide uppercase">Fly Now</span>
            <span className="text-base group-hover:scale-110 transition-transform">🐤</span>
          </Link>

          {/* Quick Stats Pill */}
          <div className="hidden sm:flex items-center gap-2 rounded-2xl bg-white/5 border border-white/10 px-3.5 py-1.5 backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <span>🏆 Best:</span>
              <span className="tabular-nums font-black text-white">{highScore}</span>
            </div>
            <span className="text-white/20">•</span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
              <span>🪙 Coins:</span>
              <span className="tabular-nums font-black text-white">{coins}</span>
            </div>
          </div>

          {/* Game Title Brand */}
          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-amber-400/10 border border-amber-400/20 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-300">
              Skybound
            </span>
            <span className="text-xs sm:text-sm font-black tracking-wider text-white">
              FLAPPY BIRD
            </span>
          </div>
        </div>

        {/* Subpage Pill Links bar */}
        <nav className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md font-black border-t border-amber-200 border-b-2 border-amber-700 shadow-amber-500/20'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 active:translate-y-0.5'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-md font-black ${
                      isActive
                        ? 'bg-slate-950/20 text-slate-950'
                        : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
