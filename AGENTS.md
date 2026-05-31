# AGENTS.md

## Project Positioning

This is a personal multi-page Astro website for showcasing **real delivered projects and collaboration cases**.

Primary audience:

1. **Potential commercial partners**

This site should feel like a credible business case-study website, not a generic portfolio, resume dump, or technical docs portal.

## What This Site Must Communicate

Every important page should help potential clients quickly understand:

1. What kind of project this was
2. Under what business or product background it was started
3. Why it mattered
4. What value it created
5. How to think about ROI
6. What delivery lessons were learned

## Content Rules

Project pages should emphasize:

- **项目背景 / 契机**
- **业务问题**
- **解决方案**
- **客户价值**
- **ROI 抓手**
- **落地经验总结**

Do not over-index on technical jargon.
Do not write project pages like internal architecture docs.
Do not invent performance metrics or fake business outcomes.

## Audience Rules

### For Potential Commercial Partners

Project pages should help them judge:

- whether the project resembles their problem
- whether the value proposition is clear
- whether the delivery style is practical
- whether the work can create ROI or operational improvement

## Content Model Requirements

Every content entry in `src/content/projects/*.md` should include:

- `title`
- `summary`
- `type`
- `background`
- `challenge`
- `solution`
- `clientValue`
- `contribution`
- `clientFocus`
- `lessons`
- `directValues`
- `roiSignals`

If a new project is missing any of these, it is not complete.

## UI / UX Direction

- Light tone, warm-neutral
- Business-trustworthy instead of flashy
- Clear hierarchy and scanability
- Strong readability on mobile
- Each project page should separate sections clearly
- Important business content must be easy to find without reading dense technical prose
- The reading flow should support buyer decision-making, not interview-style technical evaluation

## Engineering Rules

- Keep the site content-driven with Astro content collections
- Prefer editing project content files instead of hardcoding repeated UI blocks
- Shared layout/styling should stay centralized
- New pages must visually fit the existing rhythm and tone

## Verification

Before considering a change complete:

1. Run `npm run build`
2. Confirm all project pages are generated
3. Confirm new content fields render in the page template
4. Confirm the site still reads naturally for potential commercial partners
