import type { CategoryArticle } from "@/types";

// Long-form style guides (2500+ words each) for the in-depth mehndi style pages.
// Each guide lives in its own file under ./articles/ (authored as a unique,
// human-written piece). This module aggregates them and exposes the lookup.

// ── Batch 1 (original 12) ──────────────────────────────────────────────────
import { article as engagement } from "./articles/engagement-mehndi-design";
import { article as peacock }    from "./articles/peacock-mehndi-design";
import { article as mandala }    from "./articles/mandala-mehndi-design";
import { article as dulhan }     from "./articles/dulhan-mehndi-design";
import { article as jewellery }  from "./articles/jewellery-mehndi-design";
import { article as halfHand }   from "./articles/half-hand-mehndi-design";
import { article as wrist }      from "./articles/wrist-mehndi-design";
import { article as rajasthani } from "./articles/rajasthani-mehndi-design";
import { article as moroccan }   from "./articles/moroccan-mehndi-design";
import { article as jaal }       from "./articles/jaal-mehndi-design";
import { article as khafif }     from "./articles/khafif-mehndi-design";
import { article as shaded }     from "./articles/shaded-mehndi-design";

// ── Batch 2 (available so far) ────────────────────────────────────────────
import { article as lotus }      from "./articles/lotus-mehndi-design";
import { article as rose }       from "./articles/rose-mehndi-design";
import { article as vine }       from "./articles/vine-mehndi-design";
import { article as dotwork }    from "./articles/dotwork-mehndi-design";
import { article as mughal }     from "./articles/mughal-mehndi-design";
import { article as sudani }     from "./articles/sudani-mehndi-design";
import { article as kundan }     from "./articles/kundan-mehndi-design";
import { article as indoArabic } from "./articles/indo-arabic-mehndi-design";
import { article as leg }        from "./articles/leg-mehndi-design";
import { article as shoulder }   from "./articles/shoulder-mehndi-design";
import { article as nail }       from "./articles/nail-mehndi-design";

// ── Batch 3 (highest-demand categories that lacked a guide) ───────────────
import { article as arabic }     from "./articles/arabic-mehndi-design";
import { article as bridal }     from "./articles/bridal-mehndi-design";
import { article as eid }        from "./articles/eid-mehndi-design";
import { article as floral }     from "./articles/floral-mehndi-design";
import { article as pakistani }  from "./articles/pakistani-mehndi-design";

// ── Batch 4 (remaining 37 categories, 2026-12-20) ──────────────────────────
import { article as finger } from "./articles/finger-mehndi-design";
import { article as feet } from "./articles/feet-mehndi-design";
import { article as minimal } from "./articles/minimal-mehndi-design";
import { article as kids } from "./articles/kids-mehndi-design";
import { article as backHand } from "./articles/back-hand-mehndi-design";
import { article as indian } from "./articles/indian-mehndi-design";
import { article as stylish } from "./articles/stylish-mehndi-design";
import { article as frontHand } from "./articles/front-hand-mehndi-design";
import { article as mehndiTattoo } from "./articles/mehndi-tattoo-design";
import { article as circle } from "./articles/circle-mehndi-design";
import { article as golTikki } from "./articles/gol-tikki-mehndi-design";
import { article as easy } from "./articles/easy-mehndi-design";
import { article as white } from "./articles/white-mehndi-design";
import { article as glitter } from "./articles/glitter-mehndi-design";
import { article as paisley } from "./articles/paisley-mehndi-design";
import { article as heart } from "./articles/heart-mehndi-design";
import { article as groom } from "./articles/groom-mehndi-design";
import { article as karwaChauth } from "./articles/karwa-chauth-mehndi-design";
import { article as teej } from "./articles/teej-mehndi-design";
import { article as palm } from "./articles/palm-mehndi-design";
import { article as heavy } from "./articles/heavy-mehndi-design";
import { article as fullHand } from "./articles/full-hand-mehndi-design";
import { article as godhBharai } from "./articles/godh-bharai-mehndi-design";
import { article as diwali } from "./articles/diwali-mehndi-design";
import { article as weddingGuest } from "./articles/wedding-guest-mehndi-design";
import { article as rakshaBandhan } from "./articles/raksha-bandhan-mehndi-design";
import { article as haldi } from "./articles/haldi-mehndi-design";
import { article as sangeet } from "./articles/sangeet-mehndi-design";
import { article as mehndiNight } from "./articles/mehndi-night-mehndi-design";
import { article as anniversary } from "./articles/anniversary-mehndi-design";
import { article as navratri } from "./articles/navratri-mehndi-design";
import { article as holi } from "./articles/holi-mehndi-design";
import { article as chandRaat } from "./articles/chand-raat-mehndi-design";
import { article as bhaiDooj } from "./articles/bhai-dooj-mehndi-design";
import { article as fullArm } from "./articles/full-arm-mehndi-design";
import { article as butterfly } from "./articles/butterfly-mehndi-design";
import { article as name } from "./articles/name-mehndi-design";

// ── Batch 5 (12 new categories, 2026-12-20) ───────────────────────────────
import { article as geometric } from "./articles/geometric-mehndi-design";
import { article as simple } from "./articles/simple-mehndi-design";
import { article as ankle } from "./articles/ankle-mehndi-design";
import { article as portrait } from "./articles/portrait-mehndi-design";
import { article as elephant } from "./articles/elephant-mehndi-design";
import { article as sunflower } from "./articles/sunflower-mehndi-design";
import { article as moon } from "./articles/moon-mehndi-design";
import { article as ramadan } from "./articles/ramadan-mehndi-design";
import { article as durgaPuja } from "./articles/durga-puja-mehndi-design";
import { article as ganeshChaturthi } from "./articles/ganesh-chaturthi-mehndi-design";
import { article as walima } from "./articles/walima-mehndi-design";
import { article as reception } from "./articles/reception-mehndi-design";

// ── Daily batch (6 new categories, 2026-12-20) ─────────────────────────────
import { article as christmas } from "./articles/christmas-mehndi-design";
import { article as newYear } from "./articles/new-year-mehndi-design";
import { article as birthday } from "./articles/birthday-mehndi-design";
import { article as punjabi } from "./articles/punjabi-mehndi-design";
import { article as bengali } from "./articles/bengali-mehndi-design";
import { article as southIndian } from "./articles/south-indian-mehndi-design";

// ── Daily batch (6 new categories, 2026-12-21) ─────────────────────────────
import { article as gujarati } from "./articles/gujarati-mehndi-design";
import { article as marwari } from "./articles/marwari-mehndi-design";
import { article as kashmiri } from "./articles/kashmiri-mehndi-design";
import { article as turkish } from "./articles/turkish-mehndi-design";
import { article as yemeni } from "./articles/yemeni-mehndi-design";
import { article as malaysian } from "./articles/malaysian-mehndi-design";

// ── Daily batch (6 new categories, 2026-12-21 second batch) ────────────────
import { article as hyderabadi } from "./articles/hyderabadi-mehndi-design";
import { article as assamese } from "./articles/assamese-mehndi-design";
import { article as odia } from "./articles/odia-mehndi-design";
import { article as nepali } from "./articles/nepali-mehndi-design";
import { article as indonesian } from "./articles/indonesian-mehndi-design";
import { article as egyptian } from "./articles/egyptian-mehndi-design";

// ── Daily batch (6 new categories, 2026-12-22) ─────────────────────────────
import { article as bangladeshi } from "./articles/bangladeshi-mehndi-design";
import { article as sriLankan } from "./articles/sri-lankan-mehndi-design";
import { article as maharashtrian } from "./articles/maharashtrian-mehndi-design";
import { article as tamil } from "./articles/tamil-mehndi-design";
import { article as afghan } from "./articles/afghan-mehndi-design";
import { article as iranian } from "./articles/iranian-mehndi-design";
import { article as aesthetic } from "./articles/aesthetic-mehndi-design";
import { article as girls } from "./articles/girls-mehndi-design";

// Sibling-style relationships used by the RelatedCategories module.
export const CATEGORY_RELATIONS: Record<string, string[]> = {
  // ── Core categories (added 2026-12-26 heavy SEO pass) ───────────────────
  "bridal-mehndi-design": ["dulhan-mehndi-design", "pakistani-mehndi-design", "indian-mehndi-design", "full-hand-mehndi-design", "heavy-mehndi-design", "mehndi-night-mehndi-design"],
  "arabic-mehndi-design": ["indo-arabic-mehndi-design", "half-hand-mehndi-design", "khafif-mehndi-design", "floral-mehndi-design", "back-hand-mehndi-design", "eid-mehndi-design"],
  "pakistani-mehndi-design": ["bridal-mehndi-design", "jaal-mehndi-design", "dulhan-mehndi-design", "punjabi-mehndi-design", "afghan-mehndi-design", "eid-mehndi-design"],
  "eid-mehndi-design": ["chand-raat-mehndi-design", "arabic-mehndi-design", "simple-mehndi-design", "girls-mehndi-design", "ramadan-mehndi-design", "floral-mehndi-design"],
  "finger-mehndi-design": ["nail-mehndi-design", "minimal-mehndi-design", "jewellery-mehndi-design", "wrist-mehndi-design", "easy-mehndi-design", "aesthetic-mehndi-design"],
  "feet-mehndi-design": ["ankle-mehndi-design", "leg-mehndi-design", "bridal-mehndi-design", "vine-mehndi-design", "arabic-mehndi-design", "jewellery-mehndi-design"],
  "minimal-mehndi-design": ["simple-mehndi-design", "aesthetic-mehndi-design", "finger-mehndi-design", "wrist-mehndi-design", "khafif-mehndi-design", "easy-mehndi-design"],
  "kids-mehndi-design": ["girls-mehndi-design", "easy-mehndi-design", "simple-mehndi-design", "birthday-mehndi-design", "eid-mehndi-design", "butterfly-mehndi-design"],
  "back-hand-mehndi-design": ["front-hand-mehndi-design", "arabic-mehndi-design", "half-hand-mehndi-design", "jaal-mehndi-design", "floral-mehndi-design", "full-hand-mehndi-design"],
  "indian-mehndi-design": ["rajasthani-mehndi-design", "bridal-mehndi-design", "indo-arabic-mehndi-design", "south-indian-mehndi-design", "peacock-mehndi-design", "dulhan-mehndi-design"],
  "stylish-mehndi-design": ["aesthetic-mehndi-design", "minimal-mehndi-design", "arabic-mehndi-design", "girls-mehndi-design", "finger-mehndi-design", "wedding-guest-mehndi-design"],
  "front-hand-mehndi-design": ["back-hand-mehndi-design", "palm-mehndi-design", "half-hand-mehndi-design", "arabic-mehndi-design", "mandala-mehndi-design", "full-hand-mehndi-design"],
  "mehndi-tattoo-design": ["moroccan-mehndi-design", "sudani-mehndi-design", "geometric-mehndi-design", "dotwork-mehndi-design", "shoulder-mehndi-design", "minimal-mehndi-design"],
  "floral-mehndi-design": ["rose-mehndi-design", "lotus-mehndi-design", "vine-mehndi-design", "arabic-mehndi-design", "sunflower-mehndi-design", "bridal-mehndi-design"],
  "circle-mehndi-design": ["mandala-mehndi-design", "gol-tikki-mehndi-design", "palm-mehndi-design", "dotwork-mehndi-design", "back-hand-mehndi-design", "geometric-mehndi-design"],
  "gol-tikki-mehndi-design": ["circle-mehndi-design", "mandala-mehndi-design", "palm-mehndi-design", "front-hand-mehndi-design", "bridal-mehndi-design"],
  "easy-mehndi-design": ["simple-mehndi-design", "girls-mehndi-design", "kids-mehndi-design", "finger-mehndi-design", "arabic-mehndi-design", "minimal-mehndi-design"],
  // ── Batch 1 ──────────────────────────────────────────────────────────────
  "engagement-mehndi-design": ["dulhan-mehndi-design", "bridal-mehndi-design", "minimal-mehndi-design", "jewellery-mehndi-design"],
  "peacock-mehndi-design":    ["bridal-mehndi-design", "rajasthani-mehndi-design", "mandala-mehndi-design", "indian-mehndi-design"],
  "mandala-mehndi-design":    ["circle-mehndi-design", "gol-tikki-mehndi-design", "back-hand-mehndi-design", "floral-mehndi-design"],
  "dulhan-mehndi-design":     ["bridal-mehndi-design", "pakistani-mehndi-design", "jaal-mehndi-design", "rajasthani-mehndi-design"],
  "jewellery-mehndi-design":  ["bridal-mehndi-design", "wrist-mehndi-design", "engagement-mehndi-design", "finger-mehndi-design"],
  "half-hand-mehndi-design":  ["arabic-mehndi-design", "khafif-mehndi-design", "floral-mehndi-design", "front-hand-mehndi-design"],
  "wrist-mehndi-design":      ["minimal-mehndi-design", "jewellery-mehndi-design", "finger-mehndi-design", "easy-mehndi-design"],
  "rajasthani-mehndi-design": ["indian-mehndi-design", "dulhan-mehndi-design", "peacock-mehndi-design", "bridal-mehndi-design"],
  "moroccan-mehndi-design":   ["minimal-mehndi-design", "feet-mehndi-design", "arabic-mehndi-design", "mehndi-tattoo-design"],
  "jaal-mehndi-design":       ["pakistani-mehndi-design", "dulhan-mehndi-design", "back-hand-mehndi-design", "bridal-mehndi-design"],
  "khafif-mehndi-design":     ["arabic-mehndi-design", "easy-mehndi-design", "minimal-mehndi-design", "half-hand-mehndi-design"],
  "shaded-mehndi-design":     ["arabic-mehndi-design", "floral-mehndi-design", "dulhan-mehndi-design", "stylish-mehndi-design"],
  // ── Batch 2 (available) ─────────────────────────────────────────────────
  "lotus-mehndi-design":        ["mandala-mehndi-design", "floral-mehndi-design", "dulhan-mehndi-design", "shaded-mehndi-design"],
  "rose-mehndi-design":         ["floral-mehndi-design", "arabic-mehndi-design", "engagement-mehndi-design", "wrist-mehndi-design"],
  "vine-mehndi-design":         ["floral-mehndi-design", "half-hand-mehndi-design", "arabic-mehndi-design", "feet-mehndi-design"],
  "dotwork-mehndi-design":      ["mandala-mehndi-design", "shaded-mehndi-design", "minimal-mehndi-design", "moroccan-mehndi-design"],
  "mughal-mehndi-design":       ["rajasthani-mehndi-design", "bridal-mehndi-design", "dulhan-mehndi-design", "jaal-mehndi-design"],
  "sudani-mehndi-design":       ["moroccan-mehndi-design", "arabic-mehndi-design", "minimal-mehndi-design", "feet-mehndi-design"],
  // ── Batch 2 (coming soon — articles being written) ──────────────────────
  "indo-arabic-mehndi-design":  ["arabic-mehndi-design", "indian-mehndi-design", "pakistani-mehndi-design", "half-hand-mehndi-design"],
  "leg-mehndi-design":          ["feet-mehndi-design", "arabic-mehndi-design", "bridal-mehndi-design", "floral-mehndi-design"],
  "shoulder-mehndi-design":     ["wrist-mehndi-design", "arabic-mehndi-design", "minimal-mehndi-design", "floral-mehndi-design"],
  "nail-mehndi-design":         ["finger-mehndi-design", "easy-mehndi-design", "wrist-mehndi-design", "minimal-mehndi-design"],
  "white-mehndi-design":        ["arabic-mehndi-design", "bridal-mehndi-design", "floral-mehndi-design", "minimal-mehndi-design"],
  "glitter-mehndi-design":      ["bridal-mehndi-design", "arabic-mehndi-design", "engagement-mehndi-design", "dulhan-mehndi-design"],
  "kundan-mehndi-design":       ["jewellery-mehndi-design", "bridal-mehndi-design", "dulhan-mehndi-design", "rajasthani-mehndi-design"],
  "paisley-mehndi-design":      ["floral-mehndi-design", "rajasthani-mehndi-design", "indian-mehndi-design", "jaal-mehndi-design"],
  "heart-mehndi-design":        ["easy-mehndi-design", "engagement-mehndi-design", "wrist-mehndi-design", "finger-mehndi-design"],
  "groom-mehndi-design":        ["dulhan-mehndi-design", "bridal-mehndi-design", "engagement-mehndi-design", "indian-mehndi-design"],
  "karwa-chauth-mehndi-design": ["bridal-mehndi-design", "floral-mehndi-design", "engagement-mehndi-design", "dulhan-mehndi-design"],
  "teej-mehndi-design":         ["floral-mehndi-design", "rajasthani-mehndi-design", "bridal-mehndi-design", "indian-mehndi-design"],
  "palm-mehndi-design":         ["arabic-mehndi-design", "bridal-mehndi-design", "floral-mehndi-design", "mandala-mehndi-design"],
  "heavy-mehndi-design":        ["bridal-mehndi-design", "dulhan-mehndi-design", "jaal-mehndi-design", "mughal-mehndi-design"],
  "full-hand-mehndi-design":    ["bridal-mehndi-design", "dulhan-mehndi-design", "jaal-mehndi-design", "arabic-mehndi-design"],
  "godh-bharai-mehndi-design":  ["bridal-mehndi-design", "floral-mehndi-design", "engagement-mehndi-design", "dulhan-mehndi-design"],
  "diwali-mehndi-design":       ["floral-mehndi-design", "arabic-mehndi-design", "easy-mehndi-design", "minimal-mehndi-design"],
  "wedding-guest-mehndi-design":["arabic-mehndi-design", "easy-mehndi-design", "floral-mehndi-design", "half-hand-mehndi-design"],
  // ── Batch 3 ─────────────────────────────────────────────────────────────
  "raksha-bandhan-mehndi-design": ["eid-mehndi-design", "teej-mehndi-design", "karwa-chauth-mehndi-design", "bhai-dooj-mehndi-design"],
  "haldi-mehndi-design":          ["wedding-guest-mehndi-design", "bridal-mehndi-design", "sangeet-mehndi-design", "mehndi-night-mehndi-design"],
  "sangeet-mehndi-design":        ["wedding-guest-mehndi-design", "mehndi-night-mehndi-design", "haldi-mehndi-design", "engagement-mehndi-design"],
  "mehndi-night-mehndi-design":   ["bridal-mehndi-design", "dulhan-mehndi-design", "sangeet-mehndi-design", "haldi-mehndi-design"],
  "anniversary-mehndi-design":    ["engagement-mehndi-design", "heart-mehndi-design", "bridal-mehndi-design", "rose-mehndi-design"],
  "navratri-mehndi-design":       ["diwali-mehndi-design", "teej-mehndi-design", "karwa-chauth-mehndi-design", "floral-mehndi-design"],
  "holi-mehndi-design":           ["diwali-mehndi-design", "eid-mehndi-design", "floral-mehndi-design", "easy-mehndi-design"],
  "chand-raat-mehndi-design":     ["eid-mehndi-design", "karwa-chauth-mehndi-design", "arabic-mehndi-design", "floral-mehndi-design"],
  "bhai-dooj-mehndi-design":      ["raksha-bandhan-mehndi-design", "teej-mehndi-design", "diwali-mehndi-design", "floral-mehndi-design"],
  "full-arm-mehndi-design":       ["shoulder-mehndi-design", "full-hand-mehndi-design", "bridal-mehndi-design", "dulhan-mehndi-design"],
  "butterfly-mehndi-design":      ["floral-mehndi-design", "peacock-mehndi-design", "minimal-mehndi-design", "vine-mehndi-design"],
  "name-mehndi-design":           ["engagement-mehndi-design", "dulhan-mehndi-design", "bridal-mehndi-design", "heart-mehndi-design"],
  "geometric-mehndi-design": ["dotwork-mehndi-design", "mandala-mehndi-design", "moroccan-mehndi-design", "minimal-mehndi-design"],
  "simple-mehndi-design": ["easy-mehndi-design", "minimal-mehndi-design", "finger-mehndi-design", "arabic-mehndi-design"],
  "ankle-mehndi-design": ["feet-mehndi-design", "leg-mehndi-design", "jewellery-mehndi-design", "vine-mehndi-design"],
  "portrait-mehndi-design": ["bridal-mehndi-design", "dulhan-mehndi-design", "name-mehndi-design", "rajasthani-mehndi-design"],
  "elephant-mehndi-design": ["bridal-mehndi-design", "peacock-mehndi-design", "lotus-mehndi-design", "rajasthani-mehndi-design"],
  "sunflower-mehndi-design": ["floral-mehndi-design", "haldi-mehndi-design", "rose-mehndi-design", "lotus-mehndi-design"],
  "moon-mehndi-design": ["chand-raat-mehndi-design", "eid-mehndi-design", "karwa-chauth-mehndi-design", "ramadan-mehndi-design"],
  "ramadan-mehndi-design": ["eid-mehndi-design", "chand-raat-mehndi-design", "moon-mehndi-design", "simple-mehndi-design"],
  "durga-puja-mehndi-design": ["diwali-mehndi-design", "navratri-mehndi-design", "lotus-mehndi-design", "floral-mehndi-design"],
  "ganesh-chaturthi-mehndi-design": ["diwali-mehndi-design", "elephant-mehndi-design", "lotus-mehndi-design", "floral-mehndi-design"],
  "walima-mehndi-design": ["reception-mehndi-design", "bridal-mehndi-design", "engagement-mehndi-design", "dulhan-mehndi-design"],
  "reception-mehndi-design": ["walima-mehndi-design", "sangeet-mehndi-design", "wedding-guest-mehndi-design", "bridal-mehndi-design"],
  "christmas-mehndi-design": ["new-year-mehndi-design", "glitter-mehndi-design", "stylish-mehndi-design", "kids-mehndi-design"],
  "new-year-mehndi-design": ["christmas-mehndi-design", "glitter-mehndi-design", "stylish-mehndi-design", "wedding-guest-mehndi-design"],
  "birthday-mehndi-design": ["name-mehndi-design", "kids-mehndi-design", "stylish-mehndi-design", "glitter-mehndi-design"],
  "punjabi-mehndi-design": ["bridal-mehndi-design", "dulhan-mehndi-design", "pakistani-mehndi-design", "mehndi-night-mehndi-design"],
  "bengali-mehndi-design": ["durga-puja-mehndi-design", "lotus-mehndi-design", "haldi-mehndi-design", "south-indian-mehndi-design"],
  "south-indian-mehndi-design": ["indian-mehndi-design", "lotus-mehndi-design", "haldi-mehndi-design", "bengali-mehndi-design"],
  "gujarati-mehndi-design": ["navratri-mehndi-design", "peacock-mehndi-design", "rajasthani-mehndi-design", "bridal-mehndi-design"],
  "marwari-mehndi-design": ["rajasthani-mehndi-design", "dulhan-mehndi-design", "portrait-mehndi-design", "jaal-mehndi-design"],
  "kashmiri-mehndi-design": ["paisley-mehndi-design", "arabic-mehndi-design", "eid-mehndi-design", "floral-mehndi-design"],
  "turkish-mehndi-design": ["arabic-mehndi-design", "floral-mehndi-design", "eid-mehndi-design", "vine-mehndi-design"],
  "yemeni-mehndi-design": ["arabic-mehndi-design", "geometric-mehndi-design", "sudani-mehndi-design", "dotwork-mehndi-design"],
  "malaysian-mehndi-design": ["vine-mehndi-design", "finger-mehndi-design", "eid-mehndi-design", "bridal-mehndi-design"],
  "hyderabadi-mehndi-design": ["bridal-mehndi-design", "walima-mehndi-design", "arabic-mehndi-design", "jaal-mehndi-design"],
  "assamese-mehndi-design": ["floral-mehndi-design", "bridal-mehndi-design", "vine-mehndi-design", "bengali-mehndi-design"],
  "odia-mehndi-design": ["lotus-mehndi-design", "bengali-mehndi-design", "bridal-mehndi-design", "south-indian-mehndi-design"],
  "nepali-mehndi-design": ["teej-mehndi-design", "bridal-mehndi-design", "floral-mehndi-design", "simple-mehndi-design"],
  "indonesian-mehndi-design": ["malaysian-mehndi-design", "bridal-mehndi-design", "vine-mehndi-design", "eid-mehndi-design"],
  "egyptian-mehndi-design": ["arabic-mehndi-design", "bridal-mehndi-design", "geometric-mehndi-design", "eid-mehndi-design"],
  "bangladeshi-mehndi-design": ["bengali-mehndi-design", "haldi-mehndi-design", "eid-mehndi-design", "bridal-mehndi-design"],
  "sri-lankan-mehndi-design": ["south-indian-mehndi-design", "tamil-mehndi-design", "lotus-mehndi-design", "eid-mehndi-design"],
  "maharashtrian-mehndi-design": ["haldi-mehndi-design", "ganesh-chaturthi-mehndi-design", "paisley-mehndi-design", "bridal-mehndi-design"],
  "tamil-mehndi-design": ["south-indian-mehndi-design", "sri-lankan-mehndi-design", "lotus-mehndi-design", "bridal-mehndi-design"],
  "afghan-mehndi-design": ["pakistani-mehndi-design", "bridal-mehndi-design", "eid-mehndi-design", "geometric-mehndi-design"],
  "iranian-mehndi-design": ["arabic-mehndi-design", "paisley-mehndi-design", "bridal-mehndi-design", "turkish-mehndi-design"],
  "aesthetic-mehndi-design": ["minimal-mehndi-design", "simple-mehndi-design", "finger-mehndi-design", "arabic-mehndi-design"],
  "girls-mehndi-design": ["simple-mehndi-design", "easy-mehndi-design", "eid-mehndi-design", "kids-mehndi-design"],
};

const ALL: CategoryArticle[] = [
  // Batch 1
  engagement, peacock, mandala, dulhan, jewellery, halfHand,
  wrist, rajasthani, moroccan, jaal, khafif, shaded,
  // Batch 2 (available)
  lotus, rose, vine, dotwork, mughal, sudani, kundan,
  indoArabic, leg, shoulder, nail,
  // Batch 3
  arabic, bridal, eid, floral, pakistani,
  // Batch 4
  finger, feet, minimal, kids, backHand, indian, stylish, frontHand,
  mehndiTattoo, circle, golTikki, easy, white, glitter, paisley, heart,
  groom, karwaChauth, teej, palm, heavy, fullHand, godhBharai, diwali,
  weddingGuest, rakshaBandhan, haldi, sangeet, mehndiNight, anniversary,
  navratri, holi, chandRaat, bhaiDooj, fullArm, butterfly, name,
  // Batch 5
  geometric, simple, ankle, portrait, elephant, sunflower, moon, ramadan, durgaPuja, ganeshChaturthi, walima, reception,
  // Daily batch 2026-12-20
  christmas, newYear, birthday, punjabi, bengali, southIndian,
  // Daily batch 2026-12-21
  gujarati, marwari, kashmiri, turkish, yemeni, malaysian,
  // Daily batch 2026-12-21 (second batch)
  hyderabadi, assamese, odia, nepali, indonesian, egyptian,
  // Daily batch 2026-12-22
  bangladeshi, sriLankan, maharashtrian, tamil, afghan, iranian,
  aesthetic, girls,
];

export const categoryArticles: Record<string, CategoryArticle> = Object.fromEntries(
  ALL.map((a) => [a.slug, a]),
);

export function getCategoryArticle(slug: string): CategoryArticle | undefined {
  return categoryArticles[slug];
}
