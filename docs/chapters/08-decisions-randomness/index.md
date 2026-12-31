---
title: "Decisions and Randomness"
description: "Compare values to get true or false, make a robot decide with when hats and if blocks, build a turn signal and a night light, use random numbers for dice and glitter, and tinker with what-if questions."
generated_by: claude skill chapter-content-generator
date: "2026-12-30 22:10:00"
version: 1.11
---

# Decisions and Randomness

## Summary

Compares values to get true or false, and makes decisions with conditions, `when` hats and `if` blocks. It adds random numbers and the habit of tinkering with what-if questions. After this chapter, students can write conditions, build a turn signal and a night light, use random numbers, and change one thing at a time to see what happens.

## Concepts Covered

This chapter covers the following 14 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Comparison Operators | 14 |
| Greater Than Comparison | 6 |
| Equality Comparison | 3 |
| True and False | 25 |
| Boolean Value | 18 |
| Condition | 12 |
| When Condition Hat | 5 |
| If Block | 3 |
| If Else | 2 |
| Event-Driven Program | 6 |
| Random Number | 11 |
| Random Range | 2 |
| Tinkering | 10 |
| What If Questions | 9 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Physical Computing and MicroBlocks](../01-physical-computing-microblocks/index.md)
- [Chapter 2: Teaching for Curiosity and Confidence](../02-teaching-curiosity-confidence/index.md)
- [Chapter 4: Blocks, Scripts and Predictions](../04-blocks-scripts-predictions/index.md)
- [Chapter 5: Make a Robot Show Emotions](../05-lighting-up-display/index.md)
- [Chapter 6: Digital Messaging and Animation](../06-text-timing-loops/index.md)
- [Chapter 7: Your Robot Has Senses](../07-sensing-tilt-graphing/index.md)

---

!!! mascot-welcome "Teach your robot to decide"
    ![Blocksie waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Until now your robot has done exactly what you told it, every time. Now it gets to choose, based on what it senses: left or right, dark or light, heads or tails. What do you think will happen when we ask the board a yes-or-no question?

Every decision you make has a question inside it. Do I need a jacket? Is it too dark to read? A robot decides the same way. It asks a question that can be answered with only **yes** or **no**, and then it does one thing or another. In this chapter you will build a turn signal, a night light and a glitter machine, and you will use chance to make your robot full of surprises. Here is the plan:

- **Ask true-or-false questions:** compare two numbers and see the answer.
- **Decide:** use a `when` hat and an `if` block to make the robot act on the answer.
- **Use chance:** pick random numbers for a die, a coin and some glitter.
- **Tinker:** change one thing at a time and ask "what if?"

Keep a micro:bit connected to MicroBlocks and follow along. The turn signal, the night light and the glitter read the board's sensors, so they need a real micro:bit. Boardie, the virtual board, can run the die and the coin flip, which use only the buttons.

## True or False?

In Chapter 7 the sensors gave you numbers such as -63, 12 or 940. A number is useful, but a robot can't act on "12" until it knows what the number means. A **comparison** asks how two values relate to each other. A **comparison operator** is a block that compares two values and reports the answer. You will use three of them, and you will find them in the Operators palette:

- `<` (less than) asks whether the first value is smaller than the second.
- `>` (greater than) asks whether the first value is bigger than the second.
- `=` (equal) asks whether the two values are exactly the same.

Every comparison gives one of two answers: **true** or **false**. Nothing else is possible, which is what makes them so easy for a robot to use. A value that is always either true or false is called a **Boolean value**. You can think of a Boolean value as the answer to a yes-or-no question, where true means yes and false means no. Comparison blocks are reporters, so they hand back a Boolean value just as `tilt x` hands back a number.

Here is the smallest possible example. This `say` block asks: is `tilt x` less than -40?

![A say block that asks whether tilt x is less than -40.](../../img/examples/ch08/say-tilt-x-less.png)

[Download script](../../img/examples/ch08/say-tilt-x-less.png){ download } and drag the file into MicroBlocks to try it.
{ .script-hint }

!!! question "Predict"
    What will the bubble say when you click this block with the board lying flat? What will it say if you tip the board so the left edge is as low as it will go?

Click the block while the board is flat, then tip the left edge down and click again. Flat, the answer is false, because 0 is not less than -40. With the left edge down, `tilt x` is a big negative number, well past -40, so the answer is true. Was your guess right? A tilt of -40 is a gentle lean, less than a third of the way to standing the board on its edge.

The greater than comparison works the same way in the other direction. The block `tilt x > 40` is true when the right edge is low, and false otherwise. The equality comparison is different, because it asks for an exact match.

!!! question "Predict"
    Lay the board flat and put `tilt x = 0` into the `say` block. Will it say true every time you click?

Try it, and click a few times. Remember from Chapter 7 that sensor numbers wobble, so a flat board may report 0 one moment and 1 or -1 the next. Equality asks for an exact match, so the answer may flicker between true and false. For a sensor that wobbles, `<` and `>` are usually the safer choice. Equality is a better fit for whole numbers that you choose yourself, as you will see with the coin flip later in this chapter.

!!! mascot-warning "One equals sign asks, it never sets"
    ![Blocksie warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    The `=` block asks "are these the same?" and then reports true or false. It never changes either side to make them match.

This table sums up the three comparisons you just met:

| Block | It asks | Example | True when |
|-------|---------|---------|-----------|
| `<` | Is the first value smaller? | `tilt x < -40` | The board leans well to the left |
| `>` | Is the first value bigger? | `tilt x > 40` | The board leans well to the right |
| `=` | Are they exactly the same? | `random 1 to 2 = 1` | The random number is 1 |

## The Turn Signal

A comparison gives you a Boolean value, but a Boolean value on its own does nothing. To make the robot act, a script has to use the answer. A **condition** is a true-or-false question that a script uses to decide what to do. Any block that reports true or false, such as `tilt x < -40`, can be a condition.

In Chapter 4 you learned that a hat block starts a script when something happens, like a press of button A. The **when condition hat** is a hat block with a condition slot, and it works with any condition you can build. A script under `when (tilt x < -40)` runs whenever the board is tipped far enough to the left. The hat watches the condition by itself, and keeps asking, so you don't need a loop to do the watching.

This turn signal uses two of those hats, one for each direction:

<div class="script-figure" markdown="1">

![Two scripts. The first starts with a when hat for tilt x less than -40, then shows a left arrow, waits 300 millisecs, clears the display and waits 300 millisecs. The second starts with a when hat for tilt x greater than 40, then shows a right arrow, waits 300 millisecs, clears the display and waits 300 millisecs.](../../img/examples/ch08/turn-signal.png)

[Download scripts](../../img/examples/ch08/turn-signal.png){ download } and drag the file into MicroBlocks to run them.
{ .script-hint }

</div>

Read the first script from the top. The hat asks: is `tilt x` less than -40? If so, the script shows a left arrow, waits 300 milliseconds, clears the display and waits another 300 milliseconds. Showing and clearing is what makes the arrow blink. As long as the board stays tipped, the answer stays true, so the script runs again and again and the arrow keeps blinking. Level the board and the answer turns false, so the blinking stops. The second script does the same job for the right side.

!!! question "Predict"
    You tip the board slowly to the left. At what point will the arrow start to blink? What will the display show when you hold the board level?

Run the scripts and try it. Tip the board left, then level it, then tip it right. Was your guess right? If you guessed differently, you just found something interesting to explore, so tip the board slowly and watch for the exact moment the blinking starts.

!!! mascot-thinking "A guard who never gets tired"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Each `when` hat is like a guard who asks one question again and again: "Is the board tipped left?" You don't write the asking. You only write what happens when the answer is yes.

Your two scripts wait at the same time, just like the two blinkers in Chapter 4. Nothing runs until the board is tipped, and the tilt itself starts the right script. A program built from scripts that wait for events and respond to them is an **event-driven program**. In Chapter 5 the events were button presses. Now the events are things the board senses, which is how real gadgets such as phones, game controllers and car turn signals work.

Now tinker with it. Change one thing at a time, and guess before you run:

- Change the 40 in both scripts to 20. What happens to the moment the blinking starts?
- Change both waits from 300 to 100. How does the blink change?
- Add a third script that starts when `tilt y > 40` and displays a solid block of light, like a brake light. Which way do you tip the board to make it work?

!!! note "Teacher note: why two scripts?"
    A good question for students is, "Why did we use two scripts instead of one?" The left and right questions are different, and each one needs its own hat. Students who ask it themselves are starting to think in events. A real turn signal is a fun place to go next: taping the board to a toy car, a cardboard bike or a backpack strap turns the lesson into a gadget. Boardie has no tilt sensor, so this project needs a real micro:bit.

## The Night Light

A night light is a good example of a robot that decides: show a sleeping face when it gets dark, and wake up when the light comes back. Before you can write the decision, you have to know what "dark" means to your board. This script shows the light level in a `say` bubble, the way you read sensors in Chapter 7:

<div class="script-figure" markdown="1">

![A forever loop containing a say block that shows light level and a wait 200 millisecs block.](../../img/examples/ch08/say-light-level.png)

[Download script](../../img/examples/ch08/say-light-level.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

!!! question "Predict"
    What number do you expect in a normally lit room? What will happen to the number when you cover the board with your hand?

Run the script, write down the number in the light, then cover the board and write down the number in the dark.

!!! mascot-tip "Pick numbers that suit your room"
    ![Blocksie sharing a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Your readings may be very different from the ones in the pictures. Choose a number a little above your dark reading and a bigger one a little below your bright reading, and use those in the scripts.

A **threshold** is a number that separates one case from another, such as "dark" from "not dark." The first night light is a `when` hat script, so it works like the turn signal, and it uses two blocks you haven't seen. A **comment** block holds a note for people, and MicroBlocks ignores it when the script runs. The `wait until` block pauses the script until its condition is true, and then the script carries on with the next block.

<div class="script-figure" markdown="1">

![A when hat for light level less than 20. A comment says: it got dark, so show a sleeping face for a night light. Then display image asleep, then wait until light level is greater than 50. A comment says: getting light out, time to wake up. Then display image happy, wait 500 millisecs and clear display.](../../img/examples/ch08/night-light-when.png)

[Download script](../../img/examples/ch08/night-light-when.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

Read it from the top. The hat waits for the light level to drop below 20. Then the board shows a sleeping face, and `wait until` holds the script there until the light level is above 50. Then the board shows a happy face for half a second and clears the display. When the script ends, the hat starts asking again, so the night light is ready for the next evening.

Why two different numbers? Suppose one number did both jobs. In a room that is right at that number, the light level would drift above and below it, and the face would flip back and forth. With a gap between 20 and 50, the board waits until the room is clearly bright before it wakes up.

!!! question "Predict"
    You cover the board until the sleeping face appears. Then you uncover it just a little, so the light level is somewhere between 20 and 50. What will the display do?

Try it, then uncover the board all the way. Was your guess right? The sleeping face stays until the light passes 50, because `wait until` only moves on when its condition is true.

The `when` hat is not the only way to decide. An **if block** makes a choice at one spot inside a script. It holds a condition and a stack of blocks. If the condition is true, MicroBlocks runs the blocks inside. If it is false, MicroBlocks skips them and carries on. Because an `if` block only checks once each time the script reaches it, it usually sits inside a `forever` loop so that it keeps asking.

An **if else** block gives the script more than one path. The first path runs when the first condition is true. An `else if` path asks a second question, and runs when the first answer is false and the second is true. Exactly one path runs each time. In the night light below, the second question is the opposite of the first, so a plain `else` would work just as well. The `≥` block asks whether the first number is greater than or equal to the second, so `light level ≥ 30` is true at 30 and above. The script checks the light once a second.

<div class="script-figure" markdown="1">

![When started, a forever loop contains an if block. If light level is less than 30, a comment says it got dark so show a sleeping face, and the script displays image asleep. Else if light level is greater than or equal to 30, a comment says getting light out so time to wake up, and the script clears the display. After the if block, the loop waits 1000 millisecs.](../../img/examples/ch08/night-light-if-else.png)

[Download script](../../img/examples/ch08/night-light-if-else.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

!!! question "Predict"
    What would happen if you deleted the second path, so the script only had `if light level < 30` with the sleeping face? You cover the board, then uncover it. What will the display do?

You can try it by dragging the `else if` path away. The sleeping face stays on in a bright room, because an `if` block only does something when its answer is true and does nothing at all when the answer is false. Nothing ever clears the display. That is a bug, and bugs are puzzles. The second path is the fix.

Both night lights ask a question about a sensor and act on the answer, so here is how they differ:

- A **`when` hat** starts a whole script whenever its condition is true. It does the watching itself, so the script is short.
- An **`if` block** makes a choice at one spot inside a script, so it needs a loop around it to keep asking. It is handy when the decision is one step in a longer script.

Which version is easier to read? Either one can be right, so try both and decide.

Here is a what-if to try. Watch the light level while the display is lit. Does the number change? If it does, what could that do to your night light?

## Random Numbers

A **random number** is a number picked by chance, so nobody can tell in advance which one it will be, not even you. The `random _ to _` block in the Operators palette is a reporter that picks a new random number each time you use it. Its two inputs set the **random range**, which is the lowest and highest numbers it is allowed to pick. Both ends count, so `random 1 to 6` can pick 1, 2, 3, 4, 5 or 6, exactly like a die.

<div class="script-figure" markdown="1">

![When button A is pressed, say a random number from 1 to 6.](../../img/examples/ch08/dice-roll.png)

[Download script](../../img/examples/ch08/dice-roll.png){ download } and drag the file into MicroBlocks to try it. No board? Connect to **Boardie**, the virtual board in MicroBlocks.
{ .script-hint }

</div>

!!! question "Predict"
    You press button A six times. Will you see each of the numbers 1 to 6 exactly once?

Press A six times and write down what you see. Was your guess right? Chance doesn't take turns, so you will probably see some numbers twice and miss others. If you guessed differently, you found out how chance really works.

!!! mascot-thinking "Chance has no memory"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A random block doesn't remember what it picked last time. Even after three 4s in a row, a 4 is just as likely as any other number on the next roll.

A coin is a random range of two: `random 1 to 2`. This script says Heads if the number is 1, and Tails otherwise. It brings together three ideas from this chapter: a random number, the equality comparison and `if else`:

<div class="script-figure" markdown="1">

![When button A is pressed, if random 1 to 2 equals 1, say Heads, else say Tails.](../../img/examples/ch08/coin-flip.png)

[Download script](../../img/examples/ch08/coin-flip.png){ download } and drag the file into MicroBlocks to try it. No board? Connect to **Boardie**, the virtual board in MicroBlocks.
{ .script-hint }

</div>

The `=` block works well here, because a random whole number is always exactly 1 or exactly 2. Try the what-if: change the 2 to a 4, so the coin says Heads only when the random number is 1. Is Heads now more likely or less likely?

Chance can do more than show a number. The Magic Glitter project below uses random numbers to choose where pixels light up. It needs one new block first. The `abs` block, short for absolute value, ignores the sign of a number: the absolute value of -60 is 60, and the absolute value of 60 is also 60. That means `abs tilt x > 50` is true when the board is tipped far to the left or far to the right, so one hat handles both sides.

<div class="script-figure" markdown="1">

![A comment that says: Start the project, then shake or tilt your BBC micro:bit to see magic glitter. A when started script says: shake or tilt board left and right. A script with a when hat for abs tilt x greater than 50 plots a pixel at a random x and y from 1 to 5, then unplots a pixel at a random x and y from 1 to 5. A script with a when hat for abs tilt x less than 50 unplots a pixel at a random x and y from 1 to 5.](../../img/examples/ch08/magic-glitter.png)

[Download scripts](../../img/examples/ch08/magic-glitter.png){ download } and drag the file into MicroBlocks to run them.
{ .script-hint }

</div>

The display has five columns and five rows, so `random 1 to 5` for x and for y can pick any of the 25 pixels. While the board is tipped, the first hat plots one random pixel and unplots another, so the pattern keeps changing instead of filling up. When the board is level, the second hat unplots a random pixel each time it runs, so the glitter fades away.

!!! question "Predict"
    What will the display look like while you tilt the board far to one side? What will happen to the glitter when you hold the board level?

Run the project, tilt, shake and then hold it still. Then ask your own what-if questions about it:

- Change the 50 in the hats to 20. Does the glitter start sooner or later?
- Change the 5 to a 3 in all the random blocks. Where does the glitter appear now?
- Swap `tilt x` for `tilt y`. Which way do you tip it now?
- Take the `unplot` block out of the first script. What happens to the display?

## Tinkering and What If?

You have already been tinkering in this chapter. **Tinkering** means changing a working script a little at a time to find out what each part does. You don't need a plan or a finish line. A good tinkerer changes one thing, makes a guess, runs it, and then compares the result with the guess. A **what-if question** is the question that starts the tinkering: "What if I change this number?" or "What if I take this block out?" You answer a what-if question by trying it, so you will always get an answer.

Each project in this chapter has what-ifs built in, as the table shows:

| What if... | Try | What you learn |
|------------|-----|----------------|
| I change 40 to 20 in the turn signal? | Tip the board slowly | How the threshold sets the moment of the decision |
| I change the waits from 300 to 100? | Watch the arrow | How wait time sets the speed of a blink |
| I change the 20 and 50 in the night light to the same number? | Try it in a dim room | Why a gap between the two numbers stops the flicker |
| I change `random 1 to 2` to `random 1 to 4`? | Flip the coin many times | How the random range changes the odds |
| I change `tilt x` to `tilt y` in the glitter? | Tip a different way | Which axis a condition is listening to |

Here is a habit worth building. Give each pair a piece of paper with three columns: **What if...?**, **My guess** and **What happened**. Each partner picks one what-if from the table, or invents one, and writes the question and a guess before trying anything. Then they try it, write down the result and change it back. A wrong guess still fills in the page, and often it is the most interesting row.

!!! note "Teacher note: let them break it"
    Tinkering works only when students feel safe to break things. You can undo any change with a click, so encourage them to try the strange idea. Collect a few guesses aloud before anyone tries, and make "I was surprised" a good thing to say. A student who finds a bug and asks "what if I fix it this way?" is doing real engineering. Chapter 2 has more on building this habit.

## Finished Early? Magic 8-Ball

A Magic 8-Ball answers a question when you shake it. This version uses everything from this chapter: a `when` hat that waits for a shake, a random number and an `if` block that picks an answer to scroll. It needs the Scrolling library from Chapter 6, which you can add with the Libraries button.

<div class="script-figure" markdown="1">

![When started, display a question mark. A second script starts when tilt z is greater than 190. It clears the display, waits 500 millisecs, sets response to a random number from 1 to 4, then scrolls YES! if response is 1, SURE if it is 2, MAYBE if it is 3, and NOPE if it is 4. Then it waits 500 millisecs and displays the question mark again.](../../img/examples/ch08/magic-8-ball.png)

[Download scripts](../../img/examples/ch08/magic-8-ball.png){ download } and drag the file into MicroBlocks to run them.
{ .script-hint }

</div>

The script saves its random pick in `response`, which is a **variable**, a named box that holds a value. Chapter 16 teaches variables properly. You need one here for a good reason. The `if` block asks about `response` four times, and without the saved number each question would roll the dice again, so the answers would not agree with each other.

!!! question "Predict"
    Think of a yes-or-no question, hold the board flat, then give it a good shake. What will the board do?

Ask a few questions and shake the board each time. Then make it your own. Add a fifth answer by changing the 4 to a 5 and adding another branch. Change the words to your own. Can you make the board scroll a different answer for every shake?

## What You Can Do Now

Your robot can make a decision and use chance to surprise you. Here is the chapter in one picture:

| You want to | Use | Remember |
|-------------|-----|----------|
| Ask a yes-or-no question about numbers | `<`, `>` and `=` | The answer is always true or false |
| Run a script whenever a sensor condition is true | A `when` hat with a condition | It keeps asking, and the script repeats while the answer is true |
| Make a choice at one spot in a script | `if`, with a loop around it | It does nothing when the condition is false |
| Choose between two paths | `if else` | Exactly one path runs each time |
| Treat left and right tilt alike | `abs` | It drops the sign of a number |
| Pick a number by chance | `random _ to _` | Both ends can be picked, and it never remembers |
| Learn by playing | Tinkering | Change one thing, guess, try and compare |

!!! mascot-celebration "Your robot can decide"
    ![Blocksie celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You asked true-or-false questions, built a turn signal and a night light, rolled dice and coins and made glitter with random numbers. In the next chapter you will turn sensor numbers into pictures on the display.

Before moving on, make sure you can:

- Say what a Boolean value is, and tell which comparison block to use for smaller, bigger and the same
- Build a condition and use it in a `when` hat to start a script
- Explain why a turn signal needs two scripts and what makes an event-driven program different from a program that only runs in order
- Use an `if` block and an `if else` block, and tell what the `else` path adds
- Use `random _ to _` and say which numbers a given range can pick
- Describe how tinkering works: one change, a guess, a try, and a comparison
