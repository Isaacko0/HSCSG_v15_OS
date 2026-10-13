// Zeitnus State — HSCSG v15 OS Store Types
// Estado + selectors + actions para comunidad Zeitnus

import type { ZeitnusNode, ZeitnusMember, WorkingGroup, WorkingGroupId, ZeitnusPhase, ParticipationProfile, ProposalRef, ContributionRef, FAQEntry, PhaseSpec, ZeitnusPrincipleInstance } from '@core/lib/zeitnus'
import type { DID, Timestamp, PoolId } from '@core/lib/colonya'

// ============================================================================
// STATE INTERFACE
// ============================================================================

export interface ZeitnusState {
  node: ZeitnusNode | null
  currentUser: ZeitnusMember | null
  phase: ZeitnusPhase
  phaseProgress: number // 0-1
  workingGroups: Record<WorkingGroupId, WorkingGroup>
  principles: ZeitnusPrincipleInstance[]
  faq: FAQEntry[]
  // UI state
  activeTab: 'guide' | 'dashboard' | 'groups' | 'principles' | 'faq'
  guidePage: number // 0-9
  selectedGroup: WorkingGroupId | null
  selectedProposal: string | null
}

// ============================================================================
// INITIAL STATE
// ============================================================================

import { makeZeitnusNode, makeZeitnusMember, WORKING_GROUPS, ZEITNUS_PRINCIPLES, ZEITNUS_PHASES } from '@core/lib/zeitnus'

const initialNode = makeZeitnusNode()

export const initialZeitnusState: ZeitnusState = {
  node: initialNode,
  currentUser: null,
  phase: 'research',
  phaseProgress: 0,
  workingGroups: initialNode.workingGroups,
  principles: initialNode.principles,
  faq: [
    { id: 'change-world', question: 'zeitnus.faq.changeWorld', answer: 'zeitnus.faq.changeWorldAns', category: 'general', order: 1 },
    { id: 'utopia', question: 'zeitnus.faq.utopia', answer: 'zeitnus.faq.utopiaAns', category: 'general', order: 2 },
    { id: 'eliminate-money', question: 'zeitnus.faq.eliminateMoney', answer: 'zeitnus.faq.eliminateMoneyAns', category: 'economy', order: 3 },
    { id: 'impose-lifestyle', question: 'zeitnus.faq.imposeLifestyle', answer: 'zeitnus.faq.imposeLifestyleAns', category: 'general', order: 4 },
    { id: 'who-directs', question: 'zeitnus.faq.whoDirects', answer: 'zeitnus.faq.whoDirectsAns', category: 'governance', order: 5 },
    { id: 'difference', question: 'zeitnus.faq.difference', answer: 'zeitnus.faq.differenceAns', category: 'general', order: 6 },
  ],
  activeTab: 'guide',
  guidePage: 0,
  selectedGroup: null,
  selectedProposal: null,
}

// ============================================================================
// SELECTORS
// ============================================================================

export const selectZeitnusNode = (state: ZeitnusState) => state.node
export const selectCurrentUser = (state: ZeitnusState) => state.currentUser
export const selectPhase = (state: ZeitnusState) => state.phase
export const selectPhaseProgress = (state: ZeitnusState) => state.phaseProgress
export const selectWorkingGroups = (state: ZeitnusState) => state.workingGroups
export const selectPrinciples = (state: ZeitnusState) => state.principles
export const selectFAQ = (state: ZeitnusState) => state.faq
export const selectActiveTab = (state: ZeitnusState) => state.activeTab
export const selectGuidePage = (state: ZeitnusState) => state.guidePage
export const selectSelectedGroup = (state: ZeitnusState) => state.selectedGroup
export const selectSelectedProposal = (state: ZeitnusState) => state.selectedProposal

export const selectWorkingGroup = (state: ZeitnusState, id: WorkingGroupId) => state.workingGroups[id]
export const selectGroupMembers = (state: ZeitnusState, id: WorkingGroupId) => state.workingGroups[id]?.members || []
export const selectGroupProposals = (state: ZeitnusState, id: WorkingGroupId) => state.workingGroups[id]?.proposals || []
export const selectGroupMetrics = (state: ZeitnusState, id: WorkingGroupId) => state.workingGroups[id]?.metrics

export const selectMemberProfile = (state: ZeitnusState, did: DID) => state.node?.members[did]
export const selectUserGroupMemberships = (state: ZeitnusState, did: DID) => state.node?.members[did]?.groupMemberships || []
export const selectUserPrinciplesAttested = (state: ZeitnusState, did: DID) => state.node?.members[did]?.principlesAttested || []
export const selectUserCredits = (state: ZeitnusState, did: DID) => state.node?.members[did]?.zeitnusCredits || 0

export const selectPhaseSpec = (phase: ZeitnusPhase) => {
  const specs: Record<ZeitnusPhase, PhaseSpec> = {
    research: {
      phase: 'research',
      objectives: [],
      actions: [],
      kpis: [],
      estimatedDurationDays: 90,
    },
    proposals: {
      phase: 'proposals',
      objectives: [],
      actions: [],
      kpis: [],
      estimatedDurationDays: 180,
    },
    pilots: {
      phase: 'pilots',
      objectives: [],
      actions: [],
      kpis: [],
      estimatedDurationDays: 720,
    },
  }
  return specs[phase]
}

export const selectOverallProgress = (state: ZeitnusState) => {
  if (!state.node) return 0
  const phaseOrder = ZEITNUS_PHASES.find(p => p.id === state.phase)?.order || 1
  const baseProgress = (phaseOrder - 1) / 3
  return baseProgress + (state.phaseProgress / 3)
}

export const selectNextPhase = (state: ZeitnusState): ZeitnusPhase | null => {
  const order = ZEITNUS_PHASES.find(p => p.id === state.phase)?.order || 1
  if (order >= 3) return null
  return ZEITNUS_PHASES.find(p => p.order === order + 1)!.id
}

export const selectAttestedPrincipleCount = (state: ZeitnusState, did: DID) => {
  const member = state.node?.members[did]
  return member?.principlesAttested.length || 0
}

export const selectTotalMembers = (state: ZeitnusState) => Object.keys(state.node?.members || {}).length
export const selectActiveMembers = (state: ZeitnusState) => Object.values(state.node?.members || {}).filter(m => m.contributions.length > 0).length

// ============================================================================
// ACTIONS TYPE
// ============================================================================

export interface ZeitnusActions {
  // Node initialization
  initializeNode: () => void
  setNode: (node: ZeitnusNode) => void

  // Phase management
  advancePhase: (phase: ZeitnusPhase) => void
  updatePhaseProgress: (progress: number) => void

  // User management
  joinCommunity: (did: DID, profiles: ParticipationProfile[]) => void
  setCurrentUser: (did: DID) => void
  updateUserProfiles: (did: DID, profiles: ParticipationProfile[]) => void

  // Working groups
  joinWorkingGroup: (did: DID, groupId: WorkingGroupId) => void
  leaveWorkingGroup: (did: DID, groupId: WorkingGroupId) => void
  createProposal: (groupId: WorkingGroupId, title: string, author: DID) => void
  updateProposal: (groupId: WorkingGroupId, proposalId: string, updates: Partial<ProposalRef>) => void
  voteProposal: (proposalId: string, vote: 'yes' | 'no' | 'abstain') => void

  // Principles
  attestPrinciple: (did: DID, principleId: string) => void
  revokeAttestation: (did: DID, principleId: string) => void

  // Contributions & credits
  addContribution: (did: DID, contribution: ContributionRef) => void
  verifyContribution: (contributionId: string) => void
  awardCredits: (did: DID, amount: number) => void

  // UI
  setActiveTab: (tab: ZeitnusState['activeTab']) => void
  setGuidePage: (page: number) => void
  setSelectedGroup: (groupId: WorkingGroupId | null) => void
  setSelectedProposal: (proposalId: string | null) => void
  nextGuidePage: () => void
  prevGuidePage: () => void

  // Metrics recalculation
  recalculateMetrics: () => void
  recalculateGroupMetrics: (groupId: WorkingGroupId) => void
  recalculateAll: () => void

  // Sync / cross-node
  recordGnapSync: (eventType: string, payload: any) => void
}

// ============================================================================
// ACTIONS CREATORS (for store.ts wiring)
// ============================================================================

export function createZeitnusActions(set: any, get: any): ZeitnusActions {
  return {
    // Node initialization
    initializeNode: () => {
      const node = makeZeitnusNode()
      set({ node, workingGroups: node.workingGroups, principles: node.principles, phase: 'research', phaseProgress: 0 })
    },

    setNode: (node: ZeitnusNode) => {
      set({ node, workingGroups: node.workingGroups, principles: node.principles })
    },

    // Phase management
    advancePhase: (phase: ZeitnusPhase) => {
      set({ phase, phaseProgress: 0 })
      // Record sync event
      get().recordGnapSync?.('phaseChanged', { phase })
    },

    updatePhaseProgress: (progress: number) => {
      set({ phaseProgress: Math.max(0, Math.min(1, progress)) })
    },

    // User management
    joinCommunity: (did: DID, profiles: ParticipationProfile[]) => {
      const { node } = get()
      if (!node) return
      const member = makeZeitnusMember(did, profiles)
      set({
        node: {
          ...node,
          members: { ...node.members, [did]: member },
          updatedAt: Date.now() as Timestamp,
        },
        currentUser: member,
      })
    },

    setCurrentUser: (did: DID) => {
      const { node } = get()
      if (!node) return
      const member = node.members[did]
      if (member) set({ currentUser: member })
    },

    updateUserProfiles: (did: DID, profiles: ParticipationProfile[]) => {
      const { node } = get()
      if (!node || !node.members[did]) return
      set({
        node: {
          ...node,
          members: {
            ...node.members,
            [did]: { ...node.members[did], profiles },
          },
          updatedAt: Date.now() as Timestamp,
        },
      })
    },

    // Working groups
    joinWorkingGroup: (did: DID, groupId: WorkingGroupId) => {
      const { node } = get()
      if (!node || !node.members[did] || !node.workingGroups[groupId]) return

      const group = node.workingGroups[groupId]
      if (group.members.includes(did)) return

      const updatedGroup = {
        ...group,
        members: [...group.members, did],
        updatedAt: Date.now() as Timestamp,
      }

      const updatedMember = {
        ...node.members[did],
        groupMemberships: [...node.members[did].groupMemberships, groupId],
      }

      set({
        node: {
          ...node,
          workingGroups: { ...node.workingGroups, [groupId]: updatedGroup },
          members: { ...node.members, [did]: updatedMember },
          updatedAt: Date.now() as Timestamp,
        },
        workingGroups: { ...node.workingGroups, [groupId]: updatedGroup },
      })

      get().recalculateGroupMetrics(groupId)
      get().recordGnapSync?.('groupJoined', { did, groupId })
    },

    leaveWorkingGroup: (did: DID, groupId: WorkingGroupId) => {
      const { node } = get()
      if (!node || !node.members[did] || !node.workingGroups[groupId]) return

      const group = node.workingGroups[groupId]
      if (!group.members.includes(did)) return

      const updatedGroup = {
        ...group,
        members: group.members.filter(m => m !== did),
        updatedAt: Date.now() as Timestamp,
      }

      const updatedMember = {
        ...node.members[did],
        groupMemberships: node.members[did].groupMemberships.filter(g => g !== groupId),
      }

      set({
        node: {
          ...node,
          workingGroups: { ...node.workingGroups, [groupId]: updatedGroup },
          members: { ...node.members, [did]: updatedMember },
          updatedAt: Date.now() as Timestamp,
        },
        workingGroups: { ...node.workingGroups, [groupId]: updatedGroup },
      })

      get().recalculateGroupMetrics(groupId)
      get().recordGnapSync?.('groupLeft', { did, groupId })
    },

    createProposal: (groupId: WorkingGroupId, title: string, author: DID) => {
      const { node } = get()
      if (!node || !node.workingGroups[groupId] || !node.members[author]) return

      const proposal = makeProposal(groupId, title, author)

      const updatedGroup = {
        ...node.workingGroups[groupId],
        proposals: [...node.workingGroups[groupId].proposals, proposal],
        updatedAt: Date.now() as Timestamp,
      }

      const updatedMember = {
        ...node.members[author],
        contributions: [...node.members[author].contributions, makeContribution('proposal', proposal.id, 10)],
      }

      set({
        node: {
          ...node,
          workingGroups: { ...node.workingGroups, [groupId]: updatedGroup },
          members: { ...node.members, [author]: updatedMember },
          updatedAt: Date.now() as Timestamp,
        },
        workingGroups: { ...node.workingGroups, [groupId]: updatedGroup },
      })

      get().recalculateGroupMetrics(groupId)
      get().recordGnapSync?.('proposalCreated', { proposalId: proposal.id, groupId })
    },

    updateProposal: (groupId: WorkingGroupId, proposalId: string, updates: Partial<ProposalRef>) => {
      const { node } = get()
      if (!node || !node.workingGroups[groupId]) return

      const group = node.workingGroups[groupId]
      const proposalIndex = group.proposals.findIndex(p => p.id === proposalId)
      if (proposalIndex === -1) return

      const updatedProposals = [...group.proposals]
      updatedProposals[proposalIndex] = { ...updatedProposals[proposalIndex], ...updates, updatedAt: Date.now() as Timestamp }

      const updatedGroup = {
        ...group,
        proposals: updatedProposals,
        updatedAt: Date.now() as Timestamp,
      }

      set({
        node: {
          ...node,
          workingGroups: { ...node.workingGroups, [groupId]: updatedGroup },
          updatedAt: Date.now() as Timestamp,
        },
        workingGroups: { ...node.workingGroups, [groupId]: updatedGroup },
      })

      get().recalculateGroupMetrics(groupId)
    },

    voteProposal: (proposalId: string, vote: 'yes' | 'no' | 'abstain') => {
      const { node } = get()
      if (!node) return

      // Find proposal across all groups
      let targetGroup: WorkingGroupId | null = null
      let proposalIndex = -1

      for (const [gid, group] of Object.entries(node.workingGroups)) {
        const idx = group.proposals.findIndex(p => p.id === proposalId)
        if (idx !== -1) {
          targetGroup = gid as WorkingGroupId
          proposalIndex = idx
          break
        }
      }

      if (targetGroup === null || proposalIndex === -1) return

      const group = node.workingGroups[targetGroup]
      const updatedProposals = [...group.proposals]
      updatedProposals[proposalIndex] = { ...updatedProposals[proposalIndex], updatedAt: Date.now() as Timestamp }

      const updatedGroup = {
        ...group,
        proposals: updatedProposals,
        updatedAt: Date.now() as Timestamp,
      }

      set({
        node: {
          ...node,
          workingGroups: { ...node.workingGroups, [targetGroup]: updatedGroup },
          updatedAt: Date.now() as Timestamp,
        },
        workingGroups: { ...node.workingGroups, [targetGroup]: updatedGroup },
      })

      get().recalculateGroupMetrics(targetGroup)
      get().recordGnapSync?.('proposalVoted', { proposalId, vote })
    },

    // Principles
    attestPrinciple: (did: DID, principleId: string) => {
      const { node } = get()
      if (!node || !node.members[did]) return

      const member = node.members[did]
      if (member.principlesAttested.includes(principleId)) return

      const principle = node.principles.find(p => p.id === principleId)
      if (!principle || !principle.attestable) return

      const updatedMember = {
        ...member,
        principlesAttested: [...member.principlesAttested, principleId],
        contributions: [...member.contributions, makeContribution('attestation', principleId, 5)],
      }

      const updatedPrinciple = {
        ...principle,
        attestations: principle.attestations + 1,
        attestedBy: [...principle.attestedBy, did],
      }

      set({
        node: {
          ...node,
          members: { ...node.members, [did]: updatedMember },
          principles: node.principles.map(p => p.id === principleId ? updatedPrinciple : p),
          updatedAt: Date.now() as Timestamp,
        },
        principles: node.principles.map(p => p.id === principleId ? updatedPrinciple : p),
      })

      get().recordGnapSync?.('principleAttested', { did, principleId })
    },

    revokeAttestation: (did: DID, principleId: string) => {
      const { node } = get()
      if (!node || !node.members[did]) return

      const member = node.members[did]
      if (!member.principlesAttested.includes(principleId)) return

      const principle = node.principles.find(p => p.id === principleId)
      if (!principle) return

      const updatedMember = {
        ...member,
        principlesAttested: member.principlesAttested.filter(p => p !== principleId),
      }

      const updatedPrinciple = {
        ...principle,
        attestations: Math.max(0, principle.attestations - 1),
        attestedBy: principle.attestedBy.filter(d => d !== did),
      }

      set({
        node: {
          ...node,
          members: { ...node.members, [did]: updatedMember },
          principles: node.principles.map(p => p.id === principleId ? updatedPrinciple : p),
          updatedAt: Date.now() as Timestamp,
        },
        principles: node.principles.map(p => p.id === principleId ? updatedPrinciple : p),
      })
    },

    // Contributions & credits
    addContribution: (did: DID, contribution: ContributionRef) => {
      const { node } = get()
      if (!node || !node.members[did]) return

      const member = node.members[did]
      const updatedMember = {
        ...member,
        contributions: [...member.contributions, contribution],
      }

      set({
        node: {
          ...node,
          members: { ...node.members, [did]: updatedMember },
          updatedAt: Date.now() as Timestamp,
        },
      })
    },

    verifyContribution: (contributionId: string) => {
      const { node } = get()
      if (!node) return

      let updated = false
      const updatedMembers = { ...node.members }

      for (const [did, member] of Object.entries(node.members)) {
        const contribIndex = member.contributions.findIndex(c => c.id === contributionId)
        if (contribIndex !== -1) {
          const updatedContributions = [...member.contributions]
          updatedContributions[contribIndex] = { ...updatedContributions[contribIndex], verified: true }
          updatedMembers[did] = { ...member, contributions: updatedContributions }
          updated = true
          break
        }
      }

      if (updated) {
        set({ node: { ...node, members: updatedMembers, updatedAt: Date.now() as Timestamp } })
      }
    },

    awardCredits: (did: DID, amount: number) => {
      const { node } = get()
      if (!node || !node.members[did]) return

      set({
        node: {
          ...node,
          members: {
            ...node.members,
            [did]: { ...node.members[did], zeitnusCredits: node.members[did].zeitnusCredits + amount },
          },
          updatedAt: Date.now() as Timestamp,
        },
      })
    },

    // UI
    setActiveTab: (tab: ZeitnusState['activeTab']) => set({ activeTab: tab }),
    setGuidePage: (page: number) => set({ guidePage: Math.max(0, Math.min(9, page)) }),
    setSelectedGroup: (groupId: WorkingGroupId | null) => set({ selectedGroup: groupId }),
    setSelectedProposal: (proposalId: string | null) => set({ selectedProposal: proposalId }),
    nextGuidePage: () => set((st: ZeitnusState) => ({ guidePage: Math.min(9, st.guidePage + 1) })),
    prevGuidePage: () => set((st: ZeitnusState) => ({ guidePage: Math.max(0, st.guidePage - 1) })),

    // Metrics recalculation
    recalculateMetrics: () => {
      const { node } = get()
      if (!node) return

      const updatedGroups = { ...node.workingGroups }
      for (const [gid, group] of Object.entries(node.workingGroups)) {
        const memberCount = group.members.length
        const proposalCount = group.proposals.length
        const activeProposals = group.proposals.filter(p => p.status === 'active' || p.status === 'voting').length
        const completedProposals = group.proposals.filter(p => p.status === 'implemented').length
        const completionRate = proposalCount > 0 ? completedProposals / proposalCount : 0

        updatedGroups[gid as WorkingGroupId] = {
          ...group,
          metrics: {
            memberCount,
            proposalCount,
            activeProposals,
            completionRate,
            crossGroupCollaborations: group.metrics?.crossGroupCollaborations || 0,
          },
          updatedAt: Date.now() as Timestamp,
        }
      }

      set({
        node: { ...node, workingGroups: updatedGroups, updatedAt: Date.now() as Timestamp },
        workingGroups: updatedGroups,
      })
    },

    recalculateGroupMetrics: (groupId: WorkingGroupId) => {
      const { node } = get()
      if (!node || !node.workingGroups[groupId]) return

      const group = node.workingGroups[groupId]
      const memberCount = group.members.length
      const proposalCount = group.proposals.length
      const activeProposals = group.proposals.filter(p => p.status === 'active' || p.status === 'voting').length
      const completedProposals = group.proposals.filter(p => p.status === 'implemented').length
      const completionRate = proposalCount > 0 ? completedProposals / proposalCount : 0

      const updatedGroup = {
        ...group,
        metrics: {
          memberCount,
          proposalCount,
          activeProposals,
          completionRate,
          crossGroupCollaborations: group.metrics?.crossGroupCollaborations || 0,
        },
        updatedAt: Date.now() as Timestamp,
      }

      set({
        node: { ...node, workingGroups: { ...node.workingGroups, [groupId]: updatedGroup }, updatedAt: Date.now() as Timestamp },
        workingGroups: { ...node.workingGroups, [groupId]: updatedGroup },
      })
    },

    recalculateAll: () => {
      get().recalculateMetrics()
    },

    // Sync / cross-node
    recordGnapSync: (eventType: string, payload: any) => {
      // Emits GNAP message for cross-node sync
      console.debug('[Zeitnus GNAP]', eventType, payload)
    },
  }
}

// Re-export makeProposal and makeContribution from lib
import { makeProposal, makeContribution } from '@core/lib/zeitnus'