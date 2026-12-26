# Permissions and capabilities

A permission is a promise of value, not a formality. Ask only for the minimum, at
the moment the task needs it and with a usable fallback if denied. The conceptual
doctrine is in [`notificaciones-y-permisos.md`](notificaciones-y-permisos.md);
this reference adds the operational matrix and the native configuration.

## Capability matrix

| Capability | iOS (`Info.plist`) | Android (manifest) | When to ask | Useful fallback |
| --- | --- | --- | --- | --- |
| Camera | `NSCameraUsageDescription` | `CAMERA` | When scanning/taking a photo, not on open | File picker/gallery or manual entry |
| Photos/Gallery | `NSPhotoLibraryUsageDescription` | `READ_MEDIA_IMAGES`/`READ_MEDIA_VIDEO` (use Photo Picker if applicable) | When choosing an image | Camera or attach from a file |
| Location while using | `NSLocationWhenInUseUsageDescription` | `ACCESS_FINE_LOCATION`/`ACCESS_COARSE_LOCATION` | When opening the map/address | Ask for city/postal code manually or approximate location |
| Location always | `NSLocationAlwaysAndWhenInUseUsageDescription` | `ACCESS_BACKGROUND_LOCATION` | Only if the feature requires it and it is explained | Reminder/manual entry |
| Notifications | (system permission, no string) | `POST_NOTIFICATIONS` (API 33+) | When enabling a reminder/alert | In-app notification center |
| Contacts | `NSContactsUsageDescription` | `READ_CONTACTS` | When inviting/choosing a contact | Search by email/phone manually |
| Microphone | `NSMicrophoneUsageDescription` | `RECORD_AUDIO` | When recording audio/voice note | Upload a file or text |
| Bluetooth | `NSBluetoothAlwaysUsageDescription` | `BLUETOOTH_CONNECT`/`BLUETOOTH_SCAN` | When connecting a device | Manual code/alternative flow |
| Tracking (ATT) | `NSUserTrackingUsageDescription` | (Play data safety) | After explaining the value, if applicable | No tracking if rejected |
| Motion | `NSMotionUsageDescription` | `ACTIVITY_RECOGNITION` | When counting steps/detection | Manual entry |
| Calendar/Reminders | `NSCalendarsUsageDescription` / `NSRemindersUsageDescription` | `READ_CALENDAR`/`WRITE_CALENDAR` | When adding an event | Share file/ICS or in-app reminder |

- Add the strings on the corresponding platform in `app.config.ts`/manifest; don't
  forget the descriptions: without them iOS rejects or closes the app.
- Use the native **Photo Picker** on Android/iOS when selecting an image is enough
  (fewer permissions and better privacy) before requesting full gallery access.
- Don't declare permissions you don't use; every extra permission must be
  justified in store review.

## Operational flow

- **Pre-permission:** a brief sheet/screen explains the benefit with a concrete
  button ("Allow camera to scan"); on confirm, call the system API. Never ask on
  startup or in a loop.
- **States:** `notDetermined`, `granted`, `denied`, `blocked`. After a denial,
  don't launch the dialog again; explain what's missing and offer
  `Linking.openSettings()`.
- **Check hardware:** before offering camera/biometrics/Bluetooth, check whether
  the device has it and it's available (`Camera.isAvailableAsync`,
  `LocalAuthentication.hasHardwareAsync`, etc.); disable the option if not.
- **Runtime changes:** permissions can change from Settings; revalidate when
  returning to `active` and update the UI without restarting.
- **Functional fallback:** an optional feature must not die because of a
  permission; offer the alternative from the table and don't block the main flow.
- **One explanation per permission:** don't repeat the same pre-permission on
  every visit; store that it was already explained or invite the user to Settings
  directly.
- **Sensitive permissions:** background location, contacts, health and tracking
  require reinforced explanation and minimization; review `seguridad-privacidad.md`.

## Special cases

- **Notifications:** on Android 13+ the permission is requested explicitly; the
  notification channel must exist before requesting it. See
  `notificaciones-y-permisos.md`.
- **Camera in a WebView/embedded browser:** it may require its own permissions;
  avoid depending on it without a fallback.
- **File/media permissions:** prefer document picker/share sheet (doesn't require
  broad storage permission); see `media-y-archivos.md`.
- **Parental controls/MDM:** some devices block permissions; treat `blocked` as a
  real state with an explanation and an exit.

## Tests and checklist

- [ ] Every permission has a native string and a justification; there are no
      unused permissions.
- [ ] Request in context with a pre-explanation and concrete copy.
- [ ] `denied`/`blocked` states with an explanation, fallback and link to Settings.
- [ ] Hardware checked before offering the feature; runtime revalidated on return.
- [ ] Functional fallback tested (don't leave flows with no way out).
- [ ] Notifications (Android channel) and Photo Picker reviewed.
- [ ] Tested on device/simulator with granted, denied and blocked permissions, and
      with screen reader/large text.
