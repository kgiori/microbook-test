---
title: Heartbeat Frame-Delay Explorer
description: "Guess how fast a three-frame heart animation beats, then set the three wait times to hit a target of 60, 100 and 150 beats per minute."
social:
   cards: false
status: built
---

# Heartbeat Frame-Delay Explorer

<iframe src="main.html" height="566px" width="100%" scrolling="no"></iframe>

[Run the Heartbeat Frame-Delay Explorer MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

A heartbeat on the micro:bit's 5 by 5 LED display is three pictures shown one after another: a small heart, a big heart, and a blank display. A `wait` block holds each picture. The sim lets the learner change the three waits and shows how long one beat takes and how many beats fit in a minute.

The relationship the sim teaches is simple: one beat takes **wait 1 + wait 2 + wait 3** milliseconds, and the heart beats **60,000 ÷ (that total)** times a minute. A longer wait, in any of the three frames, slows the heart.

The sim has three parts, in order:

1. **Guess.** The learner types how many times the starting heart beats in a minute, then presses **Reveal**. A guess is never marked wrong.
2. **Explore.** Three sliders set the waits. The animation and both readouts follow the sliders.
3. **Challenge.** Three target rates, 60, 100 and 150 beats per minute. The learner sets the waits and presses **Check**. Each challenge allows three attempts. The beats-per-minute readout stays hidden during a challenge so the learner has to do the arithmetic.

## How to Use

The question or task for the current step is always in the yellow band under the title.

1. Press **Start** to watch the heart. The sim opens paused.
2. Type a guess in the box, then press **Reveal** to see the answer and the working.
3. Move the three sliders. Moving a slider restarts the animation with the new waits.
4. Press **Try the challenges**. For each target, set the three waits and press **Check**. After a correct answer, or after the third wrong one, press **Next challenge**.
5. Press **Reset** at any time to go back to the paused starting state.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://kgiori.github.io/microbook-test/sims/heartbeat-frame-delay/main.html"
        height="566px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Learning Objective

Learners will use the relationship between three wait times and beats per minute to set the waits so the heartbeat beats at a target rate, within 5 beats per minute.

- **Bloom level:** Apply (use)
- **Mastery:** 3 of 3 challenges solved.

### Audience and Duration

Students aged 10 to 14, led by an educator. About 10 to 15 minutes.

### Prerequisites

The section "Making Pictures Move" in [Chapter 6](../../chapters/06-text-timing-loops/index.md), where the heartbeat script and the 800 ms, 75 beats per minute example are introduced.

### Predict First

Before pressing **Reveal**, ask: "If the heart takes 800 milliseconds for one beat, how many beats fit in one minute?" Have students write a number down, then check it against the sim.

### Common Misconceptions

This sim gives feedback on these mistaken ideas:

1. Only the blank pause matters. All three waits add to the length of the beat.
2. A bigger wait number means a faster heart. A longer wait slows the beat.
3. Doubling one wait doubles the beats per minute. Doubling the whole beat time halves the rate, and doubling one wait changes the total by less than that.

### Discussion Questions

- Which wait did you change first to slow the heart down? Does it matter which one?
- Is there a smallest total time the sliders allow? What rate does it give?
- A resting heart is about 75 beats per minute. What would you change to make your robot look like it has just finished running?

### Assessment

A learner has met the objective when all three challenges are solved within three attempts each, and they can say why in words: add the three waits, then divide 60,000 by the total.

## References

1. [Chapter 6: Digital Messaging and Animation](../../chapters/06-text-timing-loops/index.md), the section "Making Pictures Move".
