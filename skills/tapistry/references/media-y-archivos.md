# Media and files

Choosing, viewing, recording and uploading media is where most mobile apps fail in
UX: permissions without context, huge images in memory, uploads with no feedback
and players that keep playing on exit. Treat each file as a task with states, not
as a magic button.

## Selecting images and camera

- Use the **native picker** (`expo-image-picker` or equivalent): gallery, camera or
  both in a clear sheet ("Take photo", "Choose from gallery").
- Ask for the permission in context and with a pre-explanation (see
  `permisos-y-capacidades.md`); if the permission is blocked, offer a link to
  Settings and an alternative (e.g. choosing from the gallery if the camera is
  denied).
- Allow **multiple selection** only if the domain needs it; show the limit and
  what remains.
- Compression and cropping: compress/resize before uploading (e.g. max side
  1200–2000 px depending on use, quality 0.7–0.85, EXIF per policy); crop only if
  framing is part of the task and with a clear preview.
- Preview: thumbnail with the real aspect ratio, accessible remove button, "no
  attachments" state with an action; don't hide the error of an invalid file.
- Formats and limits: validate type/size on client and server; explain the limit
  before accepting, not after a silent failure.
- **Accessibility:** attach button with a label; each thumbnail with alt/description
  ("Photo of the facade", "January receipt"); the alt is not the file name.

## Uploading files

- State per file: `queued → uploading → done | error`, visible with progress and a
  **cancel** option; never upload without feedback.
- Keep the file while it retries; manual retry on error and backoff; cancellation
  doesn't lose the rest of the queue.
- Sequential or limited queue (2–3 concurrent) to avoid saturating network/memory;
  offline, queue or disable it with a clear message (see `datos-y-estado.md`).
- Signed URL/resumable upload if the backend allows it; don't restart a large file
  from scratch unnecessarily.
- Don't leave orphaned temporary files; clean up the temporary cache on
  finish/cancel.
- Prepare the UI for partial retry: show "uploaded", "retry", "remove".

## Images, video and audio

- **Images:** `expo-image` with `cachePolicy`/`recyclingKey`, the real served size,
  placeholder (blurhash/thumbnail) and correct `contentFit`; don't use the original
  in lists; see `rendimiento.md`.
- **Video:** poster/first frame, native controls if enough, no autoplay with sound;
  pause on leaving the screen and when going to background; release the player on
  unmount; respect reduced motion with pause/control.
- **Audio/recording:** show the state (recording/stopped), duration and cancel
  button; ask for the microphone in context; don't record in background
  unnecessarily and stop on unmount; indicate whether the audio is sent to a
  server (privacy).
- **Documents:** `expo-document-picker` for files; share with the native share
  sheet (`Share`/share intent) instead of reinventing it; validate type/size and
  show name + icon.
- **Cache and memory:** don't load several large original images at once;
  thumbnail in lists, original only in detail; avoid blob/URI leaks after unmount.

## Privacy and security

- Minimize access: photo picker/document picker before full permissions.
- Don't copy sensitive files to public cache or logs; review EXIF metadata if it
  can reveal location.
- Respect the app policy for screenshots/clipboard (see `seguridad-privacidad.md`);
  ask for confirmation before sharing sensitive documents and don't send them to
  third-party domains without validating.
- Clearly show what file is sent and when; don't upload in the background without
  indication if the user expects control.

## Tests and checklist

- [ ] Native picker with a camera/gallery/file sheet; contextual permission and
      fallback.
- [ ] Compression/resizing and limits validated on client and server.
- [ ] Per-file progress, cancel, retry, queue and offline states clear.
- [ ] Thumbnail with real aspect ratio, accessible remove and alt/description.
- [ ] Video/audio pause on exit and free resources; reduced motion respected.
- [ ] Native document picker/share sheet; no public cache of sensitive data.
- [ ] Tested with a large file, no network, denied permission, screen reader and
      large text.
