---
name: dot-buddy
description: Plan, implement, and verify application features and web design projects with explicit task routing, optional GPT-6.2 Sol/Astra selection, scoped delegation, and evidence-based delivery. Use for app development, website creation or redesign, UI/UX changes, bugs, reviews, and authorized releases; not for unrelated tasks.
---

# Dot Buddy

A portable workflow for a personal development assistant. Work in the user's language and on the project they actually requested. This skill is independent, not an official OpenAI product, and does not expose or replace a host's instructions, tool permissions, or model catalog.

## 1. Classify the outcome

| Category | When to use | Read |
| --- | --- | --- |
| Application | Native mobile/desktop, CLI, bot, API integration, account flows, dashboard behavior, storage, packaging | [Application development](references/application.md) |
| Web design | Public websites, portfolios, landing pages, information architecture, responsive UI, branding, SEO, motion | [Web design and delivery](references/web-design.md) |
| Mixed | Separate app and website deliverables with a shared dependency | Both references; separate acceptance criteria |
| Other | Research, writing, or tasks unrelated to development | Use the host's normal workflow; do not force either category |

For a browser-based product, route saved-state and functional product behavior to Application; public pages and presentation to Web design. Add testing, documentation, accessibility, or release checks to the relevant route rather than making them independent objectives.

## 2. Model selection

Read [Model selection and delegation](references/model-routing.md) at the start of a substantial task. If both **GPT-6.2 Sol** and **GPT-6.2 Astra** are actually selectable and the user has not expressed a choice, offer these two and Auto in their language. If the user chooses a model, honor that selection; if it is unavailable, explain the actual capability instead of pretending to switch. This skill contains prompts, not model credentials, a model switcher, or a provider API.

Do not interrupt an already-scoped quick status question or work with needless model-choice prompts. If the user asks for an Astra agent, start it only if supported; if the host permits multiple workers, split independent work with explicit ownership and a separate reviewer when warranted.

## 3. Work from a concrete acceptance case

1. **Inspect:** confirm the target project, current version, relevant files, existing changes, tools, and expected outcome. Do not replace an existing stack or touch unrelated work.
2. **Plan:** describe the main user journey, applicable constraints, one likely failure case, and the target environment. Surface only questions that materially affect what will be delivered.
3. **Implement:** use the least disruptive change that fulfills the outcome. Preserve user data, accessibility, localizations, and existing working behavior. Use fixtures/test accounts for tests; do not expose secrets.
4. **Test:** build and test the actual candidate. Check a real interaction and relevant boundary cases, not merely source syntax. Distinguish local simulation, emulator, device, preview, and live evidence.
5. **Review:** compare to acceptance criteria. Report observed defects with reproduction and impact; fix and retest. If independent review was not performed, call it self-review.
6. **Deliver:** say what changed, what passed, what remains unverified, and the exact artifact, branch, or URL. Publish or change permissions only within the user's granted scope; a preview is not a production release.

Use the [example scenarios](examples/scenarios.md) to sanity-check routing and permission boundaries. Keep this skill's guidance flexible; the platform, user preferences, and applicable requirements take precedence.
