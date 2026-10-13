// +Colonia Types — HSCSG v15 OS Integration
// Capa 1 (TQ energético) + Capa 2 (CPP ecosistema) + Capa 3 (Entidad legal Ala Este SAS)

import type { DID, GeoCoord, Timestamp, PoolId, ConversionFactor, AuthorityConfig } from './alrac';

export interface EnergyMatrix {
  renewablePercentage: number;        // 97% para +Colonia
  sources: EnergySource[];
  gridConnection: GridConnectionType;
  storageCapacityKWh: number;
  smartMetering: boolean;
}

export type EnergySource = 
  | 'solar_pv' 
  | 'wind_onshore' 
  | 'wind_offshore' 
  | 'hydro_small' 
  | 'biomass' 
  | 'geothermal';

export type GridConnectionType = 
  | 'grid_tied' 
  | 'microgrid' 
  | 'islandable' 
  | 'off_grid';

export interface ConnectivitySpec {
  fiberBackbone: boolean;             // 1Gbps backbone
  fiveG: boolean;                     // 5G coverage
  wifi6Coverage: 'full' | 'partial' | 'none';
  datacenterOnSite: boolean;
  latencyMs: number;                  // Target < 10ms local
  meshNetwork: boolean;               // Solarpunk mesh/DTN
}

export interface MasterplanSpec {
  designer: 'Gómez Platero';
  totalAreaHa: number;                // 515
  greenSpaceRatio: number;            // 0.50+
  coastKm: number;                    // 7+
  districts: District[];
  urbanGrid: 'cellular_flexible' | 'conventional';
  fifteenMinuteCity: boolean;
  densityProfile: DensityProfile;
}

export interface District {
  id: string;
  name: string;
  type: DistrictType;
  areaHa: number;
  populationTarget: number;
  amenities: string[];
  tqPools: PoolId[];                  // CPP pools asociados
}

export type DistrictType = 
  | 'genesis' 
  | 'outdoors' 
  | 'reserva' 
  | 'playas' 
  | 'wellness' 
  | 'deportes' 
  | 'centra_el_calabres' 
  | 'muelle_el_calabres' 
  | 'vial_costero' 
  | 'conexion_montevideo' 
  | 'acceso_principal';

export interface DensityProfile {
  highDensityCells: number;
  mediumDensityCells: number;
  lowDensityCells: number;
  mixedUseRatio: number;
}

export interface GovernanceModel {
  assemblies: AssemblySpec[];
  commissions: CommissionSpec[];
  cayapas: CayapaSpec[];
  votingMechanism: 'ed25519' | 'simple_majority' | 'quadratic';
  decisionThresholds: DecisionThresholds;
}

export interface AssemblySpec {
  frequency: 'quarterly' | 'monthly' | 'annual';
  scope: 'admissions' | 'taxes' | 'fund_distribution' | 'policies' | 'full';
  quorum: number;
  facilitation: 'rotating' | 'permanent' | 'external';
}

export interface CommissionSpec {
  name: string;
  theme: string;
  members: DID[];
  mandate: string;
  budgetTQ: bigint;                   // Presupuesto en TQ
}

export interface CayapaSpec {
  name: string;
  type: 'thematic' | 'technical' | 'ecovillage_networking';
  frequency: 'weekly' | 'monthly' | 'quarterly';
  participants: DID[];
  deliverables: string[];
}

export interface DecisionThresholds {
  admission: number;                  // % votos para admisión
  taxChange: number;
  fundDistribution: number;
  policyChange: number;
  constitutional: number;
}

export interface EducationSpec {
  lifelongLearning: boolean;
  internationalCampus: boolean;
  initialEducation: boolean;
  universityCampus: boolean;
  codingSchools: CodingSchoolSpec[];
  businessSchoolAlliances: BusinessAllianceSpec[];
}

export interface CodingSchoolSpec {
  name: string;
  curriculum: string[];
  durationMonths: number;
  tqCostPerStudent: bigint;           // Costo en TQ ledger
  cppPoolId: PoolId;                  // Pool talento tech
}

export interface BusinessAllianceSpec {
  partner: string;
  type: 'accelerator' | 'incubator' | 'venture_builder' | 'corporate_innovation';
  cppPoolId: PoolId;
}

export interface CultureSpec {
  artProgram: boolean;
  gastronomy: GastronomySpec;
  musicEvents: boolean;
  culturalBridge: CulturalBridgeSpec; // BsAs ↔ Montevideo
}

export interface GastronomySpec {
  localProducers: DID[];
  markets: MarketSpec[];
  farmToTable: boolean;
}

export interface MarketSpec {
  frequency: 'weekly' | 'monthly';
  location: GeoCoord;
  vendors: DID[];
  tqEnabled: boolean;
}

export interface CulturalBridgeSpec {
  cities: ['Buenos Aires', 'Montevideo'];
  eventsPerYear: number;
  transportIntegration: boolean;
}

export interface ColoniaNode {
  did: DID;
  name: '+Colonia';
  location: GeoCoord;
  areaHa: number;
  coastKm: number;
  energyMatrix: EnergyMatrix;
  greenSpaceRatio: number;
  connectivity: ConnectivitySpec;
  masterplan: MasterplanSpec;
  districts: District[];
  governance: GovernanceModel;
  education: EducationSpec;
  culture: CultureSpec;
  legalEntity: 'Ala Este SAS';
  investmentUSD: number;              // 500_000_000
  stage: 'construction' | 'operational' | 'expansion';
  tqSystem: TQSystemSpec;
  cppSystem: CPPSystemSpec;
  znuSystem: ZNUSystemSpec;
  gnapAgentId: string;
  raoVerified: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface TQSystemSpec {
  enabled: boolean;
  unit: 'kWh';                        // 1 TQ = 1 kWh
  maxBalance: number;                 // ±500
  nfcOffline: boolean;
  catalog: 'ICE_Ecoinvent' | 'custom';
  accounts: TQAccountRef[];
}

export interface TQAccountRef {
  did: DID;
  balance: bigint;
  lastActivity: Timestamp;
}

export interface CPPSystemSpec {
  enabled: boolean;
  pools: CPPPoolSpec[];
  exchangeRules: ExchangeRuleSpec[];
  exposureManagement: ExposureManagementSpec;
}

export interface CPPPoolSpec {
  id: PoolId;
  name: string;
  type: 'innovation' | 'culture' | 'energy' | 'food' | 'education' | 'housing' | 'mobility';
  members: DID[];
  commitments: CPPCommitmentRef[];
  exchangeRules: ExchangeRuleRef[];
  exposureLimit: bigint;
  authority: AuthorityConfig;
  curated: boolean;                   // Qué cruza fronteras
}

export interface CPPCommitmentRef {
  issuer: DID;
  commitment: string;
  quantity: bigint;
  unit: 'kWh' | 'hours' | 'kg' | 'custom';
  expiry: Timestamp;
  conditions: string[];
}

export interface ExchangeRuleRef {
  fromPool: PoolId;
  toPool: PoolId;
  rate: ConversionFactor;
  curated: boolean;
}

export interface ExposureManagementSpec {
  maxExposurePerMember: bigint;
  diversificationRequired: boolean;
  stressTestFrequency: 'monthly' | 'quarterly';
}

export interface ZNUSystemSpec {
  enabled: boolean;
  creditEnabled: boolean;
  interestRate: number;               // 2-3%
  basketIndexed: boolean;
  vesting: ZNUVestingSpec[];
  housingCredit: HousingCreditSpec;
  priceParityOracle: string;          // Oracle address/endpoint
}

export interface ZNUVestingSpec {
  beneficiary: DID;
  totalAmount: bigint;
  releasedAmount: bigint;
  schedule: VestingScheduleSpec;
  canRenounce: boolean;
}

export interface VestingScheduleSpec {
  type: 'linear' | 'cliff_then_linear' | 'milestone_based';
  startDate: Timestamp;
  endDate: Timestamp;
  cliffMonths?: number;
  milestones?: MilestoneSpec[];
}

export interface MilestoneSpec {
  description: string;
  amount: bigint;
  targetDate: Timestamp;
  verified: boolean;
  verifier: DID;
}

export interface HousingCreditSpec {
  enabled: boolean;
  maxLoanZNU: bigint;
  loanToValueRatio: number;
  termYears: number;
  collateralType: 'land_usufruct' | 'clt_share' | 'coop_share';
  indexedToBasket: boolean;
}

// ============================================
// Fábricas / Helpers
// ============================================

export function makeColoniaNode(overrides: Partial<ColoniaNode> = {}): ColoniaNode {
  const now = Date.now() / 1000;
  
  return {
    did: 'did:key:colonya-uy',
    name: '+Colonia',
    location: { lat: -34.47, lon: -57.85 },
    areaHa: 515,
    coastKm: 7,
    energyMatrix: {
      renewablePercentage: 97,
      sources: ['solar_pv', 'wind_onshore'],
      gridConnection: 'microgrid',
      storageCapacityKWh: 10000,
      smartMetering: true,
    },
    greenSpaceRatio: 0.50,
    connectivity: {
      fiberBackbone: true,
      fiveG: true,
      wifi6Coverage: 'full',
      datacenterOnSite: true,
      latencyMs: 5,
      meshNetwork: true,
    },
    masterplan: {
      designer: 'Gómez Platero',
      totalAreaHa: 515,
      greenSpaceRatio: 0.50,
      coastKm: 7,
      districts: [
        { id: 'genesis', name: 'Distrito Génesis', type: 'genesis', areaHa: 50, populationTarget: 2000, amenities: ['civic_center', 'innovation_hub'], tqPools: ['pool-innovation', 'pool-energy'] },
        { id: 'outdoors', name: 'Actividades Outdoors', type: 'outdoors', areaHa: 100, populationTarget: 500, amenities: ['trails', 'water_sports'], tqPools: ['pool-energy', 'pool-culture'] },
        { id: 'reserva', name: 'Reserva Natural', type: 'reserva', areaHa: 150, populationTarget: 50, amenities: ['native_forest', 'dunes'], tqPools: ['pool-energy'] },
        { id: 'playas', name: 'Playas Wellness', type: 'playas', areaHa: 80, populationTarget: 1000, amenities: ['beach_clubs', 'wellness_centers'], tqPools: ['pool-culture', 'pool-food'] },
        { id: 'wellness', name: 'Wellness', type: 'wellness', areaHa: 30, populationTarget: 300, amenities: ['spa', 'medical_center'], tqPools: ['pool-culture'] },
        { id: 'deportes', name: 'Deportes', type: 'deportes', areaHa: 40, populationTarget: 500, amenities: ['stadium', 'aquatic_center'], tqPools: ['pool-energy', 'pool-culture'] },
        { id: 'centra_el_calabres', name: 'Central El Calabrés', type: 'centra_el_calabres', areaHa: 25, populationTarget: 2000, amenities: ['town_center', 'market'], tqPools: ['pool-food', 'pool-culture', 'pool-innovation'] },
        { id: 'muelle_el_calabres', name: 'Muelle El Calabrés', type: 'muelle_el_calabres', areaHa: 10, populationTarget: 100, amenities: ['marina', 'ferry_terminal'], tqPools: ['pool-mobility', 'pool-energy'] },
        { id: 'vial_costero', name: 'Vial Costero', type: 'vial_costero', areaHa: 15, populationTarget: 0, amenities: ['bike_lanes', 'walking_paths'], tqPools: ['pool-mobility'] },
        { id: 'conexion_montevideo', name: 'Conexión Montevideo', type: 'conexion_montevideo', areaHa: 10, populationTarget: 0, amenities: ['transport_hub'], tqPools: ['pool-mobility'] },
        { id: 'acceso_principal', name: 'Acceso Principal', type: 'acceso_principal', areaHa: 5, populationTarget: 0, amenities: ['gatehouse', 'security'], tqPools: [] },
      ],
      urbanGrid: 'cellular_flexible',
      fifteenMinuteCity: true,
      densityProfile: { highDensityCells: 12, mediumDensityCells: 28, lowDensityCells: 45, mixedUseRatio: 0.65 },
    },
    governance: {
      assemblies: [
        { frequency: 'quarterly', scope: 'admissions', quorum: 0.51, facilitation: 'rotating' },
        { frequency: 'quarterly', scope: 'taxes', quorum: 0.51, facilitation: 'rotating' },
        { frequency: 'quarterly', scope: 'fund_distribution', quorum: 0.51, facilitation: 'rotating' },
        { frequency: 'quarterly', scope: 'policies', quorum: 0.51, facilitation: 'rotating' },
      ],
      commissions: [
        { name: 'Energía y Agua', theme: 'infraestructura', members: [], mandate: 'Gestión eficiente recursos', budgetTQ: 5000n },
        { name: 'Innovación y Tecnología', theme: 'ecosistema', members: [], mandate: 'Ecosistema startups/univ/inversores', budgetTQ: 10000n },
        { name: 'Cultura y Educación', theme: 'comunidad', members: [], mandate: 'Arte, lifelong learning, gastronomía', budgetTQ: 8000n },
        { name: 'Tierras y Bienes Comunes', theme: 'gobernanza', members: [], mandate: 'CLT, usufructo, cooperativa', budgetTQ: 3000n },
      ],
      cayapas: [
        { name: 'Limpieza Costa', type: 'thematic', frequency: 'monthly', participants: [], deliverables: ['costa_limpia', 'datos_biodiversidad'] },
        { name: 'Red Ecovillas', type: 'ecovillage_networking', frequency: 'quarterly', participants: [], deliverables: ['convenios_federacion', 'intercambio_semillas'] },
        { name: 'Comisión Técnica', type: 'technical', frequency: 'monthly', participants: [], deliverables: ['auditoria_energetica', 'mejora_conectividad'] },
      ],
      votingMechanism: 'ed25519',
      decisionThresholds: {
        admission: 0.66,
        taxChange: 0.75,
        fundDistribution: 0.51,
        policyChange: 0.66,
        constitutional: 0.85,
      },
    },
    education: {
      lifelongLearning: true,
      internationalCampus: true,
      initialEducation: true,
      universityCampus: true,
      codingSchools: [
        { name: 'Colonia Code Academy', curriculum: ['fullstack', 'blockchain', 'ai', 'iot'], durationMonths: 6, tqCostPerStudent: 2000n, cppPoolId: 'pool-innovation' },
        { name: 'Green Tech Bootcamp', curriculum: ['renewable_energy', 'circular_economy', 'regenerative_ag'], durationMonths: 3, tqCostPerStudent: 1500n, cppPoolId: 'pool-energy' },
      ],
      businessSchoolAlliances: [
        { partner: 'IE Business School', type: 'accelerator', cppPoolId: 'pool-innovation' },
        { partner: 'Universidad ORT Uruguay', type: 'incubator', cppPoolId: 'pool-innovation' },
      ],
    },
    culture: {
      artProgram: true,
      gastronomy: {
        localProducers: [],
        markets: [
          { frequency: 'monthly', location: { lat: -34.47, lon: -57.85 }, vendors: [], tqEnabled: true },
        ],
        farmToTable: true,
      },
      musicEvents: true,
      culturalBridge: {
        cities: ['Buenos Aires', 'Montevideo'],
        eventsPerYear: 12,
        transportIntegration: true,
      },
    },
    legalEntity: 'Ala Este SAS',
    investmentUSD: 500_000_000,
    stage: 'construction',
    tqSystem: {
      enabled: true,
      unit: 'kWh',
      maxBalance: 500,
      nfcOffline: true,
      catalog: 'ICE_Ecoinvent',
      accounts: [],
    },
    cppSystem: {
      enabled: true,
      pools: [
        { id: 'pool-innovation', name: 'Innovación Tech', type: 'innovation', members: [], commitments: [], exchangeRules: [], exposureLimit: 100000n, authority: {}, curated: true },
        { id: 'pool-culture', name: 'Cultura y Arte', type: 'culture', members: [], commitments: [], exchangeRules: [], exposureLimit: 50000n, authority: {}, curated: true },
        { id: 'pool-energy', name: 'Energía Regenerativa', type: 'energy', members: [], commitments: [], exchangeRules: [], exposureLimit: 80000n, authority: {}, curated: true },
        { id: 'pool-food', name: 'Alimentos Soberanos', type: 'food', members: [], commitments: [], exchangeRules: [], exposureLimit: 60000n, authority: {}, curated: true },
        { id: 'pool-education', name: 'Educación Lifelong', type: 'education', members: [], commitments: [], exchangeRules: [], exposureLimit: 40000n, authority: {}, curated: true },
        { id: 'pool-housing', name: 'Vivienda Cooperativa', type: 'housing', members: [], commitments: [], exchangeRules: [], exposureLimit: 120000n, authority: {}, curated: true },
        { id: 'pool-mobility', name: 'Movilidad Sostenible', type: 'mobility', members: [], commitments: [], exchangeRules: [], exposureLimit: 30000n, authority: {}, curated: true },
      ],
      exchangeRules: [
        { fromPool: 'pool-innovation', toPool: 'pool-energy', rate: { numerator: 1n, denominator: 1n }, curated: true },
        { fromPool: 'pool-culture', toPool: 'pool-food', rate: { numerator: 1n, denominator: 1n }, curated: true },
        { fromPool: 'pool-housing', toPool: 'pool-energy', rate: { numerator: 1n, denominator: 2n }, curated: true },
      ],
      exposureManagement: {
        maxExposurePerMember: 50000n,
        diversificationRequired: true,
        stressTestFrequency: 'quarterly',
      },
    },
    znuSystem: {
      enabled: true,
      creditEnabled: true,
      interestRate: 0.025,            // 2.5%
      basketIndexed: true,
      vesting: [],
      housingCredit: {
        enabled: true,
        maxLoanZNU: 500000n,
        loanToValueRatio: 0.8,
        termYears: 20,
        collateralType: 'clt_share',
        indexedToBasket: true,
      },
      priceParityOracle: 'https://oracle.zeitnus.org/price-parity',
    },
    gnapAgentId: 'colonya-node',
    raoVerified: false,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

export interface ColoniaResident {
  did: DID;
  tqAccount: TQAccount;               // ±500 TQ, 1 TQ = 1 kWh
  znuVesting: ZNUVesting;             // Crédito vivienda 2-3%
  cppPools: PoolId[];                 // Pools innovación, cultura, energía, alimentos
  skillCredentials: SkillCredential[]; // RAO verified
  proximityScore: number;             // 15-min city compliance (0-1)
  districtId: string;                 // Distrito de residencia
  joinedAt: Timestamp;
  governanceParticipation: GovernanceParticipation;
}

export interface TQAccount {
  did: DID;
  balance: bigint;                    // ±500 TQ
  commitments: CPPCommitment[];       // Compromisos activos (CPP layer)
  pools: PoolId[];                    // Pools a los que pertenece
  cppBridge: CPPBridgeConfig;
  transactionHistory: TQTransaction[];
}

export interface CPPBridgeConfig {
  autoConvert: boolean;               // Auto-convertir TQ ↔ pool commitments
  defaultPool: PoolId;
  conversionRules: ConversionRule[];
}

export interface ConversionRule {
  from: 'tq' | PoolId;
  to: 'tq' | PoolId;
  rate: ConversionFactor;
  conditions: string[];
}

export interface TQTransaction {
  timestamp: Timestamp;
  type: 'credit' | 'debit' | 'exchange' | 'pool_deposit' | 'pool_withdrawal';
  amount: bigint;
  unit: 'TQ' | string;
  counterparty?: DID;
  poolId?: PoolId;
  metadata: Record<string, unknown>;
}

export interface ZNUVesting {
  beneficiary: DID;
  totalAmount: bigint;
  releasedAmount: bigint;
  schedule: VestingScheduleSpec;
  canRenounce: boolean;
  housingLoan?: HousingLoanSpec;
}

export interface HousingLoanSpec {
  principal: bigint;
  remainingPrincipal: bigint;
  interestRate: number;
  termMonths: number;
  collateral: CollateralSpec;
  payments: LoanPayment[];
}

export interface CollateralSpec {
  type: 'land_usufruct' | 'clt_share' | 'coop_share';
  assetId: string;
  valueZNU: bigint;
}

export interface LoanPayment {
  timestamp: Timestamp;
  amount: bigint;
  principalPortion: bigint;
  interestPortion: bigint;
  paid: boolean;
}

export interface SkillCredential {
  id: string;
  type: string;
  issuer: DID;
  subject: DID;
  claims: Record<string, unknown>;
  issuedAt: Timestamp;
  expiresAt?: Timestamp;
  rao: RAOEntry;
}

export interface RAOEntry {
  provenance: string;                 // IPFS hash or similar
  emitter: DID;
  permissions: string[];
  status: 'active' | 'revoked' | 'expired';
  revocable: boolean;
}

export interface GovernanceParticipation {
  assembliesAttended: number;
  commissionsMember: string[];
  cayapasParticipated: string[];
  proposalsSubmitted: number;
  votesCast: number;
  gammaCarmisTrained: boolean;
  gammaCarmisCertified: boolean;
}

export function makeColoniaResident(did: DID, districtId: string, overrides: Partial<ColoniaResident> = {}): ColoniaResident {
  const now = Date.now() / 1000;
  
  return {
    did,
    tqAccount: {
      did,
      balance: 0n,
      commitments: [],
      pools: [],
      cppBridge: {
        autoConvert: false,
        defaultPool: 'pool-culture',
        conversionRules: [],
      },
      transactionHistory: [],
    },
    znuVesting: {
      beneficiary: did,
      totalAmount: 0n,
      releasedAmount: 0n,
      schedule: { type: 'linear', startDate: now, endDate: now + 365 * 24 * 3600 },
      canRenounce: true,
    },
    cppPools: [],
    skillCredentials: [],
    proximityScore: 1.0,
    districtId,
    joinedAt: now,
    governanceParticipation: {
      assembliesAttended: 0,
      commissionsMember: [],
      cayapasParticipated: [],
      proposalsSubmitted: 0,
      votesCast: 0,
      gammaCarmisTrained: false,
      gammaCarmisCertified: false,
    },
    ...overrides,
  };
}