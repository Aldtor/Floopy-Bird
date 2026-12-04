import os

filepath = 'src/components/game/flappy-bird.tsx'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update BIRD CLOSET & THEMES modals
closet_themes_old_start = '{/* ---------------- BIRD CLOSET MODAL ---------------- */}'
closet_themes_old_end = '{/* ---------------- SETTINGS MODAL ---------------- */}'

idx1 = content.find(closet_themes_old_start)
idx2 = content.find(closet_themes_old_end)
assert idx1 != -1 and idx2 != -1, f'Modal markers not found: idx1={idx1}, idx2={idx2}'

new_closet_themes = '''{/* ---------------- BIRD CLOSET MODAL ---------------- */}
      {showCloset && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/20 bg-slate-900/95 p-4 sm:p-6 shadow-2xl text-white flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2 tracking-wide">
                  <span>🐤</span> BIRD CLOSET
                  <span className="text-[10px] font-black text-amber-300 bg-amber-400/20 border border-amber-400/30 rounded-lg px-2 py-0.5">
                    {Object.keys(SKINS).length} FLYERS
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-medium">Choose your champion flyer & trail aura</p>
              </div>
              <button
                type="button"
                onPointerDown={() => {
                  setShowCloset(false)
                  playClick()
                }}
                className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-slate-300 hover:text-white transition active:scale-90"
              >
                ✕
              </button>
            </div>

            {/* Hero Showcase Pedestal */}
            <div className="mt-3 rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-950/90 border border-amber-400/30 p-3.5 shadow-inner relative overflow-hidden shrink-0">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-40 h-40 bg-amber-400/15 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-4 relative z-10">
                {/* Floating Champion Avatar Platform */}
                <div className="relative flex flex-col items-center shrink-0">
                  <div
                    className="h-16 w-16 rounded-2xl flex items-center justify-center border-2 border-amber-300/60 shadow-[0_0_20px_rgba(251,191,36,0.35)] relative overflow-hidden"
                    style={{ backgroundColor: currentSkin.body }}
                  >
                    {currentSkin.id === 'goldie' ? (
                      <img
                        src="/assets/bird.png"
                        alt="Classic Goldie"
                        className="w-12 h-9 object-contain drop-shadow-md animate-bounce"
                      />
                    ) : (
                      <div className="relative flex items-center justify-center w-full h-full">
                        <span className="text-3xl drop-shadow">{currentSkin.emoji}</span>
                        <div
                          className="absolute bottom-1.5 right-1.5 h-4 w-4 rounded-full border border-white/70 shadow-sm"
                          style={{ backgroundColor: currentSkin.wing }}
                        />
                      </div>
                    )}
                  </div>
                  {/* Glowing Pedestal Base */}
                  <div className="w-12 h-1.5 rounded-full bg-amber-400/60 shadow-[0_0_8px_#f59e0b] mt-1.5" />
                </div>

                {/* Champion Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-base font-black text-white tracking-wide truncate">
                      {currentSkin.name}
                    </span>
                    <span
                      className={`text-[9px] font-black uppercase tracking-wider rounded-md border px-2 py-0.5 ${getSkinCategoryStyle(
                        currentSkin.category
                      )}`}
                    >
                      ★ {currentSkin.category}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5 truncate">{currentSkin.subtitle}</div>
                  <div className="text-[11px] font-bold text-amber-300/90 mt-1 flex items-center gap-1.5">
                    <span>✨ Trail Perk:</span>
                    <span className="text-white/90 capitalize">{currentSkin.particleShape} trail</span>
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full border border-white/40 shadow-sm"
                      style={{ backgroundColor: currentSkin.particleColor }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 mt-3 overflow-x-auto pb-1 scrollbar-none shrink-0">
              {(['All', 'Classic', 'Mythic', 'Sci-Fi', 'Element'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onPointerDown={() => {
                    setClosetTab(tab)
                    playClick()
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black shrink-0 transition active:scale-95 ${
                    closetTab === tab
                      ? 'bg-gradient-to-b from-amber-400 to-amber-500 text-slate-950 border-t border-amber-200 border-b-2 border-amber-700 shadow-md'
                      : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Flyer Cards Scrollable List */}
            <div className="mt-3 flex-1 overflow-y-auto pr-1 space-y-2 scrollbar-thin">
              {Object.values(SKINS)
                .filter((s) => closetTab === 'All' || s.category === closetTab)
                .map((s) => {
                  const isSelected = skinId === s.id
                  return (
                    <div
                      key={s.id}
                      onPointerDown={() => changeSkin(s.id)}
                      className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer active:scale-[0.98] ${
                        isSelected
                          ? 'border-amber-400 bg-amber-400/15 shadow-[0_0_18px_rgba(251,191,36,0.25)]'
                          : 'border-slate-800/90 bg-slate-800/40 hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Avatar */}
                        <div
                          className="h-12 w-12 rounded-2xl flex items-center justify-center border-2 border-white/20 shadow relative overflow-hidden shrink-0"
                          style={{ backgroundColor: s.body }}
                        >
                          {s.id === 'goldie' ? (
                            <img src="/assets/bird.png" alt="Goldie" className="w-9 h-7 object-contain" />
                          ) : (
                            <span className="text-2xl">{s.emoji}</span>
                          )}
                          <div
                            className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border border-white/70 shadow-sm"
                            style={{ backgroundColor: s.wing }}
                          />
                        </div>

                        {/* Text */}
                        <div className="min-w-0">
                          <div className="text-sm font-black text-white flex items-center gap-1.5 flex-wrap">
                            <span className="truncate">{s.name}</span>
                            <span
                              className={`text-[9px] rounded-md border px-1.5 py-0.2 font-bold ${getSkinCategoryStyle(
                                s.category
                              )}`}
                            >
                              {s.category}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 truncate">{s.subtitle}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                            <span>✨</span>
                            <span className="capitalize">{s.particleShape} sparks</span>
                          </div>
                        </div>
                      </div>

                      {/* Tactile 3D Action Button */}
                      {isSelected ? (
                        <div className="rounded-xl bg-emerald-500 border-t border-emerald-300 border-b-2 border-emerald-700 px-3 py-1.5 text-[10px] font-black text-slate-950 uppercase tracking-wider shadow shrink-0 flex items-center gap-1">
                          <span>✓</span> EQUIPPED
                        </div>
                      ) : (
                        <button
                          type="button"
                          onPointerDown={(e) => {
                            e.stopPropagation()
                            changeSkin(s.id)
                          }}
                          className="rounded-xl bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 border-t border-amber-200 border-b-2 border-amber-700 active:border-b-0 active:translate-y-0.5 px-3 py-1.5 text-[10px] font-black text-slate-950 uppercase tracking-wider shadow transition shrink-0"
                        >
                          EQUIP
                        </button>
                      )}
                    </div>
                  )
                })}
            </div>

            {/* Giant 3D Confirm Button */}
            <button
              type="button"
              onPointerDown={() => {
                setShowCloset(false)
                playClick()
              }}
              className="mt-3 w-full rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 py-3 text-sm font-black text-slate-950 uppercase tracking-wider shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] transition shrink-0 cursor-pointer"
            >
              CONFIRM FLYER ✓
            </button>
          </div>
        </div>
      )}

      {/* ---------------- THEMES MODAL ---------------- */}
      {showThemes && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/20 bg-slate-900/95 p-4 sm:p-6 shadow-2xl text-white flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2 tracking-wide">
                  <span>🎨</span> VISUAL WORLDS
                  <span className="text-[10px] font-black text-indigo-300 bg-indigo-400/20 border border-indigo-400/30 rounded-lg px-2 py-0.5">
                    {Object.keys(THEMES).length} REALMS
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-medium">Handcrafted cinematic skies & atmospheres</p>
              </div>
              <button
                type="button"
                onPointerDown={() => {
                  setShowThemes(false)
                  playClick()
                }}
                className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-slate-300 hover:text-white transition active:scale-90"
              >
                ✕
              </button>
            </div>

            {/* Hero Realm Showcase */}
            <div className="mt-3 rounded-2xl border border-indigo-400/40 p-3 shadow-inner relative overflow-hidden shrink-0 bg-slate-950">
              <img
                src={currentTheme.bgAsset}
                alt={currentTheme.name}
                className="absolute inset-0 w-full h-full object-cover opacity-45 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent pointer-events-none" />

              <div className="relative z-10 flex items-center gap-3.5">
                <div className="h-16 w-16 rounded-2xl overflow-hidden border-2 border-indigo-300/60 shadow-[0_0_20px_rgba(99,102,241,0.4)] shrink-0">
                  <img src={currentTheme.bgAsset} alt={currentTheme.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-base font-black text-white tracking-wide truncate">
                      {currentTheme.emoji} {currentTheme.name}
                    </span>
                    <span
                      className={`text-[9px] font-black uppercase tracking-wider rounded-md border px-2 py-0.5 ${getCategoryStyle(
                        currentTheme.category
                      )}`}
                    >
                      ★ {currentTheme.category}
                    </span>
                  </div>
                  <div className="text-xs text-slate-200 mt-0.5 line-clamp-1">{currentTheme.description}</div>
                  <div className="text-[11px] font-bold text-cyan-300 mt-1 flex items-center gap-1.5">
                    <span>✨ Atmosphere:</span>
                    <span className="text-white/90 capitalize">{currentTheme.envEffect || 'Clear sky'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 mt-3 overflow-x-auto pb-1 scrollbar-none shrink-0">
              {(['All', 'Day', 'Night', 'Fantasy', 'Nature'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onPointerDown={() => {
                    setThemeTab(tab)
                    playClick()
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black shrink-0 transition active:scale-95 ${
                    themeTab === tab
                      ? 'bg-gradient-to-b from-indigo-400 to-indigo-600 text-white border-t border-indigo-200 border-b-2 border-indigo-800 shadow-md'
                      : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Theme Cards List */}
            <div className="mt-3 flex-1 overflow-y-auto pr-1 space-y-2 scrollbar-thin">
              {(Object.keys(THEMES) as ThemeId[])
                .filter((t) => themeTab === 'All' || THEMES[t].category === themeTab)
                .map((t) => {
                  const themeItem = THEMES[t]
                  const isSelected = themeId === t
                  return (
                    <div
                      key={t}
                      onPointerDown={() => changeTheme(t)}
                      className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer active:scale-[0.98] ${
                        isSelected
                          ? 'border-indigo-400 bg-indigo-500/20 shadow-[0_0_18px_rgba(99,102,241,0.25)]'
                          : 'border-slate-800/90 bg-slate-800/40 hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Real HD background preview thumbnail */}
                        <div className="h-14 w-14 rounded-2xl overflow-hidden border-2 border-white/20 shadow-md shrink-0 relative">
                          <img
                            src={themeItem.bgAsset}
                            alt={themeItem.name}
                            className="w-full h-full object-cover"
                          />
                          <div
                            className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border border-white/80 shadow-sm"
                            style={{ backgroundColor: themeItem.pipeBody }}
                          />
                        </div>

                        {/* Info */}
                        <div className="min-w-0">
                          <div className="text-sm font-black text-white flex items-center gap-1.5 flex-wrap">
                            <span>{themeItem.emoji}</span>
                            <span className="truncate">{themeItem.name}</span>
                            <span
                              className={`text-[9px] rounded-md border px-1.5 py-0.2 font-bold ${getCategoryStyle(
                                themeItem.category
                              )}`}
                            >
                              {themeItem.category}
                            </span>
                          </div>
                          <div className="text-xs text-slate-300 truncate">{themeItem.description}</div>
                          {themeItem.envEffect && (
                            <div className="text-[10px] text-cyan-300 mt-0.5 flex items-center gap-1 font-bold">
                              <span>✨</span>
                              <span className="capitalize">{themeItem.envEffect} ambiance</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Tactile 3D Action Button */}
                      {isSelected ? (
                        <div className="rounded-xl bg-emerald-500 border-t border-emerald-300 border-b-2 border-emerald-700 px-3 py-1.5 text-[10px] font-black text-slate-950 uppercase tracking-wider shadow shrink-0 flex items-center gap-1">
                          <span>✓</span> ACTIVE
                        </div>
                      ) : (
                        <button
                          type="button"
                          onPointerDown={(e) => {
                            e.stopPropagation()
                            changeTheme(t)
                          }}
                          className="rounded-xl bg-gradient-to-b from-indigo-400 to-indigo-600 hover:from-indigo-300 hover:to-indigo-500 border-t border-indigo-200 border-b-2 border-indigo-800 active:border-b-0 active:translate-y-0.5 px-3 py-1.5 text-[10px] font-black text-white uppercase tracking-wider shadow transition shrink-0"
                        >
                          TRAVEL ➔
                        </button>
                      )}
                    </div>
                  )
                })}
            </div>

            {/* Giant 3D Apply Button */}
            <button
              type="button"
              onPointerDown={() => {
                setShowThemes(false)
                playClick()
              }}
              className="mt-3 w-full rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 py-3 text-sm font-black text-slate-950 uppercase tracking-wider shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] transition shrink-0 cursor-pointer"
            >
              APPLY REALM ✓
            </button>
          </div>
        </div>
      )}

      '''

content = content[:idx1] + new_closet_themes + content[idx2:]

# 2. Update Cockpit Deck (Flyer chip, theme chip, 3D start flying button, bottom dock)
deck_start_marker = '{/* Bottom Game Deck */}'
deck_end_marker = '{/* ---------------- PAUSE SCREEN ---------------- */}'

d_idx1 = content.find(deck_start_marker)
d_idx2 = content.find(deck_end_marker)
assert d_idx1 != -1 and d_idx2 != -1, 'Cockpit deck markers not found'

new_deck = '''{/* Bottom Game Deck */}
          <div className="flex flex-col items-center gap-2.5 pointer-events-auto w-full max-w-sm mx-auto">
            {/* Quick Switcher Chips: Flyer & Theme */}
            <div className="flex items-center gap-2 w-full">
              {/* Flyer Chip */}
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  setShowCloset(true)
                  playClick()
                }}
                className="flex-1 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-slate-900/90 hover:bg-slate-850 border border-white/25 border-b-2 border-b-slate-950/70 backdrop-blur-xl shadow-lg active:translate-y-0.5 active:border-b-0 transition text-left"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="h-8 w-8 rounded-xl flex items-center justify-center text-base border border-white/40 shadow-sm shrink-0 overflow-hidden"
                    style={{ backgroundColor: currentSkin.body }}
                  >
                    {currentSkin.id === 'goldie' ? (
                      <img src="/assets/bird.png" alt="Goldie" className="w-6 h-5 object-contain" />
                    ) : (
                      currentSkin.emoji
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] font-black uppercase tracking-wider text-amber-300">Flyer</div>
                    <div className="text-xs font-black text-white truncate">{currentSkin.name}</div>
                  </div>
                </div>
                <span className="text-xs text-white/60 font-bold shrink-0">▾</span>
              </button>

              {/* Theme Chip */}
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  setShowThemes(true)
                  playClick()
                }}
                className="flex-1 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-slate-900/90 hover:bg-slate-850 border border-white/25 border-b-2 border-b-slate-950/70 backdrop-blur-xl shadow-lg active:translate-y-0.5 active:border-b-0 transition text-left"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-8 w-8 rounded-xl border border-white/40 shadow-sm overflow-hidden shrink-0 relative">
                    <img src={currentTheme.bgAsset} alt={currentTheme.name} className="w-full h-full object-cover" />
                    <div
                      className="absolute bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full border border-white"
                      style={{ backgroundColor: currentTheme.pipeBody }}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] font-black uppercase tracking-wider text-indigo-300">World</div>
                    <div className="text-xs font-black text-white truncate">{currentTheme.name}</div>
                  </div>
                </div>
                <span className="text-xs text-white/60 font-bold shrink-0">▾</span>
              </button>
            </div>

            {/* 3-way Difficulty Selector Pill */}
            <div className="flex items-center justify-between w-full rounded-2xl bg-slate-900/90 border border-white/20 p-1 backdrop-blur-md shadow-lg">
              {(['relaxed', 'classic', 'hardcore'] as Difficulty[]).map((d) => {
                const isActive = difficulty === d
                return (
                  <button
                    key={d}
                    type="button"
                    onPointerDown={(e) => {
                      e.stopPropagation()
                      e.preventDefault()
                      changeDifficulty(d)
                    }}
                    className={`flex-1 py-1.5 rounded-xl text-xs capitalize transition-all ${
                      isActive
                        ? 'bg-gradient-to-b from-amber-400 to-amber-500 text-slate-950 font-black border-t border-amber-200 border-b-2 border-amber-700 shadow-md'
                        : 'text-slate-300 hover:text-white font-bold active:scale-95'
                    }`}
                  >
                    {d === 'relaxed' ? '😌' : d === 'classic' ? '🎮' : '💀'} {d}
                  </button>
                )
              })}
            </div>

            {/* Big 3D Tactile Play Button */}
            <div
              onPointerDown={(e) => {
                e.stopPropagation()
                e.preventDefault()
                startGame()
              }}
              className="shimmer-btn group flex cursor-pointer items-center justify-center gap-3 w-full rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 py-3.5 px-5 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 shadow-[0_8px_0_#b45309,0_18px_25px_rgba(245,158,11,0.5)] transition-all duration-100"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/20 text-slate-950 shadow-inner group-hover:scale-110 transition-transform">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </div>
              <div className="text-xl font-black text-slate-950 tracking-wider flex items-center gap-2 drop-shadow-sm">
                START FLYING
              </div>
            </div>

            {/* Bottom 4-Action Navigation Dock */}
            <div className="grid grid-cols-4 gap-1.5 w-full rounded-2xl bg-slate-900/90 border border-white/20 p-1.5 shadow-xl backdrop-blur-2xl">
              <Link
                href="/achievements"
                className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 px-1 hover:bg-white/10 border border-transparent hover:border-white/10 active:border-b-0 active:translate-y-0.5 transition text-white"
              >
                <span className="text-base">🏆</span>
                <span className="text-[10px] font-black text-white/90">Trophies</span>
              </Link>

              <Link
                href="/how-to-play"
                className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 px-1 hover:bg-white/10 border border-transparent hover:border-white/10 active:border-b-0 active:translate-y-0.5 transition text-white"
              >
                <span className="text-base">📖</span>
                <span className="text-[10px] font-black text-white/90">Guide</span>
              </Link>

              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  setShowStats(true)
                  playClick()
                }}
                className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 px-1 hover:bg-white/10 border border-transparent hover:border-white/10 active:border-b-0 active:translate-y-0.5 transition"
              >
                <span className="text-base">📊</span>
                <span className="text-[10px] font-black text-white/90">Stats</span>
              </button>

              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  setShowSettings(true)
                  playClick()
                }}
                className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 px-1 hover:bg-white/10 border border-transparent hover:border-white/10 active:border-b-0 active:translate-y-0.5 transition"
              >
                <span className="text-base">⚙️</span>
                <span className="text-[10px] font-black text-white/90">Config</span>
              </button>
            </div>
          </div>
        </div>
      )}

      '''

content = content[:d_idx1] + new_deck + content[d_idx2:]

# 3. Update Game Over Play Again button with 3D bevel
old_gameover_btn = 'className="shimmer-btn flex items-center justify-center gap-2.5 w-full rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 py-3.5 px-6 text-lg font-black text-slate-950 shadow-[0_8px_20px_-4px_rgba(245,158,11,0.6)] border-t-2 border-amber-200 transition active:scale-95 cursor-pointer"'
new_gameover_btn = 'className="shimmer-btn flex items-center justify-center gap-2.5 w-full rounded-2xl bg-gradient-to-b from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 py-3.5 px-6 text-lg font-black text-slate-950 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 shadow-[0_8px_0_#b45309,0_18px_25px_rgba(245,158,11,0.5)] transition cursor-pointer"'
content = content.replace(old_gameover_btn, new_gameover_btn)

# 4. Update Pause screen Resume button with 3D bevel
old_resume_btn = 'className="w-full rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 px-6 py-3.5 text-base font-black text-slate-950 shadow-lg active:scale-95 transition"'
new_resume_btn = 'className="w-full rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 border-t-2 border-amber-200 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 px-6 py-3.5 text-base font-black text-slate-950 shadow-[0_6px_0_#b45309,0_12px_20px_rgba(245,158,11,0.4)] transition"'
content = content.replace(old_resume_btn, new_resume_btn)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print('Successfully upgraded Flappy Bird UI!')
