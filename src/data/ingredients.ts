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
      "Draws moisture into the outer layer of skin so washing or moisturizing does not feel drying.",
  },
  {
    key: "panthenol",
    name: "Panthenol",
    plainMeaning:
      "A form of vitamin B5 that helps keep skin feeling soft and calm after cleansing.",
  },
  {
    key: "ceramides",
    name: "Ceramides",
    plainMeaning:
      "Skin-identical lipids that support the outer moisture barrier.",
  },
  {
    key: "salicylic-acid",
    name: "Salicylic Acid",
    plainMeaning:
      "An oil-soluble exfoliant that helps clear excess oil and buildup inside pores.",
  },
  {
    key: "niacinamide",
    name: "Niacinamide",
    plainMeaning:
      "A form of vitamin B3 commonly used to help balance surface oil and support an even skin feel.",
  },
  {
    key: "mild-amino-acid-cleansers",
    name: "Mild Amino Acid Cleansers",
    plainMeaning:
      "Gentle cleansing agents that lift sweat and daily dirt without leaving skin feeling tight.",
  },
  {
    key: "squalane",
    name: "Squalane",
    plainMeaning:
      "A lightweight, non-greasy emollient that helps soften dry areas.",
  },
  {
    key: "mild-gel-cleansers",
    name: "Mild Gel Cleansers",
    plainMeaning:
      "Water-based surfactants designed to rinse away sunscreen and oil cleanly.",
  },
  {
    key: "light-emollients",
    name: "Light Emollients",
    plainMeaning:
      "Softening ingredients that help rinse-off cleansers glide smoothly without heavy residue.",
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
      "A modern UV filter that helps protect against UVA rays.",
  },
  {
    key: "tinosorb-s",
    name: "Tinosorb S",
    plainMeaning:
      "A broad-spectrum UV filter that helps cover both UVA and UVB wavelengths.",
  },
  {
    key: "silica",
    name: "Silica",
    plainMeaning:
      "A fine mineral powder that absorbs surface shine for a less glossy finish.",
  },
  {
    key: "hyaluronic-acid",
    name: "Hyaluronic Acid",
    plainMeaning:
      "A water-binding humectant that helps skin hold onto surface hydration.",
  },
  {
    key: "zinc-pca",
    name: "Zinc PCA",
    plainMeaning:
      "A zinc salt paired with a skin-conditioning molecule to help manage excess surface oil.",
  },
  {
    key: "beeswax",
    name: "Beeswax",
    plainMeaning:
      "A natural wax that forms a light seal on lips to slow moisture loss.",
  },
  {
    key: "shea-butter",
    name: "Shea Butter",
    plainMeaning:
      "A rich plant butter that softens dry or chapped lips.",
  },
  {
    key: "vitamin-e",
    name: "Vitamin E",
    plainMeaning:
      "An antioxidant commonly included to condition lips and keep the balm stable.",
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
