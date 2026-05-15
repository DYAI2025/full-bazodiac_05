export interface BirthInput {
  day: number;
  month: number;
  year: number;
  hour: number;
  minute: number;
  birth_time_known: boolean;
  place_label: string;
  lat: number;
  lon: number;
  tz: string;
  ambiguousTime?: 'earlier' | 'later';
  nonexistentTime?: 'error' | 'shift_forward';
}

export interface HouseResult {
  number: number;
  cusp_degree: number;
  sign: string;
  ruler_or_focus?: string;
  meaning_short: string;
  meaning_deep: string;
  life_area: string;
  influence_text: string;
  angle_label?: string; // e.g., 'AC', 'IC', 'DC', 'MC' for 1, 4, 7, 10
  provisional: boolean; // Flag indicating if derived from unknown time
}

export interface WesternResult {
  sun_sign: string;
  moon_sign: string;
  ascendant: string;
  ascendant_sign: string;
  mc: string;
  houses: HouseResult[];
  planets: Array<{
    name: string;
    sign: string;
    degree: number;
  }>;
  aspects: any[]; // Optional for now
  house_quality?: string;
  precision?: string;
  provenance?: string;
}

export interface HiddenStem {
  stem: string;
  element: string;
  polarity: string;
  qi_role: 'main' | 'secondary' | 'residual';
}

export interface BaziPillar {
  heavenly_stem: string;
  earthly_branch: string;
  animal: string;
  element: string;
  polarity?: string;
  hidden_stems: HiddenStem[];
}

export interface BaziResult {
  pillars: {
    year: BaziPillar;
    month: BaziPillar;
    day: BaziPillar;
    hour: BaziPillar;
  };
  day_master: string;
  solar_terms_context?: string;
  true_solar_time_context?: string;
  precision?: string;
  provenance?: string;
}

export interface WuXingFusionResult {
  planet_to_element_mapping: Record<string, string>;
  western_element_vector: Record<string, number>;
  bazi_element_vector: Record<string, number>;
  combined_vector: Record<string, number>;
  harmony_index: number;
  elemental_comparison: string;
  dominant_elements: string[];
  interpretation: string;
  provenance?: string;
  precision?: string;
}

export interface NarrativeResult {
  short_summary: string;
  western_interpretation: string;
  house_interpretation: string;
  bazi_interpretation: string;
  fusion_interpretation: string;
  confidence_notes: string;
  calculation_disclaimer: string;
}

export interface AstroResultViewModel {
  western: WesternResult;
  bazi: BaziResult;
  fusion: WuXingFusionResult;
  narrative?: NarrativeResult;
  is_provisional: boolean;
}
