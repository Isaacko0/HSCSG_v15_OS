// +Colonia Screen — HSCSG v15 OS
// Pantalla principal con tabs: Masterplan | Energía/TQ | Innovación/CPP | Comunidad | Gobernanza | Inversión/ZNU

import React, { useMemo, useState } from 'react';
import { useAppStore } from '@core/state/store';
import { t } from '@core/lib/i18n';
import type { Lang } from '@core/lib/i18n';
import { 
  Map, Zap, Lightbulb, Users, Scale, PiggyBank, 
  Home, TreePine, Wifi, Cpu, GraduationCap, Music,
  Building2, Leaf, Shield, ArrowRight,
  Zap as ZapIcon,
} from 'lucide-react';
import { 
  Card, Stat, Btn, Badge, EmptyState, 
} from '@components/ui';

import { makeColoniaNode } from '@core/lib/colonya';
import { makeColoniaResident } from '@core/lib/colonya';

type TabKey = 'masterplan' | 'energy' | 'innovation' | 'community' | 'governance' | 'investment';

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'masterplan', label: 'colonia.tabs.masterplan', icon: <Map className="w-4 h-4 mr-1" /> },
  { key: 'energy', label: 'colonia.tabs.energy', icon: <ZapIcon className="w-4 h-4 mr-1" /> },
  { key: 'innovation', label: 'colonia.tabs.innovation', icon: <Lightbulb className="w-4 h-4 mr-1" /> },
  { key: 'community', label: 'colonia.tabs.community', icon: <Users className="w-4 h-4 mr-1" /> },
  { key: 'governance', label: 'colonia.tabs.governance', icon: <Scale className="w-4 h-4 mr-1" /> },
  { key: 'investment', label: 'colonia.tabs.investment', icon: <PiggyBank className="w-4 h-4 mr-1" /> },
];

function TabButton({ tab, active, onClick, lang }: { tab: typeof TABS[0]; active: boolean; onClick: () => void; lang: Lang }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 font-manrope font-medium rounded-xl transition-all duration-200 ${
        active 
          ? 'bg-[var(--grad-wish)] text-white shadow-[0_0_20px_rgba(175,235,0,0.25)]' 
          : 'text-[var(--mut)] hover:text-white hover:bg-[var(--surf2)]'
      }`}
    >
      <span className="flex items-center gap-2">
        {tab.icon}
        <span>{t(tab.label, lang)}</span>
      </span>
    </button>
  );
}

export function Colonia() {
  const lang = useAppStore(s => s.lang) as Lang;
  const { 
    colonia, 
  } = useAppStore();
  
  const { node, residents, tqSystem, cppSystem, znuSystem, governance, metrics, sync } = colonia;
  const [activeTab, setActiveTab] = useState<TabKey>('masterplan');
  
  const isInitialized = !!node;
  
  // Stats computados
  const stats = useMemo(() => [
    {
      label: t('colonia.stats.residents', lang),
      value: String(Object.keys(residents).length),
      icon: Users,
      trend: isInitialized ? 'up' : 'neutral',
    },
    {
      label: t('colonia.stats.tq_accounts', lang),
      value: String(tqSystem.totalAccounts),
      icon: Zap,
      subValue: tqSystem.velocityTQ > 0 ? `${tqSystem.velocityTQ.toFixed(1)} TQ/día` : undefined,
    },
    {
      label: t('colonia.stats.cpp_pools', lang),
      value: String(Object.keys(cppSystem.pools).length),
      icon: Lightbulb,
      subValue: cppSystem.totalMembers > 0 ? `${cppSystem.totalMembers} miembros` : undefined,
    },
    {
      label: t('colonia.stats.znu_loans', lang),
      value: String(znuSystem.housingLoansActive),
      icon: PiggyBank,
      subValue: znuSystem.housingLoansVolumeZNU > 0 ? `${(Number(znuSystem.housingLoansVolumeZNU) / 1e6).toFixed(1)}M ZNU` : undefined,
    },
    {
      label: t('colonia.stats.alpha_h', lang),
      value: metrics.alphaH.toFixed(2),
      icon: Scale,
      trend: metrics.alphaH > 0.7 ? 'up' : metrics.alphaH > 0.4 ? 'neutral' : 'down',
    },
    {
      label: t('colonia.stats.aut', lang),
      value: (metrics.autCoefficient * 100).toFixed(1) + '%',
      icon: Home,
    },
  ], [residents, tqSystem, cppSystem, znuSystem, metrics, lang]);

  const coloniaActions = useAppStore(s => ({
    setNode: s.setNode,
    enableTQSystem: s.enableTQSystem,
    disableTQSystem: s.disableTQSystem,
    creditTQ: s.creditTQ,
    debitTQ: s.debitTQ,
    exchangeTQForPool: s.exchangeTQForPool,
    exchangePoolForTQ: s.exchangePoolForTQ,
    enableCPPSystem: s.enableCPPSystem,
    disableCPPSystem: s.disableCPPSystem,
    joinPool: s.joinPool,
    leavePool: s.leavePool,
    addCommitmentToPool: s.addCommitmentToPool,
    executeCrossPoolTransfer: s.executeCrossPoolTransfer,
    runStressTest: s.runStressTest,
    enableZNUSystem: s.enableZNUSystem,
    disableZNUSystem: s.disableZNUSystem,
    createVesting: s.createVesting,
    releaseVesting: s.releaseVesting,
    createHousingLoan: s.createHousingLoan,
    makeLoanPayment: s.makeLoanPayment,
    updateBasketIndex: s.updateBasketIndex,
    scheduleAssembly: s.scheduleAssembly,
    holdAssembly: s.holdAssembly,
    submitProposal: s.submitProposal,
    castVote: s.castVote,
    startGammaCarmisCohort: s.startGammaCarmisCohort,
    completeGammaCarmisTraining: s.completeGammaCarmisTraining,
    enrollInProgram: s.enrollInProgram,
    completeProgram: s.completeProgram,
    issueCredential: s.issueCredential,
    recalculateMetrics: s.recalculateMetrics,
    recalculateAlphaH: s.recalculateAlphaH,
    recalculatePPE: s.recalculatePPE,
    recalculateBetaCrit: s.recalculateBetaCrit,
    recalculateTrustScore: s.recalculateTrustScore,
    recordGnapSync: s.recordGnapSync,
    recordMeshSync: s.recordMeshSync,
    recordOracleUpdate: s.recordOracleUpdate,
    incrementPendingCommits: s.incrementPendingCommits,
    decrementPendingCommits: s.decrementPendingCommits,
    resetColonia: s.resetColonia,
  }));

  if (!isInitialized) {
    return (
      <div className="space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t('colonia.title', lang)}</h1>
            <p className="text-muted mt-1">{t('colonia.subtitle', lang)}</p>
          </div>
          <Btn variant="primary" onClick={() => coloniaActions.setNode(makeColoniaNode())}>
            <Zap className="w-4 h-4 mr-2" />
            {t('colonia.actions.initialize', lang)}
          </Btn>
        </header>

        <Card className="p-8 text-center">
          <Map className="w-16 h-16 mx-auto text-muted mb-4" />
          <h2 className="text-xl font-semibold mb-2">{t('colonia.not_initialized.title', lang)}</h2>
          <p className="text-muted mb-6 max-w-md mx-auto">{t('colonia.not_initialized.description', lang)}</p>
          <Btn variant="primary" onClick={() => coloniaActions.setNode(makeColoniaNode())}>
            <Zap className="w-4 h-4 mr-2" />
            {t('colonia.actions.initialize_node', lang)}
          </Btn>
        </Card>

        <section>
          <h3 className="text-lg font-semibold mb-4">{t('colonia.preview.title', lang)}</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="p-6">
              <TreePine className="w-8 h-8 text-emerald-500 mb-2" />
              <h4 className="font-semibold">{t('colonia.preview.nature', lang)}</h4>
              <p className="text-sm text-muted mt-1">{t('colonia.preview.nature_desc', lang)}</p>
            </Card>
            <Card className="p-6">
              <Wifi className="w-8 h-8 text-blue-500 mb-2" />
              <h4 className="font-semibold">{t('colonia.preview.connectivity', lang)}</h4>
              <p className="text-sm text-muted mt-1">{t('colonia.preview.connectivity_desc', lang)}</p>
            </Card>
            <Card className="p-6">
              <Cpu className="w-8 h-8 text-violet-500 mb-2" />
              <h4 className="font-semibold">{t('colonia.preview.innovation', lang)}</h4>
              <p className="text-sm text-muted mt-1">{t('colonia.preview.innovation_desc', lang)}</p>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  // Nodo inicializado - vista completa
  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Map className="w-8 h-8 text-emerald-500" />
            {t('colonia.title', lang)}
          </h1>
          <p className="text-muted mt-1">{t('colonia.subtitle', lang)}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Btn variant="ghost" onClick={() => coloniaActions.recalculateMetrics()}>
            <ArrowRight className="w-4 h-4 mr-2" />
            {t('colonia.actions.recalculate', lang)}
          </Btn>
          <Btn variant="ghost" onClick={() => coloniaActions.recordGnapSync()}>
            <Shield className="w-4 h-4 mr-2" />
            {t('colonia.actions.sync_gnap', lang)}
          </Btn>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((stat, i) => (
          <Stat key={i} {...stat} />
        ))}
      </div>

      {/* Tabs Principales */}
      <div className="space-y-4">
        <div className="flex gap-2 border-b border-[var(--lineq)] flex-wrap">
          {TABS.map((tab) => (
            <TabButton 
              key={tab.key}
              tab={tab}
              active={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              lang={lang}
            />
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'masterplan' && <MasterplanTab node={node} lang={lang} />}
        {activeTab === 'energy' && <EnergyTab node={node} tqSystem={tqSystem} coloniaActions={coloniaActions} lang={lang} />}
        {activeTab === 'innovation' && <InnovationTab node={node} cppSystem={cppSystem} coloniaActions={coloniaActions} lang={lang} />}
        {activeTab === 'community' && <CommunityTab node={node} residents={residents} governance={governance} coloniaActions={coloniaActions} lang={lang} />}
        {activeTab === 'governance' && <GovernanceTab governance={governance} coloniaActions={coloniaActions} lang={lang} />}
        {activeTab === 'investment' && <InvestmentTab node={node} znuSystem={znuSystem} coloniaActions={coloniaActions} lang={lang} />}
      </div>

      {/* Footer: Sync Status */}
      <Card className="p-4 border-t-2 border-emerald-500/50">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>{t('colonia.sync.gnap', lang)}: {sync.lastGnapSync ? new Date(sync.lastGnapSync * 1000).toLocaleTimeString() : t('common.never', lang)}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>{t('colonia.sync.mesh', lang)}: {sync.lastMeshSync ? new Date(sync.lastMeshSync * 1000).toLocaleTimeString() : t('common.never', lang)}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>{t('colonia.sync.oracle', lang)}: {sync.lastOracleUpdate ? new Date(sync.lastOracleUpdate * 1000).toLocaleTimeString() : t('common.never', lang)}</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted">{sync.pendingCommits} {t('colonia.sync.pending', lang)}</span>
            <Btn variant="ghost" onClick={() => coloniaActions.recordMeshSync()}>
              {t('colonia.sync.sync_now', lang)}
            </Btn>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ============ TAB COMPONENTS ============

function MasterplanTab({ node, lang }: { node: any; lang: Lang }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="p-6 col-span-1 md:col-span-2">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Map className="w-5 h-5" />
            {t('colonia.masterplan.overview', lang)}
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted">{t('colonia.masterplan.area', lang)}</span><span className="font-mono">{node?.areaHa} ha</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.masterplan.coast', lang)}</span><span className="font-mono">{node?.coastKm} km</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.masterplan.green_space', lang)}</span><span className="font-mono">{(node?.greenSpaceRatio || 0) * 100}%</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.masterplan.designer', lang)}</span><span>{node?.masterplan?.designer}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.masterplan.fifteen_min', lang)}</span><span className="font-mono">{node?.masterplan?.fifteenMinuteCity ? t('common.yes', lang) : t('common.no', lang)}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.masterplan.grid_type', lang)}</span><span>{node?.masterplan?.urbanGrid === 'cellular_flexible' ? t('colonia.masterplan.cellular', lang) : t('colonia.masterplan.conventional', lang)}</span></div>
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            {t('colonia.masterplan.districts', lang)}
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {node?.masterplan?.districts?.map((d: any) => (
              <div key={d.id} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                <span className="text-sm">{d.name}</span>
                <Badge className="text-xs">{d.areaHa} ha</Badge>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section>
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Leaf className="w-5 h-5" />
          {t('colonia.masterplan.sustainability', lang)}
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-4">
            <Zap className="w-6 h-6 text-amber-500 mb-2" />
            <h4 className="font-semibold">{t('colonia.masterplan.energy_matrix', lang)}</h4>
            <p className="text-2xl font-bold text-amber-500">{(node?.energyMatrix?.renewablePercentage || 97)}%</p>
            <p className="text-sm text-muted mt-1">{t('colonia.masterplan.renewable', lang)}</p>
          </Card>
          <Card className="p-4">
            <Wifi className="w-6 h-6 text-blue-500 mb-2" />
            <h4 className="font-semibold">{t('colonia.masterplan.connectivity', lang)}</h4>
            <p className="text-2xl font-bold text-blue-500">1 Gbps</p>
            <p className="text-sm text-muted mt-1">5G + WiFi6 full</p>
          </Card>
          <Card className="p-4">
            <Leaf className="w-6 h-6 text-green-500 mb-2" />
            <h4 className="font-semibold">{t('colonia.masterplan.materials', lang)}</h4>
            <p className="text-sm text-muted">{t('colonia.masterplan.green_materials', lang)}</p>
          </Card>
        </div>
      </section>
    </div>
  );
}

function EnergyTab({ node, tqSystem, coloniaActions, lang }: { node: any; tqSystem: any; coloniaActions: any; lang: Lang }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Stat
          label={t('colonia.energy.total_accounts', lang)}
          value={String(tqSystem.totalAccounts)}
          sub={tqSystem.velocityTQ > 0 ? `${tqSystem.velocityTQ.toFixed(1)} TQ/día` : undefined}
        />
        <Stat
          label={t('colonia.energy.total_volume', lang)}
          value={(Number(tqSystem.totalVolumeTQ) / 1e6).toFixed(1) + 'M'}
        />
        <Stat
          label={t('colonia.energy.avg_balance', lang)}
          value={tqSystem.averageBalance.toFixed(0)}
        />
        <Stat
          label={t('colonia.energy.max_balance', lang)}
          value={String(node?.tqSystem?.maxBalance || 500)}
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            {t('colonia.energy.tq_system', lang)}
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted">{t('colonia.energy.unit', lang)}</span><span>1 TQ = 1 kWh</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.energy.catalog', lang)}</span><span>{node?.tqSystem?.catalog === 'ICE_Ecoinvent' ? 'ICE/Ecoinvent' : node?.tqSystem?.catalog}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.energy.nfc_offline', lang)}</span><span className={node?.tqSystem?.nfcOffline ? 'text-green-500' : 'text-red-500'}>{node?.tqSystem?.nfcOffline ? t('common.yes', lang) : t('common.no', lang)}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.energy.enabled', lang)}</span><span className={tqSystem.enabled ? 'text-green-500' : 'text-red-500'}>{tqSystem.enabled ? t('common.active', lang) : t('common.inactive', lang)}</span></div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <Btn variant="primary" onClick={() => coloniaActions.enableTQSystem()} disabled={tqSystem.enabled}>
              {tqSystem.enabled ? t('colonia.energy.active', lang) : t('colonia.energy.activate', lang)}
            </Btn>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Leaf className="w-5 h-5" />
            {t('colonia.energy.energy_matrix', lang)}
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted">{t('colonia.energy.renewable_pct', lang)}</span><span className="font-bold text-amber-500">{(node?.energyMatrix?.renewablePercentage || 97)}%</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.energy.sources', lang)}</span><span>{node?.energyMatrix?.sources?.join(', ') || 'solar_pv, wind_onshore'}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.energy.grid_type', lang)}</span><span>{node?.energyMatrix?.gridConnection || 'microgrid'}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.energy.storage', lang)}</span><span>{(node?.energyMatrix?.storageCapacityKWh || 10000).toLocaleString()} kWh</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.energy.smart_metering', lang)}</span><span className={node?.energyMatrix?.smartMetering ? 'text-green-500' : 'text-red-500'}>{node?.energyMatrix?.smartMetering ? t('common.yes', lang) : t('common.no', lang)}</span></div>
          </div>
        </Card>
      </section>

      <section>
        <h3 className="font-semibold mb-4">{t('colonia.energy.accounts_by_district', lang)}</h3>
        <Card className="p-4">
          <div className="grid gap-2 md:grid-cols-3">
            {Object.entries(tqSystem.accountsByDistrict || {}).map(([district, count]) => (
              <div key={district} className="flex justify-between p-2 bg-muted/30 rounded">
                <span className="text-sm capitalize">{district.replace('_', ' ')}</span>
                <span className="font-mono">{count}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}

function InnovationTab({ node, cppSystem, coloniaActions, lang }: { node: any; cppSystem: any; coloniaActions: any; lang: Lang }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Stat
          label={t('colonia.innovation.pools_active', lang)}
          value={String(Object.keys(cppSystem.pools).length)}
        />
        <Stat
          label={t('colonia.innovation.total_members', lang)}
          value={String(cppSystem.totalMembers)}
        />
        <Stat
          label={t('colonia.innovation.total_commitments', lang)}
          value={String(cppSystem.totalCommitments)}
        />
        <Stat
          label={t('colonia.innovation.exchange_volume', lang)}
          value={(Number(cppSystem.exchangeVolume) / 1e6).toFixed(1) + 'M'}
        />
      </section>

      <section>
        <h3 className="font-semibold mb-4">{t('colonia.innovation.pools', lang)}</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(cppSystem.pools).map(([id, pool]: [string, any]) => {
            const healthScore = pool.healthScore || 0;
            const healthColor = healthScore > 0.7 ? 'text-green-500' : healthScore > 0.4 ? 'text-amber-500' : 'text-red-500';
            return (
              <Card key={id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold capitalize">{pool.name}</h4>
                    <Badge className="text-xs mt-1">{pool.type}</Badge>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-lg">{pool.memberCount}</div>
                    <div className="text-xs text-muted">{t('colonia.innovation.members', lang)}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div><span className="text-muted">{t('colonia.innovation.commitments', lang)}</span><br /><span className="font-mono">{pool.commitmentCount}</span></div>
                  <div><span className="text-muted">{t('colonia.innovation.exposure', lang)}</span><br /><span className="font-mono">{(Number(pool.totalExposure) / 1e3).toFixed(0)}k</span></div>
                  <div><span className="text-muted">{t('colonia.innovation.utilization', lang)}</span><br /><span className="font-mono">{(pool.utilizationRate * 100).toFixed(1)}%</span></div>
                  <div><span className="text-muted">{t('colonia.innovation.health', lang)}</span><br /><span className={`${healthColor} font-mono`}>{(healthScore * 100).toFixed(0)}%</span></div>
                </div>
                <div className="flex gap-2">
                  <Btn variant="ghost" onClick={() => coloniaActions.joinPool('current-user', id)}>
                    {t('colonia.innovation.join', lang)}
                  </Btn>
                  <Btn variant="ghost">
                    {t('colonia.innovation.detail', lang)}
                  </Btn>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="font-semibold mb-4">{t('colonia.innovation.exchange_rules', lang)}</h3>
        <Card className="p-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted border-b">
                  <th className="pb-2">{t('colonia.innovation.from', lang)}</th>
                  <th className="pb-2">{t('colonia.innovation.to', lang)}</th>
                  <th className="pb-2">{t('colonia.innovation.rate', lang)}</th>
                  <th className="pb-2">{t('colonia.innovation.curated', lang)}</th>
                </tr>
              </thead>
              <tbody>
                {node?.cppSystem?.exchangeRules?.map((rule: any, i: number) => (
                  <tr key={i} className="border-b">
                    <td className="py-2 capitalize">{rule.fromPool.replace('pool-', '')}</td>
                    <td className="py-2 capitalize">{rule.toPool.replace('pool-', '')}</td>
                    <td className="py-2 font-mono">1:{Number(rule.rate.denominator) / Number(rule.rate.numerator)}</td>
                    <td className="py-2">
                      <Badge variant={rule.curated ? 'primary' : 'ghost'}>{rule.curated ? t('common.yes', lang) : t('common.no', lang)}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </div>
  );
}

function CommunityTab({ node, residents, governance, coloniaActions, lang }: { node: any; residents: any; governance: any; coloniaActions: any; lang: Lang }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <GraduationCap className="w-8 h-8 text-violet-500 mb-2" />
          <h3 className="font-semibold">{t('colonia.community.education', lang)}</h3>
          <p className="text-sm text-muted mt-2">{t('colonia.community.education_desc', lang)}</p>
          <div className="mt-4 space-y-2">
            {node?.education?.codingSchools?.map((school: any) => (
              <div key={school.name} className="flex justify-between text-sm">
                <span>{school.name}</span>
                <Badge variant="ghost">{school.durationMonths}m</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <Music className="w-8 h-8 text-pink-500 mb-2" />
          <h3 className="font-semibold">{t('colonia.community.culture', lang)}</h3>
          <p className="text-sm text-muted mt-2">{t('colonia.community.culture_desc', lang)}</p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted">{t('colonia.community.art', lang)}</span><span>{node?.culture?.artProgram ? t('common.yes', lang) : t('common.no', lang)}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.community.music', lang)}</span><span>{node?.culture?.musicEvents ? t('common.yes', lang) : t('common.no', lang)}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.community.bridge', lang)}</span><span>{node?.culture?.culturalBridge?.cities?.join(' ↔ ') || 'BsAs ↔ MVD'}</span></div>
          </div>
        </Card>
        <Card className="p-6">
          <TreePine className="w-8 h-8 text-green-500 mb-2" />
          <h3 className="font-semibold">{t('colonia.community.governance', lang)}</h3>
          <p className="text-sm text-muted mt-2">{t('colonia.community.governance_desc', lang)}</p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted">{t('colonia.community.assemblies', lang)}</span><span>{governance.assemblies.length}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.community.commissions', lang)}</span><span>{governance.commissions.length}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.community.cayapas', lang)}</span><span>{governance.cayapas.length}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.community.voting', lang)}</span><span>{node?.governance?.votingMechanism || 'ed25519'}</span></div>
          </div>
        </Card>
      </section>

      <section>
        <h3 className="font-semibold mb-4">{t('colonia.community.residents', lang)}</h3>
        <Card className="p-4">
          {Object.keys(residents).length === 0 ? (
            <EmptyState
              title={t('colonia.community.no_residents', lang)}
              description={t('colonia.community.no_residents_desc', lang)}
              action={{
                label: t('colonia.community.add_resident', lang),
                onClick: () => coloniaActions.addResident(makeColoniaResident('did:key:new-resident', 'genesis')),
              }}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-muted border-b">
                    <th className="pb-2">{t('colonia.community.did', lang)}</th>
                    <th className="pb-2">{t('colonia.community.district', lang)}</th>
                    <th className="pb-2">{t('colonia.community.tq_balance', lang)}</th>
                    <th className="pb-2">{t('colonia.community.cpp_pools', lang)}</th>
                    <th className="pb-2">{t('colonia.community.proximity', lang)}</th>
                    <th className="pb-2">{t('colonia.community.gamma_carmis', lang)}</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(residents).slice(0, 20).map(([did, resident]) => (
                    <tr key={did} className="border-b">
                      <td className="py-2 font-mono text-xs">{did.slice(0, 20)}...</td>
                      <td className="py-2 capitalize">{resident.districtId.replace('_', ' ')}</td>
                      <td className="py-2 font-mono">{resident.tqAccount.balance}</td>
                      <td className="py-2">{resident.cppPools.length}</td>
                      <td className="py-2">{(resident.proximityScore * 100).toFixed(0)}%</td>
                      <td className="py-2">
                        <Badge variant={resident.governanceParticipation.gammaCarmisCertified ? 'primary' : resident.governanceParticipation.gammaCarmisTrained ? 'secondary' : 'ghost'}>
                          {resident.governanceParticipation.gammaCarmisCertified ? t('common.certified', lang) : resident.governanceParticipation.gammaCarmisTrained ? t('common.trained', lang) : t('common.none', lang)}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </section>
    </div>
  );
}

function GovernanceTab({ governance, coloniaActions, lang }: { governance: any; coloniaActions: any; lang: Lang }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">{t('colonia.governance.assemblies', lang)}</h3>
          <div className="space-y-2">
            {governance.assemblies.map((a: any) => (
              <div key={a.id} className="p-3 bg-muted/30 rounded">
                <div className="flex justify-between text-sm">
                  <span className="capitalize">{a.scope}</span>
                  <Badge variant={a.quorumAchieved ? 'primary' : 'ghost'}>{a.quorumAchieved ? t('common.achieved', lang) : t('common.pending', lang)}</Badge>
                </div>
                <div className="text-xs text-muted mt-1">{a.attendance} asistentes • {a.decisions?.length || 0} decisiones</div>
              </div>
            ))}
            {governance.assemblies.length === 0 && (
              <EmptyState icon={Scale} title={t('colonia.governance.no_assemblies', lang)} description={t('colonia.governance.no_assemblies_desc', lang)} />
            )}
          </div>
          <Btn variant="ghost" className="mt-4 w-full" onClick={() => coloniaActions.scheduleAssembly({ scope: 'policies', scheduledAt: Date.now() / 1000 + 7 * 24 * 3600, quorum: 0.51, facilitation: 'rotating' })}>
            {t('colonia.governance.schedule_assembly', lang)}
          </Btn>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">{t('colonia.governance.commissions', lang)}</h3>
          <div className="space-y-2">
            {governance.commissions.map((c: any) => (
              <div key={c.id} className="p-3 bg-muted/30 rounded">
                <div className="font-semibold text-sm">{c.name}</div>
                <div className="text-xs text-muted">{c.theme} • {c.memberCount} miembros</div>
                <div className="text-xs mt-1">Presupuesto: {c.budgetTQ} TQ • Gastado: {c.spentTQ} TQ</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">{t('colonia.governance.cayapas', lang)}</h3>
          <div className="space-y-2">
            {governance.cayapas.map((c: any) => (
              <div key={c.id} className="p-3 bg-muted/30 rounded">
                <div className="flex justify-between text-sm">
                  <span>{c.name}</span>
                  <Badge variant="ghost">{c.type}</Badge>
                </div>
                <div className="text-xs text-muted">{c.participantCount} participantes • {c.deliverablesCompleted.length} entregables</div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section>
        <h3 className="font-semibold mb-4">{t('colonia.governance.gamma_carmis', lang)}</h3>
        <div className="grid gap-4 md:grid-cols-4">
          <Stat label={t('colonia.governance.trained', lang)} value={String(governance.gammaCarmis.trainedResidents)} icon={GraduationCap} />
          <Stat label={t('colonia.governance.certified', lang)} value={String(governance.gammaCarmis.certifiedFacilitators)} icon={Shield} />
          <Stat label={t('colonia.governance.active_sessions', lang)} value={String(governance.gammaCarmis.activeSessions)} icon={Users} />
          <Stat label={t('colonia.governance.alpha_h_post', lang)} value={governance.gammaCarmis.averageAlphaHPostTraining.toFixed(2)} icon={Scale} />
        </div>
        <Card className="p-4 mt-4">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-semibold">{t('colonia.governance.next_cohort', lang)}</h4>
              <p className="text-sm text-muted">{new Date(governance.gammaCarmis.nextCohortStart * 1000).toLocaleDateString()}</p>
            </div>
            <Btn variant="primary" onClick={() => coloniaActions.startGammaCarmisCohort([])}>
              {t('colonia.governance.start_cohort', lang)}
            </Btn>
          </div>
        </Card>
      </section>
    </div>
  );
}

function InvestmentTab({ node, znuSystem, coloniaActions, lang }: { node: any; znuSystem: any; coloniaActions: any; lang: Lang }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Stat
          label={t('colonia.investment.total_investment', lang)}
          value={`$${(node?.investmentUSD || 500_000_000) / 1e6}M`}
          icon={PiggyBank}
        />
        <Stat
          label={t('colonia.investment.housing_loans', lang)}
          value={String(znuSystem.housingLoansActive)}
          icon={Home}
        />
        <Stat
          label={t('colonia.investment.volume_znu', lang)}
          value={(Number(znuSystem.housingLoansVolumeZNU) / 1e6).toFixed(1)}M
          icon={PiggyBank}
        />
        <Stat
          label={t('colonia.investment.interest_rate', lang)}
          value={`${(znuSystem.defaultRate || 0.025) * 100}%`}
          icon={Scale}
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <PiggyBank className="w-5 h-5" />
            {t('colonia.investment.znu_system', lang)}
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.credit_enabled', lang)}</span><span className={znuSystem.creditEnabled ? 'text-green-500' : 'text-red-500'}>{znuSystem.creditEnabled ? t('common.active', lang) : t('common.inactive', lang)}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.interest_rate', lang)}</span><span>{(node?.znuSystem?.interestRate || 0.025) * 100}%</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.basket_indexed', lang)}</span><span>{node?.znuSystem?.basketIndexed ? t('common.yes', lang) : t('common.no', lang)}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.basket_value', lang)}</span><span>{znuSystem.basketIndexValue.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.total_vesting', lang)}</span><span className="font-mono">{(Number(znuSystem.totalVesting) / 1e6).toFixed(1)}M</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.total_released', lang)}</span><span className="font-mono">{(Number(znuSystem.totalReleased) / 1e6).toFixed(1)}M</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.default_rate', lang)}</span><span className={(znuSystem.defaultRate || 0) < 0.05 ? 'text-green-500' : 'text-amber-500'}>{(znuSystem.defaultRate * 100).toFixed(2)}%</span></div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <Btn variant="primary" onClick={() => coloniaActions.enableZNUSystem()} disabled={znuSystem.enabled}>
              {znuSystem.enabled ? t('colonia.investment.active', lang) : t('colonia.investment.activate', lang)}
            </Btn>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Home className="w-5 h-5" />
            {t('colonia.investment.housing_credit', lang)}
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.max_loan', lang)}</span><span className="font-mono">{(Number(node?.znuSystem?.housingCredit?.maxLoanZNU || 500000) / 1e3).toFixed(0)}k ZNU</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.ltv', lang)}</span><span>{(node?.znuSystem?.housingCredit?.loanToValueRatio || 0.8) * 100}%</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.term', lang)}</span><span>{node?.znuSystem?.housingCredit?.termYears || 20} años</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.collateral', lang)}</span><span className="capitalize">{node?.znuSystem?.housingCredit?.collateralType?.replace('_', ' ') || 'clt_share'}</span></div>
            <div className="flex justify-between"><span className="text-muted">{t('colonia.investment.indexed', lang)}</span><span>{node?.znuSystem?.housingCredit?.indexedToBasket ? t('common.yes', lang) : t('common.no', lang)}</span></div>
          </div>
        </Card>
      </section>

      <section>
        <h3 className="font-semibold mb-4">{t('colonia.investment.price_parity_oracle', lang)}</h3>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <code className="text-sm">{node?.znuSystem?.priceParityOracle || 'https://oracle.zeitnus.org/price-parity'}</code>
              <p className="text-sm text-muted mt-1">{t('colonia.investment.oracle_desc', lang)}</p>
            </div>
            <Btn variant="ghost" onClick={() => coloniaActions.recordOracleUpdate()}>
              <ArrowRight className="w-4 h-4 mr-2" />
              {t('colonia.investment.update_oracle', lang)}
            </Btn>
          </div>
        </Card>
      </section>
    </div>
  );
}