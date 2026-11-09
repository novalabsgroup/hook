// Fonts for the Bushra Bakir identity (episode 1 of «مشروعك هو الجاي»).
import { loadFont as cormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as bodoni } from "@remotion/google-fonts/BodoniModa";
import { loadFont as italiana } from "@remotion/google-fonts/Italiana";
import { loadFont as cinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as marcellus } from "@remotion/google-fonts/Marcellus";
import { loadFont as playfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as jost } from "@remotion/google-fonts/Jost";
import { loadFont as amiri } from "@remotion/google-fonts/Amiri";
import { loadFont as messiri } from "@remotion/google-fonts/ElMessiri";
import { loadFont as aref } from "@remotion/google-fonts/ArefRuqaa";
import { loadFont as naskh } from "@remotion/google-fonts/NotoNaskhArabic";
import { loadFont as reemkufi } from "@remotion/google-fonts/ReemKufi";
import { loadFont as notokufi } from "@remotion/google-fonts/NotoKufiArabic";
import { loadFont as plexar } from "@remotion/google-fonts/IBMPlexSansArabic";

const L = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
const A = { subsets: ["arabic"] as "arabic"[] };

export const LAT = {
  cormorant: cormorant("normal", { weights: ["300", "400", "500", "600"], ...L }).fontFamily,
  bodoni: bodoni("normal", { weights: ["400", "500"], ...L }).fontFamily,
  italiana: italiana("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
  cinzel: cinzel("normal", { weights: ["400", "500"], ...L }).fontFamily,
  marcellus: marcellus("normal", { weights: ["400"], ...L }).fontFamily,
  playfair: playfair("normal", { weights: ["400", "500"], ...L }).fontFamily,
  jost: jost("normal", { weights: ["300", "400", "500"], ...L }).fontFamily,
};
export const AR = {
  amiri: amiri("normal", { weights: ["400", "700"], ...A }).fontFamily,
  messiri: messiri("normal", { weights: ["400", "500", "600"], ...A }).fontFamily,
  aref: aref("normal", { weights: ["400", "700"], ...A }).fontFamily,
  naskh: naskh("normal", { weights: ["400", "500", "600"], ...A }).fontFamily,
  reemkufi: reemkufi("normal", { weights: ["400", "500"], ...A }).fontFamily,
  notokufi: notokufi("normal", { weights: ["200", "300", "400"], ...A }).fontFamily,
  plex: plexar("normal", { weights: ["300", "400", "500"], ...A }).fontFamily,
};
