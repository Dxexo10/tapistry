# UX laws applied to mobile

UX laws are heuristics based on how we perceive, decide and
remember. They are not dogma: they are applied to the brief and the domain, verified on
device and do not justify dark patterns or spam. This reference translates the
12 classic laws into concrete mobile interface decisions; it complements
[`fundamentos-visuales.md`](fundamentos-visuales.md), [`componentes.md`](componentes.md)
and [`patrones-de-pantalla.md`](patrones-de-pantalla.md).

| # | Law | Idea in one line |
| --- | --- | --- |
| 1 | **Pragnanz** (Gestalt) | The brain simplifies and groups; design for interpretation with the least effort |
| 2 | **Hick** | More options and complexity = more time to decide |
| 3 | **Tesler** | Irreducible complexity exists: move it to the system, do not hide it |
| 4 | **Proximity** (Gestalt) | Things close together are perceived as one group; things apart, as another |
| 5 | **Serial position** | The first and last item of a series are remembered better |
| 6 | **Fitts** | The time to reach a target depends on its distance and size |
| 7 | **Parkinson** | The task expands to fill the available time |
| 8 | **Isolation** (Von Restorff) | Only what differs from the rest stands out |
| 9 | **Pareto** | ~20 % of causes generate ~80 % of results |
| 10 | **Zeigarnik** | Incomplete tasks are remembered and motivate you to finish them |
| 11 | **Miller** | Working memory handles ~5–7 chunks at a time |
| 12 | **Jakob** | Users prefer the familiar and known conventions |

## 1. Pragnanz (Gestalt)

**Idea:** the brain tends to simplify complex stimuli and to perceive the
simplest possible form; the interpretation with the least cognitive effort wins.

**On mobile:**

- One screen = one message and one primary focus; if two ideas compete,
  split into sections or steps.
- Group related elements into clear blocks (card/hairline/section) and avoid
  decorative noise: icons, lines and badges that communicate nothing are removed.
- Prefer closed shapes and predictable structures (same alignment, same
  margins); an ambiguous silhouette forces you to think.
- In forms, group fields on the same topic and hide advanced ones behind a clear
  action ("Advanced options").
- Apply the subtraction pass: if something does not help to understand or act, remove it.

**Avoid:** everything in bold/accents, decorative icons, cards inside cards,
long texts with no headings or separation, layouts that require guessing where to tap.

Related: [`direccion-de-arte.md`](direccion-de-arte.md),
[`fundamentos-visuales.md`](fundamentos-visuales.md).

## 2. Hick

**Idea:** decision time grows with the number and complexity of
alternatives. Fewer options, better chosen, decide faster.

**On mobile:**

- At most 3–5 options in a navigation bar, 2–4 in a segmented/chips control, 1
  primary action per visible block; the rest goes in secondary or a menu.
- Use **smart defaults** (the most common option preselected) and "recommended"
  when the domain allows it; the user can change it.
- **Progressive disclosure:** show the basics first; details, advanced filters
  and secondary settings in a sheet or a separate screen.
- In destructive or multi-step actions, separate the decisions (not one modal with
  6 buttons); group by intention.
- If the user is an expert, remember their preferences or shortcuts to reduce their decision
  cost; do not assume everyone is an expert.

**Avoid:** menus with 10 actions of the same weight, dialogs with "OK/Cancel/
Apply/Save/Close", forms with all optional fields open,
asking something that was already known or can be inferred.

Related: [`componentes.md`](componentes.md) (Button, SegmentedControl, Sheet),
[`formularios.md`](formularios.md), [`overlays.md`](overlays.md).

## 3. Tesler (conservation of complexity)

**Idea:** every system has an irreducible complexity; simplifying is fine
until it breaks functionality. Complexity does not disappear: it moves elsewhere
(system, default, automation) or to the user.

**On mobile:**

- Distinguish **essential complexity** (data/rules that make the product useful) from
  **accidental complexity** (steps, fields or controls that add nothing).
- Move complexity to the system: sensible defaults, autocomplete/autofill, location
  detection, remembering preferences, server-side validation with clear messages.
- Do not cut necessary features just to see the screen "clean"; split them into
  steps or sections (see Miller and Hick).
- If a field can be inferred, infer it and allow editing it later; do not ask for it
  again.
- "Light mode" of the skill: simplify the delivery without removing states or
  touch/accessibility rules.

**Avoid:** removing required fields and breaking the flow, hiding legal/data
requirements in a "later", or using a wizard to skip real validation.

Related: [`formularios.md`](formularios.md), [`datos-y-estado.md`](datos-y-estado.md).

## 4. Proximity (Gestalt)

**Idea:** objects close to each other are perceived as one group; distance
separates and creates hierarchy without the need for lines.

**On mobile:**

- Use the space scale: related 8–12, separate groups 24–32, margins
  16–20. Whitespace is the first grouping tool.
- Group by space **and** by heading/shape; color is support, not the only
  signal. Do not put together a title and a control that have no relation.
- A destructive action goes separated from the rest and at the end of the section.
- In rows with leading/trailing content, space and the inset separator indicate what
  belongs to each item.
- In settings, group into sections with a heading and a thin separator; do not mix
  appearance, account and data.

**Avoid:** separating with huge gaps and then compensating with lines; grouping by
color only; critical actions glued to frequent actions.

Related: [`fundamentos-visuales.md`](fundamentos-visuales.md) (Whitespace),
[`patrones-de-pantalla.md`](patrones-de-pantalla.md) (Settings).

## 5. Serial position

**Idea:** in a series, the first and last are remembered better (and whatever stands out
visually); what is in the middle tends to be forgotten.

**On mobile:**

- Put critical things at the **extremes**: first item of a list/menu or last
  position with a sticky CTA/bottom bar; do not bury the primary action among
  other identical ones.
- In long lists, sort by relevance: the most important at the top; destructive
  or administrative items at the end and separated.
- In onboarding/steps, the first step must capture the value and the last must close with
  the expected action ("Get started").
- Tabs at the extremes are remembered better than those in the center; if there is a key
  section, consider first/last place or a direct access.
- In a bottom sheet, the title/primary action at the top and the closing action at the bottom
  with safe area; avoid burying the CTA in scroll.

**Avoid:** putting 10 equivalent actions in a row and expecting the user
to find the right one; hiding the primary action in the middle of a form.

Related: [`navegacion.md`](navegacion.md),
[`patrones-de-pantalla.md`](patrones-de-pantalla.md) (Detail, List).

## 6. Fitts

**Idea:** the time/error to reach a target depends on its size and distance;
small, distant targets are harder.

**On mobile:**

- Minimum touch target **44 pt iOS / 48 dp Android**; small icons with
  `hitSlop`; minimum separation 8 between targets.
- **Thumb zone:** primary and frequent actions within one-handed reach
  (lower/middle part), not in the top corner; on large screens consider
  a bottom bar or a FAB within reach.
- Keep the action close to its field: the submit goes next to the last field/block, not
  miles away nor hidden behind the keyboard.
- Controls within a flow must be close to where the previous interaction ends
  (focus chain, "Next" at the end of the step).
- A visual target can be small if the real area is large; do not sacrifice
  separation just to fit more rows.

**Avoid:** 20 px icons with no hit area, close buttons in the far corner for
frequent actions, tiny CTAs at the foot of a long page without sticky, tapping
two neighboring actions with an ambiguous threshold.

Related: [`accesibilidad.md`](accesibilidad.md),
[`fundamentos-visuales.md`](fundamentos-visuales.md), [`tacto.md`](tacto.md).

## 7. Parkinson

**Idea:** a task expands to fill all the available time. If you give more
time or unnecessary waits, the user takes longer and abandons.

**On mobile:**

- Shorten the task: fewer steps, defaults, autofill and direct actions; measure the
  real time of critical flows.
- Do not add artificial waits, long splash screens, fake timers or animations that
  delay the action (respect press feedback and system transitions).
- Show immediate feedback and progress on tasks that take a while; the user should not
  wonder whether the button worked.
- In onboarding/permissions, do not stretch with steps that add nothing; in long
  forms, allow saving and continuing where they left off.
- Background loading must stay available; do not block interaction with
  a centered spinner if you can show a skeleton/content.

**Avoid:** an eternal "Loading..." with no state, delaying navigation with 1 s
animations, logo-draw loaders that gate the first useful frame, asking for 5
confirmations for a reversible action, forcing waits to "simulate realism".

Related: [`rendimiento.md`](rendimiento.md), [`copy.md`](copy.md),
[`ciclo-de-vida.md`](ciclo-de-vida.md).

## 8. Isolation (Von Restorff)

**Idea:** in a group of similar elements, the one that differs from the rest is remembered.
If everything stands out, nothing stands out.

**On mobile:**

- One visual focus and **a single primary** per screen/block; a single accent
  (~10 % of surface) and a single "special" element per group.
- Differentiate with size, weight, shape, position or pattern in addition to color; do not use
  color alone (also for accessibility).
- The highlighted element must be the one that matters for the task: primary action,
  key data or warning, not decoration.
- In lists, if a row is critical (error, unread, highlighted), let it be the only
  one with that treatment; do not put colored badges on all of them.
- Selected/active state with a clear, unique indicator; the rest at rest.

**Avoid:** several filled buttons, multiple competing accents/badges, highlighting
everything with bold or brand colors, using the same emphasis for primary and
secondary.

Related: [`tokens.md`](tokens.md), [`componentes.md`](componentes.md),
[`graficos.md`](graficos.md).

## 9. Pareto (80/20)

**Idea:** roughly 20 % of causes produce 80 % of results;
focus the effort on that 20 %.

**On mobile:**

- Identify the **flows, actions, screens or errors** that generate the most
  value or abandonment and prioritize their touch quality, states, accessibility and
  performance (links to the P0–P3 triage in `SKILL.md`).
- In dashboards, highlight the KPI that actually moves the decision; in analytics,
  instrument the events that make it possible to find that 20 %.
- Audit: which few screens receive most of the taps? Invest there;
  do not polish a rare flow and the core equally.
- In performance, measure startup and the critical flow first; the rest later.
- Use the law to **prioritize**, not to ignore minority cases with
  legal/accessibility risk (those are never "cut" for frequency).

**Avoid:** redesigning everything equally, adding features for fashion without measuring their use,
optimizing micro-details of a screen almost nobody uses while the main
flow fails.

Related: [`analytics-y-observabilidad.md`](analytics-y-observabilidad.md),
[`qa-y-compatibilidad.md`](qa-y-compatibilidad.md), `SKILL.md` (triage).

## 10. Zeigarnik

**Idea:** incomplete or interrupted tasks are remembered more and generate
tension to be completed; finished ones are forgotten sooner.

**On mobile:**

- Show **visible progress**: "Step 2 of 4", bar/indicator, checklist with
  completed and pending items.
- Allow **resuming where you left off**: saved draft, "Continue" in dashboards,
  resumable onboarding, form with data kept when returning.
- Split long tasks into achievable sub-goals (see Miller) and celebrate
  progress soberly (state + `Success` haptic, no noise).
- Reminders for pending tasks only with consent and in context, with
  restrained frequency; never as spam or dark patterns of fake urgency.
- An empty state can invite starting a specific task ("Create your first
  project") but without blocking exploration.

**Avoid:** fake progress or bars that do not correspond to real data, forcing
mandatory onboarding, guilt/artificial urgency notifications, hiding the
finish button to lengthen the session.

Related: [`formularios.md`](formularios.md) (multi-step and drafts),
[`patrones-interaccion.md`](patrones-interaccion.md) (Onboarding),
[`notificaciones-y-permisos.md`](notificaciones-y-permisos.md).

## 11. Miller

**Idea:** working memory holds about 7±2 elements (chunks); more
information at once overwhelms and is processed worse.

**On mobile:**

- Group information into blocks of **5–7 elements at most**; if there are more,
  sections, pagination, search or steps.
- Use **progressive disclosure**: show the summary and allow expanding/opening
  detail; do not dump all the information on a single screen.
- In long forms, split into 2–4 steps/sections; in menus, divide into groups;
  in navigation, 3–5 tabs (see Hick).
- Present figures/data in short, legible chunks; use headings and hierarchy
  instead of dense paragraphs.
- In onboarding, one idea per step and at most ~3 steps; in lists, no more than one
  level of emphasis per row.

**Avoid:** a screen with 20 fields, 10 tabs or 15 actions; settings lists with no
sections; dumping all the detail of an order/document on whoever reads it.

Related: [`componentes.md`](componentes.md), [`formularios.md`](formularios.md),
[`navegacion.md`](navegacion.md), [`patrones-de-pantalla.md`](patrones-de-pantalla.md).

## 12. Jakob

**Idea:** users prefer interfaces they already know; they learn a new
pattern only if the benefit is clear and the existing convention is not enough.

**On mobile:**

- Respect platform conventions: back/swipe iOS, back/gesture Android,
  ripple on Android, native headers, sheet/alert per system (see
  [`plataforma.md`](plataforma.md)).
- Reuse the project's patterns (gold standard module) and existing UI
  libraries; do not invent a parallel component for the same thing.
- Use familiar names and meanings: red/danger for destructive, green/success
  for positive, standard icons (magnifier, hamburger, chevron), consistent copy.
- Change a convention only with a documented **domain reason** and with
  obvious benefit; explain the change if it alters a known flow.
- In deep links, shortcuts and notifications, use predictable destinations the user
  already knows; do not "hijack" back or change the navigation order without a reason.

**Avoid:** reinventing tabs/drawer/modals for fashion, changing semantic colors
(red for success), hiding standard actions in rare gestures, copying a pattern from
another platform without adaptation.

Related: [`plataforma.md`](plataforma.md), [`navegacion.md`](navegacion.md),
[`direccion-de-arte.md`](direccion-de-arte.md).

## How to use these laws

- Choose 2–3 relevant laws for the screen instead of "applying all 12" at once;
  the laws reinforce each other, they do not replace each other.
- Use them as a diagnostic in **Evaluate/Refine**: "there is overload here (Miller),
  this is buried (serial position), this CTA is far from the thumb (Fitts)".
- Validate them with a real test (one-thumb tasks, screen reader, large text) and with
  the data from `analytics-y-observabilidad.md`; do not turn them into excuses for
  dark patterns or for cutting accessibility.
- In **Adapt** (tablet/foldable/landscape), review which laws change: more space
  for grouping (proximity), larger distances (Fitts), more content per
  screen (Miller/Hick).

## Checklist

- [ ] Pragnanz: one idea per screen; non-essential elements removed.
- [ ] Hick: options per decision limited, default/recommended, advanced hidden.
- [ ] Tesler: no necessary functionality was lost; complexity moved to defaults/
      automation.
- [ ] Proximity: groups defined by space/shape, not only by color.
- [ ] Serial position: critical things at the start/end; sticky CTA or within reach.
- [ ] Fitts: 44/48 + 8 separation; primary action in the thumb zone; hitSlop.
- [ ] Parkinson: no artificial delays/animations; measured and shortened task.
- [ ] Isolation: one focus/accent/primary per screen or block.
- [ ] Pareto: critical flows prioritized with data; nothing critical was cut for
      frequency.
- [ ] Zeigarnik: visible progress, draft/resume, non-spam reminders.
- [ ] Miller: blocks of 5–7; steps/sections/progressive disclosure.
- [ ] Jakob: platform conventions and project patterns respected.
