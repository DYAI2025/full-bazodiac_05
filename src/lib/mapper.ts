import { AstroResultViewModel, BirthInput, HouseResult, BaziPillar, WesternResult, WuXingFusionResult, BaziResult } from '../types';
import { BRANCH_HIDDEN_STEMS, HOUSE_MEANINGS, translate } from './mapping';

export function mapToViewModel(apiResponse: any, input: BirthInput): AstroResultViewModel {
  // If the API gives a combined chart, we extract parts. If individual endpoints were called, 
  // apiResponse should be an aggregate object we created.
  // Assuming apiResponse comes from the POST /chart or an aggregate of individual calls.
  
  // Safe extraction fallbacks
  const westernData = apiResponse.western || apiResponse;
  const baziData = apiResponse.bazi || apiResponse;
  const fusionData = apiResponse.fusion || apiResponse;
  
  const is_provisional = !input.birth_time_known;

  // 1. Map Western Astro
  const houses: HouseResult[] = [];
  if (westernData.houses && Array.isArray(westernData.houses)) {
    westernData.houses.forEach((h: any, idx: number) => {
      const num = idx + 1;
      const meaning = HOUSE_MEANINGS[num] || { short: '', deep: '', area: '', influence: '' };
      houses.push({
        number: num,
        cusp_degree: h.degree || 0,
        sign: h.sign || 'Unknown',
        ruler_or_focus: h.ruler,
        meaning_short: meaning.short,
        meaning_deep: meaning.deep,
        life_area: meaning.area,
        influence_text: meaning.influence,
        angle_label: meaning.angle,
        provisional: is_provisional
      });
    });
  }

  const western: WesternResult = {
    sun_sign: westernData.sun_sign || 'Unknown',
    moon_sign: westernData.moon_sign || 'Unknown',
    ascendant: westernData.ascendant || westernData.ascendant_sign || 'Unknown',
    ascendant_sign: westernData.ascendant_sign || westernData.ascendant || 'Unknown',
    mc: westernData.mc || 'Unknown',
    houses,
    planets: westernData.planets || [],
    aspects: westernData.aspects || [],
    house_quality: is_provisional ? 'Provisional' : (westernData.house_quality || 'Accurate'),
    precision: westernData.precision,
    provenance: westernData.provenance,
  };

  // 2. Map BaZi (injecting local hidden stems based on branch)
  const mapPillar = (rawPillar: any): BaziPillar => {
    if (!rawPillar) return { heavenly_stem: '', earthly_branch: '', animal: '', element: '', hidden_stems: [] };
    
    // Some APIs use english names for branches, some pinyin. 
    // Assuming Pinyin like "Zi", "Chou" etc. based on prompt example "Wu".
    const branch = rawPillar.zweig || rawPillar.earthly_branch || ''; 
    const animal = rawPillar.tier || rawPillar.animal || '';
    
    // Try to find hidden stems from our local mapping using either branch pinyin or animal translation fallback
    // Actually our mapping uses Pinyin (Zi, Chou). Let's hope API provides it.
    let hidden_stems = BRANCH_HIDDEN_STEMS[branch] || [];
    
    // If API provided them, we could use them, but prompt says "leite sie clientseitig... ab"
    // So we prefer our local mapping to ensure contract safety.

    return {
      heavenly_stem: rawPillar.stamm || rawPillar.heavenly_stem || '',
      earthly_branch: branch,
      animal: animal,
      element: rawPillar.element || '',
      polarity: rawPillar.polarity,
      hidden_stems,
    };
  };

  const getDayMaster = (baziData: any) => {
    if (baziData.day_master) return baziData.day_master;
    if (baziData.pillars?.day) return baziData.pillars.day.stamm || baziData.pillars.day.heavenly_stem;
    return 'Unknown';
  };

  const bazi: BaziResult = {
    pillars: {
      year: mapPillar(baziData.pillars?.year),
      month: mapPillar(baziData.pillars?.month),
      day: mapPillar(baziData.pillars?.day),
      hour: mapPillar(baziData.pillars?.hour),
    },
    day_master: getDayMaster(baziData),
    solar_terms_context: baziData.solar_terms_context,
    true_solar_time_context: baziData.true_solar_time_context,
  };

  // 3. Map Wu-Xing Fusion
  const fusion: WuXingFusionResult = {
    planet_to_element_mapping: fusionData.planet_to_element_mapping || {},
    western_element_vector: fusionData.western_element_vector || {},
    bazi_element_vector: fusionData.bazi_element_vector || {},
    combined_vector: fusionData.combined_vector || {}, // maybe they are merged
    harmony_index: fusionData.harmony_index || 0,
    elemental_comparison: fusionData.elemental_comparison || '',
    dominant_elements: fusionData.dominant_elements || [],
    interpretation: fusionData.interpretation || '',
  };

  return {
    western,
    bazi,
    fusion,
    is_provisional
  };
}
