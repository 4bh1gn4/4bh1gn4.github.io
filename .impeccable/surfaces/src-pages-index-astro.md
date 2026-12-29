---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface brief: Home (and shared site shell)

- Scope: Home page plus the shared shell (nav, theme toggle, next-page link, blob companion) that Experience, Research and Projects inherit.
- Mode: Experience (portfolio). Audience: recruiters skimming for ~30 seconds.
- Job: in one viewport, who Abhigna is, the "tech that helps people" through-line, and the way into the work (Experience) plus the resume.
- Proof: real roles, research and projects from the resume (not yet supplied). Invent nothing.
- Constraints: dark default with a light/dark toggle; desktop first, nothing breaks on phones; email link only; all pills have soft rounded corners; reduced-motion fallback for every animation.
- Open decisions: final intro wording; whether a photo still appears (PLAN.md lists one, the chosen sketch has none); light-mode rendering of the couch sketch and light pools.
- Chosen sketch: .impeccable/mocks/decision/blob3.html, plus the user's steer: a white-ink sketched couch on the right where the blob sleeps; a click or scroll wakes it and it moves accordingly.

## Direction contract

THESIS: A calm, clean personal page with one small living companion. It refuses both the dark-plus-neon dev template and the cold corporate product page. Warmth comes from a tiny blue blob, not from decoration.

OWN-WORLD: Near-black blue-grey ground (#0f1218) with slow, blurred pools of deep blue and violet light and a few faint drifting specks. Text in soft off-white with a muted grey-blue for secondary copy. Bricolage Grotesque for display and Hanken Grotesk for body. Every pill (nav, buttons, kicker, toggle) is fully rounded on a faint translucent fill with a hairline border. The only saturated colour is the blob's blue. The couch and any props are loose white-ink line sketches, hand-drawn strokes with no fills.

STORY: The visitor reads "Hi, I'm Abhigna." and one plain sentence about building software that makes everyday things easier for people who don't see themselves as tech people. They notice the blob asleep on a sketched couch. A click or scroll wakes it. It follows them down into Experience, and they open the resume or move through the four pages.

FIRST VIEWPORT: Centered floating pill nav at the top: name, Home (active, solid pill), Experience, Research, Projects, Resume, theme toggle. Copy block on the left third: a kicker pill reading "Software engineering × product thinking", the name-led headline at about 96px, one sentence, a solid primary pill "See my experience" and a ghost pill "Download resume". The right side holds a white-ink sketched couch with the small blob (about 64px) asleep on it, eyes closed. Bottom left: a quiet "Next → Experience" link.

SIGNATURE INTERACTION: The blob sleeps (slow breathing squash, closed eyes) until the first click or scroll. It blinks awake, hops off the couch, and falls with the scroll, squashing on landing and resting on section edges. Its eyes track the cursor. At the page end it drops through the next-page link, and the next page opens with it landing at the top (view transition). All motion is damped and spring-based on one orchestrated timeline. Reduced motion shows it awake and still, with eyes only.

FORM: User-pinned direction refined over four rounds. seed: none (pinned): "a blob that falls through the pages no arms or legs, has cute eyes", "claudes icon is subtle but cute", "a little couch, and hes sleeping. and when the user clicks or scrolls he wakes up and moves accordingly", "drawn like a sketch with white ink". Earlier rolls used seed:a8e0e4048602e726.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
