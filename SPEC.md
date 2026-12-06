# Revamp spec: grouped content, styled switchers

Status: built. This file records what was decided and how to check it.

## Problem

The page is one long column. Five projects and six Method decisions each carry a diagram and an animation, so a
visitor has to scroll past everything to reach what they want. People should be able to choose what to read.

## Inspiration, and what each one gives us

| Site | Idea taken | Where it lands |
|:--|:--|:--|
| sergzorin.com | Terminal status line; gold highlighter on key figures; numbered work list in mono | Bottom status line, highlighted numbers, numbered tab buttons |
| dharmeshnayak.com | Pill-shaped segmented controls; one strong card at a time | Shape of the tab buttons, one project card shown at a time |
| justpaveldesign.com | Navigation always within reach | Status line and tab bars stay visible while reading |

Not taken: Pavel's fixed sidebar and light glass look, Dharmesh's floating top nav (our header already sticks),
and any copy, artwork or layout cloned whole.

## Groups

| Group | Before | After |
|:--|:--|:--|
| Projects (5) | Stacked, about 5 screens each with folds open | One project at a time behind a tab bar: 01 CollegeBot, 02 Grammar scoring, 03 Image arena, 04 Audio LLM, 05 Self-pruning |
| Method decisions (6) | Stacked | One decision at a time behind a tab bar, each tab named by its question topic, with the source project as a small tag |
| Experience ledger (5) | List | Unchanged: short, and recruiters scan it whole |
| Skills (4 lists) | Grid | Unchanged: hiding skills behind tabs hurts keyword scanning |
| Tested and dropped | List | Unchanged |

## The switcher component

- Markup: a list gets `data-tabs`; each item gets `data-tab="Label"`. The script builds the button row, so the
  content markup stays as it is.
- Buttons: Space Mono, 12px, uppercase, pill border in the rule colour, numbered `01` to `05`. The active button is
  filled gold with `on-accent` text and a leading triangle, as in the status line.
- Row scrolls sideways on phones, and the active button scrolls into view.
- Switching fades the new panel up (the existing `unfold` keyframes), re-fits ASCII diagrams, and lets the
  on-screen videos start, since clips play only while visible.
- Without JavaScript every item stays visible, as before.

## Accessibility

- `role="tablist"`, `role="tab"` with `aria-selected` and `aria-controls`; panels get `role="tabpanel"`,
  `aria-labelledby` and `hidden` when inactive.
- Left and Right arrow keys move between tabs, Home and End jump to the ends; only the active tab is in the tab order.
- Reduced motion: no fade.

## Acceptance checks

1. `python3 scripts/check.py` passes (ASCII only, build current, no rank claims).
2. `npm test` passes in both themes on phone and desktop, including a new test: clicking the second project tab
   shows that project and hides the first.
3. Desktop page height is at most half of the 17,100 px it was before folding began.
4. No sideways scroll at 375 px.
