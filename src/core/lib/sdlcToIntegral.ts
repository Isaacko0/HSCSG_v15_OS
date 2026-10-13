// src/core/lib/sdlcToIntegral.ts
// SDLC Conventions (OpenRig) → HSCSG Integral Loop

export type SDLCDialLevel = "P0" | "P1" | "P2" | "P3" | "P4";

export interface SDLCDial {
  level: SDLCDialLevel;
  description: string;
  hscsgPhase: "CDS" | "OAD" | "COS" | "ITC" | "FRS";
  planningRigor: number; // 0-4
}

export const SDLCDialMap: Record<SDLCDialLevel, SDLCDial> = {
  P0: { level: "P0", description: "Mini-requirements + pointers (simple, reversible)", hscsgPhase: "CDS", planningRigor: 0 },
  P1: { level: "P1", description: "Authored spec + proof contract (DEFAULT)", hscsgPhase: "OAD", planningRigor: 1 },
  P2: { level: "P2", description: "+ Research round before spec freeze", hscsgPhase: "OAD", planningRigor: 2 },
  P3: { level: "P3", description: "+ Adversarial pass by non-author", hscsgPhase: "ITC", planningRigor: 3 },
  P4: { level: "P4", description: "+ Blind from-scratch design diff", hscsgPhase: "FRS", planningRigor: 4 }
};

export interface WaveModel {
  id: string;
  slices: string[];
  reviewModel: "two-reviewers" | "independent-qa" | "integration-only";
  hscsgMapping: {
    wave: string;
    slice: string;
    review: string;
    merge: string;
  };
}

export interface IntegralLoopConfig {
  cds: { decision: string };
  oad: { designs: { sliceId: string; dial: SDLCDialLevel }[] };
  cos: { work: string[] };
  itc: { records: string[] };
  frs: { reviewModel: string };
}

export function sdlcWaveToIntegralLoop(wave: WaveModel): IntegralLoopConfig {
  return {
    cds: { decision: `Launch wave ${wave.id}` },
    oad: { designs: wave.slices.map(s => ({ sliceId: s, dial: "P1" })) },
    cos: { work: wave.slices },
    itc: { records: [] },
    frs: { reviewModel: wave.reviewModel }
  };
}

export interface SliceSpec {
  intent: string;
  miniRequirements: string[];
  proofContract: ProofContractItem[];
}

export interface ProofContractItem {
  deliverable: string;
  plannedRef: string; // mockup reference
  artifactType: "guard" | "qa" | "rev1-r1" | "rev1-r2" | "adjudication";
}

export interface ProductManagementPass {
  scopeOfRecord: string;
  ownerDecisions: string[];
  designContract: string;
  readingList: string[];
  internetResearchAssignments: string[];
}

export function productManagementPassToCDS(pass: ProductManagementPass): { decision: string; evidence: string[] } {
  return {
    decision: pass.scopeOfRecord,
    evidence: [...pass.ownerDecisions, ...pass.readingList]
  };
}

export function planningDialToOAD(dial: SDLCDialLevel, sliceId: string): { sliceId: string; dial: SDLCDialLevel; proofContract: ProofContractItem[] } {
  return {
    sliceId,
    dial,
    proofContract: [] // se llena en SPEC.md
  };
}

export function waveModelToCOS(wave: WaveModel): { slices: string[] } {
  return { slices: wave.slices };
}

export function executionDataToITC(waveId: string, slices: string[]): { records: string[] } {
  return {
    records: slices.map(s => `${waveId}/${s}: EC-1 edges + EC-2 wave data + EC-3 worktree`)
  };
}

export function reviewModelToFRS(reviewModel: string): { reviewModel: string; reviewers: number } {
  const reviewers = reviewModel === "two-reviewers" ? 2 : reviewModel === "independent-qa" ? 2 : 1;
  return { reviewModel, reviewers };
}

export function sdlcConventionsToHSCSG(config: {
  sdlcMode: "simple" | "rigorous";
  planningDial: SDLCDialLevel;
  waveModel: WaveModel;
  productPass?: ProductManagementPass;
}): {
  integralConfig: IntegralLoopConfig;
  sdlcMode: "simple" | "rigorous";
  partBAssigned: boolean;
} {
  const integralConfig = sdlcWaveToIntegralLoop(config.waveModel);
  if (config.productPass) {
    integralConfig.cds = productManagementPassToCDS(config.productPass);
  }
  integralConfig.oad.designs = config.waveModel.slices.map(s => planningDialToOAD(config.planningDial, s));
  integralConfig.cos = waveModelToCOS(config.waveModel);
  integralConfig.itc = executionDataToITC(config.waveModel.id, config.waveModel.slices);
  integralConfig.frs = reviewModelToFRS(config.waveModel.reviewModel);
  
  return {
    integralConfig,
    sdlcMode: config.sdlcMode,
    partBAssigned: config.sdlcMode === "rigorous"
  };
}