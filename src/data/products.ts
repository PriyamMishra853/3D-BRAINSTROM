import type { ProductKey, SkinKey } from "@/lib/assets";

export interface Variant {
  skin: SkinKey;
  texture: string;
  keyIngredients: string[];
  accentColor: string;
  ringCount: 1 | 2 | 3;
}

export interface Product {
  number: string;
  key: ProductKey;
  name: string;
  size: string;
  benefit: string;
  time: string;
  timeGroup: "morning" | "night" | "anytime";
  howTo: string[];
  caution: string;
  optional: boolean;
  capType: string;
  spfNote?: string;
  variants: Record<SkinKey, Variant>;
}

export const SKIN_META: Record<
  SkinKey,
  {
    key: SkinKey;
    label: string;
    accentColor: string;
    tintBg: string;
    borderTint: string;
    ringCount: 1 | 2 | 3;
    summary: string;
  }
> = {
  dry: {
    key: "dry",
    label: "Dry",
    accentColor: "#C88963",
    tintBg: "#F3E6DC",
    borderTint: "rgba(200, 137, 99, 0.45)",
    ringCount: 1,
    summary: "Feels tight, rough, or flaky after washing.",
  },
  oily: {
    key: "oily",
    label: "Oily",
    accentColor: "#398C86",
    tintBg: "#E0ECEA",
    borderTint: "rgba(57, 140, 134, 0.45)",
    ringCount: 2,
    summary: "Looks shiny across forehead, nose, or cheeks by afternoon.",
  },
  normal: {
    key: "normal",
    label: "Normal",
    accentColor: "#92A47A",
    tintBg: "#E9EDE2",
    borderTint: "rgba(146, 164, 122, 0.45)",
    ringCount: 3,
    summary: "Feels comfortable and balanced most of the day.",
  },
};

export const COMMON_CAUTION =
  "For external use only. Patch test before first use. Avoid eyes. Stop use if irritation occurs.";

export const PRODUCTS: Product[] = [
  {
    number: "01",
    key: "facewash",
    name: "Face Wash",
    size: "100 ml",
    benefit: "Wash. Rinse. You're done.",
    time: "Morning and after sweat",
    timeGroup: "morning",
    howTo: [
      "Wet face.",
      "Massage a small amount for 30 seconds.",
      "Rinse.",
      "Pat dry.",
    ],
    caution: COMMON_CAUTION,
    optional: false,
    capType: "Flip-top tube cap",
    variants: {
      dry: {
        skin: "dry",
        texture: "Creamy non-stripping wash",
        keyIngredients: ["Glycerin", "Panthenol", "Ceramides"],
        accentColor: "#C88963",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Light foaming gel wash",
        keyIngredients: ["Salicylic Acid", "Niacinamide", "Glycerin"],
        accentColor: "#398C86",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Balanced gentle gel wash",
        keyIngredients: ["Glycerin", "Panthenol", "Mild Amino Acid Cleansers"],
        accentColor: "#92A47A",
        ringCount: 3,
      },
    },
  },
  {
    number: "02",
    key: "cleanser",
    name: "Cleanser",
    size: "150 ml",
    benefit: "Take the day off your face.",
    time: "Night",
    timeGroup: "night",
    howTo: [
      "Massage 1 to 2 pumps to remove sunscreen and buildup.",
      "Rinse well.",
    ],
    caution: COMMON_CAUTION,
    optional: false,
    capType: "Locking pump",
    variants: {
      dry: {
        skin: "dry",
        texture: "Milky cushion lotion",
        keyIngredients: ["Glycerin", "Squalane", "Ceramides"],
        accentColor: "#C88963",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Water-light gel cleanser",
        keyIngredients: ["Glycerin", "Niacinamide", "Mild Gel Cleansers"],
        accentColor: "#398C86",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Soft lotion-to-water cleanser",
        keyIngredients: ["Glycerin", "Panthenol", "Light Emollients"],
        accentColor: "#92A47A",
        ringCount: 3,
      },
    },
  },
  {
    number: "03",
    key: "sunscreen",
    name: "Sunscreen",
    size: "50 ml",
    benefit: "Your daytime essential.",
    time: "Morning",
    timeGroup: "morning",
    howTo: [
      "Apply generously as the last morning step, 15 minutes before sun.",
      "Reapply every 2 hours outdoors and after sweating.",
    ],
    caution: COMMON_CAUTION,
    optional: false,
    capType: "Precision nozzle cap",
    spfNote: "SPF pending test",
    variants: {
      dry: {
        skin: "dry",
        texture: "Hydrating fluid lotion",
        keyIngredients: [
          "Zinc Oxide",
          "Uvinul A Plus",
          "Tinosorb S",
          "Glycerin",
          "Ceramides",
        ],
        accentColor: "#C88963",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Matte fast-dry fluid",
        keyIngredients: [
          "Zinc Oxide",
          "Uvinul A Plus",
          "Tinosorb S",
          "Niacinamide",
          "Silica",
        ],
        accentColor: "#398C86",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Weightless daily fluid",
        keyIngredients: ["Zinc Oxide", "Uvinul A Plus", "Tinosorb S", "Glycerin"],
        accentColor: "#92A47A",
        ringCount: 3,
      },
    },
  },
  {
    number: "04",
    key: "moisturizer",
    name: "Moisturizer",
    size: "50 g",
    benefit: "Hydration without the guesswork.",
    time: "Morning and night",
    timeGroup: "morning",
    howTo: ["Apply 1 to 2 pumps to clean face and neck."],
    caution: COMMON_CAUTION,
    optional: false,
    capType: "Airless pump",
    variants: {
      dry: {
        skin: "dry",
        texture: "Rich barrier cream",
        keyIngredients: ["Ceramides", "Hyaluronic Acid", "Glycerin", "Squalane"],
        accentColor: "#C88963",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Oil-free water gel",
        keyIngredients: ["Niacinamide", "Hyaluronic Acid", "Glycerin"],
        accentColor: "#398C86",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Everyday light lotion",
        keyIngredients: ["Glycerin", "Hyaluronic Acid", "Ceramides"],
        accentColor: "#92A47A",
        ringCount: 3,
      },
    },
  },
  {
    number: "05",
    key: "serum",
    name: "Serum",
    size: "30 ml",
    benefit: "One extra step, only if you want it.",
    time: "Morning or night",
    timeGroup: "anytime",
    howTo: ["Apply 2 to 3 drops' worth after cleansing, then moisturize."],
    caution: COMMON_CAUTION,
    optional: true,
    capType: "Dropper / controlled pump",
    variants: {
      dry: {
        skin: "dry",
        texture: "Cushiony hydration drops",
        keyIngredients: ["Hyaluronic Acid", "Panthenol"],
        accentColor: "#C88963",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Clear balancing drops",
        keyIngredients: ["Niacinamide", "Zinc PCA"],
        accentColor: "#398C86",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Light daily hydration drops",
        keyIngredients: ["Hyaluronic Acid", "Glycerin"],
        accentColor: "#92A47A",
        ringCount: 3,
      },
    },
  },
  {
    number: "06",
    key: "lipbalm",
    name: "Lip Balm Pocket Pod",
    size: "4 g",
    benefit: "Small product. Always within reach.",
    time: "Anytime",
    timeGroup: "anytime",
    howTo: ["Twist up a little and apply.", "Reapply as needed."],
    caution: COMMON_CAUTION,
    optional: false,
    capType: "Locking cap + keychain clip",
    variants: {
      dry: {
        skin: "dry",
        texture: "Nourishing matte balm",
        keyIngredients: ["Beeswax", "Shea Butter", "Ceramides", "Vitamin E"],
        accentColor: "#C88963",
        ringCount: 1,
      },
      oily: {
        skin: "oily",
        texture: "Nourishing matte balm",
        keyIngredients: ["Beeswax", "Shea Butter", "Ceramides", "Vitamin E"],
        accentColor: "#398C86",
        ringCount: 2,
      },
      normal: {
        skin: "normal",
        texture: "Nourishing matte balm",
        keyIngredients: ["Beeswax", "Shea Butter", "Ceramides", "Vitamin E"],
        accentColor: "#92A47A",
        ringCount: 3,
      },
    },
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

// Build-time validation: ensure all 18 variants exist and have required fields
export function validateProductCatalog(): void {
  let variantCount = 0;
  for (const product of PRODUCTS) {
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
