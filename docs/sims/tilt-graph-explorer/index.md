---
title: Tilt and Graph Explorer
description: "Predict how tilt x and tilt y respond when a micro:bit is tipped, tip a virtual board while a graph draws both values, then match four finished graphs to the motions that drew them."
social:
   cards: false
status: approved
---

# Tilt and Graph Explorer

<iframe src="main.html" height="700px" width="100%" scrolling="no"></iframe>

[Run the Tilt and Graph Explorer MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

The micro:bit's accelerometer feels gravity, so it can tell which way is down. The `tilt x` block reports how far the board leans to the right or left, and the `tilt y` block reports how far it leans toward you or away from you. Both run from -100 to 100, and a board lying flat reads 0.

The sim shows a micro:bit from above with a marble that rolls toward the lowest edge, like the accelerometer's tiny weight. Two sliders tip the board, two readouts show `tilt x` and `tilt y`, and a graph draws both values over the last 10 seconds. The sim has three parts, in order:

1. **Predict.** Two questions, one about each axis. The learner commits to an answer before the sliders unlock.
2. **Explore.** The X angle and Y angle sliders tip the board. The readouts, the marble and the graph follow.
3. **Match the graph.** Four finished graphs, each drawn from one of four described motions. The learner picks the motion that drew the graph and presses **Check**, with two attempts per graph.

The graphs in this sim are illustrative: the sim computes them as 100 × sin(angle), with a little noise added, and they were not recorded from a real board. A real board gives the same shapes with its own wobble.

## How to Use

The question or task for the current step is always in the yellow band under the title.

1. Answer the two prediction questions. Press **Next question** after the first one.
2. Move the **X angle** slider. The right edge down is positive, and the left edge down is negative.
3. Move the **Y angle** slider. The edge nearest you down is positive, and the farthest edge down is negative.
4. Press **Start** or **Pause** to start or stop the graph. Moving a slider also starts it. **Reset** makes the board flat, empties the graph and stops it. The sim opens paused.
5. Press **Match the graph**. Read the four motions, pick one from the list and press **Check**. After a correct pick, or after the second wrong one, press **Next graph**.
6. Press **Explore** to go back to the sliders at any time.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://kgiori.github.io/microbook-test/sims/tilt-graph-explorer/main.html"
        height="700px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Learning Objective

Learners will distinguish which of four described motions of the board drew each of four graphs of tilt x and tilt y, by reading which line moved, which way it went and how long it stayed there.

- **Bloom level:** Analyze (distinguish)
- **Mastery:** 4 of 4 graphs matched, each within 2 attempts.

### Audience and Duration

Students aged 10 to 14, led by an educator. About 15 minutes.

### Prerequisites

The sections "Tilt and Acceleration", "Value Range", "Graphing Live Sensors" and "Exploring Tilt on a Graph" in [Chapter 7](../../chapters/07-sensing-tilt-graphing/index.md).

### Predict First

Before the sliders unlock, the sim asks each learner to commit to an answer for each axis. Ask them to say their answer aloud to a partner first. If a prediction is wrong, the sim says why, and that is a discovery, not a mistake.

### Common Misconceptions

This sim gives feedback on these mistaken ideas:

1. A positive tilt x means the board was tipped to the left. Tipping the right edge down gives a positive tilt x.
2. A line that goes up means the board was lifted up. It means the number rose, which happens when the right edge, or the edge nearest you, was tipped down.
3. A flat line away from 0 means the sensor stopped working. It means the board was tipped and then held still.
4. The two lines are interchangeable. `tilt x` and `tilt y` belong to different directions.

### Discussion Questions

- When both lines are near 0, what is the board doing?
- Which graph has a flat stretch away from 0? What did the board do during that stretch?
- Why do both lines move when the board rolls in a circle, and why do they not move at the same moment?

### Assessment

A learner has met the objective when all four graphs are matched within two attempts each, and they can explain one match in words: which line moved, which way it went and how long it stayed there.

## References

1. [Chapter 7: Your Robot Has Senses](../../chapters/07-sensing-tilt-graphing/index.md), the sections "Tilt and Acceleration" and "Exploring Tilt on a Graph".
