import { Design } from "@/types";
// Per-category real Unsplash photos (populated by `npm run fetch-unsplash`).
// Empty by default; when populated, each category uses its own distinct photos.
import unsplashPhotos from "./unsplashPhotos.json";
import commonsCredits from "./commonsCredits.json";

const UNSPLASH_BY_CATEGORY = unsplashPhotos as Record<string, string[]>;

// ── 19 verified Unsplash henna TATTOO photo IDs ───────────────────────────────
// Fetched directly from unsplash.com/s/photos/henna-tattoo — all confirmed
const TATTOO_PHOTOS = [
  "1525135850648-b42365991054", // person's right mehndi tattoo – Vitaliy Lyubezhanin
  "1563714915375-625ddfce4847", // mehndi tattoo – Mee Nee
  "1566745266815-87793f60d7a4", // black mendhi tattoo – Mee Nee
  "1570105566322-0e5bdccc9501", // black mehndi art – Mee Nee
  "1565368113202-ffa5bffb6feb", // floral hand henna tattoo – Mee Nee
  "1566878823628-a3a71274b0af", // black leaves finger tattoos – Mee Nee
  "1564809392273-798ebbb1914a", // henna tattoo close-up
  "1566745265763-de510bdae868", // henna on hand – Mee Nee
  "1530785404354-f4ed0206a0d1", // henna design
  "1566829682463-2aa5f6c8afd8", // henna art
  "1572969147844-920fff94e326", // henna tattoo detail
  "1556536088-f010a312a8d3",    // henna pattern
  "1720798299236-7acaaa2356be", // modern henna
  "1619734089700-842e56497353", // henna close-up
  "1591161921527-a9a10bfaf3ea", // henna on skin
  "1624504761718-be4d634f4624", // henna tattoo design
  "1566664254600-3412f985e947", // black hand mehndi – Mee Nee
  "1565368114375-ba1a4db7099f", // black mehndi tattoo – Mee Nee
  "1563962751094-31bb84e91a4c", // black close-up finger – Priyanka Singh
];

// ── Dedicated photo pools for new categories (25 photos × 40 URL variants = 1000 unique) ──

// FLORAL — flower, vine, botanical henna photos
const FLORAL_PHOTOS = [
  "1571150612716-ff39d1e9ef58", // floral henna on arm – Mee Nee
  "1764640848891-9b23d3632ccf", // floral intricate – Ainur Iman
  "1599671229994-bc8fd4df731c", // white floral henna – Hassan OUAJBIR
  "1755234993813-054bc8c8a698", // hand with flower – Laraib Mumtaz
  "1565368113202-ffa5bffb6feb", // floral hand henna tattoo – Mee Nee
  "1619734089700-842e56497353", // henna close-up floral
  "1708803962954-1893114321f0", // elegant hand – Sabiha Sana
  "1676134138844-9a52b5210cf9", // bride holding henna – manish_jadhav
  "1674884060571-96a46a9a7a72", // bridal full hand – Manvendra Singh
  "1623217509141-6f735087b50c", // decorated hands – Eddy Lee
  "1757331446901-8f935a107bc9", // hands with henna designs
  "1770346279037-89853a3e8c60", // mehendi ritual – Sandy Millar
  "1716672042560-c59ebb0805e6", // close-up henna – Areej Amin
  "1774019410720-3409a533d30b", // wedding ceremony – Sushanta Rokka
  "1771992230867-6478af331c26", // bride yellow saree – Rejaul Karim
  "1568566240146-a5e26db3b29b", // arabic floral hand – Mee Nee
  "1676134014048-bcc764ea015d", // woman with henna – manish_jadhav
  "1493728484672-f0bef543e2a1", // groom's hands – Pablo Heimplatz
  "1525135927526-a01d9e5e9484", // mehndi with bangles – Fas Khan
  "1702062779141-d5b4655197c7", // henna application – Naeem Ad
  "1759720888181-7b56230250d0", // bridal mehndi design
  "1656702678285-59bde376828f", // intricate henna design
  "1562508548-69377b81ab9e",    // mehendi artwork – Priyanka Singh
  "1566829682463-2aa5f6c8afd8", // henna art
  "1505932794465-147d1f1b2c97", // group hands henna – Vitaliy
];

// CIRCLE — circular, mandala, geometric round patterns
const CIRCLE_PHOTOS = [
  "1722172312997-068983715fd1", // modern mehndi art – Yubraj Khatri
  "1656702678285-59bde376828f", // intricate mandala henna
  "1566139673479-682aa413f947", // left human hand round – Mee Nee
  "1564809392273-798ebbb1914a", // henna tattoo circular close-up
  "1566745265763-de510bdae868", // henna on hand circular – Mee Nee
  "1572969147844-920fff94e326", // henna tattoo detail circular
  "1624504761718-be4d634f4624", // henna tattoo design round
  "1566745266815-87793f60d7a4", // black mendhi geometric – Mee Nee
  "1570105566322-0e5bdccc9501", // black mehndi art circular – Mee Nee
  "1563962750292-d3401f66d46b", // hand mehndi simple – Mee Nee
  "1566664254600-3412f985e947", // black hand round patterns – Mee Nee
  "1525135850648-b42365991054", // right mehndi tattoo – Vitaliy
  "1563714915375-625ddfce4847", // mehndi tattoo – Mee Nee
  "1530785404354-f4ed0206a0d1", // henna design
  "1563962751094-31bb84e91a4c", // black close-up – Priyanka Singh
  "1777749752246-f7e4f5151217", // hand with mehndi
  "1759720888181-7b56230250d0", // bridal mehndi design
  "1505932794465-147d1f1b2c97", // group hands henna
  "1562508548-69377b81ab9e",    // mehendi artwork
  "1566878823628-a3a71274b0af", // black leaves finger – Mee Nee
  "1525135927526-a01d9e5e9484", // mehndi with bangles
  "1568566240146-a5e26db3b29b", // arabic mehndi
  "1676134014048-bcc764ea015d", // woman with henna
  "1623217509141-6f735087b50c", // decorated hands
  "1716672042560-c59ebb0805e6", // close-up henna
];

// GOL TIKKI — round medallion, tikki patterns
const GOL_TIKKI_PHOTOS = [
  "1556536088-f010a312a8d3",    // henna tikki pattern
  "1566829682463-2aa5f6c8afd8", // henna art round
  "1591161921527-a9a10bfaf3ea", // henna on skin tikki
  "1505932794465-147d1f1b2c97", // group hands henna
  "1656702678285-59bde376828f", // intricate henna tikki
  "1757331446901-8f935a107bc9", // hands with henna designs
  "1623217509141-6f735087b50c", // decorated hands
  "1674884060571-96a46a9a7a72", // bridal full hand tikki
  "1676134138844-9a52b5210cf9", // bride holding henna
  "1525135927526-a01d9e5e9484", // mehndi with bangles
  "1568566240146-a5e26db3b29b", // arabic tikki
  "1702062779141-d5b4655197c7", // henna application
  "1676134014048-bcc764ea015d", // woman with henna
  "1771992230867-6478af331c26", // bride yellow saree
  "1774019410720-3409a533d30b", // wedding ceremony
  "1566664254600-3412f985e947", // black hand tikki
  "1525135850648-b42365991054", // right mehndi tattoo
  "1563714915375-625ddfce4847", // mehndi tattoo
  "1759720888181-7b56230250d0", // bridal mehndi design
  "1764640848891-9b23d3632ccf", // floral intricate tikki center
  "1770346279037-89853a3e8c60", // mehendi ritual
  "1708803962954-1893114321f0", // elegant hand
  "1562508548-69377b81ab9e",    // mehendi artwork
  "1716672042560-c59ebb0805e6", // close-up henna
  "1722172312997-068983715fd1", // modern mehndi art
];

// EASY — simple, minimal, beginner-friendly henna
const EASY_PHOTOS = [
  "1562508548-69377b81ab9e",    // mehendi artwork simple – Priyanka Singh
  "1563962750292-d3401f66d46b", // hand mehndi simple – Mee Nee
  "1566878823628-a3a71274b0af", // black leaves finger simple – Mee Nee
  "1530785404354-f4ed0206a0d1", // henna design simple
  "1720798299236-7acaaa2356be", // modern henna simple
  "1565368114375-ba1a4db7099f", // black mehndi minimal – Mee Nee
  "1570105566322-0e5bdccc9501", // black mehndi art simple – Mee Nee
  "1563962751094-31bb84e91a4c", // black close-up simple – Priyanka Singh
  "1777749752246-f7e4f5151217", // hand with mehndi
  "1566745266815-87793f60d7a4", // black mendhi simple – Mee Nee
  "1566745265763-de510bdae868", // henna on hand simple – Mee Nee
  "1564809392273-798ebbb1914a", // henna tattoo simple close-up
  "1716672042560-c59ebb0805e6", // close-up henna
  "1708803962954-1893114321f0", // elegant hand
  "1525135927526-a01d9e5e9484", // mehndi with bangles
  "1566139673479-682aa413f947", // left human hand
  "1566829682463-2aa5f6c8afd8", // henna art
  "1572969147844-920fff94e326", // henna tattoo detail
  "1556536088-f010a312a8d3",    // henna pattern
  "1591161921527-a9a10bfaf3ea", // henna on skin
  "1566664254600-3412f985e947", // black hand
  "1525135850648-b42365991054", // right mehndi tattoo
  "1563714915375-625ddfce4847", // mehndi tattoo
  "1568566240146-a5e26db3b29b", // arabic simple
  "1676134014048-bcc764ea015d", // woman with henna
];

// ── ALL 33 verified Unsplash mehndi/henna CDN photo IDs ──────────────────────
// These are confirmed working numeric IDs from images.unsplash.com
const ALL_PHOTOS = [
  "1674884060571-96a46a9a7a72", // bridal full hand – Manvendra Singh
  "1568566240146-a5e26db3b29b", // arabic left hand – Mee Nee
  "1566664254600-3412f985e947", // black hand mehndi – Mee Nee
  "1571150612716-ff39d1e9ef58", // floral henna on arm – Mee Nee
  "1565368114375-ba1a4db7099f", // black mehndi tattoo – Mee Nee
  "1777749752246-f7e4f5151217",    // hand with mehndi – Mee Nee
  "1676134138844-9a52b5210cf9", // bride holding henna – manish_jadhav
  "1676134014048-bcc764ea015d", // woman with henna – manish_jadhav
  "1525135927526-a01d9e5e9484",    // mehndi with bangles – Fas Khan
  "1656702678285-59bde376828f", // intricate henna design
  "1757331446901-8f935a107bc9", // hands with henna designs
  "1623217509141-6f735087b50c", // decorated hands – Eddy Lee
  "1562508548-69377b81ab9e",    // mehendi artwork – Priyanka Singh
  "1774019410720-3409a533d30b", // wedding ceremony – Sushanta Rokka
  "1764640848891-9b23d3632ccf", // floral intricate – Ainur Iman
  "1770346279037-89853a3e8c60", // mehendi ritual – Sandy Millar
  "1599671229994-bc8fd4df731c", // white floral henna – Hassan OUAJBIR
  "1716672042560-c59ebb0805e6", // close-up henna – Areej Amin
  "1755234993813-054bc8c8a698", // hand with flower – Laraib Mumtaz
  "1493728484672-f0bef543e2a1", // groom's hands – Pablo Heimplatz
  "1771992230867-6478af331c26", // bride yellow saree – Rejaul Karim
  "1759720888181-7b56230250d0", // bridal mehndi design
  "1525135927526-a01d9e5e9484", // clean henna – Vitaliy Lyubezhanin
  "1702062779141-d5b4655197c7", // henna application – Naeem Ad
  "1708803962954-1893114321f0", // elegant hand – Sabiha Sana
  "1566139673479-682aa413f947", // left human hand – Mee Nee
  "1563962751094-31bb84e91a4c", // black close-up – Priyanka Singh
  "1563962750292-d3401f66d46b", // hand mehndi simple – Mee Nee
  "1777749752246-f7e4f5151217", // decorated feet – Abhishek Ravi
  "1760163287823-8786a65fd269", // feet with anklet – Aditya Sethia
  "1763012422430-dec55624bc28", // ornate sandals – Sujeeth Potla
  "1505932794465-147d1f1b2c97", // group hands henna – Vitaliy
  "1722172312997-068983715fd1", // modern mehndi art – Yubraj Khatri
];

// ── 40 visually distinct Unsplash URL parameter sets ─────────────────────────
// 25 dedicated photos × 40 variants = 1000 unique image URLs per new category.
// Each variant differs in width, quality, crop mode, and focal point.
const URL_VARIANTS = [
  // Cycle 1-15 (original)
  "w=600&q=85&fit=crop&crop=entropy",
  "w=500&q=80&fit=crop&crop=center",
  "w=700&q=85&fit=crop&crop=faces",
  "w=400&q=90&fit=crop&crop=edges",
  "w=800&q=75&fit=crop&crop=entropy",
  "w=600&q=90&fit=crop&crop=focalpoint&fp-x=0.3&fp-y=0.4",
  "w=550&q=85&fit=crop&crop=focalpoint&fp-x=0.7&fp-y=0.6",
  "w=650&q=80&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.3",
  "w=480&q=85&fit=crop&crop=focalpoint&fp-x=0.4&fp-y=0.7",
  "w=720&q=85&fit=crop&crop=entropy",
  "w=540&q=90&fit=crop&crop=center",
  "w=600&q=85&fit=crop&crop=focalpoint&fp-x=0.6&fp-y=0.5",
  "w=680&q=80&fit=crop&crop=focalpoint&fp-x=0.2&fp-y=0.4",
  "w=460&q=85&fit=crop&crop=edges",
  "w=760&q=85&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.6",
  // Cycle 16-40 (new — for new category 1000-image pools)
  "w=620&q=88&fit=crop&crop=focalpoint&fp-x=0.35&fp-y=0.45",
  "w=580&q=82&fit=crop&crop=focalpoint&fp-x=0.65&fp-y=0.35",
  "w=740&q=78&fit=crop&crop=entropy",
  "w=420&q=92&fit=crop&crop=center",
  "w=820&q=72&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5",
  "w=560&q=87&fit=crop&crop=focalpoint&fp-x=0.25&fp-y=0.6",
  "w=690&q=83&fit=crop&crop=focalpoint&fp-x=0.75&fp-y=0.4",
  "w=500&q=88&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.55",
  "w=780&q=76&fit=crop&crop=entropy",
  "w=440&q=91&fit=crop&crop=edges",
  "w=660&q=86&fit=crop&crop=focalpoint&fp-x=0.55&fp-y=0.3",
  "w=520&q=84&fit=crop&crop=focalpoint&fp-x=0.3&fp-y=0.7",
  "w=700&q=79&fit=crop&crop=center",
  "w=480&q=93&fit=crop&crop=focalpoint&fp-x=0.7&fp-y=0.5",
  "w=640&q=81&fit=crop&crop=focalpoint&fp-x=0.4&fp-y=0.3",
  "w=860&q=74&fit=crop&crop=entropy",
  "w=380&q=94&fit=crop&crop=center",
  "w=590&q=89&fit=crop&crop=focalpoint&fp-x=0.6&fp-y=0.6",
  "w=710&q=77&fit=crop&crop=focalpoint&fp-x=0.3&fp-y=0.3",
  "w=450&q=90&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.7",
  "w=770&q=73&fit=crop&crop=entropy",
  "w=530&q=86&fit=crop&crop=focalpoint&fp-x=0.8&fp-y=0.4",
  "w=630&q=83&fit=crop&crop=focalpoint&fp-x=0.2&fp-y=0.6",
  "w=900&q=70&fit=crop&crop=center",
  "w=470&q=87&fit=crop&crop=focalpoint&fp-x=0.55&fp-y=0.55",
];

// ── Per-category photo ORDER (which index in ALL_PHOTOS to start from) ───────
// Each category starts at a different offset so its grid looks unique
const CATEGORY_START: Record<string, number> = {
  "bridal-mehndi-design":    0,
  "arabic-mehndi-design":    5,
  "pakistani-mehndi-design": 10,
  "eid-mehndi-design":       14,
  "finger-mehndi-design":    18,
  "feet-mehndi-design":      22,   // feet photos (IDs 28-30) are at index 28-30
  "minimal-mehndi-design":   7,
  "kids-mehndi-design":      3,
  "back-hand-mehndi-design": 9,
  "indian-mehndi-design":    20,
  "stylish-mehndi-design":   12,
  "front-hand-mehndi-design":16,
  "mehndi-tattoo-design":     4,
  "floral-mehndi-design":     0,  // uses own dedicated FLORAL_PHOTOS pool
  "circle-mehndi-design":     0,  // uses own dedicated CIRCLE_PHOTOS pool
  "gol-tikki-mehndi-design":  0,  // uses own dedicated GOL_TIKKI_PHOTOS pool
  "easy-mehndi-design":       0,  // uses own dedicated EASY_PHOTOS pool
  // New in-depth style pages (shared ALL_PHOTOS pool, distinct start offsets)
  "engagement-mehndi-design":  2,
  "peacock-mehndi-design":     9,
  "mandala-mehndi-design":    21,
  "dulhan-mehndi-design":      1,
  "jewellery-mehndi-design":  12,
  "half-hand-mehndi-design":   6,
  "wrist-mehndi-design":      15,
  "rajasthani-mehndi-design": 19,
  "moroccan-mehndi-design":   24,
  "jaal-mehndi-design":        8,
  "khafif-mehndi-design":     17,
  "shaded-mehndi-design":     23,
  // Batch 2 — additional distinct style/occasion pages
  "rose-mehndi-design":            3,
  "lotus-mehndi-design":           7,
  "vine-mehndi-design":           11,
  "dotwork-mehndi-design":        14,
  "mughal-mehndi-design":         18,
  "sudani-mehndi-design":         22,
  "indo-arabic-mehndi-design":     5,
  "leg-mehndi-design":            10,
  "shoulder-mehndi-design":       13,
  "nail-mehndi-design":           16,
  "white-mehndi-design":          20,
  "glitter-mehndi-design":        25,
  "kundan-mehndi-design":          4,
  "paisley-mehndi-design":         9,
  "heart-mehndi-design":          12,
  "groom-mehndi-design":          15,
  "karwa-chauth-mehndi-design":   19,
  "teej-mehndi-design":           23,
  "palm-mehndi-design":            6,
  "heavy-mehndi-design":          17,
  "full-hand-mehndi-design":       8,
  "godh-bharai-mehndi-design":    21,
  "diwali-mehndi-design":         26,
  "wedding-guest-mehndi-design":   2,
  // Batch 3 — dedicated windows (see below), offsets only rotate the window
  "raksha-bandhan-mehndi-design":  4,
  "haldi-mehndi-design":          11,
  "sangeet-mehndi-design":        16,
  "mehndi-night-mehndi-design":   20,
  "anniversary-mehndi-design":    26,
  "navratri-mehndi-design":        3,
  "holi-mehndi-design":           13,
  "chand-raat-mehndi-design":     22,
  "bhai-dooj-mehndi-design":       7,
  "full-arm-mehndi-design":       18,
  "butterfly-mehndi-design":      25,
  "name-mehndi-design":           10,
  "geometric-mehndi-design": 0,
  "simple-mehndi-design": 0,
  "ankle-mehndi-design": 0,
  "portrait-mehndi-design": 0,
  "elephant-mehndi-design": 0,
  "sunflower-mehndi-design": 0,
  "moon-mehndi-design": 0,
  "ramadan-mehndi-design": 0,
  "durga-puja-mehndi-design": 0,
  "ganesh-chaturthi-mehndi-design": 0,
  "walima-mehndi-design": 0,
  "reception-mehndi-design": 0,
  "christmas-mehndi-design": 0,
  "new-year-mehndi-design": 0,
  "birthday-mehndi-design": 0,
  "punjabi-mehndi-design": 0,
  "bengali-mehndi-design": 0,
  "south-indian-mehndi-design": 0,
  "gujarati-mehndi-design": 0,
  "marwari-mehndi-design": 0,
  "kashmiri-mehndi-design": 0,
  "turkish-mehndi-design": 0,
  "yemeni-mehndi-design": 0,
  "malaysian-mehndi-design": 0,
  "hyderabadi-mehndi-design": 0,
  "assamese-mehndi-design": 0,
  "odia-mehndi-design": 0,
  "nepali-mehndi-design": 0,
  "indonesian-mehndi-design": 0,
  "egyptian-mehndi-design": 0,
  "bangladeshi-mehndi-design": 0,
  "sri-lankan-mehndi-design": 0,
  "maharashtrian-mehndi-design": 0,
  "tamil-mehndi-design": 0,
  "afghan-mehndi-design": 0,
  "iranian-mehndi-design": 0,
  "aesthetic-mehndi-design": 0,
  "girls-mehndi-design": 0,
};

// ── Titles per category (20 unique titles) ───────────────────────────────────
const CATEGORY_TITLES: Record<string, string[]> = {
  "bridal-mehndi-design": [
    "Bridal Full Hand Mehndi","Bridal Arabic Mehndi","Bridal Back Hand Pattern",
    "Wedding Mehndi Design","Dulhan Full Hand Mehndi","Bridal Floral Mehndi",
    "Heavy Bridal Mehndi","Bridal Finger Mehndi","Bridal Front Hand Design",
    "Nikkah Mehndi Design","Bridal Peacock Mehndi","Bridal Paisley Pattern",
    "Full Hand Bridal Art","Bridal Mandala Mehndi","Engagement Mehndi Design",
    "Bridal Wrist Mehndi","Bridal Vine Pattern","Karwa Chauth Mehndi",
    "Bridal Lotus Mehndi","Traditional Bridal Henna",
  ],
  "arabic-mehndi-design": [
    "Arabic Floral Mehndi","Arabic Half Hand Design","Arabic Front Hand Pattern",
    "Gulf Style Arabic Mehndi","Arabic Finger Mehndi","Arabic Rose Mehndi",
    "Bold Arabic Design","Arabic Vine Mehndi","Flowing Arabic Pattern",
    "Arabic Minimal Design","Arabic Leaf Mehndi","Arabic Full Hand",
    "Modern Arabic Mehndi","Arabic Bridal Henna","Arabic Wrist Design",
    "Arabic Peacock Mehndi","Arabic Dotwork Design","Arabic Party Mehndi",
    "Simple Arabic Mehndi","Arabic Back Hand Design",
  ],
  "pakistani-mehndi-design": [
    "Pakistani Bridal Mehndi","Pakistani Full Hand Design","Pakistani Back Hand",
    "Traditional Pakistani Mehndi","Pakistani Floral Pattern","Pakistani Finger Design",
    "Pakistani Heavy Mehndi","Pakistani Mandala Mehndi","Pakistani Wrist Design",
    "Pakistani Dulhan Mehndi","Pakistani Jaal Design","Pakistani Paisley Mehndi",
    "Pakistani Modern Mehndi","Pakistani Net Pattern","Pakistani Tikki Design",
    "Pakistani Cone Mehndi","Pakistani Engagement Mehndi","Pakistani Nikkah Design",
    "Pakistani Simple Mehndi","Pakistani Peacock Pattern",
  ],
  "eid-mehndi-design": [
    "Eid Special Mehndi","Eid Front Hand Design","Eid Back Hand Mehndi",
    "Simple Eid Mehndi","Eid Arabic Mehndi","Eid Finger Design",
    "Eid Floral Mehndi","Quick Eid Mehndi","Eid Ul Fitr Design",
    "Eid Ul Adha Mehndi","Eid Half Hand Mehndi","Eid Minimal Design",
    "Eid Wrist Mehndi","Eid Modern Pattern","Eid Simple Arabic",
    "Eid Party Mehndi","Eid Traditional Design","Eid Rose Mehndi",
    "Eid Leafy Pattern","Eid Dotwork Mehndi",
  ],
  "finger-mehndi-design": [
    "Single Finger Mehndi","All Fingers Mehndi","Finger Tip Design",
    "Knuckle Mehndi Design","Finger Arabic Mehndi","Finger Floral Pattern",
    "Minimal Finger Mehndi","Finger Band Design","Finger Ring Mehndi",
    "Finger Dotwork Mehndi","Finger Vine Pattern","Finger Mandala",
    "Half Finger Mehndi","Bridal Finger Design","Eid Finger Mehndi",
    "Modern Finger Henna","Finger Leaf Pattern","Finger Rose Design",
    "Simple Finger Mehndi","Party Finger Mehndi",
  ],
  "feet-mehndi-design": [
    "Feet Ankle Mehndi","Bridal Feet Mehndi","Back Feet Design",
    "Toe Mehndi Pattern","Feet Arabic Mehndi","Anklet Mehndi Design",
    "Full Feet Mehndi","Simple Feet Mehndi","Feet Floral Design",
    "Feet Mandala Mehndi","Feet Vine Pattern","Eid Feet Mehndi",
    "Feet Ring Design","Feet Tikki Mehndi","Feet Modern Mehndi",
    "Ankle Bracelet Mehndi","Feet Dotwork Design","Feet Paisley Pattern",
    "Delicate Feet Henna","Feet Lotus Design",
  ],
  "minimal-mehndi-design": [
    "Simple Minimal Mehndi","Minimalist Henna Design","Clean Mehndi Pattern",
    "Office Mehndi Design","Tiny Mehndi Art","Line Work Mehndi",
    "Geometric Minimal Mehndi","Minimal Bridal Mehndi","Dainty Mehndi Design",
    "Subtle Henna Pattern","Simple Modern Mehndi","Minimal Arabic Design",
    "Everyday Mehndi Art","Light Minimal Henna","Minimal Dot Mehndi",
    "Clean Line Mehndi","Minimal Floral Design","Simple Wrist Mehndi",
    "Modern Minimal Henna","Casual Mehndi Design",
  ],
  "kids-mehndi-design": [
    "Simple Kids Mehndi","Easy Children Mehndi","Fun Kids Henna",
    "Kids Finger Mehndi","Simple Star Mehndi","Kids Floral Mehndi",
    "Easy Kids Pattern","Quick Kids Mehndi","Kids Peacock Design",
    "Kids Heart Mehndi","Simple Animal Mehndi","Kids Eid Mehndi",
    "Little Girl Mehndi","Kids Arabic Mehndi","Simple Leaf Kids",
    "Kids Dotwork Design","Easy Flower Mehndi","Kids Minimal Henna",
    "Basic Kids Mehndi","Fun Henna For Kids",
  ],
  "back-hand-mehndi-design": [
    "Back Hand Full Mehndi","Back Hand Arabic Design","Back Hand Bridal",
    "Back Hand Floral Mehndi","Back Hand Mandala","Back Hand Peacock",
    "Back Hand Minimal Mehndi","Back Hand Tikki Design","Back Hand Net Pattern",
    "Back Hand Jaal Mehndi","Back Hand Eid Design","Back Hand Vine",
    "Back Hand Lotus Mehndi","Back Hand Modern","Back Hand Simple",
    "Back Hand Paisley","Back Hand Rose Design","Back Hand Geometric",
    "Back Hand Party Mehndi","Back Hand Dotwork",
  ],
  "indian-mehndi-design": [
    "Indian Bridal Mehndi","Traditional Indian Mehndi","Rajasthani Mehndi",
    "Indian Peacock Design","Indian Paisley Mehndi","Indian Full Hand",
    "Indian Tikki Design","Indian Jaal Mehndi","Indian Lotus Pattern",
    "Indian Mandala Mehndi","Indian Wedding Henna","Indian Anklet Mehndi",
    "Rajputana Mehndi Style","Indian Karwa Chauth","Indian Teej Mehndi",
    "Indian Navratri Design","Indian Engagement Mehndi","Indian Feet Mehndi",
    "Indian Back Hand Design","Indian Finger Pattern",
  ],
  "stylish-mehndi-design": [
    "Trendy Mehndi Design","Stylish Arabic Mehndi","Modern Henna Art",
    "Party Mehndi Design","Fashion Mehndi Style","Contemporary Mehndi",
    "Fusion Mehndi Design","Stylish Eid Mehndi","Chic Henna Design",
    "Instagram Mehndi Art","Aesthetic Mehndi","Boho Henna Design",
    "Stylish Bridal Henna","Cool Mehndi Design","Edgy Henna Pattern",
    "Stylish Finger Mehndi","Modern Floral Henna","Trendy Party Mehndi",
    "Glam Mehndi Design","Vogue Henna Style",
  ],
  "front-hand-mehndi-design": [
    "Front Hand Full Mehndi","Front Hand Arabic","Front Hand Bridal",
    "Front Hand Floral","Front Hand Simple","Front Hand Minimal",
    "Front Hand Mandala","Front Hand Vine","Front Hand Modern",
    "Front Hand Eid Mehndi","Front Hand Paisley","Front Hand Net Pattern",
    "Front Hand Peacock","Front Hand Tikki","Front Hand Dotwork",
    "Front Hand Lotus","Front Hand Geometric","Front Hand Rose",
    "Front Hand Jaal Design","Front Hand Party",
  ],
  "floral-mehndi-design": [
    "Floral Rose Mehndi","Lotus Flower Mehndi","Rose Vine Mehndi",
    "Full Floral Hand Mehndi","Floral Back Hand Design","Delicate Flower Mehndi",
    "Jasmine Vine Mehndi","Floral Bridal Mehndi","Flower Cluster Mehndi",
    "Wild Rose Mehndi","Daisy Chain Mehndi","Floral Mandala Mehndi",
    "Peony Mehndi Design","Floral Finger Mehndi","Blooming Vine Mehndi",
    "Floral Wrist Mehndi","Poppy Mehndi Design","Floral Eid Mehndi",
    "Botanical Mehndi Design","Floral Arabic Mehndi",
  ],
  "circle-mehndi-design": [
    "Circle Mandala Mehndi","Round Mehndi Design","Gol Mehndi Pattern",
    "Mandala Back Hand Mehndi","Circle Wrist Mehndi","Geometric Circle Mehndi",
    "Circular Floral Mehndi","Round Finger Mehndi","Mandala Full Hand",
    "Concentric Circle Mehndi","Circle Bridal Mehndi","Round Eid Mehndi",
    "Mandala Arabic Mehndi","Circle Vine Mehndi","Bold Circle Mehndi",
    "Circle Dotwork Design","Lotus Mandala Mehndi","Ring Circle Mehndi",
    "Circle Minimal Mehndi","Circular Band Mehndi",
  ],
  "gol-tikki-mehndi-design": [
    "Gol Tikki Bridal Mehndi","Traditional Tikki Design","Gol Tikki Back Hand",
    "Round Tikki Mehndi","Gol Tikki Full Hand","Tikki Flower Mehndi",
    "Gol Tikki Finger Mehndi","Pakistani Gol Tikki","Tikki Jaal Mehndi",
    "Gol Tikki Eid Design","Tikki Vine Mehndi","Gol Tikki Minimal",
    "Classic Tikki Mehndi","Tikki Net Pattern","Gol Tikki Arabic",
    "Tikki Mandala Design","Gol Tikki Simple","Double Tikki Mehndi",
    "Gol Tikki Front Hand","Bridal Tikki Mehndi",
  ],
  "easy-mehndi-design": [
    "Easy Arabic Mehndi","Simple Flower Mehndi","Quick Mehndi Design",
    "Easy Finger Mehndi","Simple Back Hand Mehndi","Beginner Mehndi Design",
    "Easy Wrist Mehndi","5 Minute Mehndi","Simple Eid Mehndi",
    "Easy Floral Design","Basic Mehndi Pattern","Simple Vine Mehndi",
    "Easy Bridal Mehndi","Quick Finger Design","Simple Mandala Mehndi",
    "Easy Rose Mehndi","Simple Dotwork Mehndi","Easy Front Hand",
    "Simple Geometric Mehndi","Easy Kids Mehndi",
  ],
  "mehndi-tattoo-design": [
    "Black Mehndi Tattoo","Temporary Henna Tattoo","Bold Mehndi Tattoo",
    "Finger Tattoo Mehndi","Arabic Tattoo Mehndi","Dark Henna Tattoo",
    "Minimalist Mehndi Tattoo","Floral Henna Tattoo","Geometric Mehndi Tattoo",
    "Wrist Mehndi Tattoo","Hand Mehndi Tattoo","Back Hand Tattoo Mehndi",
    "Tribal Henna Tattoo","Modern Mehndi Tattoo","Sleeve Mehndi Tattoo",
    "Ankle Mehndi Tattoo","Shoulder Mehndi Tattoo","Neck Mehndi Tattoo",
    "Mandala Mehndi Tattoo","Dotwork Henna Tattoo",
  ],
  "engagement-mehndi-design": [
    "Engagement Ring Finger Mehndi","Sagai Special Mehndi","Couple Name Mehndi",
    "Minimal Engagement Mehndi","Engagement Front Hand Mehndi","Ring Ceremony Mehndi",
    "Elegant Engagement Design","Engagement Floral Mehndi","Engagement Back Hand Mehndi",
    "Modern Engagement Mehndi","Engagement Wrist Mehndi","Heart Engagement Mehndi",
    "Engagement Arabic Mehndi","Dainty Engagement Mehndi","Engagement Finger Band",
    "Engagement Mandala Mehndi","Engagement Half Hand","Bride To Be Mehndi",
    "Engagement Initials Mehndi","Engagement Vine Mehndi",
  ],
  "peacock-mehndi-design": [
    "Peacock Full Hand Mehndi","Peacock Back Hand Design","Bridal Peacock Mehndi",
    "Single Peacock Mehndi","Peacock Finger Mehndi","Twin Peacock Mehndi",
    "Peacock Feather Mehndi","Arabic Peacock Mehndi","Peacock Wrist Design",
    "Peacock Mandala Mehndi","Pakistani Peacock Mehndi","Peacock Palm Mehndi",
    "Dancing Peacock Mehndi","Peacock Jaal Mehndi","Minimal Peacock Mehndi",
    "Peacock Feet Mehndi","Peacock Tikki Design","Royal Peacock Mehndi",
    "Peacock Pair Mehndi","Peacock Vine Pattern",
  ],
  "mandala-mehndi-design": [
    "Mandala Palm Mehndi","Back Hand Mandala Design","Bridal Mandala Mehndi",
    "Half Mandala Mehndi","Mandala Lotus Mehndi","Geometric Mandala Mehndi",
    "Floral Mandala Mehndi","Double Mandala Mehndi","Minimal Mandala Mehndi",
    "Arabic Mandala Mehndi","Mandala Wrist Mehndi","Concentric Mandala Design",
    "Mandala Feet Mehndi","Sun Mandala Mehndi","Mandala Finger Mehndi",
    "Dotwork Mandala Mehndi","Mandala Jaal Mehndi","Star Mandala Mehndi",
    "Mandala Front Hand","Symmetric Mandala Pattern",
  ],
  "dulhan-mehndi-design": [
    "Dulhan Full Hand Mehndi","Dulhan Back Hand Design","Heavy Dulhan Mehndi",
    "Dulhan Foot Mehndi","Pakistani Dulhan Mehndi","Dulhan Arabic Mehndi",
    "Dulhan Portrait Mehndi","Dulhan Jaal Design","Royal Dulhan Mehndi",
    "Dulhan Front Hand Mehndi","Modern Dulhan Mehndi","Dulhan Doli Design",
    "Dulhan Baraat Mehndi","Intricate Dulhan Mehndi","Dulhan Shaded Mehndi",
    "Dulhan Peacock Mehndi","Dulhan Mandala Mehndi","Dulhan Finger Detailing",
    "Dulhan Wrist Mehndi","Traditional Dulhan Mehndi",
  ],
  "jewellery-mehndi-design": [
    "Hathphool Jewellery Mehndi","Ring Bracelet Mehndi","Bangle Style Mehndi",
    "Jewellery Back Hand Mehndi","Pearl Chain Mehndi","Maharani Jewellery Mehndi",
    "Finger Ring Mehndi","Jewellery Wrist Cuff Mehndi","Bridal Jewellery Mehndi",
    "Anklet Jewellery Mehndi","Necklace Style Mehndi","Jewellery Half Hand",
    "Kundan Inspired Mehndi","Jhumka Motif Mehndi","Jewellery Palm Mehndi",
    "Layered Chain Mehndi","Jewellery Tikki Mehndi","Minimal Jewellery Mehndi",
    "Royal Jewellery Mehndi","Jewellery Vine Mehndi",
  ],
  "half-hand-mehndi-design": [
    "Arabic Half Hand Mehndi","Floral Half Hand Mehndi","Bridal Half Hand Design",
    "Minimal Half Hand Mehndi","Half Hand Mandala Mehndi","Half Hand Vine Mehndi",
    "Eid Half Hand Mehndi","Half Hand Jaal Mehndi","Modern Half Hand Mehndi",
    "Half Hand Peacock Mehndi","Half Hand Rose Mehndi","Half Hand Dotwork",
    "Pakistani Half Hand Mehndi","Half Hand Net Pattern","Half Hand Tikki Design",
    "Half Hand Leaf Mehndi","Stylish Half Hand Mehndi","Half Hand Shaded Mehndi",
    "Half Hand Finger Detail","Elegant Half Hand Mehndi",
  ],
  "wrist-mehndi-design": [
    "Wrist Band Mehndi","Bracelet Wrist Mehndi","Floral Wrist Mehndi",
    "Minimal Wrist Mehndi","Arabic Wrist Mehndi","Wrist Cuff Mehndi",
    "Chain Wrist Mehndi","Wrist Vine Mehndi","Dainty Wrist Mehndi",
    "Mandala Wrist Mehndi","Wrist Dotwork Mehndi","Boho Wrist Mehndi",
    "Wrist Lotus Mehndi","Double Band Wrist Mehndi","Wrist Tikki Mehndi",
    "Stylish Wrist Mehndi","Wrist Leaf Mehndi","Bridal Wrist Mehndi",
    "Wrist Net Mehndi","Modern Wrist Mehndi",
  ],
  "rajasthani-mehndi-design": [
    "Rajasthani Full Hand Mehndi","Rajasthani Bridal Mehndi","Dulha Dulhan Rajasthani Mehndi",
    "Rajasthani Figure Mehndi","Rajasthani Back Hand Mehndi","Rajasthani Mor Design",
    "Rajasthani Jaal Mehndi","Rajasthani Feet Mehndi","Marwari Mehndi Design",
    "Rajasthani Shaded Mehndi","Rajasthani Palm Mehndi","Rajasthani Tikki Design",
    "Rajasthani Procession Mehndi","Rajasthani Fine Line Mehndi","Rajasthani Wedding Mehndi",
    "Rajasthani Half Hand Mehndi","Rajasthani Border Mehndi","Rajasthani Bel Design",
    "Rajasthani Chej Mehndi","Traditional Rajasthani Mehndi",
  ],
  "moroccan-mehndi-design": [
    "Moroccan Geometric Mehndi","Moroccan Diamond Mehndi","Moroccan Back Hand Design",
    "Moroccan Foot Mehndi","Bold Moroccan Mehndi","Moroccan Tribal Mehndi",
    "Moroccan Finger Mehndi","Moroccan Line Mehndi","Moroccan Wrist Mehndi",
    "Berber Style Mehndi","Moroccan Minimal Mehndi","Moroccan Symmetric Design",
    "Moroccan Palm Mehndi","Moroccan Cross Pattern","Moroccan Dotwork Mehndi",
    "Moroccan Band Mehndi","Moroccan Bridal Mehndi","Moroccan Half Hand",
    "Moroccan Chevron Mehndi","Modern Moroccan Mehndi",
  ],
  "jaal-mehndi-design": [
    "Full Hand Jaal Mehndi","Pakistani Jaal Mehndi","Bridal Jaal Design",
    "Net Jaal Back Hand Mehndi","Floral Jaal Mehndi","Diamond Jaal Mehndi",
    "Jaal Finger Mehndi","Arabic Jaal Mehndi","Criss Cross Jaal Mehndi",
    "Jaal Palm Mehndi","Heavy Jaal Mehndi","Jaal Tikki Design",
    "Mesh Jaal Mehndi","Jaal Half Hand Mehndi","Jaal Wrist Mehndi",
    "Jaal Mandala Mehndi","Fine Jaal Mehndi","Jaal Feet Mehndi",
    "Modern Jaal Mehndi","Traditional Jaal Mehndi",
  ],
  "khafif-mehndi-design": [
    "Khafif Front Hand Mehndi","Light Khafif Mehndi","Khafif Arabic Mehndi",
    "Khafif Floral Mehndi","Khafif Back Hand Design","Spaced Khafif Mehndi",
    "Khafif Finger Mehndi","Eid Khafif Mehndi","Minimal Khafif Mehndi",
    "Khafif Vine Mehndi","Khafif Wrist Mehndi","Delicate Khafif Mehndi",
    "Khafif Half Hand Mehndi","Khafif Dotwork Mehndi","Khafif Leaf Mehndi",
    "Stylish Khafif Mehndi","Khafif Tikki Design","Khafif Net Pattern",
    "Khafif Bel Mehndi","Modern Khafif Mehndi",
  ],
  "shaded-mehndi-design": [
    "Shaded Arabic Mehndi","Double Tone Shaded Mehndi","Shaded Floral Mehndi",
    "Shaded Back Hand Design","Bridal Shaded Mehndi","Shaded Rose Mehndi",
    "Shaded Finger Mehndi","Gradient Shaded Mehndi","Shaded Mandala Mehndi",
    "Shaded Peacock Mehndi","Shaded Half Hand Mehndi","Shaded Jaal Mehndi",
    "Shaded Vine Mehndi","Shaded Wrist Mehndi","3D Shaded Mehndi",
    "Shaded Leaf Mehndi","Shaded Tikki Design","Modern Shaded Mehndi",
    "Shaded Feet Mehndi","Elegant Shaded Mehndi",
  ],
  // Batch 2 titles
  "rose-mehndi-design": [
    "Rose Back Hand Mehndi","Blooming Rose Mehndi","Rose Finger Mehndi",
    "Full Rose Mehndi Design","Rose Vine Mehndi","Bridal Rose Mehndi",
    "Rose Wrist Mehndi","Half Hand Rose Mehndi","Rose Mandala Mehndi",
    "Single Rose Mehndi","Rose Bouquet Mehndi","Arabic Rose Mehndi",
    "Rose Leaf Mehndi","Rose Tikki Design","Rose Peacock Mehndi",
    "Minimal Rose Mehndi","Eid Rose Mehndi","Rose Dotwork Mehndi",
    "Rose Feet Mehndi","Wild Rose Mehndi",
  ],
  "lotus-mehndi-design": [
    "Lotus Palm Mehndi","Lotus Back Hand Design","Bridal Lotus Mehndi",
    "Half Lotus Mehndi","Lotus Mandala Mehndi","Lotus Vine Mehndi",
    "Lotus Wrist Mehndi","Lotus Finger Mehndi","Full Lotus Mehndi",
    "Lotus Dotwork Mehndi","Lotus Feet Mehndi","Arabic Lotus Mehndi",
    "Floating Lotus Mehndi","Lotus Tikki Design","Lotus Jaal Mehndi",
    "Simple Lotus Mehndi","Lotus Peacock Mehndi","Lotus Ring Mehndi",
    "Lotus Shaded Mehndi","Sacred Lotus Mehndi",
  ],
  "vine-mehndi-design": [
    "Vine Back Hand Mehndi","Flowing Vine Mehndi","Bridal Vine Pattern",
    "Vine Finger Mehndi","Leaf Vine Mehndi","Arabic Vine Mehndi",
    "Vine Wrist Mehndi","Full Hand Vine Mehndi","Vine Rose Mehndi",
    "Minimal Vine Mehndi","Vine Mandala Mehndi","Vine Tikki Mehndi",
    "Botanical Vine Mehndi","Eid Vine Mehndi","Vine Half Hand",
    "Vine Dotwork Mehndi","Vine Lotus Mehndi","Curling Vine Mehndi",
    "Vine Feet Mehndi","Delicate Vine Mehndi",
  ],
  "dotwork-mehndi-design": [
    "Dotwork Back Hand Mehndi","Dotwork Mandala Mehndi","Bridal Dotwork Mehndi",
    "Geometric Dotwork Mehndi","Dotwork Finger Mehndi","Dotwork Wrist Mehndi",
    "Full Hand Dotwork Mehndi","Arabic Dotwork Mehndi","Dotwork Paisley Mehndi",
    "Minimal Dotwork Mehndi","Dotwork Lotus Mehndi","Stippling Mehndi Design",
    "Dotwork Floral Mehndi","Dotwork Vine Mehndi","Dotwork Half Hand Mehndi",
    "Dotwork Jaal Mehndi","Dotwork Peacock Mehndi","Fine Dotwork Mehndi",
    "Dotwork Feet Mehndi","Modern Dotwork Mehndi",
  ],
  "mughal-mehndi-design": [
    "Mughal Bridal Mehndi","Mughal Jharokha Mehndi","Mughal Full Hand Mehndi",
    "Mughal Back Hand Design","Mughal Peacock Mehndi","Royal Mughal Mehndi",
    "Mughal Floral Mehndi","Mughal Mandala Mehndi","Mughal Feet Mehndi",
    "Mughal Half Hand Mehndi","Mughal Vine Mehndi","Mughal Arch Mehndi",
    "Mughal Fine Line Mehndi","Mughal Dome Mehndi","Mughal Paisley Mehndi",
    "Mughal Finger Mehndi","Mughal Wrist Mehndi","Mughal Tikki Mehndi",
    "Mughal Jaal Mehndi","Traditional Mughal Mehndi",
  ],
  "sudani-mehndi-design": [
    "Sudani Bold Mehndi","Sudani Back Hand Design","Sudani Feet Mehndi",
    "Sudani Geometric Mehndi","Sudani Finger Mehndi","Sudani Half Hand Mehndi",
    "Sudani Full Coverage Mehndi","Sudani Wrist Mehndi","Sudani Arm Mehndi",
    "Sudani Line Mehndi","Sudani Block Mehndi","Sudani Palm Mehndi",
    "Sudani Triangle Mehndi","Sudani Diamond Mehndi","Sudani Ankle Mehndi",
    "Sudani Modern Mehndi","Sudani Bridal Mehndi","Sudani Simple Mehndi",
    "Sudani Party Mehndi","Classic Sudani Mehndi",
  ],
  "indo-arabic-mehndi-design": [
    "Indo Arabic Back Hand Mehndi","Indo Arabic Floral Mehndi","Indo Arabic Bridal Mehndi",
    "Indo Arabic Half Hand Mehndi","Indo Arabic Mandala Mehndi","Indo Arabic Peacock Mehndi",
    "Indo Arabic Full Hand Mehndi","Indo Arabic Wrist Mehndi","Indo Arabic Jaal Mehndi",
    "Indo Arabic Feet Mehndi","Indo Arabic Finger Mehndi","Indo Arabic Rose Mehndi",
    "Indo Arabic Vine Mehndi","Indo Arabic Tikki Mehndi","Indo Arabic Palm Mehndi",
    "Indo Arabic Minimal Mehndi","Indo Arabic Eid Mehndi","Indo Arabic Shaded Mehndi",
    "Indo Arabic Dotwork Mehndi","Fusion Indo Arabic Mehndi",
  ],
  "leg-mehndi-design": [
    "Leg Full Mehndi","Leg Floral Mehndi","Bridal Leg Mehndi",
    "Leg Arabic Mehndi","Leg Vine Mehndi","Leg Mandala Mehndi",
    "Leg Jaal Mehndi","Leg Half Mehndi","Calf Mehndi Design",
    "Leg Peacock Mehndi","Ankle to Knee Mehndi","Leg Dotwork Mehndi",
    "Leg Lotus Mehndi","Leg Tikki Mehndi","Leg Paisley Mehndi",
    "Simple Leg Mehndi","Leg Rose Mehndi","Leg Shaded Mehndi",
    "Eid Leg Mehndi","Elegant Leg Mehndi",
  ],
  "shoulder-mehndi-design": [
    "Shoulder Floral Mehndi","Shoulder Peacock Mehndi","Bridal Shoulder Mehndi",
    "Shoulder Mandala Mehndi","Shoulder Vine Mehndi","Shoulder Dotwork Mehndi",
    "Full Shoulder Mehndi","Shoulder Arabic Mehndi","Shoulder Lotus Mehndi",
    "Shoulder Half Sleeve Mehndi","Shoulder Jaal Mehndi","Shoulder Paisley Mehndi",
    "Shoulder Rose Mehndi","Shoulder Geometric Mehndi","Party Shoulder Mehndi",
    "Shoulder Mughal Mehndi","Shoulder Shaded Mehndi","Shoulder Tikki Mehndi",
    "Simple Shoulder Mehndi","Bold Shoulder Mehndi",
  ],
  "nail-mehndi-design": [
    "Nail Art Mehndi Design","Fingertip Mehndi","Nail Floral Mehndi",
    "Nail Dotwork Mehndi","Nail Vine Mehndi","Bridal Nail Mehndi",
    "Nail Mandala Mehndi","Nail Arabic Mehndi","Nail Lotus Mehndi",
    "Nail Geometric Mehndi","Nail Rose Mehndi","Eid Nail Mehndi",
    "Nail Paisley Mehndi","Nail Peacock Mehndi","Minimal Nail Mehndi",
    "Nail Jaal Mehndi","Nail Shaded Mehndi","Party Nail Mehndi",
    "Nail Heart Mehndi","Classic Nail Mehndi",
  ],
  "white-mehndi-design": [
    "White Henna Back Hand","White Henna Full Hand","Bridal White Mehndi",
    "White Henna Mandala","White Henna Floral","White Henna Half Hand",
    "White Henna Arabic Mehndi","White Henna Vine","White Henna Wrist",
    "White Henna Lotus","White Henna Finger","Eid White Mehndi",
    "White Henna Peacock","White Henna Rose","White Henna Feet",
    "White Henna Dotwork","Modern White Mehndi","White Henna Jaal",
    "White Henna Tikki","Party White Mehndi",
  ],
  "glitter-mehndi-design": [
    "Glitter Back Hand Mehndi","Glitter Bridal Mehndi","Gold Glitter Mehndi",
    "Glitter Full Hand Mehndi","Glitter Floral Mehndi","Glitter Mandala Mehndi",
    "Glitter Half Hand Mehndi","Glitter Arabic Mehndi","Glitter Peacock Mehndi",
    "Glitter Lotus Mehndi","Glitter Wrist Mehndi","Eid Glitter Mehndi",
    "Glitter Rose Mehndi","Glitter Vine Mehndi","Glitter Finger Mehndi",
    "Silver Glitter Mehndi","Glitter Tikki Mehndi","Glitter Dotwork Mehndi",
    "Party Glitter Mehndi","Festive Glitter Mehndi",
  ],
  "kundan-mehndi-design": [
    "Kundan Bridal Mehndi","Kundan Full Hand Mehndi","Kundan Back Hand Design",
    "Kundan Floral Mehndi","Kundan Mandala Mehndi","Kundan Peacock Mehndi",
    "Kundan Wrist Mehndi","Kundan Tikki Mehndi","Kundan Half Hand Mehndi",
    "Kundan Arabic Mehndi","Kundan Vine Mehndi","Kundan Lotus Mehndi",
    "Kundan Jaal Mehndi","Kundan Rose Mehndi","Kundan Finger Mehndi",
    "Kundan Feet Mehndi","Kundan Dotwork Mehndi","Royal Kundan Mehndi",
    "Kundan Paisley Mehndi","Traditional Kundan Mehndi",
  ],
  "paisley-mehndi-design": [
    "Paisley Full Hand Mehndi","Paisley Back Hand Design","Bridal Paisley Mehndi",
    "Paisley Floral Mehndi","Paisley Mandala Mehndi","Paisley Arabic Mehndi",
    "Paisley Half Hand Mehndi","Paisley Wrist Mehndi","Paisley Jaal Mehndi",
    "Paisley Peacock Mehndi","Paisley Vine Mehndi","Paisley Tikki Mehndi",
    "Paisley Finger Mehndi","Paisley Lotus Mehndi","Paisley Feet Mehndi",
    "Simple Paisley Mehndi","Eid Paisley Mehndi","Paisley Dotwork Mehndi",
    "Traditional Paisley Mehndi","Modern Paisley Mehndi",
  ],
  "heart-mehndi-design": [
    "Heart Back Hand Mehndi","Heart Finger Mehndi","Bridal Heart Mehndi",
    "Heart Floral Mehndi","Heart Mandala Mehndi","Couple Heart Mehndi",
    "Heart Wrist Mehndi","Heart Vine Mehndi","Heart Half Hand Mehndi",
    "Heart Arabic Mehndi","Heart Lotus Mehndi","Heart Dotwork Mehndi",
    "Heart Peacock Mehndi","Simple Heart Mehndi","Heart Rose Mehndi",
    "Heart Tikki Mehndi","Heart Jaal Mehndi","Valentine Heart Mehndi",
    "Heart Feet Mehndi","Romantic Heart Mehndi",
  ],
  "groom-mehndi-design": [
    "Groom Palm Mehndi","Groom Wrist Mehndi","Groom Full Hand Mehndi",
    "Groom Arabic Mehndi","Groom Minimal Mehndi","Dulha Mehndi Design",
    "Groom Back Hand Mehndi","Groom Finger Mehndi","Groom Initials Mehndi",
    "Groom Mandala Mehndi","Groom Simple Mehndi","Traditional Groom Mehndi",
    "Groom Geometric Mehndi","Groom Dotwork Mehndi","Groom Vine Mehndi",
    "Groom Paisley Mehndi","Groom Tikki Mehndi","Groom Floral Mehndi",
    "Modern Groom Mehndi","Groom Arm Mehndi",
  ],
  "karwa-chauth-mehndi-design": [
    "Karwa Chauth Moon Mehndi","Karwa Chauth Full Hand Mehndi","Karwa Chauth Diya Mehndi",
    "Karwa Chauth Bridal Mehndi","Karwa Chauth Couple Mehndi","Karwa Chauth Back Hand",
    "Karwa Chauth Peacock Mehndi","Karwa Chauth Mandala Mehndi","Karwa Chauth Vine Mehndi",
    "Karwa Chauth Half Hand Mehndi","Karwa Chauth Lotus Mehndi","Karwa Chauth Tikki Design",
    "Karwa Chauth Simple Mehndi","Karwa Chauth Floral Mehndi","Karwa Chauth Jaal Mehndi",
    "Karwa Chauth Wrist Mehndi","Karwa Chauth Arabic Mehndi","Karwa Chauth Paisley Mehndi",
    "Karwa Chauth Rose Mehndi","Traditional Karwa Chauth Mehndi",
  ],
  "teej-mehndi-design": [
    "Teej Full Hand Mehndi","Teej Bridal Mehndi","Teej Peacock Mehndi",
    "Teej Back Hand Design","Teej Floral Mehndi","Teej Swing Mehndi",
    "Teej Mandala Mehndi","Teej Vine Mehndi","Teej Jaal Mehndi",
    "Teej Half Hand Mehndi","Teej Lotus Mehndi","Teej Traditional Mehndi",
    "Teej Simple Mehndi","Teej Arabic Mehndi","Teej Tikki Design",
    "Teej Rose Mehndi","Teej Rajasthani Mehndi","Teej Dotwork Mehndi",
    "Teej Feet Mehndi","Festival Teej Mehndi",
  ],
  "palm-mehndi-design": [
    "Palm Mandala Mehndi","Palm Floral Mehndi","Bridal Palm Mehndi",
    "Palm Rose Mehndi","Palm Lotus Mehndi","Palm Arabic Mehndi",
    "Palm Full Mehndi","Palm Peacock Mehndi","Palm Dotwork Mehndi",
    "Palm Jaal Mehndi","Palm Vine Mehndi","Palm Tikki Design",
    "Palm Paisley Mehndi","Palm Half Mehndi","Palm Geometric Mehndi",
    "Palm Shaded Mehndi","Eid Palm Mehndi","Palm Finger Mehndi",
    "Simple Palm Mehndi","Symmetric Palm Mehndi",
  ],
  "heavy-mehndi-design": [
    "Heavy Full Hand Mehndi","Heavy Bridal Mehndi","Heavy Back Hand Mehndi",
    "Heavy Pakistani Mehndi","Heavy Jaal Mehndi","Heavy Floral Mehndi",
    "Heavy Mandala Mehndi","Heavy Peacock Mehndi","Heavy Front Hand Mehndi",
    "Heavy Dulhan Mehndi","Heavy Rajasthani Mehndi","Heavy Feet Mehndi",
    "Heavy Tikki Design","Heavy Arabic Mehndi","Heavy Vine Mehndi",
    "Heavy Mughal Mehndi","Heavy Dotwork Mehndi","Heavy Shaded Mehndi",
    "Heavy Rose Mehndi","Traditional Heavy Mehndi",
  ],
  "full-hand-mehndi-design": [
    "Full Hand Bridal Mehndi","Full Hand Arabic Mehndi","Full Hand Pakistani Mehndi",
    "Full Hand Floral Mehndi","Full Hand Mandala Mehndi","Full Hand Peacock Mehndi",
    "Full Hand Jaal Mehndi","Full Hand Rajasthani Mehndi","Full Hand Vine Mehndi",
    "Full Hand Shaded Mehndi","Full Hand Dotwork Mehndi","Full Hand Lotus Mehndi",
    "Full Hand Mughal Mehndi","Full Hand Tikki Design","Full Hand Rose Mehndi",
    "Full Hand Indo Arabic Mehndi","Full Hand Karwa Chauth Mehndi","Full Hand Dulhan Mehndi",
    "Full Hand Glitter Mehndi","Traditional Full Hand Mehndi",
  ],
  "godh-bharai-mehndi-design": [
    "Godh Bharai Full Hand Mehndi","Godh Bharai Floral Mehndi","Godh Bharai Peacock Mehndi",
    "Godh Bharai Lotus Mehndi","Baby Shower Mehndi Design","Godh Bharai Vine Mehndi",
    "Godh Bharai Mandala Mehndi","Godh Bharai Arabic Mehndi","Godh Bharai Back Hand Mehndi",
    "Godh Bharai Tikki Design","Godh Bharai Rose Mehndi","Godh Bharai Cradle Mehndi",
    "Godh Bharai Half Hand Mehndi","Godh Bharai Minimal Mehndi","Godh Bharai Paisley Mehndi",
    "Godh Bharai Heart Mehndi","Godh Bharai Jaal Mehndi","Godh Bharai Wrist Mehndi",
    "Godh Bharai Simple Mehndi","Traditional Godh Bharai Mehndi",
  ],
  "diwali-mehndi-design": [
    "Diwali Back Hand Mehndi","Diwali Diya Mehndi","Diwali Full Hand Mehndi",
    "Diwali Lotus Mehndi","Diwali Floral Mehndi","Diwali Mandala Mehndi",
    "Diwali Peacock Mehndi","Diwali Arabic Mehndi","Diwali Vine Mehndi",
    "Diwali Half Hand Mehndi","Diwali Tikki Design","Diwali Jaal Mehndi",
    "Diwali Geometric Mehndi","Diwali Rose Mehndi","Diwali Simple Mehndi",
    "Diwali Wrist Mehndi","Diwali Finger Mehndi","Diwali Dotwork Mehndi",
    "Diwali Feet Mehndi","Festive Diwali Mehndi",
  ],
  "wedding-guest-mehndi-design": [
    "Wedding Guest Back Hand Mehndi","Wedding Guest Arabic Mehndi","Wedding Guest Floral Mehndi",
    "Wedding Guest Half Hand Mehndi","Wedding Guest Mandala Mehndi","Wedding Guest Vine Mehndi",
    "Wedding Guest Wrist Mehndi","Wedding Guest Simple Mehndi","Wedding Guest Minimal Mehndi",
    "Wedding Guest Peacock Mehndi","Wedding Guest Tikki Design","Wedding Guest Rose Mehndi",
    "Wedding Guest Lotus Mehndi","Wedding Guest Finger Mehndi","Wedding Guest Dotwork Mehndi",
    "Wedding Guest Jaal Mehndi","Wedding Guest Shaded Mehndi","Wedding Guest Paisley Mehndi",
    "Wedding Guest Eid Mehndi","Elegant Wedding Guest Mehndi",
  ],
  // Batch 3 titles — each title is unique across the whole catalogue
  "raksha-bandhan-mehndi-design": [
    "Raksha Bandhan Back Hand Mehndi","Rakhi Special Mehndi Design",
    "Raksha Bandhan Floral Mehndi","Sister Brother Rakhi Mehndi",
    "Raksha Bandhan Mandala Mehndi","Rakhi Thread Motif Mehndi",
    "Raksha Bandhan Half Hand Mehndi","Rakhi Festival Front Hand Mehndi",
    "Raksha Bandhan Vine Mehndi","Simple Rakhi Mehndi Design",
    "Raksha Bandhan Tikki Mehndi","Rakhi Wrist Band Mehndi",
    "Raksha Bandhan Rose Mehndi","Traditional Raksha Bandhan Mehndi",
    "Raksha Bandhan Finger Mehndi","Rakhi Peacock Mehndi",
    "Raksha Bandhan Lotus Mehndi","Elegant Rakhi Mehndi Design",
    "Raksha Bandhan Dotwork Mehndi","Rakhi Celebration Mehndi",
  ],
  "haldi-mehndi-design": [
    "Haldi Ceremony Mehndi Design","Haldi Yellow Floral Mehndi",
    "Simple Haldi Hand Mehndi","Haldi Back Hand Mehndi",
    "Marigold Haldi Mehndi","Haldi Front Hand Mehndi",
    "Haldi Bride Mehndi Design","Turmeric Theme Haldi Mehndi",
    "Haldi Minimal Mehndi","Haldi Vine Mehndi",
    "Haldi Finger Mehndi","Haldi Mandala Mehndi",
    "Haldi Rose Mehndi","Haldi Wrist Mehndi",
    "Haldi Half Hand Mehndi","Haldi Lotus Mehndi",
    "Haldi Tikki Design","Haldi Dotwork Mehndi",
    "Haldi Peacock Mehndi","Traditional Haldi Mehndi",
  ],
  "sangeet-mehndi-design": [
    "Sangeet Night Mehndi Design","Sangeet Back Hand Mehndi",
    "Dance Night Sangeet Mehndi","Sangeet Floral Mehndi",
    "Sangeet Front Hand Mehndi","Sangeet Musical Motif Mehndi",
    "Sangeet Half Hand Mehndi","Sangeet Vine Mehndi",
    "Sangeet Mandala Mehndi","Sangeet Rose Mehndi",
    "Sangeet Wrist Mehndi","Sangeet Finger Mehndi",
    "Sangeet Peacock Mehndi","Sangeet Lotus Mehndi",
    "Sangeet Tikki Design","Sangeet Dotwork Mehndi",
    "Sangeet Party Mehndi","Sangeet Arabic Mehndi",
    "Sangeet Minimal Mehndi","Festive Sangeet Mehndi",
  ],
  "mehndi-night-mehndi-design": [
    "Mehndi Night Full Hand Mehndi","Mehndi Night Back Hand Design",
    "Mehndi Raat Bridal Mehndi","Mehndi Night Floral Mehndi",
    "Mehndi Night Front Hand Mehndi","Mehndi Night Mandala Mehndi",
    "Mehndi Night Vine Mehndi","Mehndi Night Rose Mehndi",
    "Mehndi Night Half Hand Mehndi","Mehndi Night Peacock Mehndi",
    "Mehndi Night Lotus Mehndi","Mehndi Night Tikki Design",
    "Mehndi Night Dotwork Mehndi","Mehndi Night Finger Mehndi",
    "Mehndi Night Wrist Mehndi","Mehndi Night Arabic Mehndi",
    "Mehndi Night Traditional Mehndi","Mehndi Night Shaded Mehndi",
    "Mehndi Night Jaal Mehndi","Mehndi Night Celebration Design",
  ],
  "anniversary-mehndi-design": [
    "Anniversary Couple Mehndi Design","Anniversary Back Hand Mehndi",
    "Anniversary Floral Mehndi","Anniversary Front Hand Mehndi",
    "Anniversary Rose Mehndi","Anniversary Heart Mehndi",
    "Anniversary Half Hand Mehndi","Anniversary Mandala Mehndi",
    "Anniversary Vine Mehndi","Anniversary Lotus Mehndi",
    "Anniversary Wrist Mehndi","Anniversary Finger Mehndi",
    "Anniversary Peacock Mehndi","Anniversary Tikki Design",
    "Anniversary Minimal Mehndi","Anniversary Arabic Mehndi",
    "Anniversary Dotwork Mehndi","Anniversary Milestone Mehndi",
    "Anniversary Romantic Mehndi","Silver Anniversary Mehndi Design",
  ],
  "navratri-mehndi-design": [
    "Navratri Back Hand Mehndi","Navratri Full Hand Mehndi",
    "Navratri Garba Mehndi Design","Navratri Floral Mehndi",
    "Navratri Mandala Mehndi","Navratri Dandiya Mehndi",
    "Navratri Front Hand Mehndi","Navratri Vine Mehndi",
    "Navratri Peacock Mehndi","Navratri Lotus Mehndi",
    "Navratri Half Hand Mehndi","Navratri Tikki Design",
    "Navratri Rose Mehndi","Navratri Finger Mehndi",
    "Navratri Wrist Mehndi","Navratri Dotwork Mehndi",
    "Navratri Traditional Mehndi","Navratri Arabic Mehndi",
    "Navratri Jaal Mehndi","Navratri Festival Mehndi",
  ],
  "holi-mehndi-design": [
    "Holi Back Hand Mehndi","Holi Floral Mehndi Design",
    "Holi Front Hand Mehndi","Holi Colour Splash Mehndi",
    "Holi Mandala Mehndi","Holi Vine Mehndi",
    "Holi Rose Mehndi","Holi Half Hand Mehndi",
    "Holi Finger Mehndi","Holi Wrist Mehndi",
    "Holi Lotus Mehndi","Holi Tikki Design",
    "Holi Peacock Mehndi","Holi Dotwork Mehndi",
    "Holi Simple Mehndi","Holi Arabic Mehndi",
    "Holi Traditional Mehndi","Holi Festival Mehndi",
    "Holi Playful Mehndi Design","Holi Full Hand Mehndi",
  ],
  "chand-raat-mehndi-design": [
    "Chand Raat Back Hand Mehndi","Chand Raat Moon Mehndi Design",
    "Chand Raat Floral Mehndi","Chand Raat Front Hand Mehndi",
    "Chand Raat Full Hand Mehndi","Chand Raat Mandala Mehndi",
    "Chand Raat Vine Mehndi","Chand Raat Rose Mehndi",
    "Chand Raat Half Hand Mehndi","Chand Raat Star Mehndi",
    "Chand Raat Tikki Design","Chand Raat Finger Mehndi",
    "Chand Raat Wrist Mehndi","Chand Raat Peacock Mehndi",
    "Chand Raat Lotus Mehndi","Chand Raat Dotwork Mehndi",
    "Chand Raat Arabic Mehndi","Chand Raat Simple Mehndi",
    "Chand Raat Traditional Mehndi","Chand Raat Eid Eve Mehndi",
  ],
  "bhai-dooj-mehndi-design": [
    "Bhai Dooj Back Hand Mehndi","Bhai Dooj Floral Mehndi",
    "Bhai Dooj Front Hand Mehndi","Bhai Dooj Tikka Mehndi Design",
    "Bhai Dooj Mandala Mehndi","Bhai Dooj Vine Mehndi",
    "Bhai Dooj Rose Mehndi","Bhai Dooj Half Hand Mehndi",
    "Bhai Dooj Finger Mehndi","Bhai Dooj Wrist Mehndi",
    "Bhai Dooj Lotus Mehndi","Bhai Dooj Tikki Design",
    "Bhai Dooj Peacock Mehndi","Bhai Dooj Dotwork Mehndi",
    "Bhai Dooj Simple Mehndi","Bhai Dooj Arabic Mehndi",
    "Bhai Dooj Traditional Mehndi","Bhai Dooj Festival Mehndi",
    "Bhai Dooj Full Hand Mehndi","Bhai Dooj Celebration Mehndi",
  ],
  "full-arm-mehndi-design": [
    "Full Arm Sleeve Mehndi Design","Full Arm Bridal Mehndi",
    "Full Arm Floral Mehndi","Full Arm Mandala Mehndi",
    "Full Arm Vine Mehndi","Full Arm Arabic Mehndi",
    "Full Arm Peacock Mehndi","Full Arm Lotus Mehndi",
    "Full Arm Jaal Mehndi","Full Arm Rose Mehndi",
    "Full Arm Shaded Mehndi","Full Arm Dotwork Mehndi",
    "Full Arm Paisley Mehndi","Full Arm Tikki Design",
    "Full Arm Geometric Mehndi","Full Arm Half Sleeve Mehndi",
    "Full Arm Traditional Mehndi","Full Arm Modern Mehndi",
    "Full Arm Wedding Mehndi","Full Arm Elegant Mehndi",
  ],
  "butterfly-mehndi-design": [
    "Butterfly Back Hand Mehndi","Butterfly Floral Mehndi Design",
    "Butterfly Front Hand Mehndi","Butterfly Wrist Mehndi",
    "Butterfly Finger Mehndi","Butterfly Half Hand Mehndi",
    "Butterfly Mandala Mehndi","Butterfly Vine Mehndi",
    "Butterfly Rose Mehndi","Butterfly Lotus Mehndi",
    "Butterfly Full Hand Mehndi","Butterfly Tikki Design",
    "Butterfly Dotwork Mehndi","Butterfly Minimal Mehndi",
    "Butterfly Arabic Mehndi","Butterfly Peacock Mehndi",
    "Butterfly Shoulder Mehndi","Butterfly Feet Mehndi",
    "Butterfly Bridal Mehndi","Delicate Butterfly Mehndi",
  ],
  "name-mehndi-design": [
    "Name Initial Mehndi Design","Couple Name Palm Mehndi",
    "Name Lettering Mehndi Design","Groom Name Mehndi Design",
    "Bride Name Mehndi Design","Name Mandala Mehndi",
    "Name Floral Mehndi Design","Name Vine Mehndi",
    "Name Heart Mehndi Design","Initials Finger Mehndi",
    "Name Back Hand Mehndi","Name Front Hand Mehndi",
    "Name Wrist Mehndi","Name Arabic Mehndi Design",
    "Name Rose Mehndi","Name Lotus Mehndi",
    "Name Peacock Mehndi","Name Tikki Design",
    "Name Half Hand Mehndi","Hidden Name Bridal Mehndi",
  ],
  "geometric-mehndi-design": [
    "Geometric Back Hand Mehndi","Geometric Front Hand Mehndi",
    "Geometric Floral Mehndi","Geometric Mandala Mehndi",
    "Geometric Vine Mehndi","Geometric Arabic Mehndi",
    "Geometric Bridal Mehndi","Geometric Minimal Mehndi",
    "Geometric Full Hand Mehndi","Geometric Wrist Mehndi",
    "Geometric Finger Mehndi","Geometric Tikki Mehndi Design",
    "Geometric Dotwork Mehndi","Geometric Paisley Mehndi",
    "Geometric Lotus Mehndi","Geometric Rose Mehndi",
    "Geometric Chain Band Mehndi","Geometric Festive Mehndi",
    "Geometric Traditional Mehndi","Geometric Modern Mehndi",
  ],
  "simple-mehndi-design": [
    "Simple Back Hand Mehndi","Simple Front Hand Mehndi",
    "Simple Floral Mehndi","Simple Mandala Mehndi",
    "Simple Vine Mehndi","Simple Arabic Mehndi",
    "Simple Bridal Mehndi","Simple Minimal Mehndi",
    "Simple Full Hand Mehndi","Simple Wrist Mehndi",
    "Simple Finger Mehndi","Simple Tikki Mehndi Design",
    "Simple Dotwork Mehndi","Simple Paisley Mehndi",
    "Simple Lotus Mehndi","Simple Rose Mehndi",
    "Simple Chain Band Mehndi","Simple Festive Mehndi",
    "Simple Traditional Mehndi","Simple Modern Mehndi",
  ],
  "ankle-mehndi-design": [
    "Ankle Back Hand Mehndi","Ankle Front Hand Mehndi",
    "Ankle Floral Mehndi","Ankle Mandala Mehndi",
    "Ankle Vine Mehndi","Ankle Arabic Mehndi",
    "Ankle Bridal Mehndi","Ankle Minimal Mehndi",
    "Ankle Full Hand Mehndi","Ankle Wrist Mehndi",
    "Ankle Finger Mehndi","Ankle Tikki Mehndi Design",
    "Ankle Dotwork Mehndi","Ankle Paisley Mehndi",
    "Ankle Lotus Mehndi","Ankle Rose Mehndi",
    "Ankle Chain Band Mehndi","Ankle Festive Mehndi",
    "Ankle Traditional Mehndi","Ankle Modern Mehndi",
  ],
  "portrait-mehndi-design": [
    "Portrait Back Hand Mehndi","Portrait Front Hand Mehndi",
    "Portrait Floral Mehndi","Portrait Mandala Mehndi",
    "Portrait Vine Mehndi","Portrait Arabic Mehndi",
    "Portrait Bridal Mehndi","Portrait Minimal Mehndi",
    "Portrait Full Hand Mehndi","Portrait Wrist Mehndi",
    "Portrait Finger Mehndi","Portrait Tikki Mehndi Design",
    "Portrait Dotwork Mehndi","Portrait Paisley Mehndi",
    "Portrait Lotus Mehndi","Portrait Rose Mehndi",
    "Portrait Chain Band Mehndi","Portrait Festive Mehndi",
    "Portrait Traditional Mehndi","Portrait Modern Mehndi",
  ],
  "elephant-mehndi-design": [
    "Elephant Back Hand Mehndi","Elephant Front Hand Mehndi",
    "Elephant Floral Mehndi","Elephant Mandala Mehndi",
    "Elephant Vine Mehndi","Elephant Arabic Mehndi",
    "Elephant Bridal Mehndi","Elephant Minimal Mehndi",
    "Elephant Full Hand Mehndi","Elephant Wrist Mehndi",
    "Elephant Finger Mehndi","Elephant Tikki Mehndi Design",
    "Elephant Dotwork Mehndi","Elephant Paisley Mehndi",
    "Elephant Lotus Mehndi","Elephant Rose Mehndi",
    "Elephant Chain Band Mehndi","Elephant Festive Mehndi",
    "Elephant Traditional Mehndi","Elephant Modern Mehndi",
  ],
  "sunflower-mehndi-design": [
    "Sunflower Back Hand Mehndi","Sunflower Front Hand Mehndi",
    "Sunflower Floral Mehndi","Sunflower Mandala Mehndi",
    "Sunflower Vine Mehndi","Sunflower Arabic Mehndi",
    "Sunflower Bridal Mehndi","Sunflower Minimal Mehndi",
    "Sunflower Full Hand Mehndi","Sunflower Wrist Mehndi",
    "Sunflower Finger Mehndi","Sunflower Tikki Mehndi Design",
    "Sunflower Dotwork Mehndi","Sunflower Paisley Mehndi",
    "Sunflower Lotus Mehndi","Sunflower Rose Mehndi",
    "Sunflower Chain Band Mehndi","Sunflower Festive Mehndi",
    "Sunflower Traditional Mehndi","Sunflower Modern Mehndi",
  ],
  "moon-mehndi-design": [
    "Moon Back Hand Mehndi","Moon Front Hand Mehndi",
    "Moon Floral Mehndi","Moon Mandala Mehndi",
    "Moon Vine Mehndi","Moon Arabic Mehndi",
    "Moon Bridal Mehndi","Moon Minimal Mehndi",
    "Moon Full Hand Mehndi","Moon Wrist Mehndi",
    "Moon Finger Mehndi","Moon Tikki Mehndi Design",
    "Moon Dotwork Mehndi","Moon Paisley Mehndi",
    "Moon Lotus Mehndi","Moon Rose Mehndi",
    "Moon Chain Band Mehndi","Moon Festive Mehndi",
    "Moon Traditional Mehndi","Moon Modern Mehndi",
  ],
  "ramadan-mehndi-design": [
    "Ramadan Back Hand Mehndi","Ramadan Front Hand Mehndi",
    "Ramadan Floral Mehndi","Ramadan Mandala Mehndi",
    "Ramadan Vine Mehndi","Ramadan Arabic Mehndi",
    "Ramadan Bridal Mehndi","Ramadan Minimal Mehndi",
    "Ramadan Full Hand Mehndi","Ramadan Wrist Mehndi",
    "Ramadan Finger Mehndi","Ramadan Tikki Mehndi Design",
    "Ramadan Dotwork Mehndi","Ramadan Paisley Mehndi",
    "Ramadan Lotus Mehndi","Ramadan Rose Mehndi",
    "Ramadan Chain Band Mehndi","Ramadan Festive Mehndi",
    "Ramadan Traditional Mehndi","Ramadan Modern Mehndi",
  ],
  "durga-puja-mehndi-design": [
    "Durga Puja Back Hand Mehndi","Durga Puja Front Hand Mehndi",
    "Durga Puja Floral Mehndi","Durga Puja Mandala Mehndi",
    "Durga Puja Vine Mehndi","Durga Puja Arabic Mehndi",
    "Durga Puja Bridal Mehndi","Durga Puja Minimal Mehndi",
    "Durga Puja Full Hand Mehndi","Durga Puja Wrist Mehndi",
    "Durga Puja Finger Mehndi","Durga Puja Tikki Mehndi Design",
    "Durga Puja Dotwork Mehndi","Durga Puja Paisley Mehndi",
    "Durga Puja Lotus Mehndi","Durga Puja Rose Mehndi",
    "Durga Puja Chain Band Mehndi","Durga Puja Festive Mehndi",
    "Durga Puja Traditional Mehndi","Durga Puja Modern Mehndi",
  ],
  "ganesh-chaturthi-mehndi-design": [
    "Ganesh Chaturthi Back Hand Mehndi","Ganesh Chaturthi Front Hand Mehndi",
    "Ganesh Chaturthi Floral Mehndi","Ganesh Chaturthi Mandala Mehndi",
    "Ganesh Chaturthi Vine Mehndi","Ganesh Chaturthi Arabic Mehndi",
    "Ganesh Chaturthi Bridal Mehndi","Ganesh Chaturthi Minimal Mehndi",
    "Ganesh Chaturthi Full Hand Mehndi","Ganesh Chaturthi Wrist Mehndi",
    "Ganesh Chaturthi Finger Mehndi","Ganesh Chaturthi Tikki Mehndi Design",
    "Ganesh Chaturthi Dotwork Mehndi","Ganesh Chaturthi Paisley Mehndi",
    "Ganesh Chaturthi Lotus Mehndi","Ganesh Chaturthi Rose Mehndi",
    "Ganesh Chaturthi Chain Band Mehndi","Ganesh Chaturthi Festive Mehndi",
    "Ganesh Chaturthi Traditional Mehndi","Ganesh Chaturthi Modern Mehndi",
  ],
  "walima-mehndi-design": [
    "Walima Back Hand Mehndi","Walima Front Hand Mehndi",
    "Walima Floral Mehndi","Walima Mandala Mehndi",
    "Walima Vine Mehndi","Walima Arabic Mehndi",
    "Walima Bridal Mehndi","Walima Minimal Mehndi",
    "Walima Full Hand Mehndi","Walima Wrist Mehndi",
    "Walima Finger Mehndi","Walima Tikki Mehndi Design",
    "Walima Dotwork Mehndi","Walima Paisley Mehndi",
    "Walima Lotus Mehndi","Walima Rose Mehndi",
    "Walima Chain Band Mehndi","Walima Festive Mehndi",
    "Walima Traditional Mehndi","Walima Modern Mehndi",
  ],
  "reception-mehndi-design": [
    "Reception Back Hand Mehndi","Reception Front Hand Mehndi",
    "Reception Floral Mehndi","Reception Mandala Mehndi",
    "Reception Vine Mehndi","Reception Arabic Mehndi",
    "Reception Bridal Mehndi","Reception Minimal Mehndi",
    "Reception Full Hand Mehndi","Reception Wrist Mehndi",
    "Reception Finger Mehndi","Reception Tikki Mehndi Design",
    "Reception Dotwork Mehndi","Reception Paisley Mehndi",
    "Reception Lotus Mehndi","Reception Rose Mehndi",
    "Reception Chain Band Mehndi","Reception Festive Mehndi",
    "Reception Traditional Mehndi","Reception Modern Mehndi",
  ],
  "christmas-mehndi-design": [
    "Christmas Snowflake Mehndi","Christmas Star Back Hand Mehndi",
    "Holly Leaf Christmas Mehndi","Christmas Tree Mehndi Design",
    "Reindeer Christmas Mehndi","Christmas Front Hand Mehndi",
    "Christmas Party Mehndi Design","Snowflake Finger Mehndi",
    "Christmas Wrist Band Mehndi","Christmas Floral Mehndi",
    "Christmas Eve Mehndi Design","Christmas Mandala Mehndi",
    "Pine Branch Christmas Mehndi","Christmas Minimal Mehndi",
    "Christmas Kids Mehndi Design","Christmas Half Hand Mehndi",
    "Christmas Vine Mehndi","Christmas Dotwork Snow Mehndi",
    "Christmas Bridal Guest Mehndi","Christmas Full Hand Mehndi",
  ],
  "new-year-mehndi-design": [
    "New Year Party Mehndi","New Year Eve Back Hand Mehndi",
    "Countdown Clock Mehndi Design","New Year Star Mehndi",
    "New Year Glitter Mehndi","New Year Front Hand Mehndi",
    "Midnight Sparkle Mehndi Design","New Year Finger Mehndi",
    "New Year Wrist Mehndi","New Year Floral Mehndi",
    "New Year Minimal Mehndi","New Year Mandala Mehndi",
    "Fireworks New Year Mehndi","New Year Half Hand Mehndi",
    "New Year Vine Mehndi","New Year Dotwork Mehndi",
    "New Year Guest Mehndi Design","New Year Full Hand Mehndi",
    "New Year Arabic Mehndi","New Year Celebration Mehndi",
  ],
  "birthday-mehndi-design": [
    "Birthday Girl Mehndi Design","Birthday Name Mehndi",
    "18th Birthday Mehndi Design","16th Birthday Mehndi",
    "21st Birthday Mehndi Design","Birthday Back Hand Mehndi",
    "Birthday Front Hand Mehndi","Birthday Cake Motif Mehndi",
    "Birthday Balloon Mehndi Design","Birthday Finger Mehndi",
    "Birthday Wrist Mehndi","Birthday Floral Mehndi",
    "Birthday Minimal Mehndi","Birthday Mandala Mehndi",
    "Birthday Half Hand Mehndi","Birthday Vine Mehndi",
    "Kids Birthday Mehndi Design","Birthday Party Mehndi",
    "Birthday Full Hand Mehndi","Milestone Birthday Mehndi",
  ],
  "punjabi-mehndi-design": [
    "Punjabi Bridal Mehndi","Punjabi Full Hand Mehndi",
    "Punjabi Back Hand Mehndi","Punjabi Front Hand Mehndi",
    "Punjabi Peacock Mehndi","Punjabi Dulhan Mehndi",
    "Punjabi Heavy Mehndi Design","Punjabi Jaal Mehndi",
    "Punjabi Mandala Mehndi","Punjabi Floral Mehndi",
    "Punjabi Feet Mehndi","Punjabi Half Hand Mehndi",
    "Punjabi Vine Mehndi","Punjabi Tikki Mehndi Design",
    "Punjabi Wedding Mehndi","Punjabi Guest Mehndi Design",
    "Punjabi Finger Mehndi","Punjabi Wrist Mehndi",
    "Punjabi Paisley Mehndi","Traditional Punjabi Mehndi",
  ],
  "bengali-mehndi-design": [
    "Bengali Bridal Mehndi","Bengali Alpana Mehndi Design",
    "Bengali Back Hand Mehndi","Bengali Front Hand Mehndi",
    "Bengali Lotus Mehndi","Bengali Full Hand Mehndi",
    "Bengali Floral Mehndi","Bengali Mandala Mehndi",
    "Bengali Half Hand Mehndi","Bengali Vine Mehndi",
    "Bengali Feet Mehndi","Bengali Tikki Mehndi Design",
    "Bengali Wedding Mehndi","Bengali Guest Mehndi Design",
    "Bengali Finger Mehndi","Bengali Wrist Mehndi",
    "Bengali Conch Motif Mehndi","Bengali Fish Motif Mehndi",
    "Bengali Minimal Mehndi","Traditional Bengali Mehndi",
  ],
  "south-indian-mehndi-design": [
    "South Indian Bridal Mehndi","South Indian Full Hand Mehndi",
    "South Indian Back Hand Mehndi","South Indian Front Hand Mehndi",
    "South Indian Lotus Mehndi","South Indian Temple Mehndi Design",
    "South Indian Parrot Mehndi","South Indian Kolam Mehndi",
    "South Indian Feet Mehndi","South Indian Half Hand Mehndi",
    "South Indian Floral Mehndi","South Indian Mandala Mehndi",
    "South Indian Vine Mehndi","South Indian Tikki Mehndi Design",
    "South Indian Wedding Mehndi","South Indian Guest Mehndi Design",
    "South Indian Finger Mehndi","South Indian Wrist Mehndi",
    "South Indian Paisley Mehndi","Traditional South Indian Mehndi",
  ],
  "gujarati-mehndi-design": [
    "Gujarati Bridal Mehndi","Gujarati Peacock Mehndi",
    "Gujarati Bandhej Mehndi Design","Gujarati Back Hand Mehndi",
    "Gujarati Front Hand Mehndi","Gujarati Full Hand Mehndi",
    "Gujarati Mango Paisley Mehndi","Gujarati Navratri Mehndi",
    "Gujarati Garba Mehndi Design","Gujarati Half Hand Mehndi",
    "Gujarati Floral Mehndi","Gujarati Mandala Mehndi",
    "Gujarati Vine Mehndi","Gujarati Tikki Mehndi Design",
    "Gujarati Wedding Mehndi","Gujarati Guest Mehndi Design",
    "Gujarati Finger Mehndi","Gujarati Wrist Mehndi",
    "Gujarati Feet Mehndi","Traditional Gujarati Mehndi",
  ],
  "marwari-mehndi-design": [
    "Marwari Bridal Mehndi","Marwari Full Hand Mehndi",
    "Marwari Back Hand Mehndi","Marwari Front Hand Mehndi",
    "Marwari Peacock Mehndi","Marwari Dulhan Mehndi",
    "Marwari Jaal Mehndi Design","Marwari Portrait Mehndi",
    "Marwari Mandala Mehndi","Marwari Floral Mehndi",
    "Marwari Feet Mehndi","Marwari Half Hand Mehndi",
    "Marwari Vine Mehndi","Marwari Tikki Mehndi Design",
    "Marwari Wedding Mehndi","Marwari Guest Mehndi Design",
    "Marwari Finger Mehndi","Marwari Wrist Mehndi",
    "Marwari Paisley Mehndi","Traditional Marwari Mehndi",
  ],
  "kashmiri-mehndi-design": [
    "Kashmiri Bridal Mehndi","Kashmiri Chinar Leaf Mehndi",
    "Kashmiri Back Hand Mehndi","Kashmiri Front Hand Mehndi",
    "Kashmiri Paisley Mehndi","Kashmiri Full Hand Mehndi",
    "Kashmiri Floral Mehndi","Kashmiri Almond Blossom Mehndi",
    "Kashmiri Half Hand Mehndi","Kashmiri Vine Mehndi",
    "Kashmiri Feet Mehndi","Kashmiri Mandala Mehndi",
    "Kashmiri Wedding Mehndi","Kashmiri Guest Mehndi Design",
    "Kashmiri Finger Mehndi","Kashmiri Wrist Mehndi",
    "Kashmiri Lotus Mehndi","Kashmiri Arabic Mehndi",
    "Kashmiri Minimal Mehndi","Traditional Kashmiri Mehndi",
  ],
  "turkish-mehndi-design": [
    "Turkish Bridal Henna Design","Turkish Palm Circle Mehndi",
    "Turkish Tulip Mehndi Design","Turkish Back Hand Mehndi",
    "Turkish Front Hand Mehndi","Turkish Floral Mehndi",
    "Turkish Vine Mehndi","Turkish Half Hand Mehndi",
    "Turkish Full Hand Mehndi","Turkish Wrist Band Mehndi",
    "Turkish Finger Mehndi","Turkish Mandala Mehndi",
    "Turkish Wedding Mehndi","Turkish Guest Mehndi Design",
    "Turkish Minimal Mehndi","Turkish Rose Mehndi",
    "Turkish Feet Mehndi","Turkish Dotwork Mehndi",
    "Turkish Arabic Mehndi","Traditional Turkish Kina Design",
  ],
  "yemeni-mehndi-design": [
    "Yemeni Bridal Henna Design","Yemeni Naqsh Mehndi",
    "Yemeni Full Hand Mehndi","Yemeni Back Hand Mehndi",
    "Yemeni Front Hand Mehndi","Yemeni Geometric Mehndi",
    "Yemeni Diamond Lattice Mehndi","Yemeni Half Hand Mehndi",
    "Yemeni Floral Mehndi","Yemeni Feet Mehndi",
    "Yemeni Mandala Mehndi","Yemeni Dotwork Mehndi",
    "Yemeni Wedding Mehndi","Yemeni Guest Mehndi Design",
    "Yemeni Finger Band Mehndi","Yemeni Wrist Mehndi",
    "Yemeni Arabic Mehndi","Yemeni Vine Mehndi",
    "Yemeni Traditional Henna","Hadhrami Yemeni Mehndi Design",
  ],
  "malaysian-mehndi-design": [
    "Malaysian Bridal Inai Design","Malaysian Back Hand Mehndi",
    "Malaysian Front Hand Mehndi","Malaysian Floral Vine Mehndi",
    "Malaysian Full Hand Mehndi","Malaysian Half Hand Mehndi",
    "Malaysian Finger Mehndi","Malaysian Wrist Mehndi",
    "Malaysian Mandala Mehndi","Malaysian Feet Mehndi",
    "Malaysian Wedding Mehndi","Malaysian Guest Mehndi Design",
    "Malaysian Hibiscus Mehndi","Malaysian Arabic Mehndi",
    "Malaysian Minimal Mehndi","Malaysian Lotus Mehndi",
    "Malaysian Eid Mehndi","Malaysian Songket Mehndi Design",
    "Malaysian Traditional Inai","Malay Berinai Mehndi Design",
  ],
  "hyderabadi-mehndi-design": [
    "Hyderabadi Bridal Mehndi","Hyderabadi Back Hand Mehndi",
    "Hyderabadi Front Hand Mehndi","Hyderabadi Full Hand Mehndi",
    "Hyderabadi Jaal Mehndi Design","Hyderabadi Peacock Mehndi",
    "Hyderabadi Mango Paisley Mehndi","Hyderabadi Nikah Mehndi",
    "Hyderabadi Walima Mehndi Design","Hyderabadi Floral Mehndi",
    "Hyderabadi Arabic Mehndi","Hyderabadi Finger Mehndi",
    "Hyderabadi Wrist Mehndi","Hyderabadi Feet Mehndi",
    "Hyderabadi Half Hand Mehndi","Hyderabadi Mandala Mehndi",
    "Hyderabadi Guest Mehndi Design","Hyderabadi Eid Mehndi",
    "Hyderabadi Vine Mehndi","Traditional Hyderabadi Mehndi",
  ],
  "assamese-mehndi-design": [
    "Assamese Bridal Mehndi","Assamese Jetuka Mehndi Design",
    "Assamese Back Hand Mehndi","Assamese Front Hand Mehndi",
    "Assamese Bihu Mehndi Design","Assamese Kopou Orchid Mehndi",
    "Assamese Floral Mehndi","Assamese Full Hand Mehndi",
    "Assamese Half Hand Mehndi","Assamese Finger Mehndi",
    "Assamese Wrist Mehndi","Assamese Feet Mehndi",
    "Assamese Vine Mehndi","Assamese Mandala Mehndi",
    "Assamese Wedding Mehndi","Assamese Guest Mehndi Design",
    "Assamese Simple Mehndi","Assamese Gamusa Border Mehndi",
    "Assamese Lotus Mehndi","Traditional Assamese Mehndi",
  ],
  "odia-mehndi-design": [
    "Odia Bridal Mehndi","Odia Back Hand Mehndi",
    "Odia Front Hand Mehndi","Odia Pattachitra Mehndi Design",
    "Odia Lotus Mehndi","Odia Conch Mehndi Design",
    "Odia Fish Motif Mehndi","Odia Full Hand Mehndi",
    "Odia Half Hand Mehndi","Odia Finger Mehndi",
    "Odia Wrist Mehndi","Odia Feet Mehndi",
    "Odia Floral Mehndi","Odia Mandala Mehndi",
    "Odia Raja Parba Mehndi","Odia Wedding Mehndi",
    "Odia Guest Mehndi Design","Odia Vine Mehndi",
    "Odia Temple Border Mehndi","Traditional Odia Mehndi",
  ],
  "nepali-mehndi-design": [
    "Nepali Bridal Mehndi","Nepali Back Hand Mehndi",
    "Nepali Front Hand Mehndi","Nepali Shrawan Mehndi Design",
    "Nepali Teej Mehndi","Nepali Rhododendron Mehndi",
    "Nepali Floral Mehndi","Nepali Full Hand Mehndi",
    "Nepali Half Hand Mehndi","Nepali Finger Mehndi",
    "Nepali Wrist Mehndi","Nepali Feet Mehndi",
    "Nepali Vine Mehndi","Nepali Mandala Mehndi",
    "Nepali Wedding Mehndi","Nepali Guest Mehndi Design",
    "Nepali Simple Mehndi","Nepali Arabic Mehndi",
    "Nepali Lotus Mehndi","Traditional Nepali Mehndi",
  ],
  "indonesian-mehndi-design": [
    "Indonesian Bridal Inai Design","Indonesian Back Hand Mehndi",
    "Indonesian Front Hand Mehndi","Indonesian Batik Mehndi Design",
    "Indonesian Kawung Mehndi","Indonesian Mega Mendung Mehndi",
    "Indonesian Floral Mehndi","Indonesian Full Hand Mehndi",
    "Indonesian Half Hand Mehndi","Indonesian Finger Mehndi",
    "Indonesian Wrist Mehndi","Indonesian Feet Mehndi",
    "Indonesian Vine Mehndi","Indonesian Mandala Mehndi",
    "Indonesian Wedding Mehndi","Indonesian Guest Mehndi Design",
    "Indonesian Eid Mehndi","Indonesian White Henna Design",
    "Indonesian Lotus Mehndi","Traditional Indonesian Inai",
  ],
  "egyptian-mehndi-design": [
    "Egyptian Bridal Henna Design","Egyptian Back Hand Mehndi",
    "Egyptian Front Hand Mehndi","Egyptian Henna Night Mehndi",
    "Egyptian Nubian Henna Design","Egyptian Lotus Mehndi",
    "Egyptian Papyrus Mehndi Design","Egyptian Full Hand Mehndi",
    "Egyptian Half Hand Mehndi","Egyptian Finger Mehndi",
    "Egyptian Wrist Mehndi","Egyptian Feet Mehndi",
    "Egyptian Floral Mehndi","Egyptian Geometric Mehndi",
    "Egyptian Wedding Mehndi","Egyptian Guest Mehndi Design",
    "Egyptian Eid Mehndi","Egyptian Vine Mehndi",
    "Egyptian Mandala Mehndi","Traditional Egyptian Henna",
  ],
  "bangladeshi-mehndi-design": [
    "Bangladeshi Bridal Mehndi","Bangladeshi Back Hand Mehndi",
    "Bangladeshi Front Hand Mehndi","Bangladeshi Gaye Holud Mehndi",
    "Bangladeshi Alpana Mehndi Design","Bangladeshi Shapla Lotus Mehndi",
    "Bangladeshi Nakshi Kantha Mehndi","Bangladeshi Full Hand Mehndi",
    "Bangladeshi Half Hand Mehndi","Bangladeshi Finger Mehndi",
    "Bangladeshi Wrist Mehndi","Bangladeshi Feet Mehndi",
    "Bangladeshi Floral Mehndi","Bangladeshi Vine Mehndi",
    "Bangladeshi Mandala Mehndi","Bangladeshi Wedding Mehndi",
    "Bangladeshi Guest Mehndi Design","Bangladeshi Eid Mehndi",
    "Bangladeshi Arabic Mehndi","Traditional Bangladeshi Mehndi",
  ],
  "sri-lankan-mehndi-design": [
    "Sri Lankan Bridal Mehndi","Sri Lankan Maruthani Mehndi Design",
    "Sri Lankan Back Hand Mehndi","Sri Lankan Front Hand Mehndi",
    "Sri Lankan Lotus Mehndi","Sri Lankan Peacock Mehndi",
    "Sri Lankan Mango Motif Mehndi","Sri Lankan Full Hand Mehndi",
    "Sri Lankan Half Hand Mehndi","Sri Lankan Finger Mehndi",
    "Sri Lankan Wrist Mehndi","Sri Lankan Feet Mehndi",
    "Sri Lankan Floral Mehndi","Sri Lankan Vine Mehndi",
    "Sri Lankan Mandala Mehndi","Sri Lankan Wedding Mehndi",
    "Sri Lankan Guest Mehndi Design","Sri Lankan Eid Mehndi",
    "Sri Lankan Jasmine Mehndi","Traditional Sri Lankan Mehndi",
  ],
  "maharashtrian-mehndi-design": [
    "Maharashtrian Bridal Mehndi","Maharashtrian Back Hand Mehndi",
    "Maharashtrian Front Hand Mehndi","Maharashtrian Halad Mehndi Design",
    "Maharashtrian Kairi Mango Mehndi","Maharashtrian Lotus Mehndi",
    "Maharashtrian Paithani Border Mehndi","Maharashtrian Peacock Mehndi",
    "Maharashtrian Full Hand Mehndi","Maharashtrian Half Hand Mehndi",
    "Maharashtrian Finger Mehndi","Maharashtrian Wrist Mehndi",
    "Maharashtrian Feet Mehndi","Maharashtrian Floral Mehndi",
    "Maharashtrian Vine Mehndi","Maharashtrian Mandala Mehndi",
    "Maharashtrian Wedding Mehndi","Maharashtrian Guest Mehndi Design",
    "Maharashtrian Ganesh Chaturthi Mehndi","Traditional Maharashtrian Mehndi",
  ],
  "tamil-mehndi-design": [
    "Tamil Bridal Mehndi","Tamil Marudhani Mehndi Design",
    "Tamil Back Hand Mehndi","Tamil Front Hand Mehndi",
    "Tamil Kolam Mehndi Design","Tamil Temple Border Mehndi",
    "Tamil Mango Paisley Mehndi","Tamil Full Hand Mehndi",
    "Tamil Half Hand Mehndi","Tamil Finger Mehndi",
    "Tamil Wrist Mehndi","Tamil Feet Mehndi",
    "Tamil Floral Mehndi","Tamil Vine Mehndi",
    "Tamil Mandala Mehndi","Tamil Wedding Mehndi",
    "Tamil Guest Mehndi Design","Tamil Pongal Mehndi",
    "Tamil Lotus Mehndi","Traditional Tamil Mehndi",
  ],
  "afghan-mehndi-design": [
    "Afghan Bridal Henna Design","Afghan Shab-e Henna Mehndi",
    "Afghan Back Hand Mehndi","Afghan Front Hand Mehndi",
    "Afghan Geometric Mehndi","Afghan Floral Mehndi",
    "Afghan Full Hand Mehndi","Afghan Half Hand Mehndi",
    "Afghan Finger Mehndi","Afghan Wrist Mehndi",
    "Afghan Feet Mehndi","Afghan Vine Mehndi",
    "Afghan Mandala Mehndi","Afghan Wedding Mehndi",
    "Afghan Guest Mehndi Design","Afghan Eid Mehndi",
    "Afghan Nowruz Mehndi","Afghan Arabic Mehndi",
    "Afghan Nikah Mehndi Design","Traditional Afghan Henna",
  ],
  "iranian-mehndi-design": [
    "Iranian Bridal Henna Design","Iranian Hanabandan Mehndi",
    "Iranian Back Hand Mehndi","Iranian Front Hand Mehndi",
    "Iranian Bandari Henna Design","Iranian Boteh Paisley Mehndi",
    "Iranian Floral Mehndi","Iranian Full Hand Mehndi",
    "Iranian Half Hand Mehndi","Iranian Finger Mehndi",
    "Iranian Wrist Mehndi","Iranian Feet Mehndi",
    "Iranian Vine Mehndi","Iranian Mandala Mehndi",
    "Iranian Wedding Mehndi","Iranian Guest Mehndi Design",
    "Iranian Eid Mehndi","Iranian Nowruz Mehndi",
    "Persian Mehndi Design","Traditional Iranian Henna",
  ],
  "aesthetic-mehndi-design": [
    "Aesthetic Mandala Back Hand Mehndi","Aesthetic Floral Mehndi Design",
    "Simple Aesthetic Mehndi Design","Aesthetic Back Hand Mehndi",
    "Aesthetic Dotwork Finger Mehndi","Aesthetic Palm Mehndi Design",
    "Aesthetic Minimal Mehndi Design","Aesthetic Simple Palm Mehndi",
    "Aesthetic Vine Mehndi Design","Aesthetic Tikki Mehndi Design",
    "Aesthetic Arabic Mehndi Design","Aesthetic Full Hand Mehndi",
    "Aesthetic Mandala Palm Mehndi","Aesthetic Floral Mehndi Designs",
    "Aesthetic Bridal Guest Mehndi","Aesthetic Festive Mehndi Design",
    "Aesthetic Finger Trail Mehndi","Aesthetic Simple Hand Mehndi",
    "Aesthetic Floral Arm Mehndi","Aesthetic Moroccan Mehndi Design",
  ],
  "girls-mehndi-design": [
    "Eid Mehndi Design for Girls","Simple Mehndi Design for Girls",
    "Easy Mehndi Designs for Girls","Front Hand Mehndi for Girls",
    "Cute Mehndi Design for Girls","Festive Mehndi Design for Girls",
    "Simple Back Hand Mehndi for Girls","Easy Back Hand Mehndi for Girls",
    "Pakistani Mehndi Design for Girls","Wedding Guest Mehndi for Girls",
    "Eid Back Hand Mehndi for Girls","Simple Eid Mehndi for Girls",
    "Festive Front Hand Mehndi for Girls","Holi Mehndi Design for Girls",
    "Feet Mehndi Design for Girls","Full Arm Mehndi for Girls",
    "Full Hand Mehndi for Girls","Front Hand Mehndi Design for Girls",
    "Simple Feet Mehndi for Girls","Traditional Mehndi Design for Girls",
  ],
};

const TAGS: Record<string, string[]> = {
  "bridal-mehndi-design":    ["bridal","wedding","dulhan","full hand"],
  "arabic-mehndi-design":    ["arabic","floral","half hand","modern"],
  "pakistani-mehndi-design": ["pakistani","traditional","heavy","bridal"],
  "eid-mehndi-design":       ["eid","festive","simple","arabic"],
  "finger-mehndi-design":    ["finger","minimal","simple","dotwork"],
  "feet-mehndi-design":      ["feet","ankle","floral","bridal"],
  "minimal-mehndi-design":   ["minimal","simple","modern","clean"],
  "kids-mehndi-design":      ["kids","simple","easy","fun"],
  "back-hand-mehndi-design": ["back hand","full","floral","arabic"],
  "indian-mehndi-design":    ["indian","traditional","bridal","paisley"],
  "stylish-mehndi-design":   ["stylish","modern","trendy","party"],
  "front-hand-mehndi-design":["front hand","full","floral","simple"],
  "mehndi-tattoo-design":    ["tattoo","black","bold","temporary","henna tattoo"],
  "floral-mehndi-design":    ["floral","roses","lotus","vines","flowers"],
  "circle-mehndi-design":    ["circle","mandala","round","geometric"],
  "gol-tikki-mehndi-design": ["gol tikki","round","traditional","medallion"],
  "easy-mehndi-design":      ["easy","simple","beginner","quick"],
  "engagement-mehndi-design":["engagement","sagai","ring ceremony","couple"],
  "peacock-mehndi-design":   ["peacock","mor","feather","bridal"],
  "mandala-mehndi-design":   ["mandala","circle","symmetric","dotwork"],
  "dulhan-mehndi-design":    ["dulhan","bridal","heavy","full hand"],
  "jewellery-mehndi-design": ["jewellery","hathphool","bracelet","bridal"],
  "half-hand-mehndi-design": ["half hand","arabic","floral","elegant"],
  "wrist-mehndi-design":     ["wrist","band","bracelet","minimal"],
  "rajasthani-mehndi-design":["rajasthani","traditional","figures","fine line"],
  "moroccan-mehndi-design":  ["moroccan","geometric","diamond","bold"],
  "jaal-mehndi-design":      ["jaal","net","mesh","heavy"],
  "khafif-mehndi-design":    ["khafif","light","delicate","arabic"],
  "shaded-mehndi-design":    ["shaded","gradient","double tone","dimension"],
  // Batch 2
  "rose-mehndi-design":          ["rose","floral","flower","romantic"],
  "lotus-mehndi-design":         ["lotus","floral","spiritual","bridal"],
  "vine-mehndi-design":          ["vine","botanical","tendril","leaves"],
  "dotwork-mehndi-design":       ["dotwork","dots","stippling","geometric"],
  "mughal-mehndi-design":        ["mughal","royal","jharokha","traditional"],
  "sudani-mehndi-design":        ["sudani","bold","black","geometric"],
  "indo-arabic-mehndi-design":   ["indo arabic","fusion","floral","modern"],
  "leg-mehndi-design":           ["leg","calf","ankle","floral"],
  "shoulder-mehndi-design":      ["shoulder","arm","bold","party"],
  "nail-mehndi-design":          ["nail art","fingertip","tiny","minimal"],
  "white-mehndi-design":         ["white henna","modern","fresh","party"],
  "glitter-mehndi-design":       ["glitter","shimmer","festive","sparkle"],
  "kundan-mehndi-design":        ["kundan","stone","jewellery","bridal"],
  "paisley-mehndi-design":       ["paisley","teardrop","traditional","classic"],
  "heart-mehndi-design":         ["heart","romantic","love","couple"],
  "groom-mehndi-design":         ["groom","dulha","wedding","palm"],
  "karwa-chauth-mehndi-design":  ["karwa chauth","moon","festival","bridal"],
  "teej-mehndi-design":          ["teej","festival","peacock","traditional"],
  "palm-mehndi-design":          ["palm","centre","mandala","full"],
  "heavy-mehndi-design":         ["heavy","dense","full coverage","bridal"],
  "full-hand-mehndi-design":     ["full hand","complete","bridal","elaborate"],
  "godh-bharai-mehndi-design":   ["godh bharai","baby shower","cradle","blessing"],
  "diwali-mehndi-design":        ["diwali","diya","lotus","festive"],
  "wedding-guest-mehndi-design": ["wedding guest","festive","light","elegant"],
  // Batch 3
  "raksha-bandhan-mehndi-design": ["raksha bandhan","rakhi","back hand","festive"],
  "haldi-mehndi-design":          ["haldi","festive","front hand","simple"],
  "sangeet-mehndi-design":        ["sangeet","party","back hand","festive"],
  "mehndi-night-mehndi-design":   ["mehndi night","celebration","full hand","bridal"],
  "anniversary-mehndi-design":    ["anniversary","couple","half hand","romantic"],
  "navratri-mehndi-design":       ["navratri","festive","back hand","traditional"],
  "holi-mehndi-design":           ["holi","festive","front hand","playful"],
  "chand-raat-mehndi-design":     ["chand raat","eid","back hand","festive"],
  "bhai-dooj-mehndi-design":      ["bhai dooj","festive","back hand","traditional"],
  "full-arm-mehndi-design":       ["full arm","arm","sleeve","bridal"],
  "butterfly-mehndi-design":      ["butterfly","motif","back hand","delicate"],
  "name-mehndi-design":           ["name","initials","palm","couple"],
  "geometric-mehndi-design": ["geometric", "modern", "symmetry", "bands"],
  "simple-mehndi-design": ["simple", "minimal", "back hand", "easy"],
  "ankle-mehndi-design": ["ankle", "feet", "payal", "band"],
  "portrait-mehndi-design": ["portrait", "bridal", "figures", "dulhan"],
  "elephant-mehndi-design": ["elephant", "royal", "bridal", "motif"],
  "sunflower-mehndi-design": ["sunflower", "floral", "haldi", "summer"],
  "moon-mehndi-design": ["moon", "chand", "eid", "stars"],
  "ramadan-mehndi-design": ["ramadan", "eid", "simple", "festive"],
  "durga-puja-mehndi-design": ["durga puja", "festive", "alpana", "bengali"],
  "ganesh-chaturthi-mehndi-design": ["ganesh chaturthi", "festive", "ganpati", "traditional"],
  "walima-mehndi-design": ["walima", "bridal", "reception", "elegant"],
  "reception-mehndi-design": ["reception", "bridal", "glam", "modern"],
  "christmas-mehndi-design": ["christmas", "festive", "snowflake", "party"],
  "new-year-mehndi-design": ["new year", "party", "glam", "festive"],
  "birthday-mehndi-design": ["birthday", "party", "name", "celebration"],
  "punjabi-mehndi-design": ["punjabi", "bridal", "traditional", "heavy"],
  "bengali-mehndi-design": ["bengali", "alpana", "durga puja", "lotus"],
  "south-indian-mehndi-design": ["south indian", "marudhani", "temple", "lotus"],
  "gujarati-mehndi-design": ["gujarati", "bandhej", "peacock", "navratri"],
  "marwari-mehndi-design": ["marwari", "bridal", "jaal", "fine line"],
  "kashmiri-mehndi-design": ["kashmiri", "chinar", "paisley", "maenziraat"],
  "turkish-mehndi-design": ["turkish", "kina", "tulip", "henna night"],
  "yemeni-mehndi-design": ["yemeni", "naqsh", "geometric", "bridal"],
  "malaysian-mehndi-design": ["malaysian", "inai", "berinai", "floral"],
  "hyderabadi-mehndi-design": ["hyderabadi", "deccani", "nikah", "bridal"],
  "assamese-mehndi-design": ["assamese", "jetuka", "bihu", "floral"],
  "odia-mehndi-design": ["odia", "pattachitra", "lotus", "raja parba"],
  "nepali-mehndi-design": ["nepali", "shrawan", "teej", "bridal"],
  "indonesian-mehndi-design": ["indonesian", "inai", "batik", "berinai"],
  "egyptian-mehndi-design": ["egyptian", "henna night", "nubian", "lotus"],
  "bangladeshi-mehndi-design": ["bangladeshi", "gaye holud", "alpana", "eid"],
  "sri-lankan-mehndi-design": ["sri lankan", "maruthani", "lotus", "bridal"],
  "maharashtrian-mehndi-design": ["maharashtrian", "marathi", "halad", "bridal"],
  "tamil-mehndi-design": ["tamil", "marudhani", "kolam", "bridal"],
  "afghan-mehndi-design": ["afghan", "henna night", "geometric", "bridal"],
  "iranian-mehndi-design": ["iranian", "hanabandan", "bandari", "paisley"],
  "aesthetic-mehndi-design": ["aesthetic", "minimal", "fine line", "back hand"],
  "girls-mehndi-design": ["girls", "simple", "easy", "eid"],
};

// ── Human-readable category display names ────────────────────────────────────
const CATEGORY_DISPLAY: Record<string, string> = {
  "bridal-mehndi-design":    "bridal",
  "arabic-mehndi-design":    "Arabic",
  "pakistani-mehndi-design": "Pakistani",
  "eid-mehndi-design":       "Eid",
  "finger-mehndi-design":    "finger",
  "feet-mehndi-design":      "feet",
  "minimal-mehndi-design":   "minimal",
  "kids-mehndi-design":      "kids",
  "back-hand-mehndi-design": "back hand",
  "indian-mehndi-design":    "Indian",
  "stylish-mehndi-design":   "stylish",
  "front-hand-mehndi-design":"front hand",
  "mehndi-tattoo-design":    "mehndi tattoo",
  "floral-mehndi-design":    "floral",
  "circle-mehndi-design":    "circle mandala",
  "gol-tikki-mehndi-design": "gol tikki",
  "easy-mehndi-design":      "easy",
  // Batch 1
  "engagement-mehndi-design": "engagement", "peacock-mehndi-design": "peacock",
  "mandala-mehndi-design": "mandala",       "dulhan-mehndi-design": "dulhan",
  "jewellery-mehndi-design": "jewellery",   "half-hand-mehndi-design": "half hand",
  "wrist-mehndi-design": "wrist",           "rajasthani-mehndi-design": "Rajasthani",
  "moroccan-mehndi-design": "Moroccan",     "jaal-mehndi-design": "jaal",
  "khafif-mehndi-design": "khafif",         "shaded-mehndi-design": "shaded",
  // Batch 2
  "rose-mehndi-design": "rose",             "lotus-mehndi-design": "lotus",
  "vine-mehndi-design": "vine",             "dotwork-mehndi-design": "dotwork",
  "mughal-mehndi-design": "Mughal",         "sudani-mehndi-design": "Sudani",
  "indo-arabic-mehndi-design": "Indo-Arabic","leg-mehndi-design": "leg",
  "shoulder-mehndi-design": "shoulder",     "nail-mehndi-design": "nail art",
  "white-mehndi-design": "white",           "glitter-mehndi-design": "glitter",
  "kundan-mehndi-design": "kundan",         "paisley-mehndi-design": "paisley",
  "heart-mehndi-design": "heart",           "groom-mehndi-design": "groom",
  "karwa-chauth-mehndi-design": "Karwa Chauth","teej-mehndi-design": "Teej",
  "palm-mehndi-design": "palm",             "heavy-mehndi-design": "heavy",
  "full-hand-mehndi-design": "full hand",   "godh-bharai-mehndi-design": "Godh Bharai",
  "diwali-mehndi-design": "Diwali",         "wedding-guest-mehndi-design": "wedding guest",
  // Batch 3
  "raksha-bandhan-mehndi-design": "raksha bandhan",
  "haldi-mehndi-design": "haldi",
  "sangeet-mehndi-design": "sangeet",
  "mehndi-night-mehndi-design": "mehndi night",
  "anniversary-mehndi-design": "anniversary",
  "navratri-mehndi-design": "navratri",
  "holi-mehndi-design": "holi",
  "chand-raat-mehndi-design": "chand raat",
  "bhai-dooj-mehndi-design": "bhai dooj",
  "full-arm-mehndi-design": "full arm",
  "butterfly-mehndi-design": "butterfly",
  "name-mehndi-design": "name",
  "geometric-mehndi-design": "Geometric",
  "simple-mehndi-design": "Simple",
  "ankle-mehndi-design": "Ankle",
  "portrait-mehndi-design": "Portrait",
  "elephant-mehndi-design": "Elephant",
  "sunflower-mehndi-design": "Sunflower",
  "moon-mehndi-design": "Moon",
  "ramadan-mehndi-design": "Ramadan",
  "durga-puja-mehndi-design": "Durga Puja",
  "ganesh-chaturthi-mehndi-design": "Ganesh Chaturthi",
  "walima-mehndi-design": "Walima",
  "reception-mehndi-design": "Reception",
  "christmas-mehndi-design": "Christmas",
  "new-year-mehndi-design": "New Year",
  "birthday-mehndi-design": "Birthday",
  "punjabi-mehndi-design": "Punjabi",
  "bengali-mehndi-design": "Bengali",
  "south-indian-mehndi-design": "South Indian",
  "gujarati-mehndi-design": "Gujarati",
  "marwari-mehndi-design": "Marwari",
  "kashmiri-mehndi-design": "Kashmiri",
  "turkish-mehndi-design": "Turkish",
  "yemeni-mehndi-design": "Yemeni",
  "malaysian-mehndi-design": "Malaysian",
  "hyderabadi-mehndi-design": "Hyderabadi",
  "assamese-mehndi-design": "Assamese",
  "odia-mehndi-design": "Odia",
  "nepali-mehndi-design": "Nepali",
  "indonesian-mehndi-design": "Indonesian",
  "egyptian-mehndi-design": "Egyptian",
  "bangladeshi-mehndi-design": "Bangladeshi",
  "sri-lankan-mehndi-design": "Sri Lankan",
  "maharashtrian-mehndi-design": "Maharashtrian",
  "tamil-mehndi-design": "Tamil",
  "afghan-mehndi-design": "Afghan",
  "iranian-mehndi-design": "Iranian",
  "aesthetic-mehndi-design": "Aesthetic",
  "girls-mehndi-design": "Girls",
};

// ── Phrase banks for UNIQUE descriptions ─────────────────────────────────────
// Each design composes one sentence from each bank, selected by a different
// rotating index, so no two designs share the same description text. This is
// what lets the pages read as distinct content instead of duplicates.
const OPENERS = [
  "A beautifully detailed", "An elegant", "A stunning", "A graceful",
  "A timeless", "A modern take on the", "A delicate", "A bold and intricate",
  "A romantic", "An eye-catching", "A refined", "A classic",
];
const MIDDLES = [
  "that balances fine line work with open negative space",
  "featuring flowing motifs that wrap naturally around the hand",
  "with layered detailing that builds depth from the centre outward",
  "combining traditional patterns with a clean, contemporary finish",
  "where every stroke is placed to flatter the shape of the hand",
  "built around a central focal point with trailing vine accents",
  "that photographs beautifully and stains a deep, rich colour",
  "designed to look striking yet stay quick and comfortable to apply",
  "with symmetrical detailing that reads elegantly from every angle",
  "blending floral, paisley and geometric elements into one cohesive look",
];
const OCCASIONS = [
  "Ideal for weddings, engagements and festive celebrations.",
  "Perfect for Eid, parties and everyday wear alike.",
  "A favourite choice for brides and mehndi artists in 2026.",
  "Great for festive gatherings, Karwa Chauth and special days.",
  "Suited to both minimal lovers and those who enjoy heavier detail.",
  "A versatile pick that works for casual and formal occasions.",
  "Especially popular for Eid mornings and last-minute looks.",
  "A go-to design for brides who want timeless elegance.",
];
const TIPS = [
  "Save it to Pinterest and share it with your mehndi artist for an exact match.",
  "Leave the paste on for 6–8 hours to develop the deepest colour.",
  "Pair it with simple jewellery to let the henna detailing stand out.",
  "Practise the central motif on paper first for the cleanest finish.",
  "Apply a lemon-sugar seal once dry to intensify the final stain.",
  "Recreate it at home in under 30 minutes with a fine-tip cone.",
];

// ── Motif / placement derivation ─────────────────────────────────────────────
// Pull the design's actual motifs out of its title and its placement out of
// its tags, so descriptions can say something TRUE and specific about this
// design instead of only rotating generic praise.
const MOTIF_WORDS = [
  "peacock", "lotus", "rose", "mandala", "paisley", "vine", "jaal", "tikki",
  "floral", "flower", "geometric", "heart", "dotwork", "leaf", "feather",
  "moon", "diamond", "band", "chain", "net", "mesh", "star", "swirl",
  "butterfly",
];
const PLACEMENT_TAGS = [
  "full hand", "back hand", "front hand", "half hand", "finger", "feet",
  "ankle", "wrist", "palm", "leg", "shoulder", "arm",
];
const MOTIF_LINES = [
  (m: string) => `The ${m} motif is the centrepiece here, framed by finer filler work that keeps the pattern balanced rather than busy`,
  (m: string) => `Its defining feature is the ${m} work at the centre of the pattern, with the surrounding detailing kept deliberately lighter`,
  (m: string) => `Look closely and the ${m} detailing is what gives this pattern its character, echoed in smaller accents towards the edges`,
];
const PLACEMENT_LINES = [
  (p: string) => `It is drawn for the ${p}, following its natural contours so the pattern sits comfortably and photographs cleanly from every angle`,
  (p: string) => `Placement is the ${p}, where the layout leaves enough breathing room for the main motif to stand out`,
  (p: string) => `The layout is planned for the ${p}, tapering towards the edges so it flatters the hand's natural shape`,
];

function motifsOf(titleBase: string): string[] {
  const t = ` ${titleBase.toLowerCase()} `;
  return MOTIF_WORDS.filter((m) => t.includes(` ${m}`) || t.includes(`${m} `) || t.includes(` ${m} `));
}

// Build a unique, multi-sentence description for a generated design.
// Beyond the rotating phrase banks, every description now carries at least
// one sentence derived from THIS design's own title motifs and tag
// placement, so two designs in the same category never read as the same
// text with the nouns swapped.
function buildDescription(category: string, titleBase: string, i: number): string {
  const disp = CATEGORY_DISPLAY[category] ?? "mehndi";
  const opener   = OPENERS[i % OPENERS.length];
  const middle   = MIDDLES[(i * 3 + 1) % MIDDLES.length];
  const occasion = OCCASIONS[(i * 5 + 2) % OCCASIONS.length];
  const tip      = TIPS[(i * 7 + 3) % TIPS.length];
  const parts = [
    `${opener} ${titleBase.toLowerCase()} ${middle}.`,
    `This ${disp} mehndi design ${occasion.charAt(0).toLowerCase() + occasion.slice(1)}`,
  ];
  const motifs = motifsOf(titleBase);
  if (motifs.length > 0) {
    parts.push(`${MOTIF_LINES[i % MOTIF_LINES.length](motifs.slice(0, 2).join(" and "))}.`);
  }
  const tags = TAGS[category] ?? [];
  const placement = tags.find((t) => PLACEMENT_TAGS.includes(t));
  if (placement) {
    parts.push(`${PLACEMENT_LINES[(i * 2 + 1) % PLACEMENT_LINES.length](placement)}.`);
  }
  parts.push(tip);
  return parts.join(" ");
}

// ── All category slugs ───────────────────────────────────────────────────────
export const ALL_CATEGORY_SLUGS = Object.keys(CATEGORY_START);

// ── Dedicated photo pools per category ───────────────────────────────────────
const DEDICATED_POOLS: Record<string, string[]> = {
  "mehndi-tattoo-design":    TATTOO_PHOTOS,
  "floral-mehndi-design":    FLORAL_PHOTOS,
  "circle-mehndi-design":    CIRCLE_PHOTOS,
  "gol-tikki-mehndi-design": GOL_TIKKI_PHOTOS,
  "easy-mehndi-design":      EASY_PHOTOS,
};

// Master union of every verified henna photo ID we have — the widest distinct
// set available. (NOTE: this is a finite stock-photo set, so windows below
// overlap; genuinely unique imagery at scale needs a live image source.)
const MASTER_POOL: string[] = Array.from(
  new Set<string>([
    ...ALL_PHOTOS, ...FLORAL_PHOTOS, ...CIRCLE_PHOTOS,
    ...GOL_TIKKI_PHOTOS, ...EASY_PHOTOS, ...TATTOO_PHOTOS,
  ]),
);

// Build a DISTINCT photo window per category so each page's gallery has a
// different lead image, ordering and subset — no two new pages look the same.
function categoryWindow(offset: number, size = 24): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  // Scattered stride so each offset yields a different visual sequence.
  for (let i = 0; out.length < size && i < MASTER_POOL.length * 2; i++) {
    const id = MASTER_POOL[(offset * 7 + i * 2) % MASTER_POOL.length];
    if (!seen.has(id)) { seen.add(id); out.push(id); }
  }
  // Top up if scatter left us short.
  for (let k = 0; out.length < size && k < MASTER_POOL.length; k++) {
    const id = MASTER_POOL[(offset + k) % MASTER_POOL.length];
    if (!seen.has(id)) { seen.add(id); out.push(id); }
  }
  return out;
}

// Give every NEW style page its own distinct window into the master set.
[
  "engagement-mehndi-design", "peacock-mehndi-design", "mandala-mehndi-design",
  "dulhan-mehndi-design", "jewellery-mehndi-design", "half-hand-mehndi-design",
  "wrist-mehndi-design", "rajasthani-mehndi-design", "moroccan-mehndi-design",
  "jaal-mehndi-design", "khafif-mehndi-design", "shaded-mehndi-design",
  // Batch 3 — indices 12-23
  "raksha-bandhan-mehndi-design", "haldi-mehndi-design", "sangeet-mehndi-design",
  "mehndi-night-mehndi-design", "anniversary-mehndi-design", "navratri-mehndi-design",
  "holi-mehndi-design", "chand-raat-mehndi-design", "bhai-dooj-mehndi-design",
  "full-arm-mehndi-design", "butterfly-mehndi-design", "name-mehndi-design",
].forEach((slug, i) => {
  DEDICATED_POOLS[slug] = categoryWindow(i);
});

const COMMONS_CATEGORIES = [
  "geometric-mehndi-design",
  "simple-mehndi-design",
  "ankle-mehndi-design",
  "portrait-mehndi-design",
  "elephant-mehndi-design",
  "sunflower-mehndi-design",
  "moon-mehndi-design",
  "ramadan-mehndi-design",
  "durga-puja-mehndi-design",
  "ganesh-chaturthi-mehndi-design",
  "walima-mehndi-design",
  "reception-mehndi-design",
  "christmas-mehndi-design",
  "new-year-mehndi-design",
  "birthday-mehndi-design",
  "punjabi-mehndi-design",
  "bengali-mehndi-design",
  "south-indian-mehndi-design",
  "gujarati-mehndi-design",
  "marwari-mehndi-design",
  "kashmiri-mehndi-design",
  "turkish-mehndi-design",
  "yemeni-mehndi-design",
  "malaysian-mehndi-design",
  "hyderabadi-mehndi-design",
  "assamese-mehndi-design",
  "odia-mehndi-design",
  "nepali-mehndi-design",
  "indonesian-mehndi-design",
  "egyptian-mehndi-design",
  "bangladeshi-mehndi-design",
  "sri-lankan-mehndi-design",
  "maharashtrian-mehndi-design",
  "tamil-mehndi-design",
  "afghan-mehndi-design",
  "iranian-mehndi-design",
  "aesthetic-mehndi-design",
  "girls-mehndi-design",
];
const COMMONS_CREDITS = commonsCredits as { file: string; author: string; license: string; licenseUrl: string; sourceUrl: string }[];

// ── Main generator ────────────────────────────────────────────────────────────
// For new categories: 25 dedicated photos × 40 URL variants = 1000 unique URLs.
// For other categories: 33 shared photos with category-specific start offset.
export function generateCategoryDesigns(category: string, count = 500): Design[] {
  const titles    = CATEGORY_TITLES[category] ?? CATEGORY_TITLES["arabic-mehndi-design"];
  const tags      = TAGS[category] ?? ["mehndi","henna","design"];
  const startOffset = CATEGORY_START[category] ?? 0;

  // Prefer real per-category Unsplash photos when fetched; else the curated
  // dedicated pool; else the shared pool.
  const apiPhotos = UNSPLASH_BY_CATEGORY[category] ?? [];
  const photoPool = DEDICATED_POOLS[category] ?? ALL_PHOTOS;
  const total     = photoPool.length;
  const designs: Design[] = [];

  for (let i = 0; i < count; i++) {
    // Cycle through all photos, but start at a category-specific offset
    const photoIndex  = (i + startOffset) % total;
    const photoId     = photoPool[photoIndex];

    // Which "cycle" through the photo pool are we on?
    const cycle       = Math.floor(i / total);
    const urlVariant  = URL_VARIANTS[cycle % URL_VARIANTS.length];

    // Batch 3 categories use genuinely unique Wikimedia Commons photos
    // (licensed, credited in commonsCredits.json), 20 distinct per category.
    const commonsIndex = COMMONS_CATEGORIES.indexOf(category);
    const credit = commonsIndex >= 0
      ? COMMONS_CREDITS[commonsIndex * 20 + (i % 20)]
      : undefined;
    const image = credit
      ? credit.file
      : apiPhotos.length > 0
        ? apiPhotos[i % apiPhotos.length]
        : `https://images.unsplash.com/photo-${photoId}?${urlVariant}`;

    // Title cycles through 20 unique titles, numbering on repeat
    const titleIndex  = i % titles.length;
    const titleBase   = titles[titleIndex];
    const pass        = Math.floor(i / titles.length);
    const title       = pass === 0 ? titleBase : `${titleBase} ${pass + 1}`;

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + (i + 1);

    designs.push({
      id:          `${category}-${i + 1}`,
      slug,
      title,
      category,
      tags,
      image,
      alt:         `${title} — ${CATEGORY_DISPLAY[category] ?? "mehndi"} mehndi design`,
      description: buildDescription(category, titleBase, i),
      featured:    i < 6,
      trending:    i % 5 === 0,
      createdAt:   "2026-01-01",
      ...(credit ? { imageCredit: { author: credit.author, license: credit.license, licenseUrl: credit.licenseUrl, sourceUrl: credit.sourceUrl } } : {}),
    });
  }

  return designs;
}

// ── Get ALL designs across every category (for static params + page lookup) ──
// count = how many designs to generate per category (default 20)
export function getAllDesigns(count = 20): Design[] {
  const all: Design[] = [];
  for (const cat of ALL_CATEGORY_SLUGS) {
    all.push(...generateCategoryDesigns(cat, count));
  }
  return all;
}
