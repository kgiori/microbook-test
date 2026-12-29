---
title: "Blocks, Scripts and Predictions"
description: "Learn the three block shapes, run and stop scripts, run two scripts at once with hat blocks, and build the predict-try-compare habit."
generated_by: claude skill chapter-content-generator
updated_manually_by: Kathy Giori
date: "2026-12-25 20:36:54"
version: 1.11
---

# Blocks, Scripts and Predictions

## Summary

Explains command, reporter and hat blocks, building and running scripts, and testing blocks live, while introducing the predict-try-compare cycle that turns every step into an experiment. It builds the core habit of predicting before trying, which every later project uses. After this chapter, students can run and stop scripts, test single blocks, and compare results with their predictions.

## Concepts Covered

This chapter covers the following 19 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Command Block | 175 |
| Reporter Block | 115 |
| Event | 55 |
| Hat Block | 29 |
| Script | 150 |
| Running a Script | 63 |
| Stopping a Script | 5 |
| Script Highlighting | 1 |
| Stop Button | 1 |
| Input Slot | 28 |
| Block Expansion Arrow | 7 |
| Duplicating Blocks | 4 |
| Clicking a Block to Test | 39 |
| Say Block | 1 |
| Predicting Program Behavior | 8 |
| Scientific Experiment | 3 |
| Prediction Prompt | 4 |
| Predict Try Compare Cycle | 2 |
| Quick First Win | 8 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Physical Computing and MicroBlocks](../01-physical-computing-microblocks/index.md)
- [Chapter 2: Teaching for Curiosity and Confidence](../02-teaching-curiosity-confidence/index.md)
- [Chapter 3: Getting Set Up](../03-getting-set-up/index.md)

---

!!! mascot-welcome "Let's run an experiment"
    ![Blocksie waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter you will have two LEDs blinking at different speeds at the same time, and you'll see how simple it was to do. Before every step I'm going to ask you one question. What do you think will happen?

Chapter 3 ended with a smiling micro:bit. You learned that you could click to run just one block. This chapter demonstrates how to create real programs that run anytime the board is powered up. You will practice one healthy programming habit and learn two big ideas. Programming with MicroBlocks will soon feel like magic. Here is the plan:

- **The habit:** guess what a block or script will do *before* you run it, then compare.
- **Big idea 1:** some blocks, called hat blocks, start scripts all by themselves, and several scripts can run at the same time.
- **Big idea 2:** blocks have different shapes for different jobs. Command blocks do something, and reporter blocks hand you back a value.

Everything here is hands-on and written so your students can do it with you. Keep a micro:bit (or Boardie, the virtual board from Chapter 3) connected to MicroBlocks, and follow along.

## The Habit: Predict, Try, Compare

You already used this habit in Chapter 3 without a name for it. You guessed what the `display` block would do, clicked it and looked at the board. Now let's name the pieces, because every project in this book repeats them.

A **scientific experiment** is a test of an idea. It has a question, a guess about the answer, a test, and a result you can compare with the guess. Programming is similar. You want to try out an idea and the board is your instrument. A sensor on the micro:bit can read the temperature and you can scroll the result across the LED display. Such a script could use as few as 3 blocks and the board can run it in less than a second.

**Predicting program behavior** means saying what a block or script will do before you run it. A **prediction prompt** is the question that asks for that guess, such as "What do you think will happen when you click this block?" In this book prediction prompts appear in boxes labeled **Predict**. The **predict-try-compare cycle** is the three-step routine that goes with them:

1. **Predict.** Say or write your guess.
2. **Try.** Run the block or script and watch the board and the screen.
3. **Compare.** Was it what you expected? If not, what surprised you?

A wrong guess is the most useful result, because it shows you something you didn't know yet. Nobody gets graded on predictions, but the habit of predicting is a powerful way to learn.

| Step | What students do | What you can say |
|------|------------------|------------------|
| Predict | Say or write a guess before touching anything | "Tell your partner what you think will happen." |
| Try | Run it and watch the board and the screen | "Eyes on the board. Go." |
| Compare | Match what happened to the guess | "Was your guess right? What surprised you?" |

!!! note "Teacher note: protect the pause"
    The prediction only works if students have a few seconds to commit before anyone runs the block. Count to five silently, ask two or three students to share guesses aloud, and don't reveal the answer yourself. If students enjoy it, give them a simple log to fill in as they go:

    | I predicted | I saw | I noticed |
    |-------------|-------|-----------|
    | The face would appear on my screen only | The face appeared on the micro:bit | The block ran on the board, not on the laptop |

## Your Quick First Win

A **quick first win** is a result students can see within a couple of minutes of starting, and it matters more than it sounds. A student who has made something work in the first five minutes is far more willing to tinker for the next forty-five.

Here is the first win for this chapter. You will build a four-block program. The first block waits for a signal to begin, the second draws a face on the board, and the third and fourth blocks show a message on your screen.

Before you build it, two terms. A **script** is a stack of blocks that snap together and run from top to bottom. **Running a script** means telling MicroBlocks to carry out the blocks in it. The **say block** is a block that shows a bubble of text next to itself in the MicroBlocks window. It is a helper for the person writing the program, and it doesn't change anything on the board.

![A script made of a when started hat block, a display block that draws a smiling face and a say block holding a board type block](../../img/examples/ch04/first-win.png)

[Download this script](../../img/examples/ch04/first-win.png){ download }, then drag the file into MicroBlocks to try it. No board? Connect to **Boardie**, the virtual board in MicroBlocks.

To build it yourself:

1. From the **Control** category, drag **when started** into the scripting area.
2. From the **LED Display** library, drag a **display** block and snap it under the hat. Draw any face you like.
3. From the **Output** category, drag **say** and snap it under the display block.
4. From the **Input** category, drag **board type** into the white oval on the say block. It clicks into place.

!!! question "Predict"
    When you click this script, what will happen on your micro:bit? What will happen on your screen? Are they the same thing?

Now run it. There are two ways, and you can try both:

- Click the script, on any block in the stack.
- Click the green **start button** at the top right of the MicroBlocks window. It triggers every `when ...` hat, so each `when started` hat triggers immediately.

Was your prediction right? Your face appeared on the board, but the message appeared in the MicroBlocks window, next to the `say` block. The board did the drawing, and MicroBlocks on your computer did the talking. Both ways of running the script gave the same result, because this script begins with `when started`. You'll meet the red stop button soon.

Finished early? Create another script that scrolls the temperature across the LED display whenever you press button A. Hint: look in the **Control** category for a hat block. You can predict and test each individual block you'll need before you fit them together into a single script.

!!! mascot-tip "Say is silent"
    ![Blocksie sharing a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    The **say** block doesn't make a sound. It only shows a text bubble in the editor, and only while the board is connected. It works like a `print` statement in text-based programming languages: a way to see what your program is doing.

## Blocks Come in Three Shapes

Every block in MicroBlocks has one of three shapes, and the shape tells you its job before you read a word on it.

![A when started hat block](../../img/examples/ch04/shape-hat.png)
![A wait 500 millisecs command block](../../img/examples/ch04/shape-command.png)
![A button A reporter block, drawn as an oval](../../img/examples/ch04/shape-reporter.png)

A **hat block** starts a script. It has a round top, like a hat, and it sits at the very top of a stack. Nothing snaps on above it. You have met one already: `when started`.

A **command block** does something, such as drawing on the display, waiting, or making a sound. It has a flat top and a flat bottom, so it snaps into a stack above or below other command blocks. `display` and `wait` are command blocks.

A **reporter block** hands back a value, such as a number, a word, or true or false. It has rounded ends and it doesn't snap into a stack. Instead it plugs into an input slot on another block. A reporter answers a question: `button A` answers "is button A being pressed right now?"

An **input slot** is the space on a block where a value goes. Blocks of any of the three shapes can have one. Some slots take numbers, some take words, some take true or false, and some, like the one on `say`, take any of those. If a slot shows a number or a word, click it and type to change it. If it shows a switch, click it to toggle between true and false.

The `wait` block takes only a number. If you try typing a letter, it won't accept it. If you drop a true-or-false reporter such as `button A` into its slot, you will see an error message when the script runs. Run your scripts while the board is connected to check for errors before you unplug it.

Usually, instead of typing a fixed value, you will drop a reporter block into the slot, so the value is worked out at the moment the block runs. Only reporter blocks can be dropped into input slots. In your first win, `board type` is a reporter sitting in the input slot of `say`.

The three pictures at the start of this section show a hat, a command and a reporter, in that order. Here is the same information in one place:

| Shape | How to spot it | Its job | Example |
|-------|----------------|---------|---------|
| Hat | Round top, nothing snaps above it | Starts a script | `when started` |
| Command | Flat top and bottom, snaps into a stack | Does something | `wait 500 millisecs` |
| Reporter | Rounded ends, plugs into an input slot | Hands back a value | `button A` |

!!! mascot-thinking "Do, tell, trigger"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Think of it like this: command blocks *do*, reporter blocks *tell*, and hat blocks *trigger* the stack below them when the thing they're watching for turns true. When a program surprises you, break the script apart and run the blocks one at a time, in order. Ask which kind of block you're looking at, and predict what will happen before each click.

## Click and Compare: Which Blocks Talk Back?

You can click any block in MicroBlocks, not only a whole script, and the board runs just that block. This is called **clicking a block to test**, and it is the fastest way to find out what a block does. It also reveals a block's shape in a second way: reporters answer when you click them.

Let's use the click technique to explore.

!!! question "Predict"
    Open the **Input** category. There are about a dozen blocks. When you click each one, which do you think will show a value in a little bubble? Is there one that won't?

Click each block in the **Input** category, one at a time. Press the micro:bit's A button and click `button A` while you are pressing it. Then release the button and click it again. Did the response differ? (On Boardie you have only one mouse, so you can't hold the on-screen A button and click at the same time. The `say` and `graph` blocks later in this chapter solve that problem.)

Was your prediction right? Every block with rounded ends showed a value in a bubble. `button A` showed true while the button was pressed and false when it was released. One block, `reset timer`, did not. Look at its shape. It has a flat top and bottom, so it is a command block. It does something (it sets the timer back to zero) instead of reporting something.

Now try a second category.

!!! question "Predict"
    Open the **Output** category and click each block. Do you think any of them will show a bubble?

All blocks in **Output** are command blocks, which normally do their job and stay quiet in the editor. But there is a surprise: `say` and `graph` show their result in the MicroBlocks editor instead of on the board. Click `say` and a bubble appears with the number 123. If you drop a reporter block from the **Input** category into the `say` block and click, you'll see a bubble showing the value that was retrieved from the board. That bubble is the whole point of the block. The `say` and `graph` blocks exist for you, the programmer, to look inside a running program. They offer extremely powerful live **debugging**, which means finding and fixing mistakes. Use them whenever your prediction of what should be occurring in your script doesn't match reality.

Now you can go exploring on your own. Browse the other categories and fill in this table. For each category, which blocks are mostly reporters, which are mostly commands, and which are a mix? Tick **Hats too!** if the category also has hat blocks.

| Category | Mostly reporters | Mostly commands | A mix | Hats too! |
|----------|:----------------:|:---------------:|:-----:|:---------:|
| Output | | ✓ | | |
| Input | ✓ (one exception) | | | |
| Pins | | | | |
| Control | | | | |
| Operators | | | | |
| Variables | | | | |
| Data | | | | |

The Output and Input rows are filled in from what you just found. The rest are yours to discover.

Finished early? Open the **Basic Sensors** and **LED Display** libraries in the palette and explore their blocks. Do they contain reporters or commands? Why?

#### Diagram: Block Shape Sorter

<iframe src="../../sims/block-shape-sorter/main.html" height="498px" width="100%" scrolling="no"></iframe>

[Run the Block Shape Sorter MicroSim Fullscreen](../../sims/block-shape-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Block Shape Sorter</summary>
Type: microsim
**sim-id:** block-shape-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify each of 10 MicroBlocks blocks as a hat, command or reporter block, and predict whether clicking it shows a bubble, with 8 of 10 correct on both questions.

**Prerequisites:** command block, reporter block, hat block, input slot, clicking a block to test (all defined in the chapter sections "Blocks Come in Three Shapes" and "Click and Compare" above).

**Evidence of Mastery:** For each block, the learner commits two answers before any feedback: the block's shape and whether clicking it makes a bubble appear. Each answer is correct when it matches the table in Content. Mastery is at least 8 of 10 correct for shape and at least 8 of 10 correct for the bubble prediction. Looking at the block before answering is exploration, not evidence.

**Misconceptions:** (1) Only reporters show a bubble when clicked. The `say` block is a command that shows one. (2) A hat block does something visible when clicked. It starts its script and shows no value. (3) A block with a visible value on it, such as a number, must be a reporter.

**Instructional Rationale:** Classifying a block before seeing its result makes the learner apply the shape rule instead of recalling a definition. The bubble question adds a prediction step, so the learner confronts the `say` exception rather than overgeneralizing.

**Content:**

Ten blocks, shown in this order, each drawn with its real shape and label:

| # | Block | Correct shape | Click shows a bubble? | Why (shown as feedback) |
|---|-------|---------------|-----------------------|-------------------------|
| 1 | when started | Hat | No | A hat block starts the script below it and doesn't report a value. |
| 2 | button A | Reporter | Yes | A reporter hands back a value, here true or false. |
| 3 | display (smiley face) | Command | No | It draws on the board's LEDs and reports nothing back. |
| 4 | timer | Reporter | Yes | A reporter hands back a value, here the number of seconds on the timer. |
| 5 | reset timer | Command | No | It sets the timer to zero. Its flat top and bottom show it is a command. |
| 6 | say (123) | Command | Yes | It is a command block, but showing a bubble is its job. |
| 7 | when button A pressed | Hat | No | A hat block triggers the script below it when its event happens. |
| 8 | wait 500 millisecs | Command | No | It pauses the script and reports nothing back. |
| 9 | board type | Reporter | Yes | A reporter hands back a value, here the name of the board. |
| 10 | plot x 3 y 3 | Command | No | It turns on one LED and reports nothing back. |

**Provenance:** Block names, shapes and default values come from the MicroBlocks pilot editor's block definitions (Input, Output, Control and LED Display categories) and from this chapter's sections.

**Rules:** Each block has exactly one correct shape and one correct bubble answer, taken from the Content table. The shape answer and the bubble answer are scored separately. Mastery is shape correct count >= 8 and bubble correct count >= 8, both out of 10.

**Learner Activity:**

1. The learner sees one block and picks its shape: hat, command or reporter.
2. The learner then picks whether clicking it would show a bubble: yes or no. Both answers are locked in together.
3. The sim shows both correct answers with the "Why" sentence, and the learner moves to the next block.
4. After block 10, the learner sees the two counts and which blocks were missed.

**Feedback:** Ten blocks in the fixed order above, one attempt per block, no re-answering. After each block the sim shows whether each of the two answers was correct, with the "Why" text. After block 10 the sim shows "Shape: n of 10. Bubble: n of 10." If either count is below 8, the sim shows the missed blocks and offers a restart.

**Starting State:** The learner sees block 1 and the question "What shape is this block?"

**Chapter Anchors:** The chapter states that the Input category has one command block (`reset timer`), that `say` is a command block that shows a bubble, and that a hat block starts a script.
</details>

## Watching Values with Say and Graph

The `say` block becomes a lot more interesting when you put a reporter in it. Your first win used `board type`, which never changes. Try one that does. Drop `button A` into `say`.

![A say block with a button A reporter in its input slot](../../img/examples/ch04/say-button-a.png)

!!! question "Predict"
    If you click this block once, what will the bubble say? What do you think it will say if you hold down button A on the board while you click?

On a micro:bit, hold button A with one hand and click the block with the other. On Boardie you have only one mouse, so skip ahead to the looping version below, or snap a `when button A pressed` hat on top of the block and click the on-screen A button. Was your prediction right?

MicroBlocks draws true and false as a little switch inside the bubble. A dark red switch means `false` (button not pressed). A green switch means `true` (button pressed).

![A say block with button A, and a bubble showing a dark switch for false](../../img/chapters/ch04/say-bubble-false.png){ width="281" }
![The same say block, now with a green switch in the bubble for true](../../img/chapters/ch04/say-bubble-true.png){ width="269" }

!!! tip "Button A is on the board"
    The `button A` block checks the A button on the microcontroller board, or the on-screen A button on Boardie. The **A** key on your laptop keyboard is not the same thing, so tapping it doesn't affect button A on the board.

Notice the small triangle on the right of the `say` block. It is a **block expansion arrow**, and it means the block can take more inputs. Click it and another input slot appears. Click it again and another one does. Click the left-pointing arrow that appears to take one away.

Here is the `say` block after clicking the arrow once and dropping `button B` into the new slot. One block can now show two values at the same time.

<div class="script-figure" markdown="1">

![A say block with button A in its first input slot and button B in its second, with left and right expansion arrows at the end](../../img/examples/ch04/say-button-a-b.png)

[Download script](../../img/examples/ch04/say-button-a-b.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

Now let's watch the value change over time. A single click shows one moment. To see the value as it changes, put the `say` block inside a `forever` loop. A **forever loop** repeats the blocks inside it again and again until you stop it. Add a `wait` block inside the loop so the bubble doesn't flicker faster than you can read it.

<div class="script-figure" markdown="1">

![A forever loop containing a say block with button A in its slot, and a wait 200 millisecs block](../../img/examples/ch04/say-button-a-loop.png)

[Download script](../../img/examples/ch04/say-button-a-loop.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

Click the script. A yellow glow appears around the whole stack and stays there. That glow is **script highlighting**, and it means the script is running right now. Press and release button A a few times and watch the bubble.

This script has no hat block, so it doesn't start by itself. You started it by clicking, and **stopping a script** works the same way: click it again and the glow goes away.

The two big buttons at the top of the MicroBlocks window work on every script at once. You already used the green **start button** in your first win. The red **stop button** stops all running scripts, and every yellow glow disappears. If a glow is still there, that script is still running.

![The top of the MicroBlocks window showing a green plug icon next to the words micro:bit v2, with a green start button and a red stop button beside it](../../img/chapters/ch03/connected-icon.png){ width="330" }

!!! note "Teacher note: stopping a noisy room"
    Once students explore music and sound, the red stop button is the quickest way to bring a room back to quiet. Unplugging the board works too. Agree on a signal before the fun starts, such as "when I say freeze, everyone presses stop."

The `graph` block shows a value as a picture over time. When you are creating or debugging your scripts, the ability to graph an input (any reporter block) as your code runs is extremely valuable. The graph block needs a place to draw, so before you run it, open the "Data Graph" window by clicking the small pulse icon ![A yellow circle with a small pulse line, the data graph icon](../../img/chapters/ch04/data-graph-icon.png){ width="28" } at the top of the editor. Right-click on the data graph window to see display format options. You can also resize it.

<div class="script-figure" markdown="1">

![A forever loop containing a graph block with button A in its slot, and a wait 100 millisecs block](../../img/examples/ch04/graph-button-a-loop.png)

[Download script](../../img/examples/ch04/graph-button-a-loop.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

!!! question "Predict"
    The graph can only draw numbers. When button A is not pressed the value is `false`, and when it is pressed the value is `true`. What do you think the line will look like when you press and release the button a few times?

Open the data graph window, click the script and press and release button A. The graph plots `false` as 0 and `true` as 100, so you see a line that jumps up when you press and drops down when you let go. Was your prediction right?

![The Data Graph window showing a red line that jumps between 0 and 100 as button A is pressed and released](../../img/chapters/ch04/graph-window.png){ width="430" }

!!! mascot-warning "Where is the data I'm trying to see?"
    ![Blocksie pointing out a common mistake](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    If the graph is empty, check that the data graph window is open (its icon turns yellow) and that the script with your graph block is running (it glows yellow, so click it if not). If your values are large, they may be off the top of the chart, so click the minus magnifier icon a few times to zoom out.

## Hats Start Scripts by Themselves

So far you have started scripts by clicking them, and that works as long as the board is connected to MicroBlocks. Think back to Chapter 3: when you click a block, your laptop passes a note to the micro:bit, and the micro:bit does the work. What if the laptop isn't there to pass the note?

!!! question "Predict"
    You build a `forever` loop that blinks an LED, but you don't put a hat block on top of it. With the board connected, you click the script. What do you expect to see? Now you unplug the board and power it from a battery. Will the LED blink?

While the board is connected, the script glows and the LED blinks. Click it again and it stops. Once the board is on its own, nothing triggers that script to run, because nothing is there to click it. A script with no hat block has no trigger of its own.

That trigger has a name. An **event** is something that happens, such as the board starting up, or someone pressing a button, or the board receiving a message. A hat block names the event a script is waiting for, and the blocks under it run when that event happens. So a hat block does exactly one job: when the thing it is watching for occurs or "turns true", it triggers the script below it.

There are four hat blocks in the **Control** category:

- **when started** runs its script when you click the green start button or when the board powers up.
- **when button A pressed** runs its script each time you press button A. You can change A to B or to A+B with the drop-down menu on the block. It works on any board that has A and/or B buttons.
- **when** (with a true/false slot) runs its script whenever the value in its slot is true. You can flip the slot's switch to true by hand, or drop in a reporter such as `button A`. The board keeps checking the slot over and over, so blocks under a `when true` hat run the same as if they were placed inside a `forever` block under a `when started` hat.
- **when go! received** runs its script when the board receives a broadcast message named `go!`. A **broadcast** is a message that one script sends to every other script, using the `broadcast` block. You can choose any name for the message, not only `go!`.

The picture below has five small scripts that use all four hats. The `when button B pressed` script has no display block at all. It only sends the `go!` message.

<div class="script-figure" markdown="1">

![Five scripts. When started says "started" and displays a happy face. When a green switch is true, it says "blink", plots an LED at x 3 y 3, waits 500 millisecs, unplots it and waits 500 millisecs. When button A is pressed, it says "A pressed" and displays the character A. When go! is received, it says "go!" and scrolls the text GO!. When button B is pressed, it broadcasts go!.](../../img/examples/ch04/explore-hat-blocks.png)

[Download scripts](../../img/examples/ch04/explore-hat-blocks.png){ download } and drag the file into MicroBlocks to run them.
{ .script-hint }

</div>

!!! question "Predict"
    You click the start button. Which scripts will run? What will happen when you press button A? Then B?

Try it. Was your prediction right? Here is what you should have seen:

| Script | What starts it | What you see | Yellow glow |
|--------|----------------|--------------|-------------|
| `when started` | The start button | A smile on the display | Only for a moment |
| `when` (green switch) | The switch being true | The nose of the face blinks | All the time |
| `when button A pressed` | Pressing button A | The display shows the letter A | Only for a moment |
| `when button B pressed` | Pressing button B | Sends the `go!` message | Only for a moment |
| `when go! received` | The `go!` message | **GO!** scrolls across the display | Only for a moment |

Notice that pressing button A or B doesn't stop the blinking. Each hat starts its own script, so they all run side by side. This is also why pressing button B scrolls "GO!" even though the B script never touches the display: it sends a message, and the `go!` hat starts a different script.

The glow tells you which kind of script you are looking at. A script that is triggered by an event glows only while it is running, and these scripts are so short that the glow ends almost at once. Want to see it last longer? Add a `wait 5000 millisecs` block at the end of the `when button A pressed` script and press button A. The script now glows for five seconds. The blinking script is different. A script that watches a condition glows all the time, because watching is its job. Flip its switch to red (`false`) and the blinking stops, but the glow stays, because the `when` hat is still checking.

The red stop button stops every running script and every glow disappears. But a hat can start its script again. Press button A and the A script glows once more.

These scripts also work with the board unplugged from the laptop, because the hat blocks let the board start them by itself when their events happen.

!!! tip "Finished early? Try this"
    Change the scripts any way you like and try again. Or build a second version of the button script by dropping the `button A` reporter into a `when` hat. Put it next to `when button A pressed`. Predict first: which one glows before you press anything?

## Two Scripts at Once

You have already seen scripts run side by side: in the last experiment the LED kept blinking while you pressed A and B. Now let's make that the whole point. Each hat block starts its own script, and MicroBlocks can run many scripts at the same time. You can think of it like having two kitchen timers: each one counts down on its own, and neither waits for the other.

Let's use that to blink two LEDs at different speeds at the same time. One blinks every half second, and the other blinks every third of a second.

<div class="script-figure" markdown="1">

![Two scripts. Each starts with when started and has a forever loop that plots an LED, waits, unplots it and waits again. The first script uses x 1 y 1 and waits 500 millisecs. The second uses x 5 y 5 and waits 333 millisecs.](../../img/examples/ch04/two-blinkers.png)

[Download scripts](../../img/examples/ch04/two-blinkers.png){ download } and drag the file into MicroBlocks to run them.
{ .script-hint }

</div>

In each script, `plot` turns an LED on, `wait` holds it lit, `unplot` turns it off and the second `wait` keeps it off. The forever loop repeats that for as long as the script runs. Notice that the two scripts are almost the same. You don't have to build the second one from scratch. Right-click the top block of the first script (on Mac, two-finger click or hold Control and click), and choose **duplicate all**. That copies the block you clicked and every block below it. Drop the copy somewhere else, then change the plot/unplot to some other pixel and the wait time to some other value. Run again to see the result.

![The right-click menu on the top block of a script, with duplicate at the top and duplicate all highlighted just below it](../../img/chapters/ch04/duplicate-menu.png){ width="331" }

!!! mascot-tip "Duplicate or duplicate all?"
    ![Blocksie sharing a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    The right-click menu has two choices at the top. **duplicate** copies only the block you clicked. **duplicate all** copies that block and everything below it, so choose it on a hat block to copy the whole script.

!!! question "Predict"
    Both scripts start together when you click the start button. The first LED blinks once a second, and the second blinks a little faster. After that first blink, will the two LEDs ever turn on again at the same moment?

Click the green start button. Both scripts glow, and both LEDs blink. Watch for a while. The LEDs start together, but quickly drift apart, and they don't seem to line up again. (They would match up only about every five and a half minutes.) Was your prediction right? Two scripts, each with its own timing, run independently, without waiting for each other.

![Two scripts glowing yellow while their LEDs blink on Boardie](../../img/chapters/ch04/running-glow.png)

!!! note "If you have seen Arduino"
    Some other software platforms for boards, such as Arduino, give you one section for code that runs once (`setup {}`) and a second section for code that repeats (`loop {}`). Blinking two LEDs at rates that are not multiples of each other is awkward there, because you have to do the timing math for both LEDs yourself inside a single loop. In MicroBlocks each hat block starts its own independent script, so the two blinkers don't need to know about each other.

How many scripts can you run? MicroBlocks can run up to 10 scripts at the same time, which is more than enough for anything in this book.

!!! tip "Finished early? Try this"
    Can you push past the limit? [Download this program](../../img/examples/ch04/eleven-blinkers.png){ download } with 11 blinking LEDs, drag it into MicroBlocks (or Boardie), and click the start button. Predict first: will all 11 scripts run? Which one do you think won't? Look at the glow around each hat block and at the LEDs to find out.

## What You Can Do Now

You've built scripts, run them, watched them, stopped them and predicted what each would do. Here is the chapter in one picture:

| You want to | Use | Remember |
|-------------|-----|----------|
| Do something on the board | A command block | It has a flat top and bottom |
| Get a value | A reporter block, plugged into an input slot | It has rounded ends |
| Start a script by itself | A hat block | It triggers the stack below it when its event happens |
| Test one block | Click it | Reporters show a bubble |
| See a changing value | `say` or `graph` with a reporter inside | They help you, but do nothing on the board |
| Stop everything | The red stop button | Or click a running script to stop only that one |

!!! mascot-celebration "You ran a real experiment"
    ![Blocksie celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You guessed first, tried it, compared, and then made two scripts run at once, which is something many professional programmers find tricky. In the next chapter we'll make the LED display do a lot more than blink.

Before moving on, make sure you can:

- Say whether a block is a command, a reporter or a hat from its shape alone
- Click a block to test it, and read the bubble when it reports a value
- Build a script under a hat block and run it with the start button
- Run two scripts at the same time, and stop them
- Make a prediction before trying something new, then compare the result with it
