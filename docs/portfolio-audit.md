# CVS Charan · Portfolio review
24 December 2026 · Local development build · Public experience

## The decision

Assuming the priority is getting interviews for full-stack roles with AI and data work, lead with a functioning product. The homepage promises AI, the projects index starts with Ecomotive Motors Template, and the skills page counts tools. A hiring manager has to assemble the story. Start by letting them inspect one engineering decision.

[Current mobile screenshot](audit-mobile.png) · 390 × 844. The black N is a development control. The primary link starts near y=802. The bio occupies roughly 330 pixels. At first paint the desktop header and chapter number appeared before the headline. That observation describes animation sequencing, not a measured load time.

## Proposed homepage

Keep Bricolage and the existing electric blue. Replace chapter numbers, status ping, floating pill and ticker with a quiet masthead and one interactive product specimen. Use a warm paper background (#F8F8F5), ink (#171817), secondary text (#52565B), blue (#1749CE). Test dark mode independently. Use mono only for source names, timings and labels.

**CVS Charan**     Work    About    Writing    Résumé    Contact ↗

**I build web apps that put AI and data to work.**

I’m Charan, a full-stack engineer based in India. Explore how my portfolio assistant answers questions about my work.

**Explore the assistant**     View résumé

**Inside the portfolio assistant**  
Question → retrieved passage → answer  
Show a real question, an approved public excerpt and the corresponding answer. Let visitors toggle “Show source” and open the relevant project. Label a recorded example as such. Keep live chat opt-in. Use an honest missing-information example to show how the system handles uncertainty. Verify answer grounding before promising citations.

Desktop grid at 1200px content width, 5 columns copy and 7 demo, 48px gap. Mobile stacks with 20px gutters, 44px heading, 16/25px copy and 48px controls. Target both actions by y=450 and the example visible by y=650 at 390px. Remove the 100svh minimum. Keep text visible before hydration. Animate only the changed passage over 150–200ms and disable motion with reduced motion enabled.

Follow with two project stories, recent role, one engineering note and direct email. No second floating assistant over the demo. Keep secondary routes accessible through contextual links and footer.

## Priorities

| Priority | Evidence | Change and completion check |
|---|---|---|
| Before publishing | Home and About query whole User rows and pass them to client components. The contract includes password. No password field observed on either local response. | Select only public fields, also review résumé props. Remove arbitrary first-user fallback. Test with synthetic private fields and assert they never reach HTML or serialized client data. |
| Before publishing | HomeClient supplies invented employment and project links for empty results. Availability and year are fixed. | Hide empty sections, source availability from settings and test zero records. Never substitute a fictional employer. |
| Before publishing | Projects index, skills, résumé, latest experiment and sitemap lack a consistent active filter. Homepage sorts featured work descending and index ascending. | Apply one publication rule including detail routes, search, pagination and chat retrieval. Seed one inactive item and verify omission. Use one editorial rank and explicit publication dates instead of IDs. |
| First redesign | Eight desktop destinations plus theme, assistant and a global terminal. Chapter 03 repeats on Projects and Credentials, 06 on Contact and Résumé. | Trim masthead as above. Move terminal to Lab. Keep mobile contact and résumé one tap away. Remove repeated numbering. |
| First redesign | Mobile Skills repeats Tailwind CSS and n8n, mixes React/React JS and Next JS/Next.js, and displays DATAANALYTICSML. | Canonicalize aliases before counting, use readable category names, and link each capability to evidence. Remove unlabelled numbers. |
| First redesign | Home motion presets start text at zero opacity. Four settled pages have no H1. | Use one real H1 per route and H2 for sections. Repair homepage heading skip. Add skip link and visible focus. Check keyboard return, hidden controls and Escape in menu/chat. |
| Next | Sitemap uses current time for every entry and localhost fallback. | Use genuine edit dates or omit lastModified. Validate production origin, canonical URLs, social image and slug-specific titles. Replace default assets if still used. |

## Page-by-page editorial plan

- **Projects** — Promote the assistant if demonstrable. Consider the QR menu from seed data only after confirming it is live and yours. Group templates separately. Show filters after featured work and make their scope explicit. Include a clear reset and no-results state.
- **Case study** — Show the product in use, who needed it, your role, a constraint, an alternative you rejected, a diagram, a failure case and the result. For retrieval, explain why the chat route requests 15 results. Compare relevance, response time and cost on a fixed public question set before tuning. Publish only measured outcomes. Include demo and repository links where available.
- **About and Experience** — Replace generic philosophy with one story connecting analytics to building software. Use the same latest role on Home, Experience and Résumé. Give each role one decision and one verifiable result.
- **Résumé and Credentials** — Keep print/download prominent. Test A4 pagination, selectable text and working links. Put the most relevant verified credentials beside experience and archive the rest.
- **Writing and Lab** — Pair projects with implementation notes. Label experiments by status, date and known limitation. Hide empty feeds. Test article code wrapping, deep links and image alternatives.
- **Contact** — Put direct email above the form. Make subject optional, preserve input on failure, announce validation and success, and offer email fallback. Check the floating button against the keyboard and submit button.
- **Admin** — Add preview for project ranking, visibility, availability and short homepage copy. Check editing, cache refresh and rollback with disposable data before release. These workflows were not exercised.

## Engineering and measurement

1. Keep parallel server reads and existing revalidation. Project only fields cards use. Avoid sending full descriptions and fetching all stacks per visit as the archive grows. Profile query time and serialized bytes first.
2. Split interactive controls from HomeClient. Load terminal, assistant internals and heavy markdown/diagram renderers on demand. Reserve image dimensions, supply responsive sizes and prioritize only the first visible product image. Compare production network waterfalls before and after.
3. Track work opens, résumé clicks and successful inquiries separately. PageTracker deduplicates by path while mounted, so revisits can be missed. Exclude development traffic and avoid storing message content or full referrer queries.
4. Check production mobile p75 targets of LCP ≤2.5s, INP ≤200ms and CLS ≤0.1. These are targets, not measurements. Test 320, 390, 768 and 1440px, keyboard, 200% zoom, both themes, reduced motion, JS disabled, slow network and empty data.
5. Add settled axe scans and H1 assertions to Playwright. Use isolated test data for contact submission. Resolve the legacy .eslintignore warning. Pick one lockfile based on the deployment runner.

## Verification record

All ten public index routes returned HTTP 200 in Chromium. Initial scans during transitions were noisy. Settled 390px checks below count flagged nodes, not unique defects. Review ghost numerals as decoration separately from meaningful low-contrast text.

| Route | Contrast flags | Heading |
|---|---:|---|
| Home | 4 | 1 H1, heading level skipped |
| Projects | 7 | no H1 |
| About | 2 | no H1 |
| Contact | 1 | no H1 |
| Skills | 1 | no H1 |

Nine unit tests passed. No production benchmark, authenticated review, live message submission, full detail-page crawl or independent security assessment was performed.

## References to study

- [Emil Kowalski](https://emilkowal.ski/) gives each project a short purpose statement. Use that economy on the work index.
- [Brittany Chiang](https://brittanychiang.com/) makes role and specialty immediately legible. Give Charan the same clarity.
- [Rauno Freiberg](https://rauno.me/) separates experiments, projects and notes. Give playful interactions a home in Lab.
