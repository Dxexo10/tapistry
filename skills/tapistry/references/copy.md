# Mobile interface copy

The voice is sober, direct and useful: every text says what's happening and what the
user can do. Copy doesn't decorate; it guides. Write in the product's language (Spanish
by default in this repo).

## Principles

- **Clear before clever.** If a sentence can be read two ways, rewrite it.
- **Concrete verb in buttons:** "Save changes", "Create project", "Send
  invoice"; avoid "Accept"/"OK" when a specific action exists.
- **Consistent:** the same concept is called the same throughout the app (not "item" and
  "element" at the same time).
- **Brief:** labels of 1–3 words if they fit; explain only what's necessary.
- **No invented promises or figures.** Don't invent features, percentages or testimonials.
- **No shouting:** don't use uppercase in buttons or paragraphs (except section labels
  when the product's style allows it).

## Buttons and actions

- Label = result of the action: "Save", "Retry", "Delete project".
- Destructive: explicit verbs + consequence; confirmation with the object's
  name ("Delete this project?").
- Accessibility: `accessibilityLabel` can be more descriptive than the visible label
  ("Close" → "Close filters panel"), but same meaning.
- Loading: keep the label or change it to "Saving…" only if the context needs it;
  keep the width.
- Avoid exclamation marks and emoji in system texts.

## Structure

- Titles: noun or short phrase ("Projects", "New project").
- Subtitles: one line of context; don't repeat the title.
- Field help: one imperative or format sentence ("2–20 characters").
- Separators: intentional; no final period when the label is short.
- Dates and numbers: the project's local format, with unit and without ambiguity.

## Errors

- Explain **what happened** + **how to recover**: "Couldn't save. Check your connection
  and try again."
- Field errors: direct and next to the field ("The email isn't valid").
- Without blaming the user or technical jargon; keep the message and the retry.
- Announce errors to the screen reader (`announceForAccessibility`/live region).

## Empty states

- What is empty + why/or what it helps with + a concrete action.
- E.g.: "No projects yet. Create your first one to get started." + "New project" button.
- No bare "No results": add how to recover (clear filters, change the search).
- No data: never fill with invented figures; if it's a demo, label it "sample data".

## Destructive actions

- Confirm with a sentence that describes what will be lost; destructive action in danger,
  clear cancel option.
- If possible, offer "Undo" in a snackbar instead of only confirming.
- `heavy` haptic on confirm; `success` if the action completes.

## Loading and success

- Loading: skeleton/indicator with text only if it's slow; don't show "Loading…" on every
  list.
- Success: brief visual feedback; avoid a toast when the change is already evident on screen.
- Don't invent artificial delays; don't hide errors with "Almost done".

## Checklist

- [ ] Buttons with concrete verb and object; consistent.
- [ ] Errors with cause and recovery.
- [ ] Empties with action; no results with how to get out.
- [ ] Visible and accessible labels coherent; no placeholder as label.
- [ ] No shouting uppercase, exclamation marks or emoji in system text.
- [ ] No invented data/figures/promises.

For RTL direction, local formats and text lengths, see
[`i18n-rtl.md`](i18n-rtl.md).
