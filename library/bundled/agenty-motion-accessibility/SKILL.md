---
name: agenty-motion-accessibility
description: Design and verify accessible motion for controls, galleries, menus and same-page transitions. Use when an interaction jumps, replays unexpectedly, ignores reduced motion or loses focus.
---

# Motion and accessibility

Select one interaction and write its state sequence before adjusting timing. For a gallery, distinguish the requested item, displayed item and caption. If someone selects B then immediately C, the settled result must be C regardless of which animation finishes first.

1. Implement the state change independently of the visual effect. Keyboard, touch and pointer input should reach the same result. Keep an accessible name stable when an icon changes shape; expose the state separately.
2. Define what moves, what stays still and when focus changes. A sliding indicator tracks its selected tab after wrapping or resizing. A decorative fade should never move focus or replace an announcement of meaningful content.
3. Exercise rapid selection, dismissal halfway through, navigation away and return. Toggle reduced motion during a transition. Essential content remains reachable when motion is disabled or interrupted.
4. Record final selection, caption, accessibility state and focus. If they disagree, repair the state transition before polishing easing.

Deliver a before/after observation and keyboard, touch and reduced-motion results. Do not claim frame-rate improvements without measurements.
