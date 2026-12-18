import type { Locale } from '@/shared/i18n';
import type { SampleDishOrder } from '../model/dishes.data';

export interface BuiltOrderPhrase {
  vietnamese: string;
  phonetic: string;
  meaning: string;
}

export function buildOrderPhrase(
  dish: SampleDishOrder,
  activeModifierIds: string[],
  locale: Locale,
): BuiltOrderPhrase {
  const selected = dish.modifiers.filter((m) => activeModifierIds.includes(m.id));
  if (selected.length === 0) {
    return {
      vietnamese: `${dish.baseVi}.`,
      phonetic: dish.basePhonetic,
      meaning: `${dish.baseMeaning[locale]}.`,
    };
  }

  const viSuffix = selected.map((m) => m.viClause).join(', ');
  const phSuffix = selected.map((m) => m.phoneticClause).join(', ');
  const mnSuffix = selected.map((m) => m.meaningClause[locale]).join(', ');

  return {
    vietnamese: `${dish.baseVi}, ${viSuffix}.`,
    phonetic: `${dish.basePhonetic}, ${phSuffix}`,
    meaning: `${dish.baseMeaning[locale]} (${mnSuffix}).`,
  };
}
