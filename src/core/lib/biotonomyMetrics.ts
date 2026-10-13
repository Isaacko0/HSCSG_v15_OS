// src/core/lib/biotonomyMetrics.ts
// KPIs Biotonomy → créditos ZNU / ALRAC

export interface BiotonomyKPIs {
  waterRecycledLitres: number;
  energyReductionPct: number;
  yearsProven: number;
  projectsCount: number;
  awards: string[];
}

export const BIOTONOMY_BASELINE: BiotonomyKPIs = {
  waterRecycledLitres: 271_000_000,
  energyReductionPct: 22,
  yearsProven: 9,
  projectsCount: 22,
  awards: ["UN", "EU", "Spanish Gov", "Málaga City", "Forbes", "BBVA"]
};

export interface ZNUCredits {
  znuWaterCredit: number;
  znuEnergyCredit: number;
  znuTimeCredit: number;
  znuProjectCredit: number;
  znuAwardCredit: number;
}

export function biotonomyToZNU(kpis: BiotonomyKPIs): ZNUCredits {
  const ZNU_PER_LITRE = 1e-9;
  const ZNU_PER_PCT_ENERGY = 0.05;
  const ZNU_PER_YEAR = 0.1;
  const ZNU_PER_PROJECT = 0.5;
  const ZNU_PER_AWARD = 1.0;

  return {
    znuWaterCredit: kpis.waterRecycledLitres * ZNU_PER_LITRE,
    znuEnergyCredit: kpis.energyReductionPct * ZNU_PER_PCT_ENERGY,
    znuTimeCredit: kpis.yearsProven * ZNU_PER_YEAR,
    znuProjectCredit: kpis.projectsCount * ZNU_PER_PROJECT,
    znuAwardCredit: kpis.awards.length * ZNU_PER_AWARD
  };
}

export interface CaaSStream {
  id: string;
  provider: string;
  znuAmount: number;
  creditsBreakdown: ZNUCredits;
  touchesBaseMaterial: boolean;
  roiVerified: boolean;
  pgsPositive: boolean;
  autContribution: number;
  cdsContribution: number;
}

export function biotonomyAsCaaSStream(): CaaSStream {
  const credits = biotonomyToZNU(BIOTONOMY_BASELINE);
  const totalZNU = Object.values(credits).reduce((a, b) => a + b, 0);

  return {
    id: "biotonomy-portfolio",
    provider: "Biotonomy",
    znuAmount: totalZNU,
    creditsBreakdown: credits,
    touchesBaseMaterial: false,
    roiVerified: true,
    pgsPositive: true,
    autContribution: totalZNU * 0.6,
    cdsContribution: totalZNU * 0.4
  };
}