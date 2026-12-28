# Application development

Use this track for a working product feature: a workout saved offline, a desktop import dialog, a signed-in dashboard, a CLI, bot, or API integration. A browser-based dashboard is still an application. Its public marketing or help page belongs in Web Design. In mixed requests, identify the shared dependency; a download link must refer to the actual release artifact.

## 1. Define behavior

Find the existing entry point, state owner, storage boundary, and nearest test. Follow one representative action from input to observable result. For a bug, record the expected and observed behavior, the environment, and a reproducible case. A plausible explanation is not a diagnosis.

Write **starting state → user action → observable result**, plus a realistic failure case. Example: “A signed-in user taps Save twice on a slow connection. One record appears in history; opening it shows the original values.”

## 2. Select the target platform

| Target | Inspect first | Exercise before handoff |
| --- | --- | --- |
| Android | Existing language, UI toolkit, build variants, supported OS range | Back navigation, recreation, process restart, relevant denied permission |
| iOS / iPadOS | SwiftUI/UIKit or cross-platform boundaries, deployment target | Dynamic Type, VoiceOver, dismissal, return from background |
| Desktop | Supported OSes, window lifecycle, file access, packaging | Keyboard-only use, resizing, closing vs minimizing vs quitting |
| Web application / PWA | Routes, session model, server/client state, browser support | Deep links, browser Back, reload after mutation, expired sessions, offline behavior |
| CLI, API, bot | Entry points, arguments, permissions, versioned contracts and rate limits | Invalid input, clear exit/errors, timeouts, retry behavior, least-privilege test identities |

Use Kotlin/Compose, Swift/SwiftUI, Rust, Python or another stack only when established by the project or requested. Share cross-platform behavior while exercising each target adapter. A desktop-browser test is not a device-lifecycle test.

## 3. Implement a complete path

Follow the existing design and dependency conventions. Keep transient screen state, saved preferences, and durable records separate. Specify which survives navigation, restart, and sign-out. Provide loading, empty, success, and recoverable error states where they affect action.

For mutations, decide how double activation, cancellation, and retries work. For offline work distinguish saved locally, awaiting sync, and confirmed by server. If schema changes, exercise upgrading with populated test data, not only empty storage. Never assume code rollback restores migrated records.

For API integrations verify the documented authentication scope and contract, handle rate limits rather than bypassing them, validate input, and test with fixtures or authorized sandbox access. Avoid real user messages, transactions or destructive operations in a demonstration.

## 4. Accessibility, security, and privacy

- Enforce authorization at the data boundary. Hiding controls is not authorization. Exercise permitted and denied fixture identities.
- Request device permissions only when needed; provide a usable denial path. Keep credentials, sensitive records, and form inputs out of logs, screenshots, telemetry, and the repository.
- Provide meaningful labels for icon-only actions, visible feedback, focus order, and accessible error messages. Verify entering, completing/canceling, and leaving dialogs by keyboard or assistive technology.
- Inspect enlarged text, long translations, touch targets, dark/light variations where supported, and reduced motion. Avoid shrinking labels to fit.

## 5. Verify behavior and performance

Run a small regression that distinguishes the original behavior from the fixed behavior. Exercise the main path and failure path in the target runtime. Record variant/device, starting data, steps, and outcome. Use disposable records for destructive paths.

Compare performance using the same device, build mode, data, and interaction. Separate cold start from repeated navigation. Observe input delay and slow frames instead of reporting only average FPS; qualify emulator/debug results. Check the upgrade path if packaging changes.

## 6. Release and handoff

Check the target branch, version, signing setup, supported devices, release channel, and migration compatibility. Test the artifact actually intended for delivery. Never expose signing credentials, publish a release or create a paid/store account without user authorization. A local build is not a release. Report change, instructions, passed checks, evidence limitations, and exact artifact. Where data migrations cannot be undone by reinstalling a previous build, document a recovery path separately.
