---
title: "Digital Messaging and Animation"
description: "Show letters and scrolling messages on the LED display, time animations with waits, and use repeat and forever loops to build a digital message board and a heartbeat."
generated_by: claude skill chapter-content-generator
updated_manually_by: Kathy Giori
date: "2026-12-29 19:23:03"
version: 1.11
---

# Digital Messaging and Animation

## Summary

Displays characters and scrolling text, uses waits to time animations, and replaces repeated blocks with repeat and forever loops in the Digital Message Board and Heartbeat projects. It introduces sequencing and loops through playful display projects. After this chapter, students can time animations and explain why a loop is better than copying blocks.

## Concepts Covered

This chapter covers the following 19 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Character | 33 |
| Text String | 22 |
| Display Character | 2 |
| Scroll Text | 3 |
| Scrolling Speed | 1 |
| Number | 249 |
| Millisecond | 14 |
| Sequence | 45 |
| Wait Milliseconds | 8 |
| Animation | 7 |
| Frame Delay | 5 |
| Loop | 33 |
| Repeat Loop | 16 |
| Forever Loop | 10 |
| When Started Hat | 3 |
| Start Button | 1 |
| Code Duplication | 3 |
| Digital Message Board Project | 1 |
| Heartbeat Project | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Physical Computing and MicroBlocks](../01-physical-computing-microblocks/index.md)
- [Chapter 4: Blocks, Scripts and Predictions](../04-blocks-scripts-predictions/index.md)
- [Chapter 5: Make a Robot Show Emotions](../05-lighting-up-display/index.md)

---

!!! mascot-welcome "Give your robot a voice and a heartbeat"
    ![Blocksie waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Your robot can show a face. In this chapter it learns to spell words, scroll messages and beat like a heart. What do you think will happen when we teach it to keep time?

In Chapter 5 you made faces. This chapter makes the display more lively with scrolling text and animations. Here is the plan:

- **Show letters:** the display can draw one letter at a time, and it can scroll whole words.
- **Keep time:** you tell the board how long to wait, in tiny slices of a second.
- **Make pictures move:** a few pictures shown one after another look like animation.
- **Loop:** you repeat blocks without copying them again and again.
- **Build two projects:** a digital message board and a heartbeat for your robot.

Keep a micro:bit (or Boardie) connected to MicroBlocks, and follow along. Boardie runs every script in this chapter.

## One Letter at a Time

A **character** is a single letter, digit or symbol, such as `B`, `7` or `?`. A **text string** is a row of characters, such as `HEY` or `BLOCKSIE`. Programmers call it a string because the characters are strung together like beads on a thread.

The display has only 25 LEDs, so it can show one character at a time. The **display character** block, from the LED Display library, draws one character. Type the character into the block's slot and click the block.

Here are three small scripts. The first draws a smiley, the second shows a letter and the third clears the display, which you met in Chapter 5.

!!! question "Predict"
    Look at the three scripts below. What will the board show when you press button B? What will it show when you press A+B?

<div class="script-figure" markdown="1">

![Three scripts. When button A is pressed, a display block with red squares draws a smiley face. When button B is pressed, display character B. When buttons A+B are pressed, clear display.](../../img/examples/ch06/buttons-display-character.png)

[Download the three scripts](../../img/examples/ch06/buttons-display-character.png){ download } and drag the file into MicroBlocks to run them.
{ .script-hint }

</div>

Press each button and compare the board with your guess. Button B draws a letter `B` and button A+B wipes the display clean. Each new picture replaces the one before it, just as the faces did in Chapter 5.

!!! mascot-warning "One character only"
    ![Blocksie warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    If you type `HELLO` into a `display character` block, the board shows only the `H`, because the block draws just the first character it is given. To show a whole word, use one block per letter (next section) or the `scroll text` block (the section after that).

You already know two ways to start a script. Click on it or press the green **start button** at the top right of the MicroBlocks window. Pressing start immediately runs every `when started` hat block and activates all other hat blocks. Use the **when started hat** for all scripts that should run when the board gets power (the moment the robot wakes up).

## Putting Things in Order

A **sequence** is a set of steps that happen one after another, in order. Every script you have built is a sequence: MicroBlocks runs the blocks from the top to the bottom, one at a time. If you swapped the first two blocks of a script, the steps would happen in the other order, and the result would change.

Let's use a sequence to spell a word. The script below puts one `display character` block for each letter of `HEY` under a `when started` hat.

!!! question "Predict"
    This script has no waiting in it. When you click the start button, what will you see on the display?

<div class="script-figure" markdown="1">

![When started, display character H, display character E, display character Y.](../../img/examples/ch06/hey-no-waits.png)

[Download script](../../img/examples/ch06/hey-no-waits.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

Click the start button and look closely. You see only a `Y`. The board did draw an `H` and then an `E`, but each was replaced so fast that your eyes could not catch it.

!!! mascot-thinking "The board is faster than your eyes"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A micro:bit does exactly what the blocks say, as fast as it can. If you want people to see something, you have to tell the board to hold still. Slowing down is something you add on purpose.

To hold a letter still, add a wait. The **wait milliseconds** block, which reads `wait _ millisecs` and sits in the **Control** category, pauses the script for the number of **milliseconds** you type. A millisecond is one thousandth of a second, so 1000 milliseconds make one second. People write it as *ms*. The table shows how a few common waits feel.

| Wait | In seconds | How it feels |
|------|------------|--------------|
| 100 ms | 0.1 s | A quick flash |
| 250 ms | 0.25 s | A quarter of a second |
| 500 ms | 0.5 s | Half a second, a good time to read a letter |
| 1000 ms | 1 s | One second |
| 2000 ms | 2 s | A long pause |

Computers are fast, so we measure their waits in milliseconds. A wait of one whole second is a very long time to a micro:bit. Here is `HEY` again, with half a second after each letter.

<div class="script-figure" markdown="1">

![When started, display character H, wait 500 millisecs, display character E, wait 500 millisecs, display character Y, wait 500 millisecs.](../../img/examples/ch06/hey.png)

[Download script](../../img/examples/ch06/hey.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

Run it. Now each letter stays long enough to read, and the `Y` stays on the display when the script ends because nothing clears it.

The `500` in each wait block is a **number**: a value you can count with, measure with and do math with. Numbers are how you give the board exact instructions. Because you type them, you can change one and run the script again to see what happens. The numbers also let you predict the timing before you run anything. Here is a worked example for the `HEY` script. Add up the waits: 500 + 500 + 500 = 1500 ms, which is 1.5 seconds. This table shows what is on the display during that time.

| Time since you clicked start | What the display shows |
|------------------------------|------------------------|
| 0 ms | `H` appears |
| 500 ms | `E` replaces it |
| 1000 ms | `Y` replaces it |
| 1500 ms | The script ends, and `Y` stays |

!!! question "Predict"
    Change all three waits from 500 to 250. How long will the whole message take now? Will it feel twice as fast?

Try it. Three waits of 250 ms add up to 750 ms, exactly half of 1500 ms, so the message displays twice as fast. When you know what each number means, you can plan a script on paper and then check it on the board.

## Scrolling Text

Spelling one letter at a time works for a short word like HEY, with only three letters. For a whole name, a message or a countdown, it's easier to read if the words slide across the display. The **scroll text** block, also in the LED Display library, slides a text string or numbers across the display from right to left. Type your text or drop a reporter block into the block's slot, and it takes care of every character and every wait to make it readable.

The picture below holds one script. When you press button A, the `scroll text` block slides its default message, `HELLO ROSA!`, across the display. You can type your own text over it, such as your name.

!!! question "Predict"
    How many seconds do you think `HELLO ROSA!` will take to scroll all the way across the display? Make a guess, and then press button A and time it with a clock.

<div class="script-figure" markdown="1">

![When button A is pressed, scroll text HELLO ROSA!.](../../img/examples/ch06/scroll-hello.png)

[Download script](../../img/examples/ch06/scroll-hello.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

Was your guess close? The `scroll text` block keeps the script waiting until its text has finished crossing the display, so the next block starts only when the last one is done. That is a sequence again, and you will use it in the message board project to count down one number after another.

**Scrolling speed** is how fast the text moves. You control it with a number. Click the small arrow at the end of the `scroll text` block, and a `pausing _ ms` input appears. It is the wait, in milliseconds, between one step of the scroll and the next, where each step moves the text one column to the left. If you leave it out, MicroBlocks uses 100 ms. A smaller number means faster scrolling.

You can predict how long a message takes. The text needs six steps for each letter, plus six more steps to leave the display. `HELLO ROSA!` has 11 characters, because the space and the `!` count too, so 6 × 11 + 6 = 72 steps. At 100 ms per step that is 72 × 100 = 7200 ms, about 7.2 seconds. With `pausing 50` it takes half as long, about 3.6 seconds.

Is a long message taking too long? Or do you want the board to stop scrolling so it can start doing something else? The **stop scrolling** block, in the same library, ends a scroll early and clears the display.

## Making Pictures Move

An **animation** is a series of pictures shown one after another, quickly enough that they seem to move. Each picture is called a **frame**. You have been making animations already: the letters of `HEY` are three frames. The **frame delay** is how long each frame stays on the display before the next one replaces it. In MicroBlocks, the frame delay is a `wait` block.

The next picture holds four scripts. The `HEY` script is the one you just built. Button A flips between a sad face and a happy face, with a frame delay of 500 ms. Button B draws a pulse that grows from a dot to a small square to a big square, with a frame delay of just 100 ms, and it uses a `repeat 10` block that the next section explains. For now, read `repeat 10` as "do all of this ten times". Buttons A+B clear the display.

!!! question "Predict"
    Which will look like a smooth ripple, button A or button B? Which number makes the difference?

<div class="script-figure" markdown="1">

![Four scripts. When started: display character H, E and Y, each followed by wait 500 millisecs. When button A is pressed: a display block with a sad face, wait 500 millisecs, a display block with a happy face, wait 500 millisecs. When buttons A+B are pressed: clear display. When button B is pressed: repeat 10 times a display block with one dot in the middle, wait 100 millisecs, a small square, wait 100 millisecs, a big square, wait 100 millisecs.](../../img/examples/ch06/led-animations.png)

[Download the scripts](../../img/examples/ch06/led-animations.png){ download } and drag the file into MicroBlocks to run them.
{ .script-hint }

</div>

Try pressing A and B to compare the animation rate. Button A: With 500 ms between frames, the two faces flip slowly, like someone changing their mind. Button B: With 100 ms the three frames blend into a pulse. Both scripts use only `display` blocks and waits, so the frame delay is the biggest difference between a slow flip and a quick pulse.

!!! mascot-tip "Changing many wait blocks is cumbersome"
    ![Blocksie sharing a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When you tune an animation that has a lot of frames, it takes time to update each value. That's where the magic of **variables** comes in handy, but we haven't introduced that concept yet. Animation scripts will be a lot easier to update and test once you've learned to use variables.

Now let's build something your robot will use: a heartbeat. One beat is three frames: a small heart, a big heart and a blank display. The `display image` block has both hearts on its menu, called `small heart` and `heart`. Use these waits: 250 ms after the small heart, 250 ms after the big heart, and 300 ms after the blank display. Build it under a `when button A pressed` hat so you can run one beat each time you press A.

One beat takes 250 + 250 + 300 = 800 ms. A heart's speed is measured in **beats per minute**: how many beats fit in one minute. A minute has 60,000 ms, so beats per minute is 60,000 divided by the milliseconds in one beat. For this heartbeat, 60,000 ÷ 800 = 75 beats per minute, about the rate of a calm person at rest. Changing any of the three waits changes the rate.

| Heartbeat | Waits (small heart, big heart, blank) | Time for one beat | Beats per minute |
|-----------|---------------------------------------|-------------------|------------------|
| Resting | 250, 250, 300 | 800 ms | 75 |
| Jogging | 100, 100, 300 | 500 ms | 120 |
| Sleeping | 300, 300, 600 | 1200 ms | 50 |

Before you test those numbers, try the explorer below. First guess the rate for the heart that is already there, then move the three sliders and watch the rate change. Then try the three challenges, where it gives you a target rate and you choose the waits.

<iframe src="../../sims/heartbeat-frame-delay/main.html" height="510px" width="100%" scrolling="no"></iframe>

[Run the Heartbeat Frame-Delay Explorer MicroSim Fullscreen](../../sims/heartbeat-frame-delay/main.html){ .md-button .md-button--primary }

#### Diagram: Heartbeat Frame-Delay Explorer

<details markdown="1">
<summary>Heartbeat Frame-Delay Explorer</summary>
Type: microsim
**sim-id:** heartbeat-frame-delay<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>
**Learning Objective:** The learner will use the relationship between three wait times and beats per minute to set the waits of a heartbeat animation so that it beats at a target rate, within 5 beats per minute.

**Prerequisites:** animation, frame, frame delay, wait, millisecond, number, beats per minute (all defined in the sections "Putting Things in Order" and "Making Pictures Move" above this block).

**Evidence of Mastery:** In each of three challenges the learner sets the three waits and presses Check. A challenge is solved when the beat rate computed from the learner's waits is within 5 beats per minute of the target (the Rules give the comparison). Mastery is 3 of 3 challenges solved, each within 3 attempts. Typing a guess, moving the sliders and watching the animation are exploration, not evidence.

**Misconceptions:** (1) Only the blank pause changes the speed, and the heart waits do not matter. (2) A bigger number makes the heart beat faster. (3) Doubling one wait doubles the beat rate.

**Instructional Rationale:** Apply-level use of a relationship needs practice that the learner can check. The learner first commits a guess about a known animation, which exposes the relationship. Free exploration then shows how each wait changes the rate, and the three challenges ask the learner to apply that relationship in reverse, from a target rate to the waits.

**Content:**

The animation is a heartbeat made of three frames shown in this order, then repeated without stopping:

| Frame | Picture on the 5x5 grid (X = LED on, . = LED off) | Held for |
|-------|---------------------------------------------------|----------|
| 1. Small heart | `.....` / `.X.X.` / `.XXX.` / `..X..` / `.....` | Wait 1 |
| 2. Big heart | `.X.X.` / `XXXXX` / `XXXXX` / `.XXX.` / `..X..` | Wait 2 |
| 3. Blank | `.....` / `.....` / `.....` / `.....` / `.....` | Wait 3 (the rest) |

The learner can change three quantities:

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Wait 1: small heart | 50 | 1000 | 50 | 250 | ms |
| Wait 2: big heart | 50 | 1000 | 50 | 250 | ms |
| Wait 3: blank rest | 50 | 1000 | 50 | 300 | ms |

The sim shows two readouts: the time for one beat in ms, and the beats per minute rounded to the nearest whole number. A beats-per-minute readout is hidden until the learner types a guess and presses Reveal.

The three challenges, in this order:

| # | Target rate | One correct answer (wait 1, wait 2, wait 3) | Hint shown after a wrong attempt |
|---|---|---|---|
| 1 | 60 beats per minute | 250, 250, 500 | One beat must take 60,000 ÷ 60 = 1000 ms. Add the three waits to see your total. |
| 2 | 100 beats per minute | 200, 200, 200 | One beat must take 60,000 ÷ 100 = 600 ms. |
| 3 | 150 beats per minute | 100, 100, 200 | One beat must take 60,000 ÷ 150 = 400 ms. |

**Provenance:** The small heart and big heart patterns are the `small heart` (145728) and `heart` (4685802) pictures in the MicroBlocks LED Display library, written out above as 5x5 grids. The default waits 250, 250 and 300 come from the chapter's heartbeat script. All other numbers are computed from the Rules.

**Rules:** Time for one beat in ms = wait 1 + wait 2 + wait 3. Beats per minute = 60,000 ÷ time for one beat. The readout rounds to the nearest whole number. The smallest total is 150 ms (400 beats per minute) and the largest is 3000 ms (20 beats per minute), so no division by zero is possible. A challenge attempt is correct when the absolute difference between the unrounded beats per minute and the target rate is less than or equal to 5. A change to any slider restarts the animation with the new waits at once.

**Learner Activity:**

1. The learner sees the heart beating at the default waits and types a guess for how many times it beats in one minute.
2. The learner presses Reveal. The sim shows the time for one beat (800 ms), the rate (75 beats per minute), and the working "60,000 ÷ 800 = 75". The learner should notice how close the guess was.
3. The learner moves the three sliders freely. The animation and both readouts update after every change. The learner should notice that lengthening any one wait lowers the rate.
4. The learner starts challenge 1 and sets the three waits, then presses Check. The sim answers using the Feedback rules. The learner then moves on to challenge 2 and challenge 3 in the same way.
5. After the third challenge the learner sees how many of the 3 challenges were solved.

**Feedback:** The guess in step 1 is never marked wrong: the Reveal message is "The heart beats {rate} times a minute. Your guess was {guess}." Each challenge allows 3 attempts. When an attempt is correct, the message is "Correct: {rate} beats per minute, within 5 of the target {target}." When it is wrong, the message states the learner's rate and whether it is faster or slower than the target, then gives the challenge's hint from Content, followed by "Making any wait longer slows the beat." After the third wrong attempt the sim shows the challenge's correct answer from Content, moves the sliders to it, and counts the challenge as missed. The final result line reads "Challenges solved: {n} of 3."

**Starting State:** The heart beats at 250, 250 and 300 ms. The beats-per-minute readout is hidden. The prompt reads "How many times will this heart beat in one minute?" with an empty guess box.

**Chapter Anchors:** The default waits are 250, 250 and 300 ms, one beat takes 800 ms, and the rate is 75 beats per minute. Beats per minute is 60,000 divided by the milliseconds in one beat. The table rows Resting (250, 250, 300; 800 ms; 75), Jogging (100, 100, 300; 500 ms; 120) and Sleeping (300, 300, 600; 1200 ms; 50). The sim has three challenges with targets of 60, 100 and 150 beats per minute.
</details>

!!! question "Predict"
    Use the Jogging numbers (100, 100 and 300 ms) in your own heartbeat script. Do you expect it to beat faster or slower than the resting one? About how many beats per minute?

Change your three waits and run one beat. Run it a few times by pressing A and compare it with your prediction. Was your guess right? If it surprised you, check the total: 100 + 100 + 300 = 500 ms, so 60,000 ÷ 500 = 120 beats per minute. A shorter total means a faster heart.

## Loops: Define Once and Repeat

One beat is nice, but a heart beats over and over. To make ten beats, you could copy the six heartbeat blocks ten times. That is **code duplication**: the same blocks copied again and again. It works, but it makes a long script of 60 blocks that is hard to read. It is also hard to change. To speed up the heart, you would have to edit 20 waits of 250 ms by hand, and a single missed number would make one beat different.

!!! mascot-encourage "Loops feel strange at first"
    ![Blocksie encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Loops are one of the biggest ideas in programming, and it is normal if the first one feels odd. You already used a `forever` loop in Chapter 4, so you know more than you think. For display animations, build each loop with at least one `wait` inside it and watch it run. Continue to build the script inside the loop and test as you go.

A **loop** is a set of blocks that the board runs over and over. A loop lets you write it once and repeat it. The `forever` and `repeat` loops introduced in this chapter are in the **Control** category. The Control category holds all blocks that can loop.

Unlike a `forever` loop that never stops, a **repeat loop** runs the blocks inside it a number of times and then moves on. You type the number into the block. You have already seen one example: the pulse animation on button B in the previous picture had one `repeat 10` block with three frames (6 blocks) inside it. Without the repeat loop the script would have required 60 blocks. 

The following heartbeat example also leverages the `repeat` loop.

!!! question "Predict"
    After you press A, how many beats will you see? How much time will the heart beat before it stops?

<div class="script-figure" markdown="1">

![When button A is pressed, repeat 10 times: display a small heart, wait 250 millisecs, display a big heart, wait 250 millisecs, clear display, wait 300 millisecs.](../../img/examples/ch06/heartbeat-repeat.png)

[Download script](../../img/examples/ch06/heartbeat-repeat.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

Press A and count. You see ten beats, and each lasts 800 ms, so the heart beats for 10 × 800 = 8000 ms, which is 8 seconds. Then the script ends. To make the heart speed up, change the two 250s once, and every beat changes.

A **forever loop** never stops by itself. It repeats its blocks until you click the red stop button or take the power away. Put the heartbeat inside a `forever` loop under a `when started` hat, and the heart begins beating when the board gets power.

<div class="script-figure" markdown="1">

![When started, forever: display a small heart, wait 250 millisecs, display a big heart, wait 250 millisecs, clear display, wait 300 millisecs.](../../img/examples/ch06/heartbeat-forever.png)

[Download script](../../img/examples/ch06/heartbeat-forever.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

!!! question "Predict"
    You click the start button on this script. What will stop the heart? What would you do on a robot running from batteries?

The heart beats until you click the red stop button. A robot running from a battery pack is not connected to MicroBlocks, so its heart beats until you unplug the battery. That is exactly what a heart should do. Here is how to choose between the two loops.

| | Repeat loop | Forever loop |
|---|-------------|--------------|
| How many times? | The number you type | Until you stop it or the power goes off |
| Stops by itself? | Yes | No |
| Good for | Animating for a finite time, such as 10 jumping jacks | Something that should always happen, such as a heartbeat |

!!! mascot-thinking "Count or keep going"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Ask one question: do I know how many times? If yes, use `repeat` with that number. If the answer is "as long as the robot is on", use `forever`.

## Project: A Digital Message Board

The **digital message board project** turns your micro:bit into a sign that shows the messages you choose. A button decides which message scrolls. Use the three buttons, and plan before you build. You can copy this table onto paper:

| Press | My message | How long should it take? |
|-------|------------|--------------------------|
| Button A | | |
| Button B | | |
| Buttons A+B | | |

Here are some ideas. Button A can scroll your name, so the micro:bit becomes a name badge. Button B can count down `3`, `2`, `1`, `GO!` to start a game. Buttons A+B can scroll something for the whole class, such as `QUIET PLEASE`. The picture below has one script for each of those ideas. It is a starting point: download it, change the text, and add your own scripts.

<div class="script-figure" markdown="1">

![Three scripts. When button A is pressed, scroll text BLOCKSIE. When button B is pressed, scroll text 3, scroll text 2, scroll text 1, then scroll text GO!. When buttons A+B are pressed, scroll text QUIET PLEASE.](../../img/examples/ch06/message-board.png)

[Download the three scripts](../../img/examples/ch06/message-board.png){ download } and drag the file into MicroBlocks to run them.
{ .script-hint }

</div>

To build each message, repeat these steps for each button choice in your plan:

1. From the **Control** category, drag a **when button pressed** hat into the scripting area, and choose **A**, **B** or **A+B**.
2. From the **LED Display** library, drag a **scroll text** block under the hat and type your message.
3. If the message crosses too slowly or too quickly, click the arrow on the block and type a different `pausing` number.

!!! question "Predict"
    Before you press a button, work out how long your message will take: six steps for each letter plus six, times the pausing number. How many seconds do you get for your name?

Press the buttons and time each message. Was your math close? If a message is too slow for the classroom, lower the pausing number.

Finished early? Make the countdown take exactly 3 seconds. Start from the countdown on button B in the picture above, and try to build your own version first. Here is how to start. A one-digit number such as `3` needs 12 steps to cross the display, so the three numbers need 36 steps in all. Use `reset timer` before the countdown and a `say` block with `timer` after it, which shows how many milliseconds have passed. Adjust the `pausing` numbers until the bubble says a number close to 3000. (You'll meet the `timer` block properly in Chapter 16. For now, think of it as a stopwatch.)

??? tip "One answer: try your own first"
    ![When button B is pressed, a comment says Bonus version to strive for exactly 3 seconds, then reset timer, scroll text 3 pausing 83 ms, scroll text 2 pausing 83 ms, scroll text 1 pausing 84 ms, say timer and scroll text GO!.](../../img/examples/ch06/countdown-3-seconds.png)

    [Download script](../../img/examples/ch06/countdown-3-seconds.png){ download } and drag the file into MicroBlocks to run it.

!!! note "Teacher note: where message boards go next"
    Students often add their own ideas: a door sign that says `KNOCK`, a countdown that starts a game, or a message for the next class. Chapters 7 and 8 add tilt and random choices, which lead to a Magic 8-Ball that scrolls a random answer. In [Chapter 14](../14-lists-messages-radio/index.md), a message from one micro:bit can appear on a second micro:bit attached to a larger LED display that the whole class can see.

## Project: A Heartbeat for Your Robot

The **heartbeat project** gives your robot from Chapter 5 a heart. It should start beating the moment the robot wakes up and keep going while the batteries last. You already have everything you need: the frames, the waits and a loop. This project is about choosing the speed, so use the numbers you worked out earlier.

First decide your robot's personality and what its heart rate should be. Is it calm, excited or sleepy? Use the explorer from the earlier section and the beats-per-minute table to choose your three waits. Write them down:

| My robot is | Waits (small heart, big heart, blank) | One beat takes | Beats per minute |
|-------------|----------------------------------------|----------------|------------------|
| | | | |

Then build it:

1. Drag a `when started` hat and put a `forever` loop under it.
2. Inside the loop, build the three frames from "Making Pictures Move", each followed by a wait. Type your own waits.
3. Click the start button and watch the heart beat.

!!! question "Predict"
    At your beats per minute, how many beats should you see in 15 seconds? Hint: 15 seconds is one quarter of a minute.

Count the beats for 15 seconds, using a clock or a timer on a phone. Was your count close to your prediction? If your robot's heart is at 75 beats per minute, you should count about 19 beats. If your count is off by a lot, add up the three waits again. When it matches, run the robot from a battery pack, as you did in Chapter 5, and the heart will keep beating until you unplug it.

Finished early? Open the example called **heartbeat**. From the **File** menu choose **Open**, and then pick `heartbeat` in the top-level folder. This version beats only while you hold button A, and it stops when you let go. It uses two blocks from later chapters, `repeat until` and `not`, but you can already read the numbers. Can you make it beat like a sleeping heart? You can also [download the script](../../img/examples/ch06/heartbeat.png){ download } and drag it into MicroBlocks.

![When button A is pressed, repeat until not button A: display a small heart, wait 250 millisecs, display a big heart, wait 250 millisecs, clear display, wait 300 millisecs.](../../img/examples/ch06/heartbeat.png)

## What You Can Do Now

You made your robot talk and gave it a heart. Here is the chapter in one picture:

| You want to | Use | Remember |
|-------------|-----|----------|
| Show one letter or digit | `display character` | It draws only the first character |
| Show a whole word or number | `scroll text` | It waits until the text has finished |
| Change how fast text scrolls | The `pausing _ ms` input | Steps = 6 × letters + 6; smaller is faster |
| Hold a picture on the display | `wait _ millisecs` | 1000 ms = 1 second |
| Start something when the robot wakes up | `when started` | Runs at the start button or at power-up |
| Make an animation | Frames, with a wait after each | The wait is the frame delay |
| Do the same thing a set number of times | `repeat` | The number tells how many |
| Do the same thing until you stop it | `forever` | Use the red stop button or remove the power |
| Work out beats per minute | 60,000 ÷ ms per beat | Add all the waits in one beat |

!!! mascot-celebration "Your robot has a voice and a heart"
    ![Blocksie celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You spelled words with characters, timed them with milliseconds, scrolled a message, animated a heartbeat and replaced copied blocks with `repeat` and `forever` loops. In the next chapter your robot starts to feel the world, when it senses tilt.

Before moving on, make sure you can:

- Say what a character and a text string are, and show each on the display
- Use `wait` to hold a picture, and say how long 500 ms is
- Predict how long a message takes to scroll, and change its speed with `pausing`
- Explain frame delay and work out beats per minute from the waits
- Say when to use a `repeat` loop and when to use a `forever` loop
- Build a digital message board and a heartbeat for your robot
