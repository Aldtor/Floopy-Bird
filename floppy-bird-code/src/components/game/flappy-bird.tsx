'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'

/**
 * Flappy Bird — Clean, Authentic Classic Arcade Edition
 *
 * Designed to capture the pure, legendary charm of original Flappy Bird:
 *  - Iconic daytime cartoon cityscape & classic retro night mode
 *  - Authentic green pipes & smooth scrolling lush grass ground
 *  - Authentic Flappy Bird sprite with flutter physics, squash & stretch
 *  - The classic "GET READY! TAP TO FLY" stage before flight
 *  - Clean, bold retro white scoreboard font (no distracting RPG bloat)
 *  - Authentic retro sound synthesis (flap whoosh, point ding, punchy hit)
 *  - Classic medal reward system (Bronze, Silver, Gold, Platinum)
 *  - 100% offline, smooth 60fps, responsive mobile touch & keyboard controls
 */

type GameStatus = 'idle' | 'ready' | 'playing' | 'paused' | 'countdown' | 'gameover'
type Difficulty = 'relaxed' | 'classic' | 'hardcore'
type ThemeId = 'day' | 'night'
type SkinId = 'yellow' | 'red' | 'blue' | 'green' | 'pink'

interface Pipe {
  x: number
  gapY: number
  gapHeight: number
  passed: boolean
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  color: string
  size: number
  grow?: number
  type?: 'circle' | 'ring' | 'star' | 'dust'
  gravity?: number
}

interface FloatingScore {
  x: number
  y: number
  vy: number
  text: string
  alpha: number
  scale: number
  life: number
}

interface Star {
  x: number
  y: number
  size: number
  alpha: number
  twinkleSpeed: number
}

// -----------------------------------------------------------------------------
// Difficulty Tunings
// -----------------------------------------------------------------------------
const DIFFICULTY_CONFIG: Record<Difficulty, {
  gravity: number
  flapVelocity: number
  pipeSpeed: number
  pipeGap: number
  pipeSpacing: number
}> = {
  relaxed: {
    gravity: 1200,
    flapVelocity: -430,
    pipeSpeed: 155,
    pipeGap: 200,
    pipeSpacing: 280,
  },
  classic: {
    gravity: 1400,
    flapVelocity: -460,
    pipeSpeed: 180,
    pipeGap: 180,
    pipeSpacing: 250,
  },
  hardcore: {
    gravity: 1550,
    flapVelocity: -480,
    pipeSpeed: 215,
    pipeGap: 160,
    pipeSpacing: 235,
  },
}

// -----------------------------------------------------------------------------
// Visual Themes Configuration — Day and Night
// -----------------------------------------------------------------------------
interface ThemeConfig {
  name: string
  emoji: string
  description: string
  isNight: boolean
}

const THEMES: Record<ThemeId, ThemeConfig> = {
  day: {
    name: 'Day Sky',
    emoji: '☀️',
    description: 'Iconic bright blue skies with green hills and cartoon city',
    isNight: false,
  },
  night: {
    name: 'Night Sky',
    emoji: '🌙',
    description: 'Classic midnight starry skies with glowing moon & city lights',
    isNight: true,
  },
}

// -----------------------------------------------------------------------------
// -----------------------------------------------------------------------------
// 3D Sculpted Claymorphic Birds Configuration
// -----------------------------------------------------------------------------
interface BirdSkin {
  id: SkinId
  name: string
  subtitle: string
  emoji: string
  color: string
  imageSrc: string
}

const SKINS: Record<SkinId, BirdSkin> = {
  yellow: {
    id: 'yellow',
    name: 'Sunny Chick',
    subtitle: 'Classic sculpted yellow clay flyer',
    emoji: '🐥',
    color: '#FCD34D',
    imageSrc: '/assets/bird-clay-yellow.png',
  },
  red: {
    id: 'red',
    name: 'Ruby Robin',
    subtitle: 'Bold cherry-red clay flyer',
    emoji: '🔴',
    color: '#EF4444',
    imageSrc: '/assets/bird-clay-red.png',
  },
  blue: {
    id: 'blue',
    name: 'Sky Bluebird',
    subtitle: 'Smooth azure-blue clay flyer',
    emoji: '🔵',
    color: '#38BDF8',
    imageSrc: '/assets/bird-clay-blue.png',
  },
  green: {
    id: 'green',
    name: 'Matcha Mint',
    subtitle: 'Gentle mint-green clay flyer',
    emoji: '🟢',
    color: '#4ADE80',
    imageSrc: '/assets/bird-clay-green.png',
  },
  pink: {
    id: 'pink',
    name: 'Berry Bubble',
    subtitle: 'Sweet bubblegum pink clay flyer',
    emoji: '🌸',
    color: '#F472B6',
    imageSrc: '/assets/bird-clay-pink.png',
  },
}

export default function FlappyBird() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  // React states
  const [status, setStatus] = useState<GameStatus>('idle')
  const statusRef = useRef<GameStatus>('idle')

  const [score, setScore] = useState(0)
  const [animatedScore, setAnimatedScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [streak, setStreak] = useState(0)

  // Preferences
  const [muted, setMuted] = useState(false)
  const [haptics, setHaptics] = useState(true)
  const [difficulty, setDifficulty] = useState<Difficulty>('classic')
  const [themeId, setThemeId] = useState<ThemeId>('day')
  const [skinId, setSkinId] = useState<SkinId>('yellow')

  // Modals
  const [showSettings, setShowSettings] = useState(false)
  const [showBirdPicker, setShowBirdPicker] = useState(false)
  const [showStats, setShowStats] = useState(false)

  const showSettingsRef = useRef(false)
  const showBirdPickerRef = useRef(false)
  const showStatsRef = useRef(false)
  showSettingsRef.current = showSettings
  showBirdPickerRef.current = showBirdPicker
  showStatsRef.current = showStats

  // Lifetime Stats
  const [stats, setStats] = useState({
    gamesPlayed: 0,
    pipesCleared: 0,
    bestStreak: 0,
  })

  // Animation Refs
  const scoreRef = useRef(0)
  const highScoreRef = useRef(0)
  const streakRef = useRef(0)
  const mutedRef = useRef(false)
  const hapticsRef = useRef(true)
  const difficultyRef = useRef<Difficulty>('classic')
  const themeIdRef = useRef<ThemeId>('day')
  const skinIdRef = useRef<SkinId>('yellow')

  const birdRef = useRef({
    x: 0,
    y: 0,
    vy: 0,
    rotation: 0,
    flapTimer: 0,
    scaleX: 1,
    scaleY: 1,
    squashVel: 0,
    wingPhase: 0,
  })

  const pipesRef = useRef<Pipe[]>([])
  const particlesRef = useRef<Particle[]>([])
  const floatingScoresRef = useRef<FloatingScore[]>([])
  const starsRef = useRef<Star[]>([])
  const groundOffsetRef = useRef(0)
  const hillOffsetBackRef = useRef(0)
  const flashAlphaRef = useRef(0)
  const screenShakeRef = useRef({ x: 0, y: 0, intensity: 0 })
  const scorePunchRef = useRef({ scale: 1.0, vel: 0 })

  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 })
  const lastTimeRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)

  // Authentic Arcade Sprites & 3D Clay Flyers
  const imagesRef = useRef<{
    pipeTop?: HTMLImageElement
    pipeBottom?: HTMLImageElement
    ground?: HTMLImageElement
    birds: Partial<Record<SkinId, HTMLImageElement>>
    bgDay?: HTMLImageElement
    getReadyTitle?: HTMLImageElement
    tapGuide?: HTMLImageElement
    gameOver?: HTMLImageElement
  }>({
    birds: {},
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const load = (src: string) => {
      const img = new Image()
      img.src = src
      return img
    }
    imagesRef.current.pipeTop = load('/assets/pipe-top.png')
    imagesRef.current.pipeBottom = load('/assets/pipe-bottom.png')
    imagesRef.current.ground = load('/assets/ground.png')
    imagesRef.current.bgDay = load('/assets/bg-day.jpg')
    imagesRef.current.getReadyTitle = load('/assets/get-ready-title.png')
    imagesRef.current.tapGuide = load('/assets/tap-guide.png')
    imagesRef.current.gameOver = load('/assets/game-over.png')
    imagesRef.current.birds = {
      yellow: load('/assets/bird-clay-yellow.png'),
      red: load('/assets/bird-clay-red.png'),
      blue: load('/assets/bird-clay-blue.png'),
      green: load('/assets/bird-clay-green.png'),
      pink: load('/assets/bird-clay-pink.png'),
    }
  }, [])

  // ----------------------------------------------------------------- Persistence
  useEffect(() => {
    try {
      const savedHigh = window.localStorage.getItem('floppy_high_score')
      if (savedHigh) {
        const v = parseInt(savedHigh, 10) || 0
        highScoreRef.current = v
        queueMicrotask(() => setHighScore(v))
      }

      const savedMute = window.localStorage.getItem('floppy_muted')
      if (savedMute !== null) {
        const isM = savedMute === '1'
        mutedRef.current = isM
        queueMicrotask(() => setMuted(isM))
      }

      const savedHap = window.localStorage.getItem('floppy_haptics')
      if (savedHap !== null) {
        const isH = savedHap !== '0'
        hapticsRef.current = isH
        queueMicrotask(() => setHaptics(isH))
      }

      const savedDiff = window.localStorage.getItem('floppy_diff') as Difficulty
      if (savedDiff && DIFFICULTY_CONFIG[savedDiff]) {
        difficultyRef.current = savedDiff
        queueMicrotask(() => setDifficulty(savedDiff))
      }

      const validSkins: SkinId[] = ['yellow', 'red', 'blue', 'green', 'pink']
      const savedSkin = window.localStorage.getItem('floppy_skin') as SkinId
      if (savedSkin && validSkins.includes(savedSkin)) {
        skinIdRef.current = savedSkin
        queueMicrotask(() => setSkinId(savedSkin))
      } else {
        skinIdRef.current = 'yellow'
        queueMicrotask(() => setSkinId('yellow'))
      }

      const validThemes: ThemeId[] = ['day', 'night']
      const savedTheme = window.localStorage.getItem('floppy_theme') as ThemeId
      if (savedTheme && validThemes.includes(savedTheme)) {
        themeIdRef.current = savedTheme
        queueMicrotask(() => setThemeId(savedTheme))
      } else {
        themeIdRef.current = 'day'
        queueMicrotask(() => setThemeId('day'))
      }

      const savedStats = window.localStorage.getItem('floppy_stats')
      if (savedStats) {
        const parsed = JSON.parse(savedStats)
        queueMicrotask(() => setStats(parsed))
      }
    } catch {
      /* ignore */
    }
  }, [])

  // ----------------------------------------------------------------- Sizing
  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3)
      const rect = container.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      sizeRef.current = { w, h, dpr }

      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`

      if (starsRef.current.length === 0) {
        const stars: Star[] = []
        for (let i = 0; i < 40; i++) {
          stars.push({
            x: Math.random() * w,
            y: Math.random() * (h * 0.65),
            size: 1 + Math.random() * 2,
            alpha: 0.3 + Math.random() * 0.7,
            twinkleSpeed: 1 + Math.random() * 3,
          })
        }
        starsRef.current = stars
      }
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)
    window.addEventListener('orientationchange', resize)
    return () => {
      ro.disconnect()
      window.removeEventListener('orientationchange', resize)
    }
  }, [])

  // ----------------------------------------------------------------- Audio Engine
  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (Ctx) audioCtxRef.current = new Ctx()
    }
    const ctx = audioCtxRef.current
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }
    return ctx
  }, [])

  const playFlap = useCallback(() => {
    if (mutedRef.current) return
    try {
      const ctx = getAudioContext()
      if (!ctx) return
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const now = ctx.currentTime

      osc.type = 'sine'
      osc.frequency.setValueAtTime(440, now)
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.1)

      gain.gain.setValueAtTime(0.14, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.1)
    } catch {
      /* ignore */
    }
  }, [getAudioContext])

  const playScore = useCallback(() => {
    if (mutedRef.current) return
    try {
      const ctx = getAudioContext()
      if (!ctx) return
      const now = ctx.currentTime

      // Classic crisp two-tone bell chime
      ;[1046.5, 1318.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const start = now + idx * 0.05
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, start)
        gain.gain.setValueAtTime(0.15, start)
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(start)
        osc.stop(start + 0.18)
      })
    } catch {
      /* ignore */
    }
  }, [getAudioContext])

  const playHit = useCallback(() => {
    if (mutedRef.current) return
    try {
      const ctx = getAudioContext()
      if (!ctx) return
      const now = ctx.currentTime

      // Punchy hit thump
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(150, now)
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.2)
      gain.gain.setValueAtTime(0.28, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.2)
    } catch {
      /* ignore */
    }
  }, [getAudioContext])

  const playFanfare = useCallback(() => {
    if (mutedRef.current) return
    try {
      const ctx = getAudioContext()
      if (!ctx) return
      const now = ctx.currentTime
      const notes = [523.25, 659.25, 783.99, 1046.5]
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const t = now + i * 0.08
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, t)
        gain.gain.setValueAtTime(0.18, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(t)
        osc.stop(t + 0.22)
      })
    } catch {
      /* ignore */
    }
  }, [getAudioContext])

  const playClick = useCallback(() => {
    if (mutedRef.current) return
    try {
      const ctx = getAudioContext()
      if (!ctx) return
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const now = ctx.currentTime
      osc.type = 'sine'
      osc.frequency.setValueAtTime(750, now)
      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.03)
    } catch {
      /* ignore */
    }
  }, [getAudioContext])

  const vibrate = useCallback((pattern: number | number[]) => {
    if (!hapticsRef.current) return
    try {
      if (typeof window !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(pattern)
      }
    } catch {
      /* ignore */
    }
  }, [])

  // ----------------------------------------------------------------- Game Actions
  const resetGame = useCallback(() => {
    const { w, h } = sizeRef.current
    birdRef.current = {
      x: w * 0.28,
      y: h * 0.42,
      vy: 0,
      rotation: 0,
      flapTimer: 0,
      scaleX: 1,
      scaleY: 1,
      squashVel: 0,
      wingPhase: 0,
    }
    pipesRef.current = []
    particlesRef.current = []
    floatingScoresRef.current = []
    groundOffsetRef.current = 0
    scoreRef.current = 0
    streakRef.current = 0
    flashAlphaRef.current = 0
    screenShakeRef.current = { x: 0, y: 0, intensity: 0 }
    scorePunchRef.current = { scale: 1.0, vel: 0 }
    setScore(0)
    setStreak(0)
  }, [])

  // Enter the classic Get Ready stage
  const startReady = useCallback(() => {
    resetGame()
    statusRef.current = 'ready'
    setStatus('ready')
    playClick()
  }, [resetGame, playClick])

  // Flap Action
  const flap = useCallback(() => {
    // If on idle, enter ready
    if (statusRef.current === 'idle') {
      startReady()
      return
    }
    // If ready, tap transitions into active playing!
    if (statusRef.current === 'ready') {
      statusRef.current = 'playing'
      setStatus('playing')
    }
    if (statusRef.current === 'paused' || statusRef.current === 'gameover') {
      return
    }

    const diff = DIFFICULTY_CONFIG[difficultyRef.current] || DIFFICULTY_CONFIG.classic
    birdRef.current.vy = diff.flapVelocity
    birdRef.current.flapTimer = 0.2
    birdRef.current.wingPhase = 0
    birdRef.current.scaleY = 1.25
    birdRef.current.scaleX = 0.82
    birdRef.current.squashVel = -4.2

    // Wind puff ring + clay sparks
    const birdX = birdRef.current.x || (sizeRef.current.w * 0.28)
    const birdColor = SKINS[skinIdRef.current]?.color || '#FCD34D'

    // Expanding soft wind ring
    particlesRef.current.push({
      x: birdX - 12,
      y: birdRef.current.y + 4,
      vx: -110,
      vy: 0,
      life: 0.32,
      maxLife: 0.32,
      color: 'rgba(255, 255, 255, 0.75)',
      size: 5,
      grow: 38,
      type: 'ring',
    })

    // Flap clay feather specks
    for (let i = 0; i < 3; i++) {
      particlesRef.current.push({
        x: birdX - 8,
        y: birdRef.current.y + (Math.random() - 0.5) * 12,
        vx: -60 - Math.random() * 50,
        vy: (Math.random() - 0.5) * 40 + 20,
        life: 0.42,
        maxLife: 0.42,
        color: i === 0 ? birdColor : '#FFFFFF',
        size: 3 + Math.random() * 2,
        gravity: 240,
        type: 'dust',
      })
    }

    playFlap()
    vibrate(10)
  }, [startReady, playFlap, vibrate])

  const pauseGame = useCallback(() => {
    if (statusRef.current !== 'playing') return
    statusRef.current = 'paused'
    setStatus('paused')
  }, [])

  const resumeGame = useCallback(() => {
    if (statusRef.current !== 'paused') return
    statusRef.current = 'playing'
    setStatus('playing')
  }, [])

  const goToMenu = useCallback(() => {
    resetGame()
    statusRef.current = 'idle'
    setStatus('idle')
  }, [resetGame])

  const endGame = useCallback(() => {
    if (statusRef.current === 'gameover') return
    statusRef.current = 'gameover'
    setStatus('gameover')

    flashAlphaRef.current = 0.75
    screenShakeRef.current = { x: 0, y: 0, intensity: 16 }
    playHit()
    vibrate([35, 45, 65])

    // Crash burst particles
    const bird = birdRef.current
    const birdColor = SKINS[skinIdRef.current]?.color || '#FCD34D'
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2 + (Math.random() - 0.5) * 0.3
      const speed = 70 + Math.random() * 190
      particlesRef.current.push({
        x: bird.x,
        y: bird.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 60,
        life: 0.5 + Math.random() * 0.4,
        maxLife: 0.9,
        color: i % 2 === 0 ? birdColor : (i % 3 === 0 ? '#FFFFFF' : '#F59E0B'),
        size: 3.5 + Math.random() * 4,
        gravity: 500,
        type: i % 4 === 0 ? 'star' : 'dust',
      })
    }

    const currentScore = scoreRef.current
    if (currentScore > highScoreRef.current) {
      highScoreRef.current = currentScore
      setHighScore(currentScore)
      try {
        window.localStorage.setItem('floppy_high_score', String(currentScore))
      } catch {
        /* ignore */
      }
      setTimeout(() => playFanfare(), 300)
    }

    setStats((prev) => {
      const updated = {
        gamesPlayed: prev.gamesPlayed + 1,
        pipesCleared: prev.pipesCleared + currentScore,
        bestStreak: Math.max(prev.bestStreak, streakRef.current),
      }
      try {
        window.localStorage.setItem('floppy_stats', JSON.stringify(updated))
      } catch {
        /* ignore */
      }
      return updated
    })
  }, [playHit, playFanfare, vibrate])

  // ----------------------------------------------------------------- User Input
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handlePointer = (e: PointerEvent) => {
      e.preventDefault()
      getAudioContext()
      flap()
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault()
        getAudioContext()
        flap()
      } else if (e.code === 'KeyP' || e.code === 'Escape') {
        e.preventDefault()
        if (statusRef.current === 'playing') pauseGame()
        else if (statusRef.current === 'paused') resumeGame()
      }
    }

    canvas.addEventListener('pointerdown', handlePointer, { passive: false })
    window.addEventListener('keydown', handleKey)
    return () => {
      canvas.removeEventListener('pointerdown', handlePointer)
      window.removeEventListener('keydown', handleKey)
    }
  }, [flap, pauseGame, resumeGame, getAudioContext])

  // Android Native Back Button
  useEffect(() => {
    if (typeof window === 'undefined') return
    import('@capacitor/app')
      .then(({ App }) => {
        const promise = App.addListener('backButton', () => {
          if (showBirdPickerRef.current || showSettingsRef.current || showStatsRef.current) {
            setShowBirdPicker(false)
            setShowSettings(false)
            setShowStats(false)
            return
          }
          if (statusRef.current === 'playing') {
            pauseGame()
            return
          }
          if (statusRef.current === 'ready' || statusRef.current === 'paused' || statusRef.current === 'gameover') {
            goToMenu()
            return
          }
          App.exitApp()
        })
        return () => {
          promise.then((l) => l.remove()).catch(() => {})
        }
      })
      .catch(() => {})
  }, [pauseGame, goToMenu])

  // ----------------------------------------------------------------- Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    lastTimeRef.current = performance.now()

    const spawnPipe = () => {
      const { w, h } = sizeRef.current
      const diff = DIFFICULTY_CONFIG[difficultyRef.current] || DIFFICULTY_CONFIG.classic
      const gapHeight = diff.pipeGap
      const margin = 80
      const minGapY = margin + gapHeight / 2
      const maxGapY = h - 96 - margin - gapHeight / 2
      const gapY = minGapY + Math.random() * Math.max(1, maxGapY - minGapY)

      pipesRef.current.push({
        x: w + 80,
        gapY,
        gapHeight,
        passed: false,
      })
    }

    const update = (dt: number) => {
      const { w, h } = sizeRef.current
      const bird = birdRef.current
      const diff = DIFFICULTY_CONFIG[difficultyRef.current] || DIFFICULTY_CONFIG.classic

      // Screen shake decay (always active so crash shake settles cleanly)
      if (screenShakeRef.current.intensity > 0.05) {
        screenShakeRef.current.intensity *= Math.exp(-dt * 14)
        screenShakeRef.current.x = (Math.random() - 0.5) * 2 * screenShakeRef.current.intensity
        screenShakeRef.current.y = (Math.random() - 0.5) * 2 * screenShakeRef.current.intensity
      } else {
        screenShakeRef.current.x = 0
        screenShakeRef.current.y = 0
        screenShakeRef.current.intensity = 0
      }

      // Score punch spring
      if (scorePunchRef.current.scale > 1.001 || Math.abs(scorePunchRef.current.vel) > 0.01) {
        const sDisp = 1.0 - scorePunchRef.current.scale
        scorePunchRef.current.vel += (sDisp * 190 - scorePunchRef.current.vel * 20) * dt
        scorePunchRef.current.scale += scorePunchRef.current.vel * dt
        if (scorePunchRef.current.scale < 1.0 && scorePunchRef.current.vel > -0.05) {
          scorePunchRef.current.scale = 1.0
        }
      }

      // Update floating scores
      for (const f of floatingScoresRef.current) {
        f.y += f.vy * dt
        f.vy *= 0.94
        f.life -= dt
        f.alpha = Math.max(0, f.life / 0.85)
        f.scale += (1.0 - f.scale) * Math.min(1, dt * 6)
      }
      floatingScoresRef.current = floatingScoresRef.current.filter((f) => f.life > 0)

      // Idle State
      if (statusRef.current === 'idle') {
        bird.x = w * 0.5
        bird.y = h * 0.40 + Math.sin(performance.now() * 0.004) * 8
        bird.rotation = Math.sin(performance.now() * 0.004) * 0.06
        bird.wingPhase += dt * 6
        bird.scaleY = 1.0 + Math.sin(performance.now() * 0.005) * 0.03
        bird.scaleX = 1 / bird.scaleY
        groundOffsetRef.current = (groundOffsetRef.current + diff.pipeSpeed * dt * 0.7) % 48
        return
      }

      // Ready State (Get Ready!)
      if (statusRef.current === 'ready') {
        bird.x = w * 0.28
        bird.y = h * 0.42 + Math.sin(performance.now() * 0.005) * 9
        bird.rotation = Math.sin(performance.now() * 0.005) * 0.08
        bird.wingPhase += dt * 8
        bird.scaleY = 1.0 + Math.sin(performance.now() * 0.006) * 0.04
        bird.scaleX = 1 / bird.scaleY
        groundOffsetRef.current = (groundOffsetRef.current + diff.pipeSpeed * dt) % 48
        return
      }

      // Paused State
      if (statusRef.current === 'paused') {
        return
      }

      // GameOver State
      if (statusRef.current === 'gameover') {
        const groundY = h - 96 - 18
        if (bird.y < groundY) {
          bird.vy = Math.min(bird.vy + diff.gravity * dt, 850)
          bird.y += bird.vy * dt
          bird.rotation = Math.min(Math.PI / 2, bird.rotation + dt * 8)
        } else {
          bird.y = groundY
          bird.vy = 0
        }
        flashAlphaRef.current = Math.max(0, flashAlphaRef.current - dt * 3)

        // Still update particles on game over
        for (const p of particlesRef.current) {
          p.x += p.vx * dt
          p.y += p.vy * dt
          if (p.gravity) p.vy += p.gravity * dt
          if (p.grow) p.size += p.grow * dt
          p.life -= dt
        }
        particlesRef.current = particlesRef.current.filter((p) => p.life > 0)
        return
      }

      // ----------------- Playing State -----------------
      bird.vy = Math.min(bird.vy + diff.gravity * dt, 750)
      bird.y += bird.vy * dt

      // Organic clay squash & stretch damped harmonic oscillator
      const springK = 180
      const damping = 15
      const disp = 1.0 - bird.scaleY
      bird.squashVel += (disp * springK - bird.squashVel * damping) * dt
      bird.scaleY += bird.squashVel * dt
      // Volume conservation
      bird.scaleX = 1 / Math.max(0.65, Math.min(1.4, bird.scaleY))

      // Wing flutter phase
      if (bird.flapTimer > 0) {
        bird.flapTimer -= dt
        bird.wingPhase += dt * 36
      } else {
        bird.wingPhase += dt * 6
      }

      // Smooth aerodynamic pitch / rotation
      let targetRot = 0
      if (bird.vy < -60) {
        targetRot = -0.45
      } else if (bird.vy < 140) {
        targetRot = -0.1 + ((bird.vy + 60) / 200) * 0.25
      } else {
        const diveProg = Math.min(1, (bird.vy - 140) / 500)
        targetRot = 0.15 + diveProg * 1.05
      }
      bird.rotation += (targetRot - bird.rotation) * Math.min(1, dt * 11)

      // Ground & Hill scroll
      groundOffsetRef.current = (groundOffsetRef.current + diff.pipeSpeed * dt) % 48
      hillOffsetBackRef.current = (hillOffsetBackRef.current + diff.pipeSpeed * dt * 0.15) % 800

      // Pipe spawning
      const lastPipe = pipesRef.current[pipesRef.current.length - 1]
      if (!lastPipe || w - lastPipe.x >= diff.pipeSpacing) {
        spawnPipe()
      }

      const birdX = bird.x || (w * 0.28)
      const birdR = 18

      // Update pipes & collisions
      for (const pipe of pipesRef.current) {
        pipe.x -= diff.pipeSpeed * dt

        // Score check
        if (!pipe.passed && pipe.x + 78 < birdX) {
          pipe.passed = true
          scoreRef.current += 1
          streakRef.current += 1
          setScore(scoreRef.current)
          setStreak(streakRef.current)

          // Punch top score counter
          scorePunchRef.current.scale = 1.42
          scorePunchRef.current.vel = -2.5

          // Spawn Floating +1 popup
          floatingScoresRef.current.push({
            x: birdX + 22,
            y: pipe.gapY - 12,
            vy: -80,
            text: '+1',
            alpha: 1.0,
            scale: 1.35,
            life: 0.85,
          })

          // Golden star sparks burst in pipe gap
          for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2 + Math.random() * 0.2
            const speed = 40 + Math.random() * 70
            particlesRef.current.push({
              x: pipe.x + 39,
              y: pipe.gapY,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              life: 0.55,
              maxLife: 0.55,
              color: '#FBBF24',
              size: 3 + Math.random() * 2.5,
              gravity: 140,
              type: 'star',
            })
          }

          playScore()
          vibrate(12)
        }
      }

      // Remove offscreen pipes
      pipesRef.current = pipesRef.current.filter((p) => p.x + 86 > -40)

      // Particles
      for (const p of particlesRef.current) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        if (p.gravity) p.vy += p.gravity * dt
        if (p.grow) p.size += p.grow * dt
        p.life -= dt
      }
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0)

      // Ground collision
      const groundY = h - 96
      if (bird.y + birdR >= groundY) {
        bird.y = groundY - birdR
        endGame()
        return
      }

      // Ceiling limit
      if (bird.y - birdR <= 0) {
        bird.y = birdR
        bird.vy = 0
      }

      // Pipe collisions
      const r = birdR * 0.72
      for (const pipe of pipesRef.current) {
        const inX = birdX + r > pipe.x && birdX - r < pipe.x + 78
        if (!inX) continue
        const topEnd = pipe.gapY - pipe.gapHeight / 2
        const botStart = pipe.gapY + pipe.gapHeight / 2
        if (bird.y - r < topEnd || bird.y + r > botStart) {
          endGame()
          return
        }
      }
    }

    // ----------------------------------------------------------------- Drawing
    const drawBackground = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const groundY = h - 96

      if (themeIdRef.current === 'day' && imagesRef.current.bgDay?.complete) {
        ctx.drawImage(imagesRef.current.bgDay, 0, 0, w, groundY)
        return
      }

      // Classic Retro Night Sky
      const sky = ctx.createLinearGradient(0, 0, 0, groundY)
      sky.addColorStop(0, '#090D16')
      sky.addColorStop(0.55, '#131B2E')
      sky.addColorStop(1, '#253352')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, w, groundY)

      // Twinkling Stars
      const now = performance.now() * 0.002
      for (const star of starsRef.current) {
        const a = Math.abs(Math.sin(now * star.twinkleSpeed)) * star.alpha
        ctx.fillStyle = `rgba(255, 255, 255, ${a})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // Crescent Moon
      ctx.save()
      const moonX = w * 0.82
      const moonY = 110
      ctx.fillStyle = 'rgba(254, 240, 138, 0.25)'
      ctx.beginPath()
      ctx.arc(moonX, moonY, 36, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#FEF08A'
      ctx.beginPath()
      ctx.arc(moonX, moonY, 22, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#090D16'
      ctx.beginPath()
      ctx.arc(moonX + 8, moonY - 4, 18, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // Silhouette Skyline
      const backOff = hillOffsetBackRef.current
      ctx.fillStyle = '#0F172A'
      ctx.beginPath()
      ctx.moveTo(0, groundY)
      for (let x = -40; x <= w + 40; x += 36) {
        const sampleX = x + backOff
        const off = Math.sin(sampleX * 0.012) * 35 + Math.cos(sampleX * 0.024) * 18
        ctx.lineTo(x, groundY - 60 - off)
      }
      ctx.lineTo(w, groundY)
      ctx.closePath()
      ctx.fill()
    }

    const drawPipes = (ctx: CanvasRenderingContext2D, h: number) => {
      const groundY = h - 96
      const useHdPipes = imagesRef.current.pipeTop?.complete && imagesRef.current.pipeBottom?.complete

      for (const pipe of pipesRef.current) {
        const topEnd = pipe.gapY - pipe.gapHeight / 2
        const botStart = pipe.gapY + pipe.gapHeight / 2

        if (useHdPipes) {
          const pTop = imagesRef.current.pipeTop!
          const pBot = imagesRef.current.pipeBottom!
          const capH = 42
          const capW = 86
          const bodyW = 78

          // Classic green pipe body gradient
          const grad = ctx.createLinearGradient(pipe.x, 0, pipe.x + bodyW, 0)
          grad.addColorStop(0, '#15803D')
          grad.addColorStop(0.35, '#22C55E')
          grad.addColorStop(0.65, '#86EFAC')
          grad.addColorStop(1, '#166534')
          ctx.fillStyle = grad

          // Upper pipe
          if (topEnd > capH) {
            ctx.fillRect(pipe.x, 0, bodyW, topEnd - capH)
            ctx.strokeStyle = '#14532D'
            ctx.lineWidth = 2.5
            ctx.strokeRect(pipe.x, 0, bodyW, topEnd - capH)
          }
          ctx.drawImage(pTop, pipe.x - 4, topEnd - capH, capW, capH)

          // Lower pipe
          ctx.drawImage(pBot, pipe.x - 4, botStart, capW, capH)
          const botBodyH = groundY - botStart - capH
          if (botBodyH > 0) {
            ctx.fillRect(pipe.x, botStart + capH, bodyW, botBodyH)
            ctx.strokeStyle = '#14532D'
            ctx.lineWidth = 2.5
            ctx.strokeRect(pipe.x, botStart + capH, bodyW, botBodyH)
          }
        }
      }
    }

    const drawGround = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const groundY = h - 96

      if (imagesRef.current.ground?.complete) {
        const gImg = imagesRef.current.ground
        const targetH = 96
        const targetW = Math.round((gImg.width / gImg.height) * targetH)
        const scrollX = - (Math.floor(groundOffsetRef.current * 1.8) % targetW)
        for (let x = scrollX; x < w + targetW; x += targetW) {
          ctx.drawImage(gImg, x, groundY, targetW, targetH)
        }
        if (themeIdRef.current === 'night') {
          ctx.save()
          ctx.globalCompositeOperation = 'multiply'
          ctx.fillStyle = 'rgba(30, 41, 59, 0.65)'
          ctx.fillRect(0, groundY, w, targetH)
          ctx.restore()
        }
      }
    }

    const drawBird = (ctx: CanvasRenderingContext2D) => {
      const { w } = sizeRef.current
      const x = birdRef.current.x || (w * 0.28)
      const y = birdRef.current.y
      const rot = birdRef.current.rotation

      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rot)

      // Organic wing flutter bounce during flap or gentle breathing
      const flutterOffset = Math.sin(birdRef.current.wingPhase) * (birdRef.current.flapTimer > 0 ? 0.08 : 0.025)
      ctx.scale(birdRef.current.scaleX, birdRef.current.scaleY + flutterOffset)

      const activeBird = imagesRef.current.birds?.[skinIdRef.current] || imagesRef.current.birds?.yellow
      if (activeBird && activeBird.complete) {
        // High-definition 3D claymorphic sculpted bird sprite
        const bW = 56
        const bH = 50
        ctx.drawImage(activeBird, -bW * 0.5, -bH * 0.5, bW, bH)
      }
      ctx.restore()
    }

    const drawScore = (ctx: CanvasRenderingContext2D, w: number) => {
      if (statusRef.current !== 'playing') return
      ctx.save()
      const scoreY = 80
      const punch = scorePunchRef.current.scale

      ctx.translate(w / 2, scoreY + 28)
      ctx.scale(punch, punch)

      if (punch > 1.08) {
        ctx.shadowColor = 'rgba(251, 191, 36, 0.9)'
        ctx.shadowBlur = 18
      }

      ctx.font = '900 68px "Impact", "Arial Black", system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.lineWidth = 8
      ctx.strokeStyle = '#000000'
      ctx.fillStyle = '#FFFFFF'
      const text = String(scoreRef.current)
      ctx.strokeText(text, 0, 0)
      ctx.fillText(text, 0, 0)
      ctx.restore()
    }

    const render = () => {
      const { w, h, dpr } = sizeRef.current
      if (w === 0 || h === 0) return

      ctx.save()
      ctx.scale(dpr, dpr)
      // Screen Shake
      if (screenShakeRef.current.intensity > 0) {
        ctx.translate(screenShakeRef.current.x, screenShakeRef.current.y)
      }
      ctx.clearRect(0, 0, w, h)

      drawBackground(ctx, w, h)
      drawPipes(ctx, h)
      drawGround(ctx, w, h)
      drawBird(ctx)

      // Particles
      for (const p of particlesRef.current) {
        const alpha = Math.max(0, p.life / p.maxLife)
        ctx.save()
        ctx.globalAlpha = alpha

        if (p.type === 'ring') {
          ctx.strokeStyle = p.color
          ctx.lineWidth = 2.5
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.stroke()
        } else if (p.type === 'star') {
          ctx.fillStyle = p.color
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.beginPath()
          for (let i = 0; i < 4; i++) {
            ctx.rotate(Math.PI / 2)
            ctx.lineTo(p.size, 0)
            ctx.lineTo(p.size * 0.35, p.size * 0.35)
          }
          ctx.closePath()
          ctx.fill()
          ctx.restore()
        } else {
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      // Floating Scores (+1)
      for (const f of floatingScoresRef.current) {
        ctx.save()
        ctx.globalAlpha = f.alpha
        ctx.translate(f.x, f.y)
        ctx.scale(f.scale, f.scale)
        ctx.font = '900 28px "Arial Black", "Impact", sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.lineWidth = 5
        ctx.strokeStyle = '#000000'
        ctx.strokeText(f.text, 0, 0)
        ctx.fillStyle = '#FDE047'
        ctx.fillText(f.text, 0, 0)
        ctx.restore()
      }

      drawScore(ctx, w)

      // Impact White Flash
      if (flashAlphaRef.current > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${flashAlphaRef.current})`
        ctx.fillRect(0, 0, w, h)
      }

      ctx.restore()
    }

    const loop = (time: number) => {
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.1)
      lastTimeRef.current = time
      update(dt)
      render()
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [endGame, playScore, vibrate])

  // Preferences Toggles
  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    mutedRef.current = next
    try {
      window.localStorage.setItem('floppy_muted', next ? '1' : '0')
    } catch {
      /* ignore */
    }
  }

  const toggleHaptics = () => {
    const next = !haptics
    setHaptics(next)
    hapticsRef.current = next
    try {
      window.localStorage.setItem('floppy_haptics', next ? '1' : '0')
    } catch {
      /* ignore */
    }
  }

  const toggleTheme = () => {
    const next: ThemeId = themeId === 'day' ? 'night' : 'day'
    setThemeId(next)
    themeIdRef.current = next
    try {
      window.localStorage.setItem('floppy_theme', next)
    } catch {
      /* ignore */
    }
    playClick()
  }

  const changeSkin = (s: SkinId) => {
    setSkinId(s)
    skinIdRef.current = s
    try {
      window.localStorage.setItem('floppy_skin', s)
    } catch {
      /* ignore */
    }
    playClick()
  }

  const changeDifficulty = (d: Difficulty) => {
    setDifficulty(d)
    difficultyRef.current = d
    try {
      window.localStorage.setItem('floppy_diff', d)
    } catch {
      /* ignore */
    }
    playClick()
  }

  // Smooth animated rolling score on Game Over
  useEffect(() => {
    if (status !== 'gameover') {
      setAnimatedScore(0)
      return
    }
    const target = scoreRef.current
    if (target === 0) {
      setAnimatedScore(0)
      return
    }
    let current = 0
    const duration = Math.min(850, 250 + target * 22)
    const start = performance.now()
    let timer: number

    const step = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / duration)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const val = Math.round(eased * target)
      if (val !== current) {
        current = val
        setAnimatedScore(val)
        playClick()
      }
      if (progress < 1) {
        timer = requestAnimationFrame(step)
      }
    }
    timer = requestAnimationFrame(step)
    return () => cancelAnimationFrame(timer)
  }, [status, playClick])

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none overflow-hidden touch-none"
      style={{ touchAction: 'none' }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* ---------------- Top Header ---------------- */}
      <div
        className="absolute left-3 right-3 z-20 flex items-center justify-between pointer-events-none"
        style={{ top: 'max(14px, env(safe-area-inset-top, 38px))' }}
      >
        {/* Left: Sound & Pause Controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {status === 'playing' && (
            <button
              type="button"
              onPointerDown={(e) => {
                e.stopPropagation()
                e.preventDefault()
                pauseGame()
                playClick()
              }}
              className="clay-pill flex h-11 w-11 items-center justify-center text-white cursor-pointer"
              aria-label="Pause"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1.5" />
                <rect x="14" y="4" width="4" height="16" rx="1.5" />
              </svg>
            </button>
          )}

          <button
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation()
              e.preventDefault()
              toggleMute()
              playClick()
            }}
            className="clay-pill flex h-11 w-11 items-center justify-center text-white cursor-pointer"
            aria-label={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? '🔇' : '🔊'}
          </button>
        </div>

        {/* Right: High Score Badge */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="clay-pill flex items-center gap-1.5 px-3.5 py-2 text-white">
            <span className="text-amber-400 text-sm">🏆</span>
            <span className="text-sm font-black tabular-nums tracking-wide">{highScore}</span>
          </div>
        </div>
      </div>

      {/* ---------------- GET READY STAGE ---------------- */}
      {status === 'ready' && (
        <div
          className="pointer-events-auto absolute inset-0 z-20 flex flex-col items-center justify-between cursor-pointer px-6"
          style={{
            paddingTop: 'max(90px, env(safe-area-inset-top, 85px))',
            paddingBottom: 'max(130px, env(safe-area-inset-bottom, 120px))',
          }}
          onPointerDown={(e) => {
            e.stopPropagation()
            e.preventDefault()
            flap()
          }}
        >
          {/* Authentic 3D GET READY! Header */}
          <div className="flex flex-col items-center select-none pointer-events-none animate-float-gentle mt-4">
            <img
              src="/assets/get-ready-title.png"
              alt="GET READY!"
              className="w-56 sm:w-64 h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* Authentic Tap to Fly Finger Guide on Right */}
          <div className="flex flex-col items-end w-full max-w-xs pr-4 select-none pointer-events-none mb-12 sm:mb-16">
            <img
              src="/assets/tap-guide.png"
              alt="TAP TO FLY"
              className="w-36 sm:w-44 h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] animate-pulse"
            />
          </div>
        </div>
      )}

      {/* ---------------- IDLE HOME SCREEN ---------------- */}
      {status === 'idle' && (
        <div
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-4 pb-6 text-center"
          style={{ paddingTop: 'max(76px, calc(env(safe-area-inset-top, 40px) + 36px))' }}
        >
          {/* Top Hero: 3D Flappy Bird Logo */}
          <div className="flex flex-col items-center select-none pointer-events-none pt-2">
            <img
              src="/game-title.png"
              alt="Flappy Bird"
              className="w-56 sm:w-64 h-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.55)] animate-float-gentle select-none pointer-events-none"
            />
          </div>

          {/* Center Stage: Clean Open Sky with Bobbing Flyer */}
          <div className="flex-1 pointer-events-none" />

          {/* Bottom Game Deck */}
          <div className="flex flex-col items-center gap-3 pointer-events-auto w-full max-w-sm mx-auto">
            {/* Big 3D Tactile Clay Play Button */}
            <button
              type="button"
              onPointerDown={(e) => {
                e.stopPropagation()
                e.preventDefault()
                startReady()
              }}
              className="clay-btn-yellow shimmer-btn group flex cursor-pointer items-center justify-center gap-3 w-full py-4 px-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/20 text-slate-950 shadow-inner group-hover:scale-110 transition-transform">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </div>
              <span className="text-xl font-black text-slate-950 tracking-wider drop-shadow-sm">
                START FLYING
              </span>
            </button>

            {/* Bottom 4-Action Navigation Dock */}
            <div className="clay-card grid grid-cols-4 gap-2 w-full p-2.5 backdrop-blur-2xl">
              {/* Bird Color Picker */}
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  setShowBirdPicker(true)
                  playClick()
                }}
                className="clay-pill flex flex-col items-center justify-center gap-1 py-2 px-1 text-white cursor-pointer"
              >
                <div className="h-8 w-8 flex items-center justify-center shrink-0">
                  <img
                    src={SKINS[skinId]?.imageSrc || '/assets/bird-clay-yellow.png'}
                    alt="Bird"
                    className="w-8 h-8 object-contain drop-shadow"
                  />
                </div>
                <span className="text-[11px] font-black text-white/95">Flyer</span>
              </button>

              {/* Day / Night Theme Toggle */}
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  toggleTheme()
                }}
                className="clay-pill flex flex-col items-center justify-center gap-1 py-2 px-1 text-white cursor-pointer"
              >
                <div className="h-8 w-8 flex items-center justify-center text-lg">
                  {themeId === 'day' ? '☀️' : '🌙'}
                </div>
                <span className="text-[11px] font-black text-white/95">
                  {themeId === 'day' ? 'Day' : 'Night'}
                </span>
              </button>

              {/* Records / Stats */}
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  setShowStats(true)
                  playClick()
                }}
                className="clay-pill flex flex-col items-center justify-center gap-1 py-2 px-1 text-white cursor-pointer"
              >
                <div className="h-8 w-8 flex items-center justify-center text-lg">
                  🏆
                </div>
                <span className="text-[11px] font-black text-white/95">Scores</span>
              </button>

              {/* Settings */}
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  setShowSettings(true)
                  playClick()
                }}
                className="clay-pill flex flex-col items-center justify-center gap-1 py-2 px-1 text-white cursor-pointer"
              >
                <div className="h-8 w-8 flex items-center justify-center text-lg">
                  ⚙️
                </div>
                <span className="text-[11px] font-black text-white/95">Config</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- PAUSE SCREEN ---------------- */}
      {status === 'paused' && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/65 backdrop-blur-md px-6">
          <div className="clay-card w-full max-w-sm p-6 text-center text-white animate-pop-in">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 border border-amber-400/30 px-4 py-1 mb-3">
              <span className="text-lg">⏸️</span>
              <span className="text-xs font-black uppercase tracking-widest text-amber-300">Paused</span>
            </div>
            <h3 className="text-2xl font-black text-white drop-shadow">FLIGHT PAUSED</h3>
            <p className="mt-1 text-xs text-slate-300">Catch your breath and resume whenever you are ready!</p>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  resumeGame()
                  playClick()
                }}
                className="clay-btn-yellow shimmer-btn w-full py-3.5 text-base font-black text-slate-950 cursor-pointer"
              >
                ▶ RESUME FLIGHT
              </button>

              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  goToMenu()
                  playClick()
                }}
                className="clay-pill w-full py-3 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
              >
                🏠 RETURN TO MENU
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- GAME OVER SCREEN ---------------- */}
      {status === 'gameover' && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/75 backdrop-blur-md px-4 py-6 overflow-y-auto">
          <div className="w-full max-w-sm flex flex-col items-center animate-pop-in">
            {/* 3D Game Over Title */}
            <img
              src="/assets/game-over.png"
              alt="GAME OVER"
              className="w-64 sm:w-72 h-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] animate-float-gentle mb-3"
            />

            {/* Scoreboard Card */}
            <div className="clay-card w-full p-5 text-center text-white relative">
              {score === highScore && score > 0 && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-4 py-0.5 text-[10px] font-black uppercase tracking-widest text-slate-950 shadow-lg border border-white/50 animate-bounce-subtle">
                  ★ NEW HIGH SCORE! ★
                </div>
              )}

              {/* Medal & Score Section */}
              <div className="clay-score-inset flex items-center justify-between gap-4 mt-2 py-3 px-4">
                {/* Medal */}
                <div className="flex flex-col items-center justify-center min-w-[80px]">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 mb-1">Medal</span>
                  {score >= 40 ? (
                    <img src="/assets/medal-platinum.png" alt="Platinum Medal" className="w-16 h-16 drop-shadow-lg animate-medal-glow animate-pop-in" />
                  ) : score >= 30 ? (
                    <img src="/assets/medal-gold.png" alt="Gold Medal" className="w-16 h-16 drop-shadow-lg animate-medal-glow animate-pop-in" />
                  ) : score >= 20 ? (
                    <img src="/assets/medal-silver.png" alt="Silver Medal" className="w-16 h-16 drop-shadow-lg animate-medal-glow animate-pop-in" />
                  ) : score >= 10 ? (
                    <img src="/assets/medal-bronze.png" alt="Bronze Medal" className="w-16 h-16 drop-shadow-lg animate-medal-glow animate-pop-in" />
                  ) : (
                    <div className="h-14 w-14 rounded-full border-2 border-dashed border-white/20 flex flex-col items-center justify-center text-xs text-white/40 font-bold">
                      <span className="text-xl">🐣</span>
                      <span className="text-[8px] uppercase mt-0.5">None</span>
                    </div>
                  )}
                  <span className="text-[9px] font-black text-amber-300 mt-1 uppercase tracking-wider">
                    {score >= 40 ? 'PLATINUM' : score >= 30 ? 'GOLD' : score >= 20 ? 'SILVER' : score >= 10 ? 'BRONZE' : 'CADET'}
                  </span>
                </div>

                <div className="w-px h-20 bg-white/15" />

                {/* Score & Best */}
                <div className="flex-1 flex flex-col gap-2 text-right">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Score</div>
                    <div className="text-3xl font-black text-white tabular-nums tracking-tight leading-none drop-shadow">{animatedScore}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-amber-400">Best</div>
                    <div className="text-2xl font-black text-amber-300 tabular-nums tracking-tight leading-none drop-shadow">{highScore}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-col gap-2.5 w-full">
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  startReady()
                }}
                className="clay-btn-yellow shimmer-btn flex items-center justify-center gap-2.5 w-full py-3.5 px-6 text-lg font-black text-slate-950 cursor-pointer"
              >
                <span>▶ PLAY AGAIN</span>
              </button>

              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  goToMenu()
                  playClick()
                }}
                className="clay-pill w-full py-3 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
              >
                🏠 RETURN TO MENU
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- CHOOSE YOUR FLYER MODAL ---------------- */}
      {showBirdPicker && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div className="clay-card w-full max-w-sm p-6 text-white max-h-[88vh] overflow-y-auto animate-pop-in">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <span>🐥</span> Choose Your Clay Flyer
              </h3>
              <button
                type="button"
                onPointerDown={() => {
                  setShowBirdPicker(false)
                  playClick()
                }}
                className="clay-pill flex h-8 w-8 items-center justify-center text-slate-300 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {(Object.keys(SKINS) as SkinId[]).map((s) => {
                const item = SKINS[s]
                const isSelected = skinId === s
                return (
                  <button
                    key={s}
                    type="button"
                    onPointerDown={() => changeSkin(s)}
                    className={`clay-item-card flex flex-col items-center p-3 text-center cursor-pointer ${
                      isSelected ? 'active' : ''
                    }`}
                  >
                    <div className="h-16 w-16 flex items-center justify-center mb-1 shrink-0">
                      <img
                        src={item.imageSrc}
                        alt={item.name}
                        className="w-14 h-14 object-contain drop-shadow-md hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="text-xs font-black text-white">{item.name}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{item.subtitle}</div>
                    {isSelected && (
                      <span className="mt-2 text-[9px] font-black text-amber-300 uppercase tracking-wider">
                        ✓ Equipped
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onPointerDown={() => {
                setShowBirdPicker(false)
                playClick()
              }}
              className="clay-btn-yellow mt-5 w-full py-3.5 text-sm font-black text-slate-950 uppercase tracking-wider cursor-pointer"
            >
              CONFIRM FLYER ✓
            </button>
          </div>
        </div>
      )}

      {/* ---------------- PLAYER RECORDS MODAL ---------------- */}
      {showStats && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div className="clay-card w-full max-w-sm p-6 text-white animate-pop-in">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-xl font-black text-white flex items-center gap-2">📊 Player Records</h3>
              <button
                type="button"
                onPointerDown={() => {
                  setShowStats(false)
                  playClick()
                }}
                className="clay-pill flex h-8 w-8 items-center justify-center text-slate-300 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="clay-item-card p-4 text-center">
                <div className="text-2xl">🏆</div>
                <div className="text-2xl font-black text-amber-300 tabular-nums mt-1">{highScore}</div>
                <div className="text-[10px] font-bold text-amber-400/80 uppercase">High Score</div>
              </div>
              <div className="clay-item-card p-4 text-center">
                <div className="text-2xl">🔥</div>
                <div className="text-2xl font-black text-rose-300 tabular-nums mt-1">{stats.bestStreak}</div>
                <div className="text-[10px] font-bold text-rose-400/80 uppercase">Best Streak</div>
              </div>
            </div>

            <div className="mt-3 space-y-2">
              <div className="clay-score-inset flex items-center justify-between p-3.5">
                <span className="text-xs font-bold text-slate-300">🎮 Total Flights</span>
                <span className="text-sm font-black text-white">{stats.gamesPlayed}</span>
              </div>
              <div className="clay-score-inset flex items-center justify-between p-3.5">
                <span className="text-xs font-bold text-slate-300">🚀 Pipes Cleared</span>
                <span className="text-sm font-black text-white">{stats.pipesCleared}</span>
              </div>
            </div>

            <button
              type="button"
              onPointerDown={() => {
                setShowStats(false)
                playClick()
              }}
              className="clay-btn-yellow mt-5 w-full py-3.5 text-sm font-black text-slate-950 uppercase tracking-wider cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}

      {/* ---------------- SETTINGS MODAL ---------------- */}
      {showSettings && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div className="clay-card w-full max-w-sm p-6 text-white max-h-[88vh] overflow-y-auto animate-pop-in">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-xl font-black text-white flex items-center gap-2">⚙️ Settings</h3>
              <button
                type="button"
                onPointerDown={() => setShowSettings(false)}
                className="clay-pill flex h-8 w-8 items-center justify-center text-slate-300 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs font-bold">
              {/* Audio & Haptics */}
              <div>
                <div className="text-slate-400 uppercase tracking-wider text-[10px] mb-2 font-black">Audio & Haptics</div>
                <div className="space-y-2">
                  <div className="clay-score-inset flex items-center justify-between p-3.5">
                    <span className="flex items-center gap-2 text-slate-200">🔊 Sound Effects</span>
                    <button
                      type="button"
                      onPointerDown={toggleMute}
                      className={`clay-pill px-4 py-1.5 font-black transition cursor-pointer ${
                        !muted ? 'text-amber-300' : 'text-slate-500'
                      }`}
                    >
                      {!muted ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  <div className="clay-score-inset flex items-center justify-between p-3.5">
                    <span className="flex items-center gap-2 text-slate-200">📳 Vibration Haptics</span>
                    <button
                      type="button"
                      onPointerDown={toggleHaptics}
                      className={`clay-pill px-4 py-1.5 font-black transition cursor-pointer ${
                        haptics ? 'text-amber-300' : 'text-slate-500'
                      }`}
                    >
                      {haptics ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Difficulty */}
              <div>
                <div className="text-slate-400 uppercase tracking-wider text-[10px] mb-2 font-black">Difficulty Mode</div>
                <div className="grid grid-cols-3 gap-2">
                  {(['relaxed', 'classic', 'hardcore'] as Difficulty[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onPointerDown={() => changeDifficulty(d)}
                      className={`clay-pill py-2.5 capitalize transition font-black cursor-pointer ${
                        difficulty === d
                          ? 'border-amber-400 text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.3)]'
                          : 'text-slate-300'
                      }`}
                    >
                      {d === 'relaxed' ? '😌' : d === 'classic' ? '🎮' : '💀'} {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guides & Links */}
              <div className="pt-3 border-t border-white/10">
                <div className="text-slate-400 uppercase tracking-wider text-[10px] mb-2 font-black">Guides & Information</div>
                <div className="space-y-2">
                  <Link
                    href="/how-to-play"
                    className="clay-score-inset flex items-center gap-2.5 p-3 text-slate-300 hover:text-white transition"
                  >
                    <span className="text-base">📖</span>
                    <div>
                      <div className="text-xs font-black text-white">How to Play</div>
                      <div className="text-[10px] text-slate-400">Controls & flight tips</div>
                    </div>
                  </Link>

                  <Link
                    href="/privacy"
                    className="clay-score-inset flex items-center gap-2.5 p-3 text-slate-300 hover:text-white transition"
                  >
                    <span className="text-base">🛡️</span>
                    <div>
                      <div className="text-xs font-black text-white">Privacy Policy</div>
                      <div className="text-[10px] text-slate-400">Zero data collection • 100% offline</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            <button
              type="button"
              onPointerDown={() => {
                setShowSettings(false)
                playClick()
              }}
              className="clay-btn-yellow mt-5 w-full py-3.5 text-sm font-black text-slate-950 uppercase tracking-wider cursor-pointer"
            >
              SAVE & CLOSE ✓
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
