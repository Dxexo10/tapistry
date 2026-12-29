# Audit rubric (Evaluate mode)

Evaluate ("review", "audit", "critique") diagnoses and prioritizes; it does not
edit. This rubric turns findings into a comparable score and an explicit verdict,
using evidence from the render, the code and, when available, a real device or
simulator. Read it alongside [`accesibilidad.md`](accesibilidad.md),
[`tacto.md`](tacto.md), and [`patrones-de-pantalla.md`](patrones-de-pantalla.md).

## Procedure

1. **Fix the scope:** screen or flow, platforms, themes, sizes, entry states, and
   what is out of scope. Do not audit what the request did not cover.
2. **Observe the real render first** (device or simulator if possible): 320/375/430 px,
   light and dark theme, maximum Dynamic Type, reduced motion, one-handed, and screen
   reader. If you cannot run it, say so and cap the evidence level (see scoring rules).
3. **List findings** with the SKILL.md format, one issue per finding:
   `[P?] Name · location (file/line or screen/state) · impact · standard violated · recommendation`.
4. **Score each dimension** from evidence only. Unverified dimensions are marked `N/A`
   and excluded from the denominator.
5. **Apply the gates** and emit the verdict and output format below. Do not edit files
   during Evaluate.

## Dimensions (0–4 each)

| # | Dimension | What it checks |
| --- | --- | --- |
| 1 | **Task and hierarchy** | Primary task obvious, one clear focus per screen, reading order and grouping, screen blueprint steps completed |
| 2 | **Touch and haptics** | Press-in on first contact, release with spring, stable touch area, haptic map respected, no haptics on scroll/keyboard/disabled/loading |
| 3 | **States** | Default, pressed, focus, disabled, loading, empty, error, success, offline, no permission; "no data" vs "no results"; no endless spinner |
| 4 | **Accessibility** | WCAG 2.2 AA, `accessibilityRole/Label/State`, screen-reader order, Dynamic Type, targets 44 pt / 48 dp, measured contrast, reduced motion, no color-only state |
| 5 | **Motion** | Tokens and timings (90/150/250–300 ms), `transform`/`opacity` only, UI thread, reduced motion, no decorative loops or logo loaders |
| 6 | **Visual system and tokens** | Semantic tokens, zero loose visual values, type scale, 4 pt spacing, radii and elevation rules, concentric radii, measurable contrast |
| 7 | **Copy and content** | Labels, errors with recovery, empty states, confirmations, no jargon or invented figures; RTL/long text when in scope |
| 8 | **Platform and navigation** | iOS/Android conventions, safe areas, back gestures, keyboard handling, deep links, no hijacked navigation |
| 9 | **Performance** | Virtualized lists, sized/cached images, light startup, animations on the UI thread, measurement evidence (Profiler/DevTools) when claimed |
| 10 | **Engineering readiness** | Data layer and queryKeys, tests per layer, security/privacy basics, build/CI evidence, no dead code or silent failures |

### Scale anchors

- **0 — Missing or broken:** the dimension is absent, contradictory, or causes a
  failure (data loss, dead action, inaccessible screen).
- **1 — Major gaps:** it exists only in one place or one state, or breaks the rule
  on the primary path.
- **2 — Partial:** present on the primary path but missing important states,
  platforms, or edge cases.
- **3 — Solid:** meets the rule with minor P2/P3 issues, verified in render or code.
- **4 — Exemplary:** meets the rule everywhere in scope and is verified on a real
  device/simulator plus a measurement (contrast script, screen reader, profiler).

## Scoring rules

- **Evidence cap:** code or render review alone caps a dimension at **3**. A **4**
  requires device/simulator evidence plus a measurement or screen-reader pass.
- **Normalize:** total = sum of scored dimensions ÷ (4 × number of scored
  dimensions). Report it as points and as a 0–10 score.
- **No compensation:** a P0 cannot be offset by strong other dimensions.
- **Scope only:** do not penalize dimensions the brief did not ask for; mark them
  `N/A` instead of guessing.
- **Honesty:** list everything you could not verify under "Not verified" instead of
  scoring it.

## Gates and verdict

| Verdict | Condition |
| --- | --- |
| **Ready** | Zero P0, zero P1, score ≥ 85 %, and remaining P2/P3 documented |
| **Needs work** | No P0, and any P1 or score 60–84 % |
| **Not ready** | Any P0, or score < 60 % |

- A P0 anywhere forces **Not ready** regardless of the average.
- A P1 forces **Needs work** or worse.
- Report the counts of P0–P3 next to the score so the verdict is auditable.

## Output format

```markdown
## Audit: <screen or flow> — <Ready | Needs work | Not ready>
Score: X/Y (Z/10) · P0 n · P1 n · P2 n · P3 n

| Dimension | Score | Evidence |
| --- | --- | --- |
| Task and hierarchy | 3/4 | ... |
| Touch and haptics | 2/4 | ... |
| ... | ... | ... |

### Findings
[P1] Press feedback fires on release · `src/components/Row.tsx:42` · action feels late ·
touch contract violation · show pressed state on `onPressIn`
...

### Not verified
- Real-device haptics; screen-reader order on the detail screen.

### Next 3 actions
1. Fix ...
2. Add ...
3. Measure ...
```

Keep a chat answer to the verdict, the score, the three highest-impact findings,
and the next three actions. In Evaluate, finish with the option to switch to
Refine (fix the findings) or Build (when the concept itself is wrong).

## Worked example

Screen: "Projects" list, scope iOS + Android, light theme, 320/375/430 px.

- Finding P1: the row press state starts on `onPress` (`Row.tsx:58`) → Touch 2/4.
- Finding P1: no error state, retry absent (`ProjectsScreen.tsx:91`) → States 2/4.
- Finding P2: no hairlines between rows; cards nested inside a card → Visual 2/4.
- Everything else verified on device with the contrast script and VoiceOver →
  remaining dimensions at 3/4.
- Result: no P0, two P1 → **Needs work**, score around 70 %, next actions: fix
  press-in, add error/retry, remove nested cards.

## Checklist

- [ ] Scope, platforms, themes, sizes, and entry states fixed before scoring.
- [ ] Real render observed (or the limitation declared and dimensions capped at 3).
- [ ] Every finding has severity, location, impact, standard, and recommendation.
- [ ] Dimensions scored only from evidence; unverified marked `N/A` or listed.
- [ ] P0/P1 gates applied before the verdict.
- [ ] Output includes score, counts, findings, not verified, and next actions.
- [ ] No edits made during Evaluate.
