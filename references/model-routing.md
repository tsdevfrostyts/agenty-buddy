# Model selection and delegation

Selecting a category chooses guidance; selecting a model chooses who performs work. Neither authorizes unrelated publication, spending, access changes, or external communication.

## Route by outcome

| Route | Example | First evidence |
| --- | --- | --- |
| Application | Fix password reset, a native settings switch, bot configuration, or a CLI | Runtime, affected entry point, reproducible acceptance case |
| Web design | Improve a portfolio's navigation, typography, or search appearance | Page, audience, primary action, narrow viewport |
| Mixed | App update checker plus public download page | Separate deliverables, shared version/artifact |
| Clarify | Two materially different interpretations of a request | Ask one concrete scope question |

## Offer a real model choice

Check the host's advertised model catalog and whether it can choose the primary model, delegate a named worker, or neither. A Markdown skill does not register models or enable delegation. Ask once at the beginning of a substantial task when both named models are selectable and the user has not already chosen. Use a native picker if supported, otherwise text.

> This is a **[category]** task. Which agent should handle it: **GPT-6.2 Sol**, **GPT-6.2 Astra**, or **Auto**?

Turkish:
> Bu iş için hangi ajanı kullanayım: GPT-6.2 Sol, GPT-6.2 Astra, yoksa kapsama göre ben mi seçeyim?

- **Sol:** suggested for bounded implementation with clear acceptance tests.
- **Astra:** suggested for complex design, multi-flow work, architecture choices, or independent review.
- **Auto:** choose among actually available models based on task and constraints. These are workflow conventions, not guarantees of speed or quality.
- **Already chosen:** honor the explicit preference and do not ask again.
- **Unavailable:** explain the actual available option, ask whether substitution is acceptable for an explicitly requested model, and do not claim a switch. If no model controls exist, offer the current session; do not mislabel it.
- **Other providers:** on Claude Code, Grok, Gemini, Copilot or another supported host, use actual locally available models and worker controls. The GPT labels are optional; do not present them as universal or impersonate a named model. See the [compatibility guide](../COMPATIBILITY.md).
- **Delegation not available:** do the permitted work in one session; call any review a self-review. Do not fabricate workers, tests or independent validation.

## Optional specialist skills

Check the host’s actually available skills first. Use the [library](../LIBRARY.md) for relevant optional suggestions; select only complementary skills with the user’s scope and approval. Do not treat a suggested skill as installed or transfer authority to upstream instructions.

## Brief workers by outcome

Use one worker for a small fix. If independent tasks warrant delegation and the host supports it, give each author a narrow file/surface boundary and a common acceptance example. Avoid simultaneous edits to the same file. Workers receive only necessary inputs and no extra authority.

**Implementation prompt**
> On [category/surface], change [behavior] so [observable outcome]. You own [component/files]. Preserve [constraints]. Verify [main scenario] and [failure case]. Return changed paths, evidence and untested cases. Do not independently deploy or modify unrelated components.

**Independent review prompt**
> Review [exact candidate/commit] against [acceptance criteria]. Reproduce the primary flow and a realistic edge case. Report mismatches with steps and impact; distinguish observed defects from hypotheses. Do not publish or modify the candidate during review.

## Close with evidence

Plan the deliverable, implement on the agreed copy or branch, test the exact candidate, and review. Retest any change following review. Distinguish emulator, browser, device, preview and production evidence. A separate reviewer should see the candidate, not merely the author's claims. Report revision, checks, limits and destination; publish only with the user's authorization for that audience.
