---
title: Syntax Error Hunt
description: "Classify 8 short text-code snippets as runs correctly, syntax error, or runs but is wrong, then see the same idea built from blocks."
image: /sims/syntax-error-hunt/syntax-error-hunt.png
og:image: /sims/syntax-error-hunt/syntax-error-hunt.png
twitter:image: /sims/syntax-error-hunt/syntax-error-hunt.png
social:
   cards: false
status: built
---

# Syntax Error Hunt

<iframe src="main.html" height="560px" width="100%" scrolling="no"></iframe>

[Run the Syntax Error Hunt MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

Each snippet is one line of illustrative code in a Python-like language, shown with the goal the programmer had in mind. The learner decides whether the computer can read the line and, if it can, whether the line does what the goal says.

After each answer the sim reveals the right classification and the reason. It also shows the same idea in blocks. For a syntax error, the blocks cannot be put together that way. For a line that runs but is wrong, the blocks snap together but still have the same mistake. This shows that blocks remove syntax errors, but they do not remove bugs.

## How to Use

The question or task for the current step is always in the yellow band under the title.

1. Read the goal and the code.
2. Choose **Runs correctly**, **Syntax error** or **Runs but is wrong**. On a keyboard, press **1**, **2** or **3**.
3. Read the reason and look at the blocks version.
4. Choose **Next** (or press **N**) to see the next snippet.
5. After 8 snippets, read your score and the list of missed snippets. Choose **Restart** to try again.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://kgiori.github.io/microbook-test/sims/syntax-error-hunt/main.html"
        height="560px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Learning Objective

Learners will classify each of 8 short text-code snippets as "Runs correctly", "Syntax error" or "Runs but is wrong" by comparing the snippet with its stated goal.

- **Bloom level:** Understand (classify)
- **Mastery:** 7 of 8 correct on the first attempt.

### Audience and Duration

Students aged 10 to 14, led by an educator. About 10 minutes.

### Prerequisites

The section "Blocks and Text: Two Ways to Write Programs" in [Chapter 1](../../chapters/01-physical-computing-microblocks/index.md).

### Predict First

Before starting, write `print("Helo")` on the board and ask: "Will the computer complain about this line?" Students often expect an error, but the line runs and shows the wrong word.

### Common Misconceptions

This sim gives feedback on these mistaken ideas:

1. Code that looks neat must work.
2. A program that runs must be right.
3. A syntax error and a bug are the same thing.
4. Blocks programs cannot have any mistakes.

### Discussion Questions

- What is the difference between a syntax error and a bug?
- Why can't blocks have a syntax error?
- Snippet 8 should show "big" when x is 5. How would you fix it?
