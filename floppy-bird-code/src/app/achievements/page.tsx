'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import SubpageNav from '@/components/ui/subpage-nav'

interface PlayerStats {
  highScore: number
  coins: number
  gamesPlayed: number
  pipesCleared: number
  bestStreak: number
}

interface Achievement {
  id: string
  title: string
  desc: string
  icon: string
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Mythic'
  unlocked: boolean
  progress: number
  maxProgress: number
  rewardCoins: number
}

type FilterTab = 'All' | 'Unlocked' | 'In Progress' | 'Mythic' | 'Gold' | 'Silver' | 'Bronze'

export default function AchievementsPage() {
  const [stats, setStats] = useState<PlayerStats>({
    highScore: 0,
    coins: 0,
    gamesPlayed: 0,
    pipesCleared: 0,
    bestStreak: 0,
  })
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All')

  useEffect(() => {
    try {
      const high = parseInt(window.localStorage.getItem('floppy_high_score') || '0', 10) || 0
      const coins = parseInt(window.localStorage.getItem('floppy_coins') || '0', 10) || 0
      const savedStatsStr = window.localStorage.getItem('floppy_stats')
      let parsed = { gamesPlayed: 0, pipesCleared: 0, totalCoins: coins, bestStreak: 0 }
      if (savedStatsStr) {
        try {
          parsed = { ...parsed, ...JSON.parse(savedStatsStr) }
        } catch {
          /* ignore */
        }
      }
      setStats({
        highScore: high,
        coins: Math.max(coins, parsed.totalCoins || 0),
        gamesPlayed: parsed.gamesPlayed || 0,
        pipesCleared: parsed.pipesCleared || 0,
        bestStreak: parsed.bestStreak || 0,
      })
    } catch {
      /* ignore */
    }
  }, [])

  const achievements: Achievement[] = [
    {
      id: 'first_flight',
      title: 'First Flight',
      desc: 'Score your first 5 points in any run',
      icon: '🐣',
      tier: 'Bronze',
      unlocked: stats.highScore >= 5,
      progress: Math.min(stats.highScore, 5),
      maxProgress: 5,
      rewardCoins: 10,
    },
    {
      id: 'bronze_flyer',
      title: 'Sky Hopper',
      desc: 'Reach a score of 10 and claim the Bronze Medal',
      icon: '🥉',
      tier: 'Bronze',
      unlocked: stats.highScore >= 10,
      progress: Math.min(stats.highScore, 10),
      maxProgress: 10,
      rewardCoins: 25,
    },
    {
      id: 'silver_master',
      title: 'Aviation Ace',
      desc: 'Reach a score of 25 and claim the Silver Medal',
      icon: '🥈',
      tier: 'Silver',
      unlocked: stats.highScore >= 25,
      progress: Math.min(stats.highScore, 25),
      maxProgress: 25,
      rewardCoins: 50,
    },
    {
      id: 'gold_champion',
      title: 'Golden Legend',
      desc: 'Reach a score of 50 and claim the Gold Medal',
      icon: '🥇',
      tier: 'Gold',
      unlocked: stats.highScore >= 50,
      progress: Math.min(stats.highScore, 50),
      maxProgress: 50,
      rewardCoins: 100,
    },
    {
      id: 'platinum_god',
      title: 'Century Platinum God',
      desc: 'Reach an unbelievable score of 100+',
      icon: '🏆',
      tier: 'Mythic',
      unlocked: stats.highScore >= 100,
      progress: Math.min(stats.highScore, 100),
      maxProgress: 100,
      rewardCoins: 250,
    },
    {
      id: 'coin_starter',
      title: 'Shiny Hoarder',
      desc: 'Collect 10 Golden Coins from pipe gaps',
      icon: '🪙',
      tier: 'Bronze',
      unlocked: stats.coins >= 10,
      progress: Math.min(stats.coins, 10),
      maxProgress: 10,
      rewardCoins: 15,
    },
    {
      id: 'coin_vault',
      title: 'Treasury Vault',
      desc: 'Accumulate 50 Golden Coins in your bank',
      icon: '💰',
      tier: 'Silver',
      unlocked: stats.coins >= 50,
      progress: Math.min(stats.coins, 50),
      maxProgress: 50,
      rewardCoins: 40,
    },
    {
      id: 'coin_dragon',
      title: 'Dragon Hoard',
      desc: 'Accumulate 100 Golden Coins',
      icon: '👑',
      tier: 'Gold',
      unlocked: stats.coins >= 100,
      progress: Math.min(stats.coins, 100),
      maxProgress: 100,
      rewardCoins: 100,
    },
    {
      id: 'streak_10',
      title: 'On Fire',
      desc: 'Achieve a 10-pipe dodge streak combo',
      icon: '🔥',
      tier: 'Bronze',
      unlocked: stats.bestStreak >= 10,
      progress: Math.min(stats.bestStreak, 10),
      maxProgress: 10,
      rewardCoins: 20,
    },
    {
      id: 'streak_25',
      title: 'Unstoppable Flow',
      desc: 'Achieve an unbroken 25-pipe streak combo',
      icon: '⚡',
      tier: 'Silver',
      unlocked: stats.bestStreak >= 25,
      progress: Math.min(stats.bestStreak, 25),
      maxProgress: 25,
      rewardCoins: 50,
    },
    {
      id: 'games_20',
      title: 'Sky Veteran',
      desc: 'Play 20 lifetime flight runs',
      icon: '🎮',
      tier: 'Bronze',
      unlocked: stats.gamesPlayed >= 20,
      progress: Math.min(stats.gamesPlayed, 20),
      maxProgress: 20,
      rewardCoins: 25,
    },
    {
      id: 'pipes_100',
      title: 'Pipe Sweeper',
      desc: 'Clear 100 pipes across all sessions',
      icon: '🚀',
      tier: 'Silver',
      unlocked: stats.pipesCleared >= 100,
      progress: Math.min(stats.pipesCleared, 100),
      maxProgress: 100,
      rewardCoins: 50,
    },
    {
      id: 'pipes_500',
      title: 'Skyward Monarch',
      desc: 'Clear 500 pipes across your lifetime',
      icon: '🌌',
      tier: 'Mythic',
      unlocked: stats.pipesCleared >= 500,
      progress: Math.min(stats.pipesCleared, 500),
      maxProgress: 500,
      rewardCoins: 200,
    },
  ]

  const unlockedCount = achievements.filter((a) => a.unlocked).length
  const totalCount = achievements.length
  const completionPercent = Math.round((unlockedCount / totalCount) * 100)

  const filteredAchievements = achievements.filter((a) => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'Unlocked') return a.unlocked
    if (activeFilter === 'In Progress') return !a.unlocked
    return a.tier === activeFilter
  })

  const getTierColor = (tier: Achievement['tier']) => {
    switch (tier) {
      case 'Bronze':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30'
      case 'Silver':
        return 'text-slate-200 bg-slate-400/15 border-slate-300/30'
      case 'Gold':
        return 'text-yellow-300 bg-yellow-400/15 border-yellow-400/40 shadow-[0_0_12px_rgba(250,204,21,0.2)]'
      case 'Mythic':
        return 'text-cyan-300 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-400/40 shadow-[0_0_15px_rgba(34,211,238,0.25)]'
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Unified Sticky Header */}
      <SubpageNav />

      {/* Decorative ambient background glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 right-10 w-96 h-96 rounded-full bg-amber-500/10 blur-[130px]" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-purple-500/10 blur-[140px]" />
      </div>

      <main className="relative flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-28 sm:pb-32">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-950/90 border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/10 border border-amber-400/25 px-3 py-1 mb-3">
                <span className="text-base">🏆</span>
                <span className="text-[11px] font-black uppercase tracking-widest text-amber-300">Trophy Hall</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow">
                Trophies & Milestones
              </h1>
              <p className="mt-2 text-sm text-slate-400 max-w-xl">
                Earn badges and claim bonus coins as you sharpen your flight instincts across runs.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] hover:from-amber-300 hover:to-amber-400 transition shrink-0"
            >
              <span>🚀 Take Flight</span>
            </Link>
          </div>

          {/* Overall Progress Grand Banner */}
          <div className="mt-6 rounded-3xl bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-amber-600/15 border border-amber-400/30 p-5 sm:p-6 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/20 text-2xl border border-amber-400/40 text-amber-300">
                  🌟
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Overall Completion</div>
                  <div className="text-2xl font-black text-white">
                    {unlockedCount} of {totalCount} Badges Unlocked
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-black text-amber-300 tabular-nums">{completionPercent}%</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase">Grandmaster Rank</div>
              </div>
            </div>

            <div className="mt-4 h-3 w-full rounded-full bg-slate-950/70 p-0.5 border border-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 transition-all duration-700 shadow-md"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>

          {/* 4 Arcade Medal Showcase Banner */}
          <div className="mt-6 rounded-3xl bg-slate-900/70 border border-white/10 p-5 sm:p-6 shadow-xl">
            <div className="text-xs font-black uppercase tracking-widest text-amber-400 mb-3 flex items-center gap-2">
              <span>🎖️</span> Official Arcade Medals Showcase
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-slate-950/70 border border-amber-800/40 p-4 text-center flex flex-col items-center">
                <img src="/assets/medal-bronze.png" alt="Bronze Medal" className="w-14 h-14 object-contain drop-shadow" />
                <div className="text-xs font-black text-amber-400 mt-2">Bronze Medal</div>
                <div className="text-[10px] text-slate-400">Score 10+ pts</div>
                <div className={`mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${stats.highScore >= 10 ? 'bg-amber-500/20 text-amber-300' : 'bg-white/5 text-slate-500'}`}>
                  {stats.highScore >= 10 ? '✓ Claimed' : 'Locked'}
                </div>
              </div>

              <div className="rounded-2xl bg-slate-950/70 border border-slate-400/40 p-4 text-center flex flex-col items-center">
                <img src="/assets/medal-silver.png" alt="Silver Medal" className="w-14 h-14 object-contain drop-shadow" />
                <div className="text-xs font-black text-slate-200 mt-2">Silver Medal</div>
                <div className="text-[10px] text-slate-400">Score 25+ pts</div>
                <div className={`mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${stats.highScore >= 25 ? 'bg-slate-300/20 text-slate-200' : 'bg-white/5 text-slate-500'}`}>
                  {stats.highScore >= 25 ? '✓ Claimed' : 'Locked'}
                </div>
              </div>

              <div className="rounded-2xl bg-slate-950/70 border border-yellow-400/40 p-4 text-center flex flex-col items-center shadow-lg shadow-yellow-500/5">
                <img src="/assets/medal-gold.png" alt="Gold Medal" className="w-14 h-14 object-contain drop-shadow" />
                <div className="text-xs font-black text-yellow-300 mt-2">Gold Medal</div>
                <div className="text-[10px] text-slate-400">Score 50+ pts</div>
                <div className={`mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${stats.highScore >= 50 ? 'bg-yellow-400/20 text-yellow-300' : 'bg-white/5 text-slate-500'}`}>
                  {stats.highScore >= 50 ? '✓ Claimed' : 'Locked'}
                </div>
              </div>

              <div className="rounded-2xl bg-slate-950/70 border border-cyan-400/40 p-4 text-center flex flex-col items-center shadow-lg shadow-cyan-500/5">
                <img src="/assets/medal-platinum.png" alt="Platinum Medal" className="w-14 h-14 object-contain drop-shadow" />
                <div className="text-xs font-black text-cyan-300 mt-2">Platinum Medal</div>
                <div className="text-[10px] text-slate-400">Score 100+ pts</div>
                <div className={`mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${stats.highScore >= 100 ? 'bg-cyan-400/20 text-cyan-300' : 'bg-white/5 text-slate-500'}`}>
                  {stats.highScore >= 100 ? '✓ Claimed' : 'Locked'}
                </div>
              </div>
            </div>
          </div>

          {/* Player Live Record Grid */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
            <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-3.5">
              <div className="text-[10px] font-bold uppercase text-slate-400">High Score</div>
              <div className="text-2xl font-black text-amber-300 mt-0.5 tabular-nums">{stats.highScore}</div>
            </div>
            <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-3.5">
              <div className="text-[10px] font-bold uppercase text-slate-400">Coins Bank</div>
              <div className="text-2xl font-black text-amber-400 mt-0.5 tabular-nums">{stats.coins} 🪙</div>
            </div>
            <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-3.5">
              <div className="text-[10px] font-bold uppercase text-slate-400">Best Streak</div>
              <div className="text-2xl font-black text-rose-400 mt-0.5 tabular-nums">{stats.bestStreak} 🔥</div>
            </div>
            <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-3.5">
              <div className="text-[10px] font-bold uppercase text-slate-400">Pipes Cleared</div>
              <div className="text-2xl font-black text-emerald-400 mt-0.5 tabular-nums">{stats.pipesCleared}</div>
            </div>
            <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-3.5 col-span-2 sm:col-span-1">
              <div className="text-[10px] font-bold uppercase text-slate-400">Flights Run</div>
              <div className="text-2xl font-black text-cyan-400 mt-0.5 tabular-nums">{stats.gamesPlayed}</div>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {(['All', 'Unlocked', 'In Progress', 'Mythic', 'Gold', 'Silver', 'Bronze'] as FilterTab[]).map(
              (tab) => {
                const isActive = activeFilter === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition active:scale-95 ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black shadow-md'
                        : 'bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {tab}
                  </button>
                )
              }
            )}
          </div>

          {/* Achievement Cards List */}
          <div className="mt-4 space-y-3">
            {filteredAchievements.map((ach) => {
              const medalImg =
                ach.tier === 'Bronze'
                  ? '/assets/medal-bronze.png'
                  : ach.tier === 'Silver'
                  ? '/assets/medal-silver.png'
                  : ach.tier === 'Gold'
                  ? '/assets/medal-gold.png'
                  : '/assets/medal-platinum.png'

              return (
                <div
                  key={ach.id}
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 rounded-2xl border transition ${
                    ach.unlocked
                      ? 'bg-amber-400/10 border-amber-400/30 shadow-[0_4px_20px_rgba(251,191,36,0.12)]'
                      : 'bg-slate-900/50 border-white/10 opacity-85'
                  }`}
                >
                  <div className="flex items-center gap-3.5 w-full sm:w-auto">
                    <div
                      className={`h-14 w-14 rounded-2xl flex items-center justify-center border shrink-0 relative overflow-hidden ${
                        ach.unlocked
                          ? 'bg-amber-400/20 border-amber-400/50 shadow-md'
                          : 'bg-slate-800 border-white/10'
                      }`}
                    >
                      {ach.id.includes('flyer') || ach.id.includes('master') || ach.id.includes('champion') || ach.id.includes('god') ? (
                        <img src={medalImg} alt={ach.title} className="w-10 h-10 object-contain drop-shadow" />
                      ) : (
                        <span className="text-3xl">{ach.icon}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base font-bold text-white">{ach.title}</span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md border ${getTierColor(ach.tier)}`}>
                          {ach.tier}
                        </span>
                        <span className="text-[10px] font-bold text-amber-400/80 bg-amber-400/10 px-2 py-0.5 rounded-md">
                          +{ach.rewardCoins} 🪙
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{ach.desc}</p>
                    </div>
                  </div>

                <div className="mt-3.5 sm:mt-0 flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="w-28 sm:w-36 text-right">
                    <div className="text-[11px] font-bold text-slate-400 tabular-nums">
                      {ach.progress} / {ach.maxProgress}
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-950 mt-1 overflow-hidden border border-white/5">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          ach.unlocked ? 'bg-gradient-to-r from-amber-400 to-yellow-400' : 'bg-slate-600'
                        }`}
                        style={{ width: `${Math.min(100, (ach.progress / ach.maxProgress) * 100)}%` }}
                      />
                    </div>
                  </div>
                  {ach.unlocked ? (
                    <span className="rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-3.5 py-1.5 text-[10px] font-black text-slate-950 uppercase tracking-wider shrink-0 shadow-md">
                      ✓ UNLOCKED
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 border border-white/10">
                      LOCKED
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

          {/* Footer Navigation */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <Link href="/how-to-play" className="hover:text-amber-400 transition">How to Play</Link>
              <span>•</span>
              <Link href="/about" className="hover:text-amber-400 transition">About</Link>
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
