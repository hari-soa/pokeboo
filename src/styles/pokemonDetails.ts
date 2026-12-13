export const DIALOG =
  "m-auto h-[min(92dvh,40rem)] max-h-none w-[min(92vw,24rem)] max-w-none overflow-visible bg-transparent p-0 text-white [perspective:1200px] backdrop:bg-black/80 backdrop:backdrop-blur-sm";
export const FLIPPER = "card-flip relative h-full w-full [transform-style:preserve-3d]";
export const FACE =
  "absolute inset-0 overflow-hidden rounded-3xl border-4 border-red-600 bg-pokedex-card shadow-2xl [backface-visibility:hidden]";
export const FRONT_FACE = "flex flex-col items-center justify-center gap-4";
export const BACK_FACE = "flex flex-col [transform:rotateY(180deg)]";
export const TOP_BAR = "flex items-center justify-between gap-3 bg-red-600 px-4 py-3";
export const NUMBER = "font-mono text-xs font-semibold text-red-100";
export const NAME = "text-xl font-bold capitalize leading-tight";
export const GENUS = "text-xs text-red-100";
export const CLOSE_BUTTON =
  "rounded-full bg-black/25 px-3 py-1 text-sm font-semibold hover:bg-black/40";
export const CRY_BUTTON =
  "absolute right-2 top-2 z-10 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold hover:bg-black/60";
export const IMAGE_BUTTON =
  "absolute left-2 top-2 z-10 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold hover:bg-black/60";
export const SCREEN =
  "relative mx-4 mt-4 flex h-44 shrink-0 items-center justify-center rounded-2xl border-4 border-slate-700 bg-gradient-to-b from-sky-900 via-slate-900 to-emerald-900";
export const SPRITE_WRAP = "pokemon-float";
export const SPRITE = "h-36 w-36 object-contain";
export const PIXEL_SPRITE = "h-28 w-28 object-contain [image-rendering:pixelated]";
export const TYPES = "absolute bottom-2 left-2 flex gap-1";
export const TABS = "mx-4 mt-3 grid grid-cols-3 gap-2";
export const TAB = "rounded-lg bg-white/5 py-1.5 text-sm font-semibold text-pokedex-muted";
export const ACTIVE_TAB = "rounded-lg bg-red-600 py-1.5 text-sm font-semibold text-white";
export const PANEL = "min-h-0 flex-1 overflow-y-auto px-4 py-3 text-sm";
export const DESCRIPTION = "rounded-xl bg-black/30 p-3 leading-relaxed";
export const SECTION_TITLE = "mb-2 mt-4 text-xs font-bold uppercase tracking-wider text-red-400";
export const ROW = "flex justify-between border-b border-white/5 py-1.5";
export const CAPITALIZED = "capitalize";
export const MUTED = "text-pokedex-muted";
export const STAT_ROW = "grid grid-cols-[5.5rem_2.5rem_1fr] items-center gap-2 py-1.5";
export const STAT_NUMBER = "text-right font-mono font-semibold";
export const STAT_TRACK = "h-2 overflow-hidden rounded-full bg-white/10";
export const STAT_BAR = "h-full rounded-full bg-gradient-to-r from-red-600 to-amber-400";
