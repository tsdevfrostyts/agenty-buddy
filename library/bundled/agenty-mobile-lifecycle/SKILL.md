---
name: agenty-mobile-lifecycle
description: Verify mobile application state, lifecycle recovery and perceived performance across backgrounding, interruption, restart and constrained devices.
---

# Mobile lifecycle and performance

For one journey, classify values as transient UI state, local durable records or server-confirmed data. Identify what survives screen changes, backgrounding, process termination and sign-out. These are different events: background return is not proof a fresh process restores a draft.

Use disposable accounts and realistic fixtures. Begin an action, interrupt before confirmation, return and inspect visible state and stored records. Repeat with network loss, denied permissions or retries where relevant. For a saved workout, expect one record after double-tap and a clear pending state when sync has not completed.

Capture performance baseline on the same device, build variant, data and interaction sequence. Separate cold launch from returning to populated screens. Investigate slow frames, repeated requests or unnecessary computation rather than comparing unrelated averages. Verify optimizations preserve restoration and accessibility.

Deliver platform, version, build mode, lifecycle event, expected and observed state. Label emulator or simulator evidence; report physical-device and upgrade-path checks separately.
