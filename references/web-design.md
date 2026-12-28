# Web design and development

Use this guide for visitor-facing sites, landing pages, portfolios, editorial sites and public browser experiences. Application behavior belongs in the application guide. A product's public site and signed-in dashboard may share branding but require different acceptance checks.

## 1. Establish the brief

Identify the intended visitor, their question on arrival, and the action the page should enable. Inspect current routes, content, styles, assets, build configuration and source of truth before editing. Generated HTML may not be the source. Preserve working behavior and branding unless a change is requested.

Set a testable goal: “On a phone a prospective client can find a relevant project, see the studio's contribution, and open an addressed email.” Choose a design direction with concrete composition, typography, imagery and rationale. References inform decisions; do not copy unrelated branding or claims.

## 2. Design around content

- Lead with the visitor's most important question. Explain a service with actual work, specifications, process, or constraints. Give galleries useful distinctions between examples.
- Establish hierarchy through type, space, contrast and alignment. Choose compatible display/body styles. Test long localized headings, numerals and labels at narrow widths and enlarged text sizes; adjust the layout instead of shrinking text indiscriminately.
- When appropriate, use a 60–30–10 palette: dominant surfaces, supporting surfaces, accent for selected states and the primary action. It is a guide to emphasis, not a pixel quota. Maintain contrast; do not rely on color alone.
- Use licensed/supplied assets and genuine claims. Prefer appropriately sized SVG for interface icons and responsive compressed photos (for example WebP with suitable fallback). Reserve image dimensions and describe useful images. Do not invent testimonials, metrics, certifications or business claims. Treat example data honestly.
- Avoid aesthetic clichés that do not serve the subject. Choose a meaningful composition rather than adding gradients, generic cards, glass, or 3D solely for decoration.

## 3. Interaction and accessibility

Links navigate; buttons act. Use labeled inputs, accessible icon names, and states for default, hover, focus, pressed, selected, loading, empty, error and success where relevant. Hover must not be required on touch. Preserve valid form input when errors occur. Provide clearable filters, predictable gallery boundaries, dismissal and focus return after dialogs.

Build for narrow phones, wide desktops, keyboard navigation and zoomed text. Prevent sticky navigation from obscuring content or focus. Keep tap targets comfortable and separated (aim for 44–48 CSS pixels where appropriate; verify the applicable accessibility standard). Confirm menu dismissal and browser Back, no unintended horizontal scrolling or clipping.

## 4. Purposeful motion

Give animations a job: a sliding indicator explains which option is selected; caption transitions explain a new image; a stagger reveals hierarchy. Keep the state accurate under rapid repeated input. Essential content remains usable when motion is disabled or unsupported. Respect reduced-motion preferences.

Prefer transform/opacity for frequent motion. Avoid scroll hijacking, continuous offscreen rendering and expensive blur/3D that adds no information. With 3D, reserve space, load lazily where suitable, and provide a static fallback so navigation and reading remain independent. Test first/repeat visits and representative devices; measure slow frames, input latency and layout shifts rather than promising a universal FPS.

## 5. Discovery, privacy and delivery

- For indexable sites, check actual production HTTP status, initial HTML, titles, descriptions, canonical URLs, links, robots rules, sitemap, favicon, redirects and real localized alternatives where applicable. Keep staging noindex separate from production; noindex is not access control. Eligibility does not prove indexing.
- Match privacy disclosures to actual forms, cookies, analytics, embeds and external requests. Where consent is required, exercise fresh refusal, acceptance and withdrawal. Avoid test purchases or inquiries on live services. Treat synthetic analytics events as QA, not demand.
- Run the documented build/tests and inspect rendered pages. Exercise primary journey and a failure case on narrow and wide layouts, keyboard, enlarged text, reduced motion, and slow-network/no-JS when applicable.
- Confirm the target branch, output directory, host and access before publishing. After authorization, verify canonical host and affected deep links plus critical asset content type and bytes. A 200 HTML fallback is not evidence an image loaded. Report what changed, tested URL, revision and unverified items.
