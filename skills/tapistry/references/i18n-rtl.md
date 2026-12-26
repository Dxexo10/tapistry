# Internationalization and RTL

Every real mobile app gets users with another language, another text length and,
in Arabic or Hebrew, another reading direction. Design for that from the start,
not as a final patch.

## Direction (RTL)

- Use logical start/end properties (`marginStart`/`marginEnd`,
  `paddingStart`/`paddingEnd`, `start`/`end`) instead of fixed `left`/`right`.
- `I18nManager.isRTL` indicates the active direction; in development test
  `I18nManager.forceRTL(true)` and restart the app.
- `flexDirection: 'row'` flips automatically in RTL: verify that icons and text
  don't end up reversed; use `row-reverse` only intentionally.
- Mirror icons with directional meaning (back chevron, arrows, next/back). Don't
  mirror logos, photos, clocks or icons without direction.
- Directional animations (push/pop slide) must match the language; native
  navigation usually solves it; if you animate manually, use the layout direction.
- Check alignment of titles, lists and fields; in RTL text and labels align to the
  logical start (right).
- Numbers and phone numbers inside RTL text may require bidi isolation
  (separators or direction styles); test with real data.

## Text and formats

- Externalize all visible text into label/locale files; nothing hardcoded in
  components (see `copy.md`).
- Avoid concatenating fragments; use templates with orderable placeholders
  (`{{name}}`) and plurals with the project's library (`Intl.PluralRules` or
  i18next).
- Format numbers, currency and dates with `Intl.NumberFormat` / `Intl.DateTimeFormat`
  and the active locale; never assume decimal `,` or `.` or a date format.
- Time zones and relative dates ("2 h ago") with the project's utilities.
- Localized units and abbreviations; avoid single-letter abbreviations.
- Text in German, French or Russian can be 30–50% longer: no fixed heights, no
  truncation without an alternative; verify with the maximum length.
- Dynamic Type and long lengths are tested together.

## Implementation

- Detect the device locale with `expo-localization`/native APIs and decide whether
  the app follows the system or has its own language in settings; store the
  preference in cosmetic storage and allow `system` as an option.
- Use a catalog library (i18next, Lingui, the project's FormattedMessage) with
  namespaced keys (`profile.title`, `errors.network`) and an explicit base
  fallback; never concatenate translations or leave strings in components.
- Per-app language: support the iOS/Android language setting if the project allows
  it; on Android 13+ `LocalManager`/per-app locales may require config.
- Live language switch: re-render texts/formatters without restarting. **RTL** may
  require `I18nManager.forceRTL(true/false)` and an app reload; explain the restart
  if it's unavoidable (not a mysterious flash).
- Lazy-load catalogs if they are large; preload the active language on startup;
  avoid silent missing keys (log in dev, visible fallback in QA).
- Native formats with `Intl` on Hermes: verify your version's support for locales;
  if missing, use a polyfill/the project's formatters. Don't write your own
  local currency/date formatter.
- Plurals and gender with ICU MessageFormat/`Intl.PluralRules`/`i18next`: include
  categories (`zero`, `one`, `many`, `other`) and gender when applicable; avoid
  "1 items" and sentences split by variables.
- Word order: don't assume `"{user} created {n} projects"` in every language; use
  full messages with positionable placeholders.
- Relative dates ("2 h ago", "tomorrow") with the project's utilities and the
  correct timezone; calendars/non-Gregorian eras only if the domain asks for them.
- Localized names and assets: app name and permission strings in
  `InfoPlist.strings`/`strings.xml`; push notifications with text in the
  recipient's language (or the user's preference); image/illustration variants
  when mirroring or cultural content requires it.
- Fonts: if you use a custom font, include CJK/accents/supported-language coverage
  and a system fallback; verify weights and Dynamic Type per language.
- Localized network/server error copy: map codes to catalog messages, don't show
  the raw server message.

## Internationalization QA

- Pseudolocalization (expanded text with markers) to detect fragile layouts
  without translating everything; use it before release.
- Minimum matrix: base locale (es), long language (de/fr), CJK if applicable, RTL
  (ar/he) and a locale with different decimals/separators; combine with large text
  and dark theme.
- Test with an incomplete catalog/load failure (missing keys don't break).
- Review screenshots/notifications/permissions/store listings in supported
  languages; don't promise a language that isn't translated.

## Input and data

- Correct `keyboardType`, `inputMode` and `autoComplete`/`textContentType` for
  email, phone, name, address, postal code.
- Autocorrect disabled in code/username/number fields.
- Name and address formats not assumed: a single name field if the product
  doesn't need a surname; don't validate Anglo-Saxon patterns.
- Dates and times with a native picker or a localized sheet.

## Tests

- [ ] Change the test locale to a longer language (German/French) and review
      buttons, rows, headers and sheets.
- [ ] RTL (Arabic/Hebrew): mirrored layout, directional icons, back, padding,
      lists and animations.
- [ ] Numbers, currencies and dates with a locale other than Spanish.
- [ ] Long texts + maximum Dynamic Type without clipping or overlapping.
- [ ] Correct placeholders and plurals; no hardcoded copy left.
- [ ] Deep links/routes don't depend on localized text (stable identifiers).
- [ ] `expo-localization`/catalog library with fallback and language switch
      tested; RTL with its restart policy documented if applicable.
- [ ] Plurals/gender with ICU/`Intl.PluralRules`; correct dates/currencies/timezone
      in different locales.
- [ ] Localized app name, permissions and notifications; fonts with coverage.
- [ ] Pseudolocalization and incomplete catalog tested without breaking the layout.
