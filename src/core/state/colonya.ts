// +Colonia State — HSCSG v15 OS Store Types
// Tipos de estado para store.ts

import type { 
  ColoniaNode, 
  ColoniaResident, 
  District, 
  CPPPoolSpec,
  CPPCommitmentRef,
  TQAccount,
  ZNUVesting,
  SkillCredential,
  GovernanceParticipation,
  DistrictType
} from './colonya';

export interface ColoniaState {
  // Nodo principal
  node: ColoniaNode | null;
  
  // Residentes (indexado por DID)
  residents: Record<string, ColoniaResident>;
  
  // Estado TQ System
  tqSystem: {
    enabled: boolean;
    totalAccounts: number;
    totalVolumeTQ: bigint;            // Volumen total transacciones
    velocityTQ: number;               // Transacciones/día
    accountsByDistrict: Record<DistrictType, number>;
    averageBalance: number;
  };
  
  // Estado CPP System
  cppSystem: {
    enabled: boolean;
    pools: Record<string, CPPPoolState>;
    totalMembers: number;
    totalCommitments: number;
    totalExposure: bigint;
    exchangeVolume: bigint;
    crossPoolTransfers: number;
  };
  
  // Estado ZNU System
  znuSystem: {
    enabled: boolean;
    creditEnabled: boolean;
    totalVesting: bigint;
    totalReleased: bigint;
    housingLoansActive: number;
    housingLoansVolumeZNU: bigint;
    defaultRate: number;
    basketIndexValue: number;
  };
  
  // Gobernanza
  governance: {
    assemblies: AssemblyState[];
    commissions: CommissionState[];
    cayapas: CayapaState[];
    proposals: ProposalState[];
    votes: VoteState[];
    gammaCarmis: GammaCarmisState;
  };
  
  // Educación y habilidades
  education: {
    enrollments: EnrollmentState[];
    certifications: CertificationState[];
    skillRegistry: Record<string, SkillCredential>;
  };
  
  // Métricas agregadas
  metrics: {
    autCoefficient: number;           // AUT = Autonomía
    cdsScore: number;                 // CDS = Capacidad de Soberanía
    alphaH: number;                   // αʰ = Armonía
    ppeRatio: number;                 // PPE = Explotación (γ_ind / ½θ)
    betaCrit: number;                 // β_crit = Techo anti-acaparamiento
    trustScore: number;               // RAO trust score
  };
  
  // Estado de sincronización
  sync: {
    lastGnapSync: number;
    lastMeshSync: number;
    lastOracleUpdate: number;
    pendingCommits: number;
  };
}

// Sub-estados

export interface CPPPoolState {
  id: string;
  name: string;
  type: CPPPoolSpec['type'];
  memberCount: number;
  commitmentCount: number;
  totalExposure: bigint;
  utilizationRate: number;            // exposure / exposureLimit
  healthScore: number;                // 0-1
  lastStressTest: number;
}

export interface AssemblyState {
  id: string;
  scope: 'admissions' | 'taxes' | 'fund_distribution' | 'policies' | 'full';
  scheduledAt: number;
  heldAt?: number;
  quorumAchieved: boolean;
  attendance: number;
  decisions: DecisionState[];
}

export interface DecisionState {
  id: string;
  description: string;
  type: 'admission' | 'tax' | 'fund' | 'policy' | 'constitutional';
  status: 'proposed' | 'voting' | 'approved' | 'rejected' | 'executed';
  votesFor: number;
  votesAgainst: number;
  votesAbstain: number;
  threshold: number;
  executedAt?: number;
}

export interface CommissionState {
  id: string;
  name: string;
  theme: string;
  memberCount: number;
  activeTasks: number;
  completedTasks: number;
  budgetTQ: bigint;
  spentTQ: bigint;
}

export interface CayapaState {
  id: string;
  name: string;
  type: 'thematic' | 'technical' | 'ecovillage_networking';
  lastHeldAt: number;
  nextScheduledAt: number;
  participantCount: number;
  deliverablesCompleted: string[];
}

export interface ProposalState {
  id: string;
  author: string;
  title: string;
  description: string;
  type: 'admission' | 'tax' | 'fund' | 'policy' | 'constitutional' | 'project';
  status: 'draft' | 'submitted' | 'under_review' | 'voting' | 'approved' | 'rejected' | 'implemented';
  submittedAt: number;
  votingStartsAt?: number;
  votingEndsAt?: number;
  requiredThreshold: number;
}

export interface VoteState {
  proposalId: string;
  voter: string;
  choice: 'for' | 'against' | 'abstain';
  weight: number;                     // 1 persona = 1 voto base, ponderado por AUT
  timestamp: number;
  signature: string;                  // Ed25519
}

export interface GammaCarmisState {
  trainedResidents: number;
  certifiedFacilitators: number;
  activeSessions: number;
  incoherencesDetected: number;
  incoherencesResolved: number;
  averageAlphaHPostTraining: number;
  nextCohortStart: number;
}

export interface EnrollmentState {
  id: string;
  residentDid: string;
  programId: string;                  // coding school, business alliance, etc.
  status: 'enrolled' | 'active' | 'completed' | 'dropped';
  enrolledAt: number;
  completedAt?: number;
  tqCost: bigint;
  tqPaid: bigint;
}

export interface CertificationState {
  id: string;
  residentDid: string;
  credentialId: string;
  type: string;
  issuedAt: number;
  expiresAt?: number;
  verified: boolean;
}

// Fábricas

export function makeColoniaState(): ColoniaState {
  return {
    node: null,
    residents: {},
    tqSystem: {
      enabled: false,
      totalAccounts: 0,
      totalVolumeTQ: 0n,
      velocityTQ: 0,
      accountsByDistrict: {},
      averageBalance: 0,
    },
    cppSystem: {
      enabled: false,
      pools: {},
      totalMembers: 0,
      totalCommitments: 0,
      totalExposure: 0n,
      exchangeVolume: 0n,
      crossPoolTransfers: 0,
    },
    znuSystem: {
      enabled: false,
      creditEnabled: false,
      totalVesting: 0n,
      totalReleased: 0n,
      housingLoansActive: 0,
      housingLoansVolumeZNU: 0n,
      defaultRate: 0,
      basketIndexValue: 1.0,
    },
    governance: {
      assemblies: [],
      commissions: [],
      cayapas: [],
      proposals: [],
      votes: [],
      gammaCarmis: {
        trainedResidents: 0,
        certifiedFacilitators: 0,
        activeSessions: 0,
        incoherencesDetected: 0,
        incoherencesResolved: 0,
        averageAlphaHPostTraining: 0,
        nextCohortStart: 0,
      },
    },
    education: {
      enrollments: [],
      certifications: [],
      skillRegistry: {},
    },
    metrics: {
      autCoefficient: 0,
      cdsScore: 0,
      alphaH: 0,
      ppeRatio: 0,
      betaCrit: 500,
      trustScore: 0,
    },
    sync: {
      lastGnapSync: 0,
      lastMeshSync: 0,
      lastOracleUpdate: 0,
      pendingCommits: 0,
    },
  };
}

// Selectors tipados para hooks

export interface ColoniaSelectors {
  getNode: () => ColoniaNode | null;
  getResident: (did: string) => ColoniaResident | undefined;
  getResidentsByDistrict: (districtId: string) => ColoniaResident[];
  getTQSystem: () => ColoniaState['tqSystem'];
  getCPPSystem: () => ColoniaState['cppSystem'];
  getZNUSystem: () => ColoniaState['znuSystem'];
  getGovernance: () => ColoniaState['governance'];
  getEducation: () => ColoniaState['education'];
  getMetrics: () => ColoniaState['metrics'];
  getSync: () => ColoniaState['sync'];
  
  // Computados
  getTotalResidents: () => number;
  getActiveTQAccounts: () => number;
  getCPPPoolHealth: (poolId: string) => number;
  getZNUHousingAvailability: () => bigint;
  getAlphaH: () => number;
  getPPE: () => number;
}

export interface ColoniaActions {
  // Nodo
  setNode: (node: ColoniaNode) => void;
  updateNode: (updates: Partial<ColoniaNode>) => void;
  
  // Residentes
  addResident: (resident: ColoniaResident) => void;
  updateResident: (did: string, updates: Partial<ColoniaResident>) => void;
  removeResident: (did: string) => void;
  
  // TQ System
  enableTQSystem: () => void;
  disableTQSystem: () => void;
  creditTQ: (did: string, amount: bigint, metadata?: Record<string, unknown>) => void;
  debitTQ: (did: string, amount: bigint, metadata?: Record<string, unknown>) => void;
  exchangeTQForPool: (did: string, poolId: string, amountTQ: bigint) => void;
  exchangePoolForTQ: (did: string, poolId: string, amountPool: bigint) => void;
  
  // CPP System
  enableCPPSystem: () => void;
  disableCPPSystem: () => void;
  joinPool: (did: string, poolId: string) => void;
  leavePool: (did: string, poolId: string) => void;
  addCommitmentToPool: (poolId: string, commitment: CPPCommitmentRef) => void;
  executeCrossPoolTransfer: (fromPool: string, toPool: string, amount: bigint) => void;
  runStressTest: (poolId?: string) => void;
  
  // ZNU System
  enableZNUSystem: () => void;
  disableZNUSystem: () => void;
  createVesting: (vesting: ZNUVesting) => void;
  releaseVesting: (did: string, amount: bigint) => void;
  createHousingLoan: (did: string, loan: import('./colonya').HousingLoanSpec) => void;
  makeLoanPayment: (did: string, amount: bigint) => void;
  updateBasketIndex: (value: number) => void;
  
  // Gobernanza
  scheduleAssembly: (assembly: Omit<AssemblyState, 'id' | 'heldAt' | 'quorumAchieved' | 'attendance' | 'decisions'>) => void;
  holdAssembly: (assemblyId: string, attendance: number, decisions: DecisionState[]) => void;
  submitProposal: (proposal: Omit<ProposalState, 'id' | 'submittedAt' | 'status'>) => void;
  castVote: (vote: Omit<VoteState, 'timestamp' | 'signature'>) => void;
  startGammaCarmisCohort: (participants: string[]) => void;
  completeGammaCarmisTraining: (did: string, certified: boolean) => void;
  
  // Educación
  enrollInProgram: (did: string, programId: string, tqCost: bigint) => void;
  completeProgram: (enrollmentId: string) => void;
  issueCredential: (credential: SkillCredential) => void;
  
  // Métricas (recalculadas)
  recalculateMetrics: () => void;
  recalculateAlphaH: () => void;
  recalculatePPE: () => void;
  recalculateBetaCrit: () => void;
  recalculateTrustScore: () => void;
  
  // Sync
  recordGnapSync: () => void;
  recordMeshSync: () => void;
  recordOracleUpdate: () => void;
  incrementPendingCommits: () => void;
  decrementPendingCommits: () => void;
  
  // Reset
  resetColonia: () => void;
}