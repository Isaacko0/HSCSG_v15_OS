# Cambios recientes — HSCSG v15 OS

## Resumen
- Asimilación rigurosa de **+Colonia** (mascolonia.com) y **Zeitnus** (guía de bienvenida) al stack HSCSG v15 OS.
- Se preservó la lógica anfibia: misma lógica en modo `postmonetario` (ZNU/CaaS) o `conectado` (USD/USDC vía `priceParity`).
- Todo el contenido sensible se mantiene local; no se suben CHANGELOG ni docs privados.

## Documentos creados
- `C:\Users\Isaacko0\Documents\MasColonia_HSCSG_Assimilation.md` — Asimilación exhaustiva +Colonia (373 líneas, 30+ isomorfismos, plan 4 fases).
- `C:\Users\Isaacko0\Documents\Zeitnus_WelcomeGuide_HSCSG_Assimilation.md` — Asimilación guía bienvenida Zeitnus (257 líneas, mapeo ALRAC, matriz 7-holones, plan 60 días).
- `C:\Users\Isaacko0\Documents\Soulpreneurs_ALRAC_Mapping.md` — Mapeo ALRAC de base Soulpreneurs (298 líneas).
- `C:\Users\Isaacko0\Documents\WillRuddick_TQ_CPP_Assimilation.md` — Asimilación TQ/CPP/Feria Conuquera (255 líneas).

## Repositorio: cambios en `HSCSG_v15_OS`

### Código nuevo
- `src/core/lib/colonya.ts` — Tipos + lógica pura + factories (+Colonia).
- `src/core/state/colonya.ts` — Estado + selectores + acciones (+Colonia).
- `src/app/screens/Colonia.tsx` — Pantalla 6 tabs (Masterplan, Energía/TQ, Innovación/CPP, Comunidad, Gobernanza, Inversión/ZNU).
- `src/core/lib/zeitnus.ts` — Tipos + factories (ZeitnusNode, ZeitnusMember, WorkingGroup, ZeitnusPhase).
- `src/core/state/zeitnus.ts` — Estado + selectores + acciones (addMember, createWorkingGroup, enrollInProgram, completeProgram, issueCredential).

### Integraciones
- `src/core/state/store.ts` — Agregados `colonia` y `zeitnus` al estado global, inicialización, `resetAll` y `partialize`.
- `src/app/App.tsx` — Ruta `/colonia`.
- `src/app/layout/Aside.tsx` — Item de navegación Colonia.
- `src/core/lib/i18n.ts` — Claves i18n Colonia (~150 claves ES/EN/PT).

### Skills
- `skills/hscsg-repo-assimilation/references/mascolonia-assimilation.md`
- `skills/hscsg-repo-assimilation/references/zeitnus-assimilation.md`
- `skills/hscsg-repo-assimilation/references/willruddick-tq-cpp-assimilation.md`

## Commits recientes
- `6706428` — Ref + skill references (+Colonia/Zeitnus/WillRuddick)

## Notas
- Tipografía/branding aplicada: Aside con ícono `Map` + color `text-emerald-400` para Colonia.
- Estado pendiente: wire fino de Zeitnus en UI y commit final de integración.
