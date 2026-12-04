import re

filepath = r"d:\Apps\Music Fold APP\Floppy Bird Game\floppy-bird-code\src\components\game\flappy-bird.tsx"
with open(filepath, "r", encoding="utf-8") as f:
    code = f.read()

# ---------------------------------------------------------------------------
# 1. Update THEMES to 5 Curated High-Definition Themes
# ---------------------------------------------------------------------------
new_themes = """const THEMES: Record<ThemeId, ThemeConfig> = {
  day: {
    name: 'Meadow Dawn',
    emoji: '☀️',
    description: 'Iconic sunny arcade skies with classic green pipes',
    category: 'Day',
    bgAsset: '/assets/bg-day.jpg',
    skyTop: '#38BDF8',
    skyBottom: '#BAE6FD',
    sunColor: '#FEF08A',
    sunGlow: 'rgba(254, 240, 138, 0.4)',
    isNight: false,
    pipeBody: '#22C55E',
    pipeShade: '#15803D',
    pipeHighlight: '#86EFAC',
    pipeOutline: '#14532D',
    groundTop: '#84CC16',
    groundBody: '#4D7C0F',
    groundStones: 'rgba(0,0,0,0.15)',
    hills: '#65A30D',
    hillsBack: '#84CC16',
  },
  neon: {
    name: 'Cyber Synthwave',
    emoji: '🌆',
    description: '80s retro grid night city with luminous neon pipes',
    category: 'Night',
    bgAsset: '/assets/bg-neon.jpg',
    skyTop: '#090514',
    skyBottom: '#1E1035',
    sunColor: '#C084FC',
    sunGlow: 'rgba(192, 132, 252, 0.45)',
    isNight: true,
    pipeBody: '#06B6D4',
    pipeShade: '#0891B2',
    pipeHighlight: '#67E8F9',
    pipeOutline: '#EC4899',
    groundTop: '#EC4899',
    groundBody: '#170A2C',
    groundStones: 'rgba(6, 182, 212, 0.3)',
    hills: '#2E1065',
    hillsBack: '#3B0764',
    envEffect: 'fireflies',
  },
  volcano: {
    name: 'Lava Inferno',
    emoji: '🌋',
    description: 'Molten volcanic magma realm with drifting embers',
    category: 'Fantasy',
    bgAsset: '/assets/bg-volcano.jpg',
    skyTop: '#1C0A00',
    skyBottom: '#7C2D12',
    sunColor: '#EF4444',
    sunGlow: 'rgba(239, 68, 68, 0.5)',
    isNight: true,
    pipeBody: '#EA580C',
    pipeShade: '#9A3412',
    pipeHighlight: '#FDE047',
    pipeOutline: '#450A0A',
    groundTop: '#F97316',
    groundBody: '#431407',
    groundStones: 'rgba(249, 115, 22, 0.3)',
    hills: '#7F1D1D',
    hillsBack: '#991B1B',
    envEffect: 'embers',
  },
  forest: {
    name: 'Enchanted Grove',
    emoji: '🍄',
    description: 'Twilight mystic forest with giant glowing mushrooms',
    category: 'Nature',
    bgAsset: '/assets/bg-forest.jpg',
    skyTop: '#064E3B',
    skyBottom: '#042F2E',
    sunColor: '#34D399',
    sunGlow: 'rgba(52, 211, 153, 0.4)',
    isNight: true,
    pipeBody: '#10B981',
    pipeShade: '#047857',
    pipeHighlight: '#A7F3D0',
    pipeOutline: '#064E3B',
    groundTop: '#10B981',
    groundBody: '#064E3B',
    groundStones: 'rgba(110, 231, 183, 0.2)',
    hills: '#047857',
    hillsBack: '#064E3B',
    envEffect: 'fireflies',
  },
  space: {
    name: 'Cosmic Nebula',
    emoji: '🪐',
    description: 'Deep violet space with glittering stars & Saturn rings',
    category: 'Fantasy',
    bgAsset: '/assets/bg-space.jpg',
    skyTop: '#030712',
    skyBottom: '#1E1B4B',
    sunColor: '#818CF8',
    sunGlow: 'rgba(129, 140, 248, 0.4)',
    isNight: true,
    pipeBody: '#8B5CF6',
    pipeShade: '#6D28D9',
    pipeHighlight: '#C4B5FD',
    pipeOutline: '#2E1065',
    groundTop: '#8B5CF6',
    groundBody: '#1E1B4B',
    groundStones: 'rgba(196, 181, 253, 0.25)',
    hills: '#312E81',
    hillsBack: '#1E1B4B',
    envEffect: 'stardust',
  },
}"""

# Add bgAsset to ThemeConfig
code = re.sub(
    r'(interface ThemeConfig \{[\s\S]*?category: [^\n]+\n)',
    r'\1  bgAsset: string\n',
    code,
    count=1
)

# Replace THEMES object
code = re.sub(
    r'const THEMES: Record<ThemeId, ThemeConfig> = \{[\s\S]*?\n\};?\n\n// ---',
    new_themes + '\n\n// ---',
    code,
    count=1
)

# ---------------------------------------------------------------------------
# 2. Update imagesRef to preload all 5 theme backgrounds
# ---------------------------------------------------------------------------
code = re.sub(
    r'bgDay\?: HTMLImageElement\n\s*\}\>\(\{\}\)',
    """bgDay?: HTMLImageElement
    bgNeon?: HTMLImageElement
    bgVolcano?: HTMLImageElement
    bgForest?: HTMLImageElement
    bgSpace?: HTMLImageElement
  }>({})""",
    code,
    count=1
)

code = re.sub(
    r"imagesRef\.current\.bgDay = load\('/assets/bg-day\.jpg'\)",
    """imagesRef.current.bgDay = load('/assets/bg-day.jpg')
    imagesRef.current.bgNeon = load('/assets/bg-neon.jpg')
    imagesRef.current.bgVolcano = load('/assets/bg-volcano.jpg')
    imagesRef.current.bgForest = load('/assets/bg-forest.jpg')
    imagesRef.current.bgSpace = load('/assets/bg-space.jpg')""",
    code,
    count=1
)

# ---------------------------------------------------------------------------
# 3. Update drawBackground to render HD backgrounds for all 5 themes
# ---------------------------------------------------------------------------
old_draw_bg = """    const drawBackground = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const theme = THEMES[themeIdRef.current]

      // If Day theme and HD background is loaded, render the authentic scenic city skyline!
      if (themeIdRef.current === 'day' && imagesRef.current.bgDay?.complete) {
        const bg = imagesRef.current.bgDay
        const groundY = h - 96
        ctx.drawImage(bg, 0, 0, w, groundY)
        return
      }"""

new_draw_bg = """    const drawBackground = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const theme = THEMES[themeIdRef.current] || THEMES.day
      const groundY = h - 96

      // Dedicated HD background rendering for each theme
      let bg: HTMLImageElement | undefined
      const curTheme = themeIdRef.current
      if (curTheme === 'day') bg = imagesRef.current.bgDay
      else if (curTheme === 'neon') bg = imagesRef.current.bgNeon
      else if (curTheme === 'volcano') bg = imagesRef.current.bgVolcano
      else if (curTheme === 'forest') bg = imagesRef.current.bgForest
      else if (curTheme === 'space') bg = imagesRef.current.bgSpace

      if (bg?.complete) {
        ctx.drawImage(bg, 0, 0, w, groundY)

        // Draw atmospheric particles over HD background for living dynamic worlds
        if (theme.envEffect) {
          for (const ep of envParticlesRef.current) {
            ctx.save()
            ctx.globalAlpha = ep.alpha
            ctx.fillStyle = ep.color
            if (theme.envEffect === 'embers') {
              ctx.beginPath()
              ctx.arc(ep.x, ep.y, ep.size * 0.75, 0, Math.PI * 2)
              ctx.fill()
              ctx.globalAlpha = ep.alpha * 0.35
              ctx.beginPath()
              ctx.arc(ep.x, ep.y, ep.size * 2, 0, Math.PI * 2)
              ctx.fill()
            } else if (theme.envEffect === 'fireflies') {
              const glowGrad = ctx.createRadialGradient(ep.x, ep.y, 0, ep.x, ep.y, ep.size * 3)
              glowGrad.addColorStop(0, ep.color)
              glowGrad.addColorStop(1, 'transparent')
              ctx.fillStyle = glowGrad
              ctx.fillRect(ep.x - ep.size * 3, ep.y - ep.size * 3, ep.size * 6, ep.size * 6)
              ctx.beginPath()
              ctx.arc(ep.x, ep.y, ep.size * 0.5, 0, Math.PI * 2)
              ctx.fill()
            } else if (theme.envEffect === 'stardust') {
              ctx.fillRect(ep.x, ep.y, ep.size, ep.size)
            }
            ctx.restore()
          }
        }
        return
      }"""

code = code.replace(old_draw_bg, new_draw_bg)

# ---------------------------------------------------------------------------
# 4. Update drawGround to use cross-section ground on all themes with tint
# ---------------------------------------------------------------------------
old_draw_ground = """    const drawGround = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const theme = THEMES[themeIdRef.current]
      const groundY = h - 96

      // If Day theme and HD ground texture is loaded, render the authentic cross-section ground!
      if (themeIdRef.current === 'day' && imagesRef.current.ground?.complete) {
        const gImg = imagesRef.current.ground
        const targetH = 96
        const targetW = Math.round((gImg.width / gImg.height) * targetH)
        const scrollX = - (Math.floor(groundOffsetRef.current * 1.8) % targetW)
        for (let x = scrollX; x < w + targetW; x += targetW) {
          ctx.drawImage(gImg, x, groundY, targetW, targetH)
        }
        return
      }"""

new_draw_ground = """    const drawGround = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const theme = THEMES[themeIdRef.current] || THEMES.day
      const groundY = h - 96

      // Authentic parallax cross-section ground for all themes with custom atmospheric tint!
      if (imagesRef.current.ground?.complete) {
        const gImg = imagesRef.current.ground
        const targetH = 96
        const targetW = Math.round((gImg.width / gImg.height) * targetH)
        const scrollX = - (Math.floor(groundOffsetRef.current * 1.8) % targetW)
        for (let x = scrollX; x < w + targetW; x += targetW) {
          ctx.drawImage(gImg, x, groundY, targetW, targetH)
        }
        if (themeIdRef.current !== 'day') {
          ctx.save()
          ctx.globalCompositeOperation = 'multiply'
          ctx.fillStyle =
            themeIdRef.current === 'neon' ? 'rgba(168, 85, 247, 0.42)' :
            themeIdRef.current === 'volcano' ? 'rgba(239, 68, 68, 0.45)' :
            themeIdRef.current === 'forest' ? 'rgba(16, 185, 129, 0.35)' :
            'rgba(99, 102, 241, 0.45)'
          ctx.fillRect(0, groundY, w, targetH)
          ctx.restore()
        }
        return
      }"""

code = code.replace(old_draw_ground, new_draw_ground)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(code)

print("Applied core engine updates successfully!")
