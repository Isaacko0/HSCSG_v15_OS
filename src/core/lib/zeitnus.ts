// Zeitnus Types — HSCSG v15 OS Integration
// Tipos puros + factories para comunidad Zeitnus

import type { DID, Timestamp, PoolId, GeoCoord } from './colonya'

// ============================================================================
// ENUMS & CONSTANTS
// ============================================================================

export type ZeitnusPhase = 'research' | 'proposals' | 'pilots'
export type WorkingGroupId = 'economic' | 'tech' | 'environment' | 'infra'
export type ParticipationProfile = 'learner' | 'technical' | 'creative' | 'committed'
export type PrinciplePillar = 'critical' | 'science' | 'cooperation' | 'regeneration' | 'humanism'

export const ZEITNUS_PHASES: { id: ZeitnusPhase; label: string; order: number }[] = [
  { id: 'research', label: 'Investigación y Comunidad', order: 1 },
  { id: 'proposals', label: 'Desarrollo de Propuestas', order: 2 },
  { id: 'pilots', label: 'Proyectos Piloto', order: 3 },
]

export const WORKING_GROUPS: { id: WorkingGroupId; name: string; poolSuffix: string; focusAreas: string[] }[] = [
  { id: 'economic', name: 'Grupo Económico', poolSuffix: 'economic', focusAreas: ['cooperativas', 'fondos_comunitarios', 'inversion_sostenible', 'finanzas_regenerativas'] },
  { id: 'tech', name: 'Grupo Tecnológico', poolSuffix: 'tech', focusAreas: ['inteligencia_artificial', 'automatizacion', 'energias_renovables', 'sistemas_inteligentes'] },
  { id: 'environment', name: 'Grupo Ambiental', poolSuffix: 'environment', focusAreas: ['regeneracion_ecologica', 'agua', 'agricultura_sostenible', 'biodiversidad'] },
  { id: 'infra', name: 'Grupo Infraestructura', poolSuffix: 'infra', focusAreas: ['vivienda_sostenible', 'diseno_urbano', 'construccion_eficiente', 'circularidad'] },
]

export const PARTICIPATION_PROFILES: { id: ParticipationProfile; name: string; description: string }[] = [
  { id: 'learner', name: 'Persona interesada en aprender', description: 'Participar en debates, análisis y espacios educativos' },
  { id: 'technical', name: 'Persona con conocimientos técnicos', description: 'Aportar experiencia en ingeniería, economía, arquitectura, agricultura, tecnología, comunicación, investigación' },
  { id: 'creative', name: 'Persona creativa', description: 'Ayudar con diseño, divulgación, nuevas ideas, producción de contenidos' },
  { id: 'committed', name: 'Persona comprometida', description: 'Participar en la construcción de comunidad' },
]

export const ZEITNUS_PRINCIPLES: { id: string; name: string; pillar: PrinciplePillar; description: string; attestable: boolean }[] = [
  { id: 'critical-thinking', name: 'Pensamiento crítico', pillar: 'critical', description: 'Las ideas deben analizarse con evidencia', attestable: true },
  { id: 'science-innovation', name: 'Ciencia e innovación', pillar: 'science', description: 'El conocimiento es una herramienta fundamental', attestable: true },
  { id: 'cooperation', name: 'Cooperación', pillar: 'cooperation', description: 'Los grandes desafíos requieren colaboración', attestable: true },
  { id: 'regeneration', name: 'Regeneración', pillar: 'regeneration', description: 'La prosperidad futura depende de recuperar los sistemas naturales', attestable: true },
  { id: 'humanism', name: 'Humanismo', pillar: 'humanism', description: 'El objetivo final debe ser mejorar la calidad de vida humana dentro de los límites del planeta', attestable: true },
]

// ============================================================================
// CORE INTERFACES
// ============================================================================

export interface ZeitnusNode {
  did: DID
  name: string
  tagline: string
  phase: ZeitnusPhase
  phaseProgress: number // 0-1
  workingGroups: Record<WorkingGroupId, WorkingGroup>
  principles: ZeitnusPrincipleInstance[]
  members: Record<DID, ZeitnusMember>
  coreInquiry: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface WorkingGroup {
  id: WorkingGroupId
  name: string
  description: string
  focusAreas: string[]
  poolId: PoolId
  members: DID[]
  proposals: ProposalRef[]
  metrics: GroupMetrics
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface GroupMetrics {
  memberCount: number
  proposalCount: number
  activeProposals: number
  completionRate: number // 0-1
  crossGroupCollaborations: number
}

export interface ProposalRef {
  id: string
  title: string
  groupId: WorkingGroupId
  author: DID
  status: 'draft' | 'active' | 'voting' | 'approved' | 'rejected' | 'implemented'
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface ZeitnusMember {
  did: DID
  profiles: ParticipationProfile[]
  joinedAt: Timestamp
  principlesAttested: string[] // principle IDs
  groupMemberships: WorkingGroupId[]
  zeitnusCredits: number // reputación interna
  contributions: ContributionRef[]
}

export interface ContributionRef {
  id: string
  type: 'proposal' | 'vote' | 'attestation' | 'content' | 'research' | 'code' | 'design' | 'facilitation'
  targetId: string // proposalId, principleId, etc.
  timestamp: Timestamp
  creditsEarned: number
  verified: boolean
}

export interface ZeitnusPrincipleInstance {
  id: string
  name: string
  description: string
  pillar: PrinciplePillar
  attestable: boolean
  attestations: number
  attestedBy: DID[]
}

export interface FAQEntry {
  id: string
  question: string
  answer: string
  category: 'general' | 'participation' | 'governance' | 'vision' | 'economy'
  order: number
}

export interface PhaseSpec {
  phase: ZeitnusPhase
  objectives: string[]
  actions: string[]
  kpis: { name: string; target: number; unit: string }[]
  estimatedDurationDays: number
}

// ============================================================================
// FACTORIES
// ============================================================================

export function makeZeitnusNode(overrides: Partial<ZeitnusNode> = {}): ZeitnusNode {
  const now = Date.now() as Timestamp
  const workingGroups: Record<WorkingGroupId, WorkingGroup> = {} as Record<WorkingGroupId, WorkingGroup>

  for (const wg of WORKING_GROUPS) {
    workingGroups[wg.id] = {
      id: wg.id,
      name: wg.name,
      description: `Grupo de trabajo enfocado en ${wg.focusAreas.join(', ')}`,
      focusAreas: wg.focusAreas,
      poolId: `pool-zeitnus-${wg.poolSuffix}` as PoolId,
      members: [],
      proposals: [],
      metrics: {
        memberCount: 0,
        proposalCount: 0,
        activeProposals: 0,
        completionRate: 0,
        crossGroupCollaborations: 0,
      },
      createdAt: now,
      updatedAt: now,
    }
  }

  return {
    did: 'did:key:zeitnus-genesis' as DID,
    name: 'ZEITNUS',
    tagline: 'Comunidad para la transición hacia una civilización consciente',
    phase: 'research',
    phaseProgress: 0,
    workingGroups,
    principles: ZEITNUS_PRINCIPLES.map(p => ({
      ...p,
      attestations: 0,
      attestedBy: [],
    })),
    members: {},
    coreInquiry: '¿Qué tipo de civilización queremos construir con las capacidades que tenemos hoy?',
    createdAt: now,
    updatedAt: now,
    ...overrides,
  }
}

export function makeZeitnusMember(did: DID, profiles: ParticipationProfile[] = ['learner']): ZeitnusMember {
  const now = Date.now() as Timestamp
  return {
    did,
    profiles,
    joinedAt: now,
    principlesAttested: [],
    groupMemberships: [],
    zeitnusCredits: 0,
    contributions: [],
  }
}

export function makeWorkingGroup(id: WorkingGroupId, poolId: PoolId): WorkingGroup {
  const spec = WORKING_GROUPS.find(w => w.id === id)!
  const now = Date.now() as Timestamp
  return {
    id,
    name: spec.name,
    description: `Grupo de trabajo enfocado en ${spec.focusAreas.join(', ')}`,
    focusAreas: spec.focusAreas,
    poolId,
    members: [],
    proposals: [],
    metrics: {
      memberCount: 0,
      proposalCount: 0,
      activeProposals: 0,
      completionRate: 0,
      crossGroupCollaborations: 0,
    },
    createdAt: now,
    updatedAt: now,
  }
}

export function makeProposal(groupId: WorkingGroupId, title: string, author: DID): ProposalRef {
  return {
    id: `proposal-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    title,
    groupId,
    author,
    status: 'draft',
    createdAt: Date.now() as Timestamp,
    updatedAt: Date.now() as Timestamp,
  }
}

export function makeContribution(
  type: ContributionRef['type'],
  targetId: string,
  creditsEarned: number
): ContributionRef {
  return {
    id: `contrib-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    type,
    targetId,
    timestamp: Date.now() as Timestamp,
    creditsEarned,
    verified: false,
  }
}

export function makePhaseSpec(phase: ZeitnusPhase): PhaseSpec {
  const specs: Record<ZeitnusPhase, PhaseSpec> = {
    research: {
      phase: 'research',
      objectives: [
        'Dar a conocer ZEITNUS',
        'Crear espacios de diálogo',
        'Formar equipos de trabajo',
        'Investigar soluciones existentes',
        'Identificar personas interesadas',
        'Crear una base de conocimiento colectivo',
      ],
      actions: [
        'Reuniones virtuales',
        'Publicación de contenidos',
        'Análisis de problemas globales',
        'Formación de grupos temáticos',
      ],
      kpis: [
        { name: 'Miembros registrados', target: 100, unit: 'personas' },
        { name: 'Grupos de trabajo formados', target: 4, unit: 'grupos' },
        { name: 'Sesiones de diálogo', target: 12, unit: 'sesiones' },
        { name: 'Documentos en base de conocimiento', target: 50, unit: 'docs' },
      ],
      estimatedDurationDays: 90,
    },
    proposals: {
      phase: 'proposals',
      objectives: [
        'Crear grupo económico: cooperativas, fondos, inversión',
        'Crear grupo tech: IA, automatización, energía, sistemas',
        'Crear grupo ambiental: regeneración, agua, agri, biodiversidad',
        'Crear grupo infra: vivienda, urbano, construcción',
      ],
      actions: [
        'Definir metodología por grupo',
        'Investigar modelos existentes',
        'Diseñar propuestas concretas',
        'Validar con comunidad',
      ],
      kpis: [
        { name: 'Propuestas por grupo', target: 5, unit: 'propuestas' },
        { name: 'Miembros activos por grupo', target: 10, unit: 'personas' },
        { name: 'Propuestas aprobadas', target: 8, unit: 'propuestas' },
        { name: 'Colaboraciones cross-grupo', target: 6, unit: 'colaboraciones' },
      ],
      estimatedDurationDays: 180,
    },
    pilots: {
      phase: 'pilots',
      objectives: [
        'Comunidades sostenibles demostrativas',
        'Centros de investigación',
        'Sistemas económicos cooperativos',
        'Modelos de producción regenerativa',
        'Espacios integrados tech+economía+naturaleza',
      ],
      actions: [
        'Identificar terrenos/socios',
        'Diseñar pilotos MVP',
        'Buscar financiamiento',
        'Ejecutar y medir',
        'Documentar y replicar',
      ],
      kpis: [
        { name: 'Pilotos lanzados', target: 3, unit: 'pilotos' },
        { name: 'Hectáreas regeneradas', target: 100, unit: 'ha' },
        { name: 'Personas beneficiadas', target: 500, unit: 'personas' },
        { name: 'Modelos replicables documentados', target: 5, unit: 'modelos' },
      ],
      estimatedDurationDays: 720,
    },
  }
  return specs[phase]
}

export function getPhaseProgress(node: ZeitnusNode): number {
  const phaseOrder = ZEITNUS_PHASES.find(p => p.id === node.phase)?.order || 1
  const baseProgress = (phaseOrder - 1) / 3 // 0, 0.33, 0.66
  return baseProgress + (node.phaseProgress / 3)
}

export function getNextPhase(current: ZeitnusPhase): ZeitnusPhase | null {
  const order = ZEITNUS_PHASES.find(p => p.id === current)?.order || 1
  if (order >= 3) return null
  return ZEITNUS_PHASES.find(p => p.order === order + 1)!.id
}