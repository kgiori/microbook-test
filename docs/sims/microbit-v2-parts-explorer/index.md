---
title: micro:bit V2 Parts Explorer
description: "Explore a drawing of the micro:bit V2, front and back, to learn its 14 parts and their roles, then find parts from descriptions in a 6-question quiz."
image: /sims/microbit-v2-parts-explorer/microbit-v2-parts-explorer.png
og:image: /sims/microbit-v2-parts-explorer/microbit-v2-parts-explorer.png
twitter:image: /sims/microbit-v2-parts-explorer/microbit-v2-parts-explorer.png
social:
   cards: false
status: built
---

# micro:bit V2 Parts Explorer

<iframe src="main.html" height="630px" width="100%" scrolling="no"></iframe>

[Run the micro:bit V2 Parts Explorer MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

**Explore** mode shows a drawing of the micro:bit V2. Selecting any part shows its name, its role (Input, Output, Both, Power or Processor) and a short description. The **Show back of board** button flips the board, because the microcontroller chip, the speaker, the accelerometer, the magnetometer, the radio antenna, the USB port, the reset button and the battery connector are on the back.

**Quiz** mode asks 6 questions in a fixed order. For each one, the learner selects the matching part. The sim marks the answer, highlights the correct part, and flips the board if that part is on the other side. Part positions are simplified for teaching.

## How to Use

The question or task for the current step is always in the yellow band under the title.

1. In **Explore** mode, select parts on the front of the board and read their roles.
2. Choose **Show back of board** and explore the parts there.
3. Choose **Quiz**. Read each question and select the part that matches. Some answers are on the back of the board.
4. Read the feedback, then choose **Next question**.
5. After 6 questions, read your score. Choose **Retake quiz** to try again, or **Explore** to review the parts.

Keyboard users can move between parts with **Tab** and select one with **Enter**.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://kgiori.github.io/microbook-test/sims/microbit-v2-parts-explorer/main.html"
        height="630px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Learning Objective

Learners will identify each of the 14 parts of the micro:bit V2 and state whether each is an input, an output, both, power, or the processor.

- **Bloom level:** Remember (identify)
- **Mastery:** 5 of 6 correct on the first attempt.

### Audience and Duration

Students aged 10 to 14, led by an educator. About 10 minutes.

### Prerequisites

The section "The BBC micro:bit" in [Chapter 1](../../chapters/01-physical-computing-microblocks/index.md).

### Predict First

Hold up a real micro:bit and ask: "Where do you think the speaker is? Which parts send information into the board?" Then open the sim to check.

### Common Misconceptions

This sim gives feedback on these mistaken ideas:

1. The microphone and the speaker are the same part.
2. Buttons are outputs because they "do something".
3. The LED display is a sensor because it shows what is happening.

### Discussion Questions

- Which parts are inputs, and which are outputs?
- Why do the pins count as both input and output?
- Which part would you use to make a step counter?
