---
name: agenty-responsive-browser-qa
description: Diagnose responsive layout, navigation and content regressions in rendered websites or browser products, including long labels, zoom and narrow viewport failures.
---

# Responsive browser QA

Choose a real route, the user's task, and content most likely to stress layout: the longest translation, unbroken identifier, empty result set or image that fails to load. Use test environments for submissions; visual checks do not require sending real messages.

Start with the reported viewport and input method. Drag across the width at which the design changes rather than testing only presets. Record first failing width, zoom, locale and open controls. A failure at 390px with enlarged text may be invisible at 320px with default text.

Check that headings wrap, focus indicators remain visible, sticky elements do not cover anchor targets, and dialogs dismiss without a pointer. Distinguish intentional component scrolling from accidental document overflow. Find the element causing overflow; hiding it globally can mask clipped content.

After a fix, rerun the original case and a nearby width on either side. Deliver route, environment, steps and observation. A screenshot documents appearance; exercise the affected control as well.
