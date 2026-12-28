# Workflow examples

These are illustrative prompts and expected decisions, not actual tool executions.

| User request | Route | Model interaction | Verification / boundary |
| --- | --- | --- | --- |
| Fix Android profile buttons | Application | Ask once if both selectable and not chosen | Device/variant, font scale, talkback labels, no unrelated theme redesign |
| Rework my public portfolio | Web design | Offer Sol, Astra, Auto | Content hierarchy, responsive layouts, links, reduced motion; preview unless production approved |
| Add APK release and download page | Mixed | One selection for scope, independent workers if permitted | App artifact and signed version, website link exact, publish only approved surfaces |
| Fix dashboard password reset | Application | Sol suggested in Auto | Valid, expired/invalid token fixtures; no actual reset for another user |
| Improve hero and animations; use Astra | Web design | Honor explicit Astra if available | Test rapid interactions, motion preference, real viewports and performance evidence |
| Use GPT-6.2 Astra when not available | Applicable route | Report limitation and request alternative | Do not pretend the unavailable model ran |
| Review candidate before release | Applicable route | Separate review only if supported | No changes/publication during review; exact revision and reproducible findings |
| Push preview to main | Applicable route | Existing choice remains | Confirm approved diff, branch, output, production response; no unrelated changes |
| Compare hosting plans, no deployment | Other | Current session or user-selected model | Research; no purchase or modifications |
| Add a new feature in Claude Code | Application | Only offer host-supported models; no fake GPT picker | Load the skill and verify actual edits/builds, not merely instructions |
| Use the complete prompt in Grok chat | Relevant route | Current model unless the interface supports a real choice | Text recommendations only if no filesystem or build access |
| Refactor a complex API | Application / Maintenance | Deeper review when available | Authorization, error contracts, fixtures, regression and migration checks |
| Diagnose slow scroll effect | Web design / Maintenance | Auto or current explicit choice | Profile equivalent scenarios and device, test reduced motion; no average-only FPS claim |
| Recover interrupted project work | Relevant route | Keep existing choice when available | Check current revision and checkpoint; do not overwrite user edits |

## Example startup dialogue

User: “Build a website for my studio.”

Agent: “This is a web design task. Which agent would you prefer: GPT-6.2 Sol, GPT-6.2 Astra, or Auto?”

User: “Astra.”

Agent: If Astra is available, use the host's actual selection or delegation control. Confirm relevant scope, inspect project, and continue. If unavailable, explain and ask for a real alternative.

If the user already requests a model or says to choose automatically, do not ask again. If there is no selection control, do not present a fake picker. If a request is for information only, answer normally.
