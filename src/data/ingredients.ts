import type { ProductKey, SkinKey } from "@/lib/assets";
import { ALL_SKINS, PRODUCTS } from "@/data/products";

export interface Ingredient {
  key: string;
  name: string;
  plainMeaning: string;
  usedIn: ProductKey[];
  skins: SkinKey[];
  status: "pending expert review";
}

const INGREDIENT_DEFINITIONS: Array<{
  key: string;
  name: string;
  plainMeaning: string;
}> = [
  {
    key: "glycerin",
    name: "Glycerin",
    plainMeaning:
      "Attracts and holds water in the outer layer of skin so washing or moisturizing does not feel drying.",
  },
  {
    key: "panthenol",
    name: "Panthenol",
    plainMeaning:
      "Vitamin B5 that soothes skin and keeps it feeling comfortable after washing.",
  },
  {
    key: "ceramide-np",
    name: "Ceramide NP",
    plainMeaning:
      "Skin-identical lipids that support the outer moisture barrier.",
  },
  {
    key: "salicylic-acid",
    name: "Salicylic Acid",
    plainMeaning:
      "An oil-soluble exfoliant that helps unclog pores and clear extra oil.",
  },
  {
    key: "coco-betaine",
    name: "Coco-Betaine",
    plainMeaning:
      "A gentle coconut-derived cleanser that lifts daily oil and grime without harshness.",
  },
  {
    key: "betaine",
    name: "Betaine",
    plainMeaning:
      "An amino-acid humectant that helps skin hold water comfortably.",
  },
  {
    key: "sodium-cocoyl-glycinate",
    name: "Sodium Cocoyl Glycinate",
    plainMeaning:
      "A mild amino-acid cleansing agent that rinses clean without leaving tightness.",
  },
  {
    key: "sodium-cocoyl-isethionate",
    name: "Sodium Cocoyl Isethionate",
    plainMeaning:
      "A creamy, gentle surfactant suited for dry or easily tight skin.",
  },
  {
    key: "allantoin",
    name: "Allantoin",
    plainMeaning:
      "A calming skin-soothing molecule commonly used to reduce surface roughness.",
  },
  {
    key: "niacinamide",
    name: "Niacinamide",
    plainMeaning:
      "Vitamin B3 used to help balance surface oil and calm uneven tone.",
  },
  {
    key: "decyl-glucoside",
    name: "Decyl Glucoside",
    plainMeaning:
      "A mild sugar-derived cleanser designed to rinse away sunscreen cleanly.",
  },
  {
    key: "lauryl-glucoside",
    name: "Lauryl Glucoside",
    plainMeaning:
      "A gentle plant-derived cleanser that lifts buildup smoothly at night.",
  },
  {
    key: "cocamidopropyl-betaine",
    name: "Cocamidopropyl Betaine",
    plainMeaning:
      "A soft-lathering gentle cleansing agent that supports skin comfort.",
  },
  {
    key: "aloe-barbadensis-leaf-juice",
    name: "Aloe Barbadensis Leaf Juice",
    plainMeaning:
      "Light botanical hydration that leaves skin feeling calm after cleansing.",
  },
  {
    key: "squalane",
    name: "Squalane",
    plainMeaning:
      "A lightweight, non-greasy emollient that softens dry areas and supports skin comfort.",
  },
  {
    key: "urea",
    name: "Urea",
    plainMeaning:
      "Holds water inside dry outer layers while gently smoothing flaky, rough patches.",
  },
  {
    key: "cholesterol",
    name: "Cholesterol",
    plainMeaning:
      "Works alongside Ceramide NP to reinforce the skin's natural moisture barrier.",
  },
  {
    key: "sodium-hyaluronate",
    name: "Sodium Hyaluronate",
    plainMeaning:
      "Water-binding salt form of hyaluronic acid that hydrates without oiliness.",
  },
  {
    key: "dimethicone",
    name: "Dimethicone",
    plainMeaning:
      "Forms a breathable, non-greasy protective seal to keep moisture inside.",
  },
  {
    key: "sodium-pca",
    name: "Sodium PCA",
    plainMeaning:
      "A naturally occurring humectant that binds water in normal or balanced skin.",
  },
  {
    key: "trehalose",
    name: "Trehalose",
    plainMeaning:
      "A plant sugar humectant that helps skin hold onto hydration in dry AC or wind.",
  },
  {
    key: "sodium-ascorbyl-phosphate",
    name: "Sodium Ascorbyl Phosphate",
    plainMeaning:
      "A gentle, stable Vitamin C derivative that helps brighten dull skin tone.",
  },
  {
    key: "tocopherol",
    name: "Tocopherol",
    plainMeaning:
      "Vitamin E antioxidant that helps protect skin lipids alongside UV filters.",
  },
  {
    key: "zinc-oxide",
    name: "Zinc Oxide",
    plainMeaning:
      "A mineral UV filter used in sunscreens to help block UVA and UVB rays.",
  },
  {
    key: "uvinul-a-plus",
    name: "Uvinul A Plus",
    plainMeaning:
      "DHHB modern UVA filter that helps guard against tanning and photoaging.",
  },
  {
    key: "tinosorb-s",
    name: "Tinosorb S",
    plainMeaning:
      "BEMT broad-spectrum UV filter covering both UVA and UVB wavelengths.",
  },
  {
    key: "silica",
    name: "Silica",
    plainMeaning:
      "Fine mineral powder that reduces shine for a clean matte finish.",
  },
  {
    key: "zinc-pca",
    name: "Zinc PCA",
    plainMeaning:
      "Helps control excess surface shine and sebum buildup throughout the day.",
  },
  {
    key: "shea-butter",
    name: "Shea Butter",
    plainMeaning:
      "Rich plant butter that softens dry or chapped lips.",
  },
  {
    key: "vitamin-e",
    name: "Vitamin E",
    plainMeaning:
      "An antioxidant that conditions lips and protects balm freshness.",
  },
];

export const INGREDIENTS: Ingredient[] = INGREDIENT_DEFINITIONS.map((def) => {
  const usedInSet = new Set<ProductKey>();
  const skinSet = new Set<SkinKey>();

  for (const product of PRODUCTS) {
    for (const skin of ALL_SKINS) {
      const variant = product.variants[skin];
      if (variant.keyIngredients.includes(def.name)) {
        usedInSet.add(product.key);
        skinSet.add(skin);
      }
    }
  }

  return {
    ...def,
    usedIn: Array.from(usedInSet),
    skins: Array.from(skinSet),
    status: "pending expert review",
  };
});

export function slugifyIngredient(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
