import type { ProductKey, SkinKey } from "@/lib/assets";
import type { ConcernKey } from "@/data/products";

export type SkinTestChoice = "A" | "B" | "C";

export type PimpleFrequency = "rarely" | "sometimes" | "often" | "painful-deep";
export type StingingFrequency = "no" | "sometimes" | "often";
export type OutdoorsDaily = "under-1h" | "1-3h" | "over-3h";
export type ShaveMethod = "no" | "trimmer" | "razor";
export type ShaveIrritation = "never" | "sometimes" | "often";
export type SunscreenHabit = "daily" | "sometimes" | "never";
export type TreatmentAllergy = "no" | "yes";

export interface AssessmentAnswers {
  q1AfterWash: SkinTestChoice;
  q2Afternoon: SkinTestChoice;
  q3Pores: SkinTestChoice;
  q4Flaky: SkinTestChoice;
  q5NoMoisturiser: SkinTestChoice;
  concern: ConcernKey;
  pimpleFrequency: PimpleFrequency;
  stingingRedness: StingingFrequency;
  outdoorsDaily: OutdoorsDaily;
  shaveMethod: ShaveMethod;
  shaveIrritation: ShaveIrritation;
  sunscreenUse: SunscreenHabit;
  treatmentOrAllergy: TreatmentAllergy;
}

export interface AssessmentResult {
  skin: SkinKey;
  isTieMixed: boolean;
  skippedPart1: boolean;
  topConcern: ConcernKey;
  dermatologistRecommended: boolean;
  patchTestRecommended: boolean;
  medicalConsultRequired: boolean;
  sunCoachingTip?: string;
  shaveCoachingTip?: string;
  coreThreeSteps: [ProductKey, ProductKey, ProductKey];
  optionalAddOns: ProductKey[];
  createdAtIso: string;
}

export interface Test1Question {
  id:
    | "q1AfterWash"
    | "q2Afternoon"
    | "q3Pores"
    | "q4Flaky"
    | "q5NoMoisturiser";
  prompt: string;
  options: Array<{
    code: SkinTestChoice;
    label: string;
    mapsTo: SkinKey;
  }>;
}

export const TEST1_QUESTIONS: Test1Question[] = [
  {
    id: "q1AfterWash",
    prompt: "An hour after washing, your face feels",
    options: [
      { code: "A", label: "Greasy", mapsTo: "oily" },
      { code: "B", label: "Tight", mapsTo: "dry" },
      { code: "C", label: "Comfortable", mapsTo: "normal" },
    ],
  },
  {
    id: "q2Afternoon",
    prompt: "By afternoon, your forehead and nose are",
    options: [
      { code: "A", label: "Very shiny", mapsTo: "oily" },
      { code: "B", label: "Dull or rough", mapsTo: "dry" },
      { code: "C", label: "Slightly shiny or normal", mapsTo: "normal" },
    ],
  },
  {
    id: "q3Pores",
    prompt: "Your visible pores are",
    options: [
      { code: "A", label: "Large in many areas", mapsTo: "oily" },
      { code: "B", label: "Barely visible", mapsTo: "dry" },
      { code: "C", label: "Visible mainly on the nose", mapsTo: "normal" },
    ],
  },
  {
    id: "q4Flaky",
    prompt: "Flaky patches appear",
    options: [
      { code: "A", label: "Rarely", mapsTo: "oily" },
      { code: "B", label: "Often", mapsTo: "dry" },
      { code: "C", label: "Sometimes", mapsTo: "normal" },
    ],
  },
  {
    id: "q5NoMoisturiser",
    prompt: "Without moisturiser, your skin",
    options: [
      { code: "A", label: "Still feels oily", mapsTo: "oily" },
      { code: "B", label: "Feels uncomfortable", mapsTo: "dry" },
      { code: "C", label: "Feels mostly fine", mapsTo: "normal" },
    ],
  },
];

export type Test2Field =
  | "concern"
  | "pimpleFrequency"
  | "stingingRedness"
  | "outdoorsDaily"
  | "shaveMethod"
  | "shaveIrritation"
  | "sunscreenUse"
  | "treatmentOrAllergy";

export interface Test2Question {
  id: Test2Field;
  prompt: string;
  helper?: string;
  options: Array<{
    value: string;
    label: string;
  }>;
}

export const TEST2_QUESTIONS: Test2Question[] = [
  {
    id: "concern",
    prompt: "What bothers you most?",
    options: [
      { value: "pimples", label: "Pimples" },
      { value: "dark-spots", label: "Dark spots" },
      { value: "tanning", label: "Tanning" },
      { value: "dullness", label: "Dullness" },
      { value: "rough-texture", label: "Rough texture" },
    ],
  },
  {
    id: "pimpleFrequency",
    prompt: "How often do you get pimples?",
    options: [
      { value: "rarely", label: "Rarely" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
      { value: "painful-deep", label: "Painful or deep ones" },
    ],
  },
  {
    id: "stingingRedness",
    prompt: "Does your skin sting or turn red with new products?",
    options: [
      { value: "no", label: "No" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "outdoorsDaily",
    prompt: "How long are you outdoors daily?",
    options: [
      { value: "under-1h", label: "Under 1 hour" },
      { value: "1-3h", label: "1–3 hours" },
      { value: "over-3h", label: "Over 3 hours" },
    ],
  },
  {
    id: "shaveMethod",
    prompt: "Do you shave?",
    options: [
      { value: "no", label: "No" },
      { value: "trimmer", label: "Trimmer" },
      { value: "razor", label: "Razor" },
    ],
  },
  {
    id: "shaveIrritation",
    prompt: "Irritation or bumps after shaving?",
    options: [
      { value: "never", label: "Never" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "sunscreenUse",
    prompt: "Do you use sunscreen?",
    options: [
      { value: "daily", label: "Daily" },
      { value: "sometimes", label: "Sometimes" },
      { value: "never", label: "Never" },
    ],
  },
  {
    id: "treatmentOrAllergy",
    prompt: "Are you under treatment or allergic to any skincare ingredient?",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
    ],
  },
];

export const ASSESSMENT_STORAGE_KEY = "unskip_assessment_result";

export function evaluateAssessment(
  answers: AssessmentAnswers,
  overrideSkin?: SkinKey | null
): AssessmentResult {
  let skin: SkinKey = "normal";
  let isTieMixed = false;
  const skippedPart1 = Boolean(overrideSkin);

  if (overrideSkin) {
    skin = overrideSkin;
  } else {
    const counts: Record<SkinKey, number> = { oily: 0, dry: 0, normal: 0 };
    const q1to5 = [
      answers.q1AfterWash,
      answers.q2Afternoon,
      answers.q3Pores,
      answers.q4Flaky,
      answers.q5NoMoisturiser,
    ];
    for (const pick of q1to5) {
      if (pick === "A") counts.oily += 1;
      else if (pick === "B") counts.dry += 1;
      else counts.normal += 1;
    }
    const maxCount = Math.max(counts.oily, counts.dry, counts.normal);
    const winners = (["oily", "dry", "normal"] as SkinKey[]).filter(
      (k) => counts[k] === maxCount
    );
    isTieMixed = winners.length > 1;
    skin = isTieMixed ? "normal" : winners[0];
  }

  return {
    skin,
    isTieMixed,
    skippedPart1,
    topConcern: answers.concern,
    dermatologistRecommended: answers.pimpleFrequency === "painful-deep",
    patchTestRecommended: answers.stingingRedness === "often",
    medicalConsultRequired: answers.treatmentOrAllergy === "yes",
    sunCoachingTip:
      answers.outdoorsDaily === "over-3h" && answers.sunscreenUse !== "daily"
        ? "You spend over 3 hours outdoors without daily sunscreen—apply two fingers' worth 15 minutes before sun and reapply every 2 hours."
        : answers.sunscreenUse === "never"
          ? "Starting daily 03 Sunscreen is the single fastest upgrade for tanning and uneven tone."
          : undefined,
    shaveCoachingTip:
      answers.shaveMethod === "razor" && answers.shaveIrritation !== "never"
        ? "Rinse with lukewarm water after shaving and apply 04 Moisturizer right away—skip alcohol-heavy splashes."
        : undefined,
    coreThreeSteps: ["facewash", "moisturizer", "sunscreen"],
    optionalAddOns: ["serum", "lipbalm"],
    createdAtIso: new Date().toISOString(),
  };
}

export function encodeResultToQuery(result: AssessmentResult): string {
  const params = new URLSearchParams();
  params.set("skin", result.skin);
  params.set("concern", result.topConcern);
  if (result.isTieMixed) params.set("tie", "1");
  if (result.skippedPart1) params.set("skip1", "1");
  if (result.dermatologistRecommended) params.set("derm", "1");
  if (result.patchTestRecommended) params.set("patch", "1");
  if (result.medicalConsultRequired) params.set("med", "1");
  return params.toString();
}

export function decodeResultFromParams(
  params: URLSearchParams
): AssessmentResult | null {
  const skinParam = params.get("skin");
  if (skinParam !== "dry" && skinParam !== "oily" && skinParam !== "normal") {
    return null;
  }
  const concernParam = params.get("concern") as ConcernKey | null;
  const validConcerns: ConcernKey[] = [
    "pimples",
    "dark-spots",
    "tanning",
    "dullness",
    "rough-texture",
  ];
  const topConcern =
    concernParam && validConcerns.includes(concernParam)
      ? concernParam
      : "pimples";

  return {
    skin: skinParam,
    isTieMixed: params.get("tie") === "1",
    skippedPart1: params.get("skip1") === "1",
    topConcern,
    dermatologistRecommended: params.get("derm") === "1",
    patchTestRecommended: params.get("patch") === "1",
    medicalConsultRequired: params.get("med") === "1",
    coreThreeSteps: ["facewash", "moisturizer", "sunscreen"],
    optionalAddOns: ["serum", "lipbalm"],
    createdAtIso: new Date().toISOString(),
  };
}
