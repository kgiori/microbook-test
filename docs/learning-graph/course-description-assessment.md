# Course Description Assessment

**Course:** Learning MicroBlocks
**Assessed file:** `docs/course-description.md`
**Analyzer:** course-description-analyzer v0.05
**Date:** 2026-12-14

## Overall Score: 98/100

**Quality Rating: Excellent. Ready for learning graph generation.**

Note: the course description was drafted with AI help in the same session
that scored it. Treat the score as a completeness check against the rubric,
not as an independent review of teaching quality.

## Detailed Scoring Breakdown

| Element | Points | Score | Notes |
|---------|-------:|------:|-------|
| Title | 5 | 5 | "Learning MicroBlocks", matches `site_name` |
| Target Audience | 5 | 5 | Educators (teachers, mentors, volunteers) as primary readers; student-facing parts for ages 10–14 |
| Prerequisites | 5 | 5 | Explicitly "None", plus required computer skills and hardware |
| Main Topics Covered | 10 | 9 | 18 detailed topic areas plus a project list. One inconsistency: the overview says learners produce "light, sound and motion", but motors and servos are listed as out of scope |
| Topics Excluded | 5 | 5 | Seven clear boundaries (text languages, breadboards, add-on hardware, binary, IoT, firmware, formal theory) |
| Learning Outcomes Header | 5 | 4 | Present, but it mixes educator and student outcomes in one sentence, which is harder to read than the standard "students will be able to…" form |
| Remember Level | 10 | 10 | 6 specific outcomes |
| Understand Level | 10 | 10 | 8 specific outcomes |
| Apply Level | 10 | 10 | 9 specific outcomes |
| Analyze Level | 10 | 10 | 7 specific outcomes |
| Evaluate Level | 10 | 10 | 7 specific outcomes |
| Create Level | 10 | 10 | 8 outcomes, including two student capstones and an educator capstone (multi-week club with a showcase) |
| Descriptive Context | 5 | 5 | Overview plus a Course Goal section explaining why the course matters |
| **Total** | **100** | **98** | |

## Gap Analysis

1. **"Motion" vs. out-of-scope motors (Main Topics, −1).** The overview
   promises "light, sound and motion", but no project moves anything and
   motors and servos are excluded. The learning graph generator could add
   motor concepts that the book never teaches.
2. **Mixed outcomes header (−1).** One header introduces both educator and
   student outcomes. This is clear enough for people, but the generator has
   to infer which concepts are teaching skills and which are student skills
   from the *(Educator)* markers.
3. **Thin educator outcomes at some levels (no points lost).** Remember,
   Understand and Analyze each have only one *(Educator)* outcome. Because
   educators are the primary readers, the learning graph may end up with few
   teaching concepts (session setup, prediction prompts, differentiation)
   compared with MicroBlocks concepts.

## Improvement Suggestions

In priority order:

1. **Fix the "motion" wording.** Change "producing light, sound and motion"
   to something like "producing light and sound, and reacting to motion".
2. **Optionally split the outcomes** into two subsections, "Students will be
   able to…" and "Educators will be able to…", each with all six Bloom's
   levels. This gives the learning graph a cleaner split between the two
   kinds of concepts.
3. **Optionally add educator outcomes** where there is only one, for
   example:
    - *Remember:* list the parts of a "predict, try, compare" step
    - *Understand:* explain why pair programming helps beginners persist
    - *Analyze:* compare two ways to sequence the same project for a younger
      group

None of these are required to proceed.

## Concept Generation Readiness

| Source | Estimated concepts |
|--------|-------------------:|
| MicroBlocks environment, setup and block types | 25–30 |
| LED display output and animation | 12–15 |
| Control flow, operators and data (variables, lists, text) | 35–45 |
| Sensors, inputs and data visualization | 20–25 |
| Concurrency, messages and radio | 12–15 |
| Custom blocks and abstraction | 8–10 |
| Physics, sound synthesis and number systems | 30–40 |
| Teaching for engagement and running sessions | 25–35 |
| Projects (as integrating concepts) | 15 |
| **Estimated total** | **~185–230** |

The description supports a learning graph of about 200 concepts. Topic
breadth is good, and the outcomes span all six Bloom's levels with varied
verbs, which suggests a healthy mix of definitions, procedures, skills and
projects. If the generator falls short of 200, the richest places to expand
are sound synthesis, sensor science, and teaching practice.

## Next Steps

The score is 98, above the 85 threshold, so the course description is ready
for `learning-graph-generator`. The suggestions above are optional polish.
