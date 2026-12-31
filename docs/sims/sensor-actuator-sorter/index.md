---
title: Sensor or Actuator Sorter
description: "Sort 12 board parts into sensors, which measure the world, and actuators, which change it, with feedback and a reason after every answer."
image: /sims/sensor-actuator-sorter/sensor-actuator-sorter.png
og:image: /sims/sensor-actuator-sorter/sensor-actuator-sorter.png
twitter:image: /sims/sensor-actuator-sorter/sensor-actuator-sorter.png
social:
   cards: false
status: built
---

# Sensor or Actuator Sorter

<iframe src="main.html" height="446px" width="100%" scrolling="no"></iframe>

[Run the Sensor or Actuator Sorter MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

The learner sees 12 parts one at a time, in a new random order each time the sim starts. Six are parts of the micro:bit V2 and six are common add-on parts, and the sim labels which is which. For each part the learner answers one question: does this part measure the world, or change it?

Each part gets one answer. The sim then says whether the answer was right and gives a one-sentence reason. After the last part it shows the score, lists any missed parts, and offers a review of those parts with their reasons.

## How to Use

The question or task for the current step is always in the yellow band under the title.

1. Read the part's name and the question "Does this part measure the world or change it?".
2. Choose **Sensor** or **Actuator**. On a keyboard, press **S** or **A**.
3. Read the feedback, then choose **Next** (or press **N**).
4. After 12 parts, read your score. Choose **Review missed** to see each missed part again with its reason.
5. Choose **Restart** to sort the parts again in a new order.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://kgiori.github.io/microbook-test/sims/sensor-actuator-sorter/main.html"
        height="446px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Learning Objective

Learners will distinguish sensors from actuators in a set of 12 board parts by deciding whether each part measures the physical world or changes it.

- **Bloom level:** Analyze (distinguish)
- **Mastery:** 10 of 12 correct on the first attempt.

### Audience and Duration

Students aged 10 to 14, led by an educator. About 10 minutes.

### Prerequisites

The section "Input, Output, Sensors and Actuators" in [Chapter 1](../../chapters/01-physical-computing-microblocks/index.md).

### Predict First

Before starting, ask: "Is a speaker a sensor or an actuator? What about a microphone?" Have students commit to an answer, then check it in the sim.

### Common Misconceptions

This sim gives feedback on these mistaken ideas:

1. Anything with a light is a sensor.
2. Sensors only measure light.
3. A speaker is an input because sound is involved.
4. A motor measures how fast it spins.

### Discussion Questions

- Which part was hardest to place? Why?
- The micro:bit's LED display gives off light. Why is it an actuator and not a sensor?
- Name one sensor and one actuator in your classroom or kitchen.
