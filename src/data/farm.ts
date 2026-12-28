/** The same farm painting in each season. Every season has the same set of pictures, cut in the same places. */
export type Season = "blossom" | "mango" | "monsoon" | "harvest"

/** One entry a month, from January. March and April wait for a painting of their own. */
const SEASON_BY_MONTH: Season[] = [
  "blossom", "blossom", "blossom", "blossom", "mango", "mango",
  "monsoon", "monsoon", "monsoon", "harvest", "harvest", "blossom",
]

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000

/** The season in Hyderabad now. Read on the server each time a page is rebuilt. */
export const currentSeason = (now = Date.now()) => SEASON_BY_MONTH[new Date(now + IST_OFFSET_MS).getUTCMonth()]

/** Each close-up shows one farmhand. The words stay true in every season. */
const SCENE_ALT = {
  weigh: "Brass farmhands carrying a full basket and weighing grain beside a row of marigolds",
  plant: "One brass farmhand bent over its work in the paddy field",
  call: "A brass farmhand calling out through a horn under the mango tree",
  pick: "A brass farmhand on a ladder, reaching up into the mango tree",
  sunrise: "Palms, a small house and low hills under a wide sky",
}

export type SceneName = keyof typeof SCENE_ALT

export const farmImage = (name: SceneName | "farm" | "field" | "sky") => `/images/farm/${currentSeason()}/${name}.webp`

export const farmScene = (name: SceneName) => ({ src: farmImage(name), alt: SCENE_ALT[name] })
