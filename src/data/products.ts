import type { ProductKey, SkinKey } from "@/lib/assets";

export type ThemeTimeMode = "morning" | "night" | "anytime";

export type ConcernKey =
  | "pimples"
  | "dark-spots"
  | "tanning"
  | "dullness"
  | "rough-texture";

export type StepRole =
  | "cleanse"
  | "moisturise"
  | "protect"
  | "optional-serum"
  | "anytime-lip";

export type BottleShape =
  | "rounded-pump"
  | "tall-pump"
  | "barrel-oval"
  | "wide-airless"
  | "glass-dropper"
  | "keychain-balm";

export type SymbolMode = "morning" | "night" | "anytime" | "both";

export interface Variant {
  skin: SkinKey;
  texture: string;
  tactileFinish: string;
  heroActive: string;
  knowNote: string;
  thinkNote: string;
  keyIngredients: string[];
  accentColor: string;
  glassTintColor: string;
  ringCount: 1 | 2 | 3;
}

export interface Product {
  number: string;
  key: ProductKey;
  name: string;
  size: string;
  benefit: string;
  time: string;
  timeGroup: ThemeTimeMode;
  symbolMode: SymbolMode;
  stepRole: StepRole;
  mrpInr: number;
  supplyDays: number;
  dimensionsMm: string;
  bottleShape: BottleShape;
  concernsTargeted: ConcernKey[];
  howTo: string[];
  caution: string;
  optional: boolean;
  bestseller?: boolean;
  capType: string;
  spfNote?: string;
  variants: Record<SkinKey, Variant>;
}

export interface KitBundleSpec {
  id: "starter-3-step" | "complete-6-system";
  label: string;
  subtitle: string;
  includedKeys: ProductKey[];
  bundlePriceInr: number;
  compareAtMrpInr: number;
  supplyDays: number;
}

export const CONCERN_META: Record<
  ConcernKey,
  { key: ConcernKey; label: string; shortNote: string }
> = {
  pimples: {
    key: "pimples",
    label: "Pimples",
    shortNote: "Keep cleansing gentle and avoid harsh scrubbing.",
  },
  "dark-spots": {
    key: "dark-spots",
    label: "Dark spots",
    shortNote: "Daily sunscreen helps stop spots from darkening further.",
  },
  tanning: {
    key: "tanning",
    label: "Tanning",
    shortNote: "Apply sunscreen 15 minutes before sun and reapply outdoors.",
  },
  dullness: {
    key: "dullness",
    label: "Dullness",
    shortNote: "Consistent cleansing + hydration restores a fresher feel.",
  },
  "rough-texture": {
    key: "rough-texture",
    label: "Rough texture",
    shortNote: "Barrier hydration helps smooth dry, uneven patches.",
  },
};

export const ALL_CONCERNS: ConcernKey[] = [
  "pimples",
  "dark-spots",
  "tanning",
  "dullness",
  "rough-texture",
];

export const SKIN_META: Record<
  SkinKey,
  {
    key: SkinKey;
    label: string;
    accentColor: string;
    glassTintColor: string;
    liquidColor: string;
    tintBg: string;
    borderTint: string;
    ringCount: 1 | 2 | 3;
    tactileFinish: string;
    systemHeadline: string;
    systemThesis: string;
    summary: string;
  }
> = {
  dry: {
    key: "dry",
    label: "Dry",
    accentColor: "#C88963",
    glassTintColor: "#E5AF67",
    liquidColor: "#D69445",
    tintBg: "#F3E6DC",
    borderTint: "rgba(200, 137, 99, 0.45)",
    ringCount: 1,
    tactileFinish: "Amber glass + raised barrier rings",
    systemHeadline: "Dry Skin System",
    systemThesis:
      "Warm amber glass formulas with Ceramide NP, Urea, Panthenol, and Squalane so tight skin never feels stripped.",
    summary: "Feels tight, rough, or flaky after washing.",
  },
  oily: {
    key: "oily",
    label: "Oily",
    accentColor: "#398C86",
    glassTintColor: "#7EC7BE",
    liquidColor: "#5AAEA5",
    tintBg: "#E0ECEA",
    borderTint: "rgba(57, 140, 134, 0.45)",
    ringCount: 2,
    tactileFinish: "Aqua-teal glass + 2 tactile ribs",
    systemHeadline: "Oily Skin System",
    systemThesis:
      "Cool aqua-teal glass gels and matte fluids with Salicylic Acid, Niacinamide, Zinc PCA, and Silica for humid campus days.",
    summary: "Looks shiny across forehead, nose, or cheeks by afternoon.",
  },
  normal: {
    key: "normal",
    label: "Normal",
    accentColor: "#92A47A",
    glassTintColor: "#B3C99F",
    liquidColor: "#96B081",
    tintBg: "#E9EDE2",
    borderTint: "rgba(146, 164, 122, 0.45)",
    ringCount: 3,
    tactileFinish: "Sage glass + 3 tactile ribs",
    systemHeadline: "Normal Skin System",
    systemThesis:
      "Botanical sage glass essentials with Panthenol, Allantoin, Squalane, and Vitamin C—balanced for mixed or steady skin.",
    summary: "Feels comfortable and balanced most of the day.",
  },
};

export const COMMON_CAUTION =
  "For external use only. Store in a cool, dry place. Patch test before first use. Avoid eyes.";

export const PRODUCTS: Product[] = [
  {
    number: "01",
    key: "facewash",
    name: "Face Wash",
    size: "100 ml",
    benefit: "Washes off dirt and sweat without stripping.",
    time: "Morning & after sweat",
    timeGroup: "morning",
    symbolMode: "morning",
    stepRole: "cleanse",
    mrpInr: 249,
    supplyDays: 45,
    dimensionsMm: "138 × 58 × 58 mm",
    bottleShape: "rounded-pump",
    concernsTargeted: ["pimples", "dullness", "rough-texture"],
    howTo: [
      "Wet face with clean water.",
      "Pump a small amount and gently massage on wet face for 30 seconds.",
      "Rinse clean and pat dry.",
    ],
    caution: COMMON_CAUTION,
    optional: false,
    bestseller: true,
    capType: "Navy locking lotion pump",
    variants: {
      dry: {
        skin: "dry",
        texture: "Gentle non-stripping gel wash",
        tactileFinish: "Amber glass + smooth base ring",
        heroActive: "Ceramides + Panthenol",
        knowNote: "Washes off dirt without leaving skin tight.",
        thinkNote: "Washing your face isn't fancy. It's basic.",
        keyIngredients: [
          "Ceramide NP",
          "Panthenol",
          "Glycerin",
          "Sodium Cocoyl Isethionate",
          "Allantoin",
        ],
        accentColor: "#C88963",
        glassTintColor: "#E5AF67",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Clear foaming gel wash",
        tactileFinish: "Aqua-teal glass + 2 tactile ribs",
        heroActive: "Salicylic Acid + Coco-Betaine",
        knowNote: "Washes away extra oil and dirt.",
        thinkNote: "Oily skin needs care, not harsh scrubbing.",
        keyIngredients: ["Salicylic Acid", "Coco-Betaine", "Glycerin"],
        accentColor: "#398C86",
        glassTintColor: "#7EC7BE",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Balanced daily gel wash",
        tactileFinish: "Sage glass + 3 tactile ribs",
        heroActive: "Panthenol + Betaine",
        knowNote: "Washes off daily dirt and sweat.",
        thinkNote: "Good skin still needs basic care.",
        keyIngredients: ["Panthenol", "Betaine", "Sodium Cocoyl Glycinate"],
        accentColor: "#92A47A",
        glassTintColor: "#B3C99F",
        ringCount: 3,
      },
    },
  },
  {
    number: "02",
    key: "cleanser",
    name: "Cleanser",
    size: "150 ml",
    benefit: "At night, lifts sunscreen, oil, and grime.",
    time: "Night",
    timeGroup: "night",
    symbolMode: "night",
    stepRole: "cleanse",
    mrpInr: 299,
    supplyDays: 45,
    dimensionsMm: "156 × 54 × 54 mm",
    bottleShape: "tall-pump",
    concernsTargeted: ["pimples", "dullness", "rough-texture"],
    howTo: [
      "Massage 1 to 2 pumps onto face at night to lift sunscreen and grime.",
      "Rinse well.",
    ],
    caution: COMMON_CAUTION,
    optional: false,
    capType: "Navy locking pump",
    variants: {
      dry: {
        skin: "dry",
        texture: "Soft cushion gel cleanser",
        tactileFinish: "Amber glass + top/bottom tactile rings",
        heroActive: "Squalane + Glycerin",
        knowNote: "At night, helps lift sunscreen and grime.",
        thinkNote: "Clean skin doesn't need to feel stripped.",
        keyIngredients: [
          "Squalane",
          "Glycerin",
          "Cocamidopropyl Betaine",
          "Panthenol",
        ],
        accentColor: "#C88963",
        glassTintColor: "#E5AF67",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Water-light gel cleanser",
        tactileFinish: "Aqua-teal glass + top/bottom rings",
        heroActive: "Niacinamide + Decyl Glucoside",
        knowNote: "At night, removes sunscreen, oil and grime.",
        thinkNote: "A tight face isn't a cleaner face.",
        keyIngredients: ["Niacinamide", "Decyl Glucoside", "Glycerin"],
        accentColor: "#398C86",
        glassTintColor: "#7EC7BE",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Milky-light night cleanser",
        tactileFinish: "Sage glass + 3 base tactile ribs",
        heroActive: "Allantoin + Lauryl Glucoside",
        knowNote: "At night, removes sunscreen and grime.",
        thinkNote: "End your day with a clean face.",
        keyIngredients: [
          "Allantoin",
          "Lauryl Glucoside",
          "Aloe Barbadensis Leaf Juice",
        ],
        accentColor: "#92A47A",
        glassTintColor: "#B3C99F",
        ringCount: 3,
      },
    },
  },
  {
    number: "03",
    key: "sunscreen",
    name: "Sunscreen",
    size: "50 ml",
    benefit: "Last morning step. Reapply outdoors.",
    time: "Morning",
    timeGroup: "morning",
    symbolMode: "morning",
    stepRole: "protect",
    mrpInr: 349,
    supplyDays: 45,
    dimensionsMm: "118 × 68 × 38 mm",
    bottleShape: "barrel-oval",
    concernsTargeted: ["tanning", "dark-spots", "dullness"],
    howTo: [
      "Apply generously 15 minutes before sun as your last morning step.",
      "Reapply every 2 hours outdoors and after sweating.",
    ],
    caution: COMMON_CAUTION,
    optional: false,
    bestseller: true,
    capType: "Metallic pump + crystal over-cap",
    spfNote: "Broad-spectrum UV filters · pending final lab certificate",
    variants: {
      dry: {
        skin: "dry",
        texture: "Hydrating barrier fluid",
        tactileFinish: "Amber oval barrel + horizontal glass ribs",
        heroActive: "Zinc Oxide + Ceramide NP",
        knowNote: "Morning step protection without white cast.",
        thinkNote: "Skip the confusion. Not the care.",
        keyIngredients: [
          "Zinc Oxide",
          "Uvinul A Plus",
          "Tinosorb S",
          "Glycerin",
          "Ceramide NP",
          "Tocopherol",
        ],
        accentColor: "#C88963",
        glassTintColor: "#E5AF67",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Matte shine-control UV fluid",
        tactileFinish: "Aqua-teal oval barrel + horizontal ribs",
        heroActive: "UV Filters + Silica",
        knowNote: "Last morning step. Reapply every 2 hours outdoors.",
        thinkNote: "Oily skin needs sunscreen too.",
        keyIngredients: [
          "Zinc Oxide",
          "Uvinul A Plus",
          "Tinosorb S",
          "Silica",
          "Niacinamide",
        ],
        accentColor: "#398C86",
        glassTintColor: "#7EC7BE",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Weightless daily UV fluid",
        tactileFinish: "Sage oval barrel + horizontal ribs",
        heroActive: "UV Filters + Vitamin E",
        knowNote: "Last morning step. Reapply every 2 hours outdoors.",
        thinkNote: "Sun protection is an everyday habit.",
        keyIngredients: [
          "Zinc Oxide",
          "Uvinul A Plus",
          "Tinosorb S",
          "Tocopherol",
          "Panthenol",
        ],
        accentColor: "#92A47A",
        glassTintColor: "#B3C99F",
        ringCount: 3,
      },
    },
  },
  {
    number: "04",
    key: "moisturizer",
    name: "Moisturizer",
    size: "50 g",
    benefit: "Hydration without the heavy feel.",
    time: "Morning & night",
    timeGroup: "morning",
    symbolMode: "both",
    stepRole: "moisturise",
    mrpInr: 329,
    supplyDays: 45,
    dimensionsMm: "120 × 64 × 64 mm",
    bottleShape: "wide-airless",
    concernsTargeted: ["rough-texture", "dullness", "pimples"],
    howTo: [
      "Apply 1 to 2 pumps to clean face and neck morning and night.",
    ],
    caution: COMMON_CAUTION,
    optional: false,
    bestseller: true,
    capType: "Silver collar + navy airless pump",
    variants: {
      dry: {
        skin: "dry",
        texture: "Rich Urea + Ceramide cream",
        tactileFinish: "Wide amber glass + 2 base rings",
        heroActive: "Urea + Ceramide NP",
        knowNote: "Adds moisture and helps keep it in.",
        thinkNote: "Moisturizer is comfort, not makeup.",
        keyIngredients: ["Urea", "Ceramide NP", "Glycerin", "Cholesterol"],
        accentColor: "#C88963",
        glassTintColor: "#E5AF67",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Light water-gel hydration",
        tactileFinish: "Wide aqua-teal glass + base ribs",
        heroActive: "Hyaluronate + Dimethicone",
        knowNote: "Light hydration without a heavy feel.",
        thinkNote: "Oily skin still needs moisture.",
        keyIngredients: ["Sodium Hyaluronate", "Dimethicone", "Glycerin"],
        accentColor: "#398C86",
        glassTintColor: "#7EC7BE",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Non-greasy daily lotion",
        tactileFinish: "Wide sage glass + 3 top ribs",
        heroActive: "Squalane + Sodium PCA",
        knowNote: "Keeps skin comfortably hydrated.",
        thinkNote: "Don't wait for dryness to moisturize.",
        keyIngredients: ["Squalane", "Sodium PCA", "Glycerin"],
        accentColor: "#92A47A",
        glassTintColor: "#B3C99F",
        ringCount: 3,
      },
    },
  },
  {
    number: "05",
    key: "serum",
    name: "Serum",
    size: "30 ml",
    benefit: "Optional targeted step before moisturizer.",
    time: "Morning or night",
    timeGroup: "anytime",
    symbolMode: "both",
    stepRole: "optional-serum",
    mrpInr: 399,
    supplyDays: 45,
    dimensionsMm: "114 × 38 × 38 mm",
    bottleShape: "glass-dropper",
    concernsTargeted: ["dark-spots", "pimples", "dullness", "rough-texture"],
    howTo: [
      "Apply 2 to 3 drops to clean face before 04 Moisturizer, morning or night.",
    ],
    caution: COMMON_CAUTION,
    optional: true,
    capType: "Silver ring + navy glass dropper",
    variants: {
      dry: {
        skin: "dry",
        texture: "Cushion hydration drops",
        tactileFinish: "Slim amber glass + shoulder/base rings",
        heroActive: "Hyaluronate + Panthenol",
        knowNote: "Optional extra hydration, before moisturizer.",
        thinkNote: "You don't need ten steps.",
        keyIngredients: [
          "Sodium Hyaluronate",
          "Panthenol",
          "Glycerin",
          "Trehalose",
        ],
        accentColor: "#C88963",
        glassTintColor: "#E5AF67",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Shine-control clear drops",
        tactileFinish: "Slim aqua-teal glass + shoulder/base rings",
        heroActive: "Niacinamide + Zinc PCA",
        knowNote: "Optional step for shine, before moisturizer.",
        thinkNote: "One simple serum is enough.",
        keyIngredients: ["Niacinamide", "Zinc PCA", "Glycerin"],
        accentColor: "#398C86",
        glassTintColor: "#7EC7BE",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Antioxidant glow drops",
        tactileFinish: "Slim sage glass + triple tactile rings",
        heroActive: "Vitamin C + Vitamin E",
        knowNote: "Optional antioxidant step, before moisturizer.",
        thinkNote: "Skincare can stay simple.",
        keyIngredients: [
          "Sodium Ascorbyl Phosphate",
          "Tocopherol",
          "Glycerin",
        ],
        accentColor: "#92A47A",
        glassTintColor: "#B3C99F",
        ringCount: 3,
      },
    },
  },
  {
    number: "06",
    key: "lipbalm",
    name: "Lip Balm Pocket Pod",
    size: "4 g",
    benefit: "Softens. Supports. Goes anywhere.",
    time: "Anytime",
    timeGroup: "anytime",
    symbolMode: "anytime",
    stepRole: "anytime-lip",
    mrpInr: 149,
    supplyDays: 45,
    dimensionsMm: "86 × 26 × 26 mm",
    bottleShape: "keychain-balm",
    concernsTargeted: ["rough-texture", "dullness"],
    howTo: [
      "Twist base dial up and apply anytime.",
      "Clip onto keys or bag with the detachable carabiner.",
    ],
    caution: COMMON_CAUTION,
    optional: false,
    capType: "Twist base + navy cap + carabiner clip",
    variants: {
      dry: {
        skin: "dry",
        texture: "Nourishing matte balm stick",
        tactileFinish: "Clear stick + navy strap & carabiner",
        heroActive: "Shea Butter + Ceramide NP",
        knowNote: "All skin types lip care on your keys.",
        thinkNote: "Softens. Supports. Goes anywhere.",
        keyIngredients: ["Shea Butter", "Ceramide NP", "Squalane", "Vitamin E"],
        accentColor: "#C88963",
        glassTintColor: "#EFE6D6",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Nourishing matte balm stick",
        tactileFinish: "Clear stick + navy strap & carabiner",
        heroActive: "Shea Butter + Ceramide NP",
        knowNote: "All skin types lip care on your keys.",
        thinkNote: "Softens. Supports. Goes anywhere.",
        keyIngredients: ["Shea Butter", "Ceramide NP", "Squalane", "Vitamin E"],
        accentColor: "#398C86",
        glassTintColor: "#EFE6D6",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Nourishing matte balm stick",
        tactileFinish: "Clear stick + navy strap & carabiner",
        heroActive: "Shea Butter + Ceramide NP",
        knowNote: "All skin types lip care on your keys.",
        thinkNote: "Softens. Supports. Goes anywhere.",
        keyIngredients: ["Shea Butter", "Ceramide NP", "Squalane", "Vitamin E"],
        accentColor: "#92A47A",
        glassTintColor: "#EFE6D6",
        ringCount: 3,
      },
    },
  },
];

export const KIT_BUNDLES: Record<
  "starter-3-step" | "complete-6-system",
  KitBundleSpec
> = {
  "starter-3-step": {
    id: "starter-3-step",
    label: "3-Step Starter Kit",
    subtitle: "01 Face Wash + 04 Moisturizer + 03 Sunscreen (45-day supply)",
    includedKeys: ["facewash", "moisturizer", "sunscreen"],
    bundlePriceInr: 779,
    compareAtMrpInr: 927,
    supplyDays: 45,
  },
  "complete-6-system": {
    id: "complete-6-system",
    label: "Complete 6-Product System",
    subtitle: "Every AM, PM, and Anytime bottle matched to your skin type",
    includedKeys: [
      "facewash",
      "cleanser",
      "sunscreen",
      "moisturizer",
      "serum",
      "lipbalm",
    ],
    bundlePriceInr: 1429,
    compareAtMrpInr: 1774,
    supplyDays: 45,
  },
};

export interface RealGuyStory {
  id: string;
  name: string;
  campusTag: string;
  skin: SkinKey;
  routineDays: number;
  stepsUsed: string;
  quote: string;
}

export const REAL_GUYS_WALL: RealGuyStory[] = [
  {
    id: "aarav",
    name: "Aarav S.",
    campusTag: "2nd Year · Hostel Resident",
    skin: "oily",
    routineDays: 24,
    stepsUsed: "3 steps · Morning & Night",
    quote:
      "Used to scrub with bath soap twice a day and still looked greasy by 1 PM. The aqua-teal 2-ring bottles made 01 Wash, 04 Gel Moisturizer, and 03 Sunscreen effortless.",
  },
  {
    id: "rohan",
    name: "Rohan K.",
    campusTag: "Final Year · Campus Commuter",
    skin: "dry",
    routineDays: 19,
    stepsUsed: "3 steps + Pocket Pod",
    quote:
      "After morning bike rides my cheeks always felt tight and flaky. Switching to the amber 1-ring Ceramide wash and Urea moisturizer stopped that papery tightness.",
  },
  {
    id: "kabir",
    name: "Kabir M.",
    campusTag: "3rd Year · Gym + Classes",
    skin: "oily",
    routineDays: 30,
    stepsUsed: "3 steps · Unskippable Badge",
    quote:
      "The A6 card stuck right next to my hostel mirror made it feel like a gym streak instead of skincare homework. Zero confusion on what goes first.",
  },
  {
    id: "dev",
    name: "Dev P.",
    campusTag: "1st Year · Architecture",
    skin: "normal",
    routineDays: 14,
    stepsUsed: "3 steps · Starting from zero",
    quote:
      "My skin check tied between dry and oily so it put me on Normal (3 rings). Simple morning order, takes 90 seconds before studio.",
  },
];

export interface BeginnerFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BEGINNER_FAQS: BeginnerFaqItem[] = [
  {
    id: "three-steps",
    question: "Why only 3 core steps instead of 7 or 10?",
    answer:
      "Beginners quit routines that feel like chemistry homework. Cleanse (01/02), Moisturise (04), and Protect (03) cover 90% of daily campus needs in under two minutes.",
  },
  {
    id: "missed-day",
    question: "What happens if I miss a day in the 30-day challenge?",
    answer:
      "Nothing resets. The goal is returning the next morning or night—not perfection. Your progress bar keeps every completed day.",
  },
  {
    id: "oily-moisturizer",
    question: "If my skin is oily, should I skip moisturiser?",
    answer:
      "No. Skipping hydration can push skin to feel even oilier later. The Oily 2-ring Moisturiser uses Sodium Hyaluronate and light Dimethicone without a greasy feel.",
  },
  {
    id: "patch-test",
    question: "How do I patch test a new product?",
    answer:
      "Apply a pea-sized dab on your inner forearm or jawline once a day for 48 hours. If stinging, redness, or itching appears, stop and consult a dermatologist.",
  },
  {
    id: "concept-status",
    question: "Are UN'SKIP products currently on sale or dermatologist-tested?",
    answer:
      "This is a competition concept prototype. Products are not yet on sale, and all formulas, SPF ratings, and assessment prompts are marked for formulator and dermatologist review before commercial launch.",
  },
];

export interface MythFactItem {
  id: string;
  topic: string;
  myth: string;
  fact: string;
  takeaway: string;
}

export const MYTH_VS_FACTS: MythFactItem[] = [
  {
    id: "bar-soap",
    topic: "Cleansing",
    myth: "Regular bath soap cleans your face just as well as face wash.",
    fact: "Most bar soaps are strongly alkaline and strip away surface lipids, leaving skin tight, flaky, or rebounding with excess oil.",
    takeaway: "Use 01 Face Wash matched to Dry, Oily, or Normal skin.",
  },
  {
    id: "oily-hydration",
    topic: "Moisturising",
    myth: "Oily skin does not need any moisturiser.",
    fact: "Dehydrated oily skin still needs water-binding hydration like Sodium Hyaluronate and Glycerin in a non-greasy base.",
    takeaway: "Pick the 2-ring Hyaluronate + Dimethicone 04 Moisturizer.",
  },
  {
    id: "brown-skin-spf",
    topic: "Sun Protection",
    myth: "Indian skin tones only need sunscreen at the beach.",
    fact: "Daily 15-minute walks between hostel, mess, and classes still expose skin to UVA/UVB that worsens tanning and post-pimple dark marks.",
    takeaway: "Finish every morning with 03 Sunscreen 15 minutes before sun.",
  },
  {
    id: "ten-steps",
    topic: "Consistency",
    myth: "More serums and steps automatically give better skin.",
    fact: "Layering 6 harsh actives often triggers irritation and stinging. Three simple steps followed for 30 days outperform an abandoned shelf.",
    takeaway: "Lock Cleanse + Moisturise + Protect first; keep 05 Serum optional.",
  },
  {
    id: "razor-care",
    topic: "Shaving",
    myth: "Stinging alcohol splashes prevent razor bumps.",
    fact: "High-alcohol splashes dry out freshly shaved skin. Rinsing lukewarm and applying barrier moisturiser calms friction far better.",
    takeaway: "Moisturise right after shaving; patch test if skin stings often.",
  },
];

export const PRODUCT_MAP: Record<ProductKey, Product> = PRODUCTS.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<ProductKey, Product>
);

export const ALL_SKINS: SkinKey[] = ["dry", "oily", "normal"];

export function validateProductCatalog(): void {
  let variantCount = 0;
  for (const product of PRODUCTS) {
    if (product.mrpInr <= 0 || product.supplyDays <= 0) {
      throw new Error(`Invalid pricing metadata for product "${product.key}".`);
    }
    if (!product.dimensionsMm || product.howTo.length === 0) {
      throw new Error(
        `Incomplete packaging/howTo for product "${product.key}".`
      );
    }
    for (const skin of ALL_SKINS) {
      const variant = product.variants[skin];
      if (!variant) {
        throw new Error(
          `Missing variant "${skin}" for product "${product.key}".`
        );
      }
      if (variant.keyIngredients.length === 0) {
        throw new Error(
          `Variant "${product.key}-${skin}" has no key ingredients.`
        );
      }
      variantCount += 1;
    }
  }
  if (variantCount !== 18) {
    throw new Error(`Expected 18 product variants, found ${variantCount}.`);
  }
}

validateProductCatalog();

export function getProductByKey(key: string): Product | undefined {
  return PRODUCTS.find((p) => p.key === key);
}

export function isSkinKey(value: string): value is SkinKey {
  return value === "dry" || value === "oily" || value === "normal";
}

export function formatPerDayInr(priceInr: number, days = 45): string {
  return `₹${(priceInr / days).toFixed(2)}/day`;
}
