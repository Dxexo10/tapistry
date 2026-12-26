# Mobile forms

A mobile form is designed to be completed with a thumb, without an external
keyboard, with interruptions and with recoverable errors. Simple by default:
visible label, one field per row, correct keyboard and validation that doesn't
punish while you type. Keyboard behavior is in
[`teclado-y-formularios.md`](teclado-y-formularios.md). Decision, memory and
progress rules are in [`leyes-ux.md`](leyes-ux.md).

## Structure

- **One column**, label **always visible** above the field; placeholder
  only as an example, never as a label.
- Minimum height 44/48; internal padding 12–14; radius 8; `fieldBorder` ≥3:1.
- Help below the field in one sentence; error below with text + icon, reserving
  space so the layout doesn't shift.
- Long forms: split into titled sections or steps (2–4 stepper); don't
  stack 15 fields in a row without hierarchy.
- Related fields can share a row only if both fit with large text
  (e.g. two short dates); otherwise stack them.
- One primary button per visible block; secondary actions ("Cancel")
  separated and with an explicit label.
- Mark what is required (`required` + accessible indicator) and don't use asterisks
  without explanation.

## Field types

| Field | Mobile rules |
| --- | --- |
| `Text` | `autoCapitalize` according to data; `maxLength` if the server limits it; no `onChange` that triggers network |
| `TextArea` | Multi-line with counter if applicable; grows up to a maximum and then scrolls |
| `Select` / `Picker` | Sheet with list/search for >4 options; 2–4 options can be segmented/chips |
| `Date` / `Time` | Native picker (iOS wheel/calendar, Android date/time) or consistent sheet; never free text without format |
| `OTP` | `textContentType="oneTimeCode"` (iOS) / `autoComplete="one-time-code"` (Android); a single visual slot with caret or fields that advance; paste works |
| `Phone` | `inputMode="tel"`; phone keyboard; local format on blur; prefix/country if applicable |
| `Number/Currency` | `inputMode="decimal"`; local separators; rejects letters without erasing what was written; cents as integer |
| `Password` | `secureTextEntry` with accessible show/hide toggle; password manager autofill; don't block paste |
| `Checkbox`/`Radio` | Full touch area of the row; label next to the control; radio for mutually exclusive options |
| `Switch` | Only for preferences with immediate effect; if it requires saving, use checkbox/radio |
| `Photos/Documents` | Attach button with sheet (camera/gallery/file), preview and remove; see `media-y-archivos.md` |

- Autofill: `textContentType` (iOS) + `autoComplete` (Android) per field
  (`emailAddress`, `password`, `newPassword`, `username`, `name`, `tel`,
  `postalCode`, `streetAddress`, `oneTimeCode`). Don't omit it on login/signup.
- `OTP` and codes: don't show the text keyboard, don't apply autocorrect or
  autocapitalize, and don't store the code as plain text in logs.

## Validation

- **On leaving the field** and **on submit**; don't mark an error on every keystroke while
  the user is still typing (unless live format validation helps).
- Validate on the client for immediate feedback and on the server as the source of
  truth; map server errors back to specific fields.
- Errors: what happened + how to fix it, next to the field, with icon/tone and an
  announcement to the reader. Not just a red border.
- **Error summary** in long/multi-step forms: list of errors on
  submit, with focus to the first error or to the summary; each entry links to the field.
- Async validation (email/username): debounce, cancel previous requests,
  show a "checking" state without blocking the rest; a stale result must not
  overwrite the current one.
- Changes to the field after an error: clear the error when the value becomes
  valid, without waiting for the next submit.
- Don't hide the submit as the only error signal; the user must see what fails
  even with the keyboard closed.

## Submit, state and unsaved changes

- Submit state: `idle → submitting → success | error`; disable the button
  while submitting (keep the width), show a spinner in place of the icon and avoid
  double submit from a double tap.
- Idempotency or idempotency key on critical actions; don't rely only on the
  disabled button.
- **Unsaved changes:** keep `dirty`/`pristine` state; if the user goes back or
  closes a flow, confirm with an accessible dialog ("Discard changes") and
  preserve what was written if the user changes their mind.
- **Drafts:** if the flow is long, autosave a local draft (storage) and
  restore it on return; indicate "draft saved" without interrupting.
- Success: brief feedback (visual + `Success` haptic); if the change is already obvious,
  don't repeat it with a toast.
- After submitting, navigate to the expected destination and clear the form state or
  restore it intentionally; avoid going back reintroducing duplicate data.

## Multi-step forms

- Visible stepper with step number and accessible progress ("Step 2 of 4").
- Validate the current step before advancing; don't block the step for fields the
  user hasn't seen yet.
- Keep what was written when going back; an optional step can be skipped
  clearly.
- Don't ask for permissions on the first step or when opening the form; ask for them in the
  step where they add value.
- Save a draft between steps and allow leaving and returning without losing data.

## Accessibility

- Visible and associated labels; announced errors; logical focus order; focus to the
  first error after a failed submit.
- Don't rely on color; use icon/text and correct `accessibilityState`
  (`checked`, `disabled`, `busy`).
- Large text: multi-line fields don't have a fixed height; labels aren't clipped;
  masks/formats don't break the text.
- Test with an external keyboard and reader: Tab/Enter and error announcement.

## What to avoid

- Placeholder as the only label; floating labels that disappear when typing.
- Validating everything on submit and leaving the form silent if it fails.
- Asking for a password in a `secureTextEntry` field without a toggle or autofill.
- `onChange` that fires a fetch on every keystroke without debounce/cancellation.
- Clearing the form before confirming creation or losing data on return.
- Hiding a field's error when the user can't see it (e.g. above, off
  screen) without scrolling/summarizing.
- Reusing a `Dialog` for medium-sized forms; use a sheet or screen.

## Template elements

- [`../assets/tactile-pressable.tsx`](../assets/tactile-pressable.tsx) for buttons
  with press feedback and states.
- `ejemplo-pantalla-minima.md` shows the list/state; the form can follow the
  same token and state contract.
- Component rules: [`componentes.md`](componentes.md).

## Checklist

- [ ] Visible label per field; help and error reserve space.
- [ ] Correct `inputMode`/`keyboardType`/autofill/returnKey.
- [ ] Validation on leaving and on submit; error per field and summary if needed.
- [ ] Single submit, submitting state, idempotency and recoverable error.
- [ ] Dirty guard and draft if the flow is long.
- [ ] Multi-step with accessible stepper and preserved data.
- [ ] Tested with one hand, large text, reader and keyboard open.
