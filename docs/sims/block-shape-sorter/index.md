---
title: Block Shape Sorter
description: "Classify 10 MicroBlocks blocks as hat, command or reporter blocks and predict whether clicking each one shows a bubble, with a reason after every block."
social:
   cards: false
status: built
---

# Block Shape Sorter

<iframe src="main.html" height="554px" width="100%" scrolling="no"></iframe>

[Run the Block Shape Sorter MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

The learner sees 10 MicroBlocks blocks one at a time, always in the same order. Each block is drawn with its real shape. For each block the learner answers two questions before seeing any feedback: what shape is it (hat, command or reporter), and does clicking it show a bubble?

Both answers are locked in together with the **Check** button. The sim then says whether each answer was right and gives a one-sentence reason. After block 10 it shows two scores, one for shapes and one for bubbles, and lists any blocks that were missed.

## How to Use

The question or task for the current step is always in the yellow band under the title.

1. Look at the block and its shape.
2. Choose **Hat**, **Command** or **Reporter**. On a keyboard, press **H**, **C** or **R**.
3. Choose **Yes** or **No** for whether clicking the block shows a bubble. On a keyboard, press **Y** or **N**.
4. Choose **Check** (or press **Enter**), read the feedback, then choose **Next**.
5. After block 10, read your two scores. Choose **Restart** to try again.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://kgiori.github.io/microbook-test/sims/block-shape-sorter/main.html"
        height="554px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Learning Objective

Learners will classify 10 MicroBlocks blocks as hat, command or reporter blocks and predict whether clicking each one shows a bubble.

- **Bloom level:** Understand (classify)
- **Mastery:** 8 of 10 correct on shape and 8 of 10 correct on bubble.

### Audience and Duration

Students aged 10 to 14, led by an educator. About 10 minutes.

### Prerequisites

The sections "Blocks Come in Three Shapes" and "Click and Compare" in [Chapter 4](../../chapters/04-blocks-scripts-predictions/index.md).

### Predict First

Before starting, ask: "Which block do you think will be the surprise, a command block that still shows a bubble?" Have students commit to a guess, then check it in the sim.

### Common Misconceptions

This sim gives feedback on these mistaken ideas:

1. Only reporters show a bubble when clicked. The `say` block is a command that shows one.
2. A hat block does something visible when clicked. It starts its script and shows no value.
3. A block with a visible value on it, such as a number, must be a reporter.

### Discussion Questions

- Which block surprised you? Why?
- The `say` block is a command. Why does it show a bubble anyway?
- How can you tell a hat block from a command block by its shape alone?
