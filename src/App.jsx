import { useState, useMemo, useEffect } from "react";
import parablesData from "./data/parables.json";

const FAVORITES_KEY = "youth-parables-favorite-ids";
const THEME_KEY = "youth-parables-theme";

const CATEGORY_COLORS = {
  1: "from-amber-400 to-orange-400",
  2: "from-emerald-400 to-teal-400",
  3: "from-sky-400 to-blue-400",
  4: "from-rose-400 to-pink-400",
  5: "from-violet-400 to-purple-400",
  6: "from-lime-400 to-emerald-400",
  7: "from-orange-400 to-red-400",
  8: "from-cyan-400 to-indigo-400",
};

const CATEGORY_BADGES_LIGHT = {
  1: "bg-amber-50 text-amber-700 border-amber-200",
  2: "bg-emerald-50 text-emerald-700 border-emerald-200",
  3: "bg-sky-50 text-sky-700 border-sky-200",
  4: "bg-rose-50 text-rose-700 border-rose-200",
  5: "bg-violet-50 text-violet-700 border-violet-200",
  6: "bg-lime-50 text-lime-700 border-lime-200",
  7: "bg-orange-50 text-orange-700 border-orange-200",
  8: "bg-cyan-50 text-cyan-700 border-cyan-200",
};

const CATEGORY_BADGES_DARK = {
  1: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  2: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  3: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  4: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  5: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  6: "bg-lime-500/15 text-lime-300 border-lime-500/30",
  7: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  8: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
};

const GOSPELS = ["All", "Matthew", "Mark", "Luke"];

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedGospel, setSelectedGospel] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [activeParable, setActiveParable] = useState(null);

  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved) return saved === "dark";
      return (
        window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false
      );
    } catch {
      return false;
    }
  });

  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch {
      // ignore storage errors
    }
  }, [favoriteIds]);

  // Prevent background scrolling when modal is open on mobile
  useEffect(() => {
    document.body.style.overflow = activeParable ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeParable]);

  const categories = useMemo(() => {
    const map = new Map();
    parablesData.forEach((p) => {
      if (!map.has(p.categoryId)) {
        map.set(p.categoryId, {
          id: p.categoryId,
          romanNumeral: p.romanNumeral,
          name: p.category,
        });
      }
    });
    return Array.from(map.values());
  }, []);

  const filteredParables = useMemo(() => {
    const q = search.trim().toLowerCase();
    return parablesData.filter((p) => {
      const matchesFav = !showFavoritesOnly || favoriteIds.includes(p.id);
      const matchesGospel =
        selectedGospel === "All" || p.gospel === selectedGospel;
      const matchesCat =
        selectedCategory === "All" || p.categoryId === Number(selectedCategory);
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.reference.toLowerCase().includes(q) ||
        p.mainPoint.toLowerCase().includes(q) ||
        p.takeaway.toLowerCase().includes(q);
      return matchesFav && matchesGospel && matchesCat && matchesSearch;
    });
  }, [
    search,
    selectedGospel,
    selectedCategory,
    showFavoritesOnly,
    favoriteIds,
  ]);

  const toggleFavorite = (id, e) => {
    if (e) e.stopPropagation();
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const pickRandom = () => {
    const pool = filteredParables.length > 0 ? filteredParables : parablesData;
    const random = pool[Math.floor(Math.random() * pool.length)];
    setActiveParable(random);
  };

  const getBibleUrl = (ref) =>
    `https://www.biblegateway.com/passage/?search=${encodeURIComponent(
      ref
    )}&version=ESV`;

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isDark
          ? "bg-zinc-950 text-zinc-100 selection:bg-indigo-500/40 selection:text-white"
          : "bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900"
      }`}
    >
      {/* Top Header */}
      <header
        className={`sticky top-0 z-20 border-b backdrop-blur-md transition-colors duration-200 ${
          isDark
            ? "border-zinc-800/80 bg-zinc-950/85"
            : "border-slate-200/80 bg-white/90"
        }`}
      >
        <div className="mx-auto max-w-4xl px-4 py-3.5 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1
                className={`text-xl font-black tracking-tight sm:text-2xl ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                The 42 Parables Study
              </h1>
              <p
                className={`text-xs font-medium ${
                  isDark ? "text-zinc-400" : "text-slate-500"
                }`}
              >
                All 42 parables of Jesus, at a glance
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={
                  isDark ? "Switch to light mode" : "Switch to dark mode"
                }
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition active:scale-95 ${
                  isDark
                    ? "border-zinc-700 bg-zinc-900 text-amber-300 hover:bg-zinc-800"
                    : "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {isDark ? (
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                  </svg>
                )}
              </button>

              <button
                onClick={pickRandom}
                className={`flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white shadow-md transition active:scale-95 ${
                  isDark
                    ? "bg-indigo-500 shadow-indigo-500/20 hover:bg-indigo-400"
                    : "bg-indigo-600 shadow-indigo-600/20 hover:bg-indigo-500"
                }`}
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Random
              </button>
            </div>
          </div>

          {/* Search & Gospel / Favorites Pills */}
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <svg
                className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                  isDark ? "text-zinc-500" : "text-slate-400"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, verse, or topic..."
                className={`w-full rounded-xl border py-2.5 pl-10 pr-3 text-base outline-none transition sm:text-sm ${
                  isDark
                    ? "border-zinc-800 bg-zinc-900 text-white placeholder-zinc-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    : "border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                }`}
              />
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:pb-0">
              <button
                onClick={() => setShowFavoritesOnly((prev) => !prev)}
                className={`flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition active:scale-95 ${
                  showFavoritesOnly
                    ? "bg-rose-500 text-white shadow-sm"
                    : isDark
                    ? "bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                }`}
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill={showFavoritesOnly ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                Saved{favoriteIds.length > 0 ? ` (${favoriteIds.length})` : ""}
              </button>

              {GOSPELS.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGospel(g)}
                  className={`min-h-[38px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition active:scale-95 ${
                    selectedGospel === g
                      ? isDark
                        ? "bg-zinc-100 text-zinc-950 shadow-sm"
                        : "bg-slate-900 text-white shadow-sm"
                      : isDark
                      ? "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Category Horizontal Scroll */}
          <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`min-h-[32px] shrink-0 rounded-full border px-3.5 py-1 text-xs font-semibold transition active:scale-95 ${
                selectedCategory === "All"
                  ? isDark
                    ? "border-indigo-400 bg-indigo-500/20 text-indigo-200"
                    : "border-indigo-600 bg-indigo-50 text-indigo-700"
                  : isDark
                  ? "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(String(cat.id))}
                className={`min-h-[32px] shrink-0 rounded-full border px-3.5 py-1 text-xs font-semibold transition active:scale-95 ${
                  selectedCategory === String(cat.id)
                    ? isDark
                      ? "border-indigo-400 bg-indigo-500/20 text-indigo-200"
                      : "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : isDark
                    ? "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                {cat.romanNumeral}. {cat.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Card Grid */}
      <main className="mx-auto max-w-4xl px-4 py-5 sm:py-6">
        {filteredParables.length === 0 ? (
          <div
            className={`rounded-2xl border p-10 text-center shadow-sm ${
              isDark
                ? "border-zinc-800 bg-zinc-900/50"
                : "border-slate-200 bg-white"
            }`}
          >
            <p
              className={`text-sm font-semibold ${
                isDark ? "text-zinc-300" : "text-slate-700"
              }`}
            >
              {showFavoritesOnly && favoriteIds.length === 0
                ? "No favorites saved yet. Tap the heart on any parable to save it here."
                : "No parables match that filter."}
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedGospel("All");
                setSelectedCategory("All");
                setShowFavoritesOnly(false);
              }}
              className={`mt-3 rounded-full px-4 py-2 text-xs font-bold ${
                isDark
                  ? "bg-zinc-800 text-white hover:bg-zinc-700"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-3.5 sm:grid-cols-2">
            {filteredParables.map((p) => {
              const isFav = favoriteIds.includes(p.id);
              const badgeClasses = isDark
                ? CATEGORY_BADGES_DARK[p.categoryId]
                : CATEGORY_BADGES_LIGHT[p.categoryId];

              return (
                <article
                  key={p.id}
                  onClick={() => setActiveParable(p)}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-4 shadow-sm transition active:scale-[0.985] ${
                    isDark
                      ? "border-zinc-800 bg-zinc-900 hover:border-zinc-700 hover:bg-zinc-900/90"
                      : "border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-md"
                  }`}
                >
                  {/* Top Accent Strip */}
                  <div
                    className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${
                      CATEGORY_COLORS[p.categoryId]
                    }`}
                  />

                  <div className="flex items-start justify-between gap-2 pt-1.5">
                    <div className="min-w-0">
                      <span
                        className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide ${badgeClasses}`}
                      >
                        #{p.id} · {p.reference}
                      </span>
                      <h2
                        className={`mt-2 text-base font-extrabold leading-snug transition ${
                          isDark
                            ? "text-white group-hover:text-indigo-300"
                            : "text-slate-900 group-hover:text-indigo-600"
                        }`}
                      >
                        {p.title}
                      </h2>
                    </div>

                    <button
                      onClick={(e) => toggleFavorite(p.id, e)}
                      aria-label={
                        isFav ? "Remove from favorites" : "Add to favorites"
                      }
                      className={`-mr-1 -mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                        isFav
                          ? isDark
                            ? "text-rose-400 hover:bg-rose-500/15"
                            : "text-rose-500 hover:bg-rose-50"
                          : isDark
                          ? "text-zinc-600 hover:bg-zinc-800 hover:text-rose-400"
                          : "text-slate-300 hover:bg-slate-100 hover:text-rose-400"
                      }`}
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill={isFav ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </button>
                  </div>

                  <p
                    className={`mt-2 line-clamp-2 text-sm leading-relaxed ${
                      isDark ? "text-zinc-400" : "text-slate-600"
                    }`}
                  >
                    {p.mainPoint}
                  </p>

                  <div
                    className={`mt-3 flex items-center justify-between text-[11px] font-medium ${
                      isDark ? "text-zinc-500" : "text-slate-500"
                    }`}
                  >
                    <span className="truncate pr-2">
                      {p.romanNumeral}. {p.category}
                    </span>
                    <span
                      className={`shrink-0 font-bold ${
                        isDark ? "text-indigo-400" : "text-indigo-600"
                      }`}
                    >
                      Open →
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Attribution Footer */}
        {/* Attribution & Contact Footer */}
        <footer
          className={`mt-10 border-t py-6 text-center text-xs ${
            isDark
              ? "border-zinc-800/80 text-zinc-500"
              : "border-slate-200 text-slate-500"
          }`}
        >
          <p>
            Based on{" "}
            <span
              className={
                isDark
                  ? "font-medium text-zinc-400"
                  : "font-medium text-slate-700"
              }
            >
              Parables at a Glance
            </span>{" "}
            by{" "}
            <a
              href="https://peacewithgodbible.com"
              target="_blank"
              rel="noreferrer"
              className={`font-semibold underline underline-offset-2 ${
                isDark
                  ? "text-indigo-400 hover:text-indigo-300"
                  : "text-indigo-600 hover:text-indigo-500"
              }`}
            >
              Peace with God
            </a>
            . Read each passage in your own Bible.
          </p>

          <p className="mt-2">
            Questions or feedback?{" "}
            <a
              href="mailto:info@parablesapp.com"
              className={`font-semibold underline underline-offset-2 ${
                isDark
                  ? "text-indigo-400 hover:text-indigo-300"
                  : "text-indigo-600 hover:text-indigo-500"
              }`}
            >
              info@parablesapp.com
            </a>
          </p>
        </footer>
      </main>

      {/* Detail Modal / Mobile Bottom Sheet */}
      {activeParable && (
        <div
          onClick={() => setActiveParable(null)}
          className={`fixed inset-0 z-50 flex items-end justify-center p-0 backdrop-blur-xs sm:items-center sm:p-4 ${
            isDark ? "bg-black/70" : "bg-slate-900/40"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border shadow-2xl sm:rounded-3xl ${
              isDark
                ? "border-zinc-800 bg-zinc-900"
                : "border-slate-200 bg-white"
            }`}
          >
            <div
              className={`sticky top-0 z-10 h-2 w-full bg-gradient-to-r ${
                CATEGORY_COLORS[activeParable.categoryId]
              }`}
            />

            <div className="p-5 pb-8 sm:p-6">
              {/* Mobile drag handle indicator */}
              <div
                className={`mx-auto mb-4 h-1 w-10 rounded-full sm:hidden ${
                  isDark ? "bg-zinc-700" : "bg-slate-200"
                }`}
              />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isDark ? "text-indigo-400" : "text-indigo-600"
                    }`}
                  >
                    {activeParable.romanNumeral}. {activeParable.category}
                  </span>
                  <h2
                    className={`mt-1 text-2xl font-black tracking-tight ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {activeParable.title}
                  </h2>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      isDark ? "text-zinc-400" : "text-slate-500"
                    }`}
                  >
                    Parable #{activeParable.id} · {activeParable.reference}
                  </p>
                </div>

                <button
                  onClick={() => setActiveParable(null)}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                    isDark
                      ? "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white"
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                  aria-label="Close"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="mt-5 space-y-3.5">
                <div
                  className={`rounded-2xl border p-4 ${
                    isDark
                      ? "border-zinc-800/80 bg-zinc-950/70"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isDark ? "text-zinc-500" : "text-slate-500"
                    }`}
                  >
                    Main Point
                  </p>
                  <p
                    className={`mt-1.5 text-base leading-relaxed ${
                      isDark ? "text-zinc-100" : "text-slate-800"
                    }`}
                  >
                    {activeParable.mainPoint}
                  </p>
                </div>

                <div
                  className={`rounded-2xl border p-4 ${
                    isDark
                      ? "border-indigo-500/30 bg-indigo-500/10"
                      : "border-indigo-200 bg-indigo-50"
                  }`}
                >
                  <p
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isDark ? "text-indigo-300" : "text-indigo-600"
                    }`}
                  >
                    Take It With You
                  </p>
                  <p
                    className={`mt-1.5 text-base font-bold leading-relaxed ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {activeParable.takeaway}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={getBibleUrl(activeParable.reference)}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition active:scale-[0.98] ${
                    isDark
                      ? "bg-white text-zinc-950 hover:bg-zinc-200"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  Read {activeParable.reference}
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 3h7m0 0v7m0-7L10 14"
                    />
                  </svg>
                </a>

                <button
                  onClick={() => toggleFavorite(activeParable.id)}
                  className={`flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition active:scale-[0.98] ${
                    favoriteIds.includes(activeParable.id)
                      ? isDark
                        ? "border-rose-500/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                        : "border-rose-300 bg-rose-50 text-rose-600 hover:bg-rose-100"
                      : isDark
                      ? "border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700"
                      : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill={
                      favoriteIds.includes(activeParable.id)
                        ? "currentColor"
                        : "none"
                    }
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  {favoriteIds.includes(activeParable.id)
                    ? "Saved"
                    : "Save Favorite"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
