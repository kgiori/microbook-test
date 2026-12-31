---
title: "Your Robot Has Senses"
description: "Read the micro:bit's sensors, learn how the accelerometer feels gravity, use x and y coordinates on the display and on the board, and graph live sensor values to find their range and read their shape."
generated_by: claude skill chapter-content-generator
updated_manually_by: Kathy Giori
date: "2026-12-29 21:50:00"
version: 1.11
---

# Your Robot Has Senses

## Summary

Uses the accelerometer to read tilt on each axis, maps the display to x and y coordinates, and graphs live sensor values to discover their range and behavior. It connects code to physics for the first time through live sensor data. After this chapter, students can read a sensor, graph its values and describe its range.

## Concepts Covered

This chapter covers the following 16 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Pixel | 22 |
| X and Y Coordinates | 21 |
| Axis | 12 |
| Basic Sensors Library | 22 |
| Gravity | 32 |
| Acceleration | 27 |
| Accelerometer | 19 |
| Tilt | 11 |
| Tilt X | 5 |
| Tilt Y | 5 |
| Value Range | 33 |
| Sensor Reading | 16 |
| Graph Block | 6 |
| Data Graph Window | 5 |
| Live Sensor Graph | 4 |
| Reading a Graph | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Physical Computing and MicroBlocks](../01-physical-computing-microblocks/index.md)
- [Chapter 3: Getting Set Up](../03-getting-set-up/index.md)
- [Chapter 4: Blocks, Scripts and Predictions](../04-blocks-scripts-predictions/index.md)
- [Chapter 5: Make a Robot Show Emotions](../05-lighting-up-display/index.md)
- [Chapter 6: Digital Messaging and Animation](../06-text-timing-loops/index.md)

---

!!! mascot-welcome "Give your robot a sense of balance"
    ![Blocksie waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    So far your robot can show faces, scroll words, beat like a heart and notice a button press. Now it gets to feel which way is down, and you get to draw a picture of that feeling. What do you think will happen when we tip the board?

You have been using a sensor since Chapter 4: every time you pressed button A or B, the board sensed your press. A **sensor** is a part that measures something about the world and reports it to your script. A button can report only two answers, pressed or not pressed. In this chapter your robot senses things that come in many sizes, and each one reports a number. Your micro:bit has several of these sensors built right in, and a few lines of blocks are enough to read them. Here is the plan:

- **Read sensors:** ask the board for its tilt, acceleration, light level, temperature and magnetic field.
- **Feel gravity:** find out how a tiny chip knows which way is down.
- **Use coordinates:** name every pixel on the display, and every direction on the board, with an x and a y.
- **Find ranges:** discover the lowest and highest number each sensor can report.
- **Draw graphs:** watch live values as lines, and read what the lines say.
- **Be a sensor detective:** work out what happened to a board by looking only at its graph.

Keep a micro:bit connected to MicroBlocks and follow along. Unfortunately Boardie doesn't have the micro:bit sensors explored in this chapter. However, the Tilt and Graph Explorer later in this chapter lets you tip and plot data from a virtual one.

## Sensors Everywhere

A **sensor reading** is the number a sensor reports at one moment. A reading is like a photograph: it shows how things are right now, and a moment later it may be different. When you click a sensor block, you take one reading. When you put the block in a loop, you sense the latest value again and again. Graphing the real-time sensor data provides a lot of insight, much like a series of photos becomes a video.

The sensor blocks explored in this chapter live in the **Basic Sensors library**. Each block reads from the sensors built into the board. When you connect a micro:bit, MicroBlocks opens two libraries by default: Basic Sensors and LED Display. If the Basic Sensors blocks are missing, click the **Libraries** button, find **Basic Sensors** and add it, just as you would add any library. The blocks are all reporters, so each one has a rounded shape and hands back a value. The library has seven reporter blocks, and this chapter explores every one of them:

- `tilt x`, `tilt y` and `tilt z`, which tell you how the board is leaning in three directions
- `acceleration`, which tells you how hard the whole board is being pushed or pulled
- `light level`, which tells you how bright it is
- `temperature (°C)`, which tells you how warm it is, in degrees Celsius
- `magnetic field`, which tells you how strong a magnetic field is near the board

!!! question "Predict"
    You click `light level` while the board lies on the desk in a bright room. Then you cover the LED display with your hand and click it again. What do you think will happen to the number?

Try it. The display's own LEDs also work as a light sensor, so a hand over the display makes the reading drop. Was your guess right? Now click `temperature (°C)`. The number is close to the temperature of the room, but it comes from inside the chip, so it can be a few degrees off.

The last reporter in the library is `magnetic field`. A **magnetic field** is the invisible region around a magnet where it can push or pull on iron. A magnetic field is also generated where electricity is flowing. The stronger the current, the stronger the field. The block reports how strong that field is where the board sits, with all directions added together, so the orientation of the board doesn't really matter.

Notice what makes this sensor special. Most of the others copy something your own body can do: your skin feels warmth, your eyes see light, and your inner ear feels which way is down. People have no sense for magnetic fields. You can't feel a magnet through your hand, and you can't see the field around it. A sensor lets you detect what your body can't, which is why scientists build instruments. In this chapter your micro:bit becomes your own, customizable scientific instrument.

!!! question "Predict"
    You click `magnetic field` with the micro:bit sitting on a desk with no magnet and no electronics nearby. Do you think the number will be 0? Then you bring a small magnet close to the board. What do you think will happen to the number?

Try it, and bring the magnet in slowly from different sides. Was your guess right? The number is not 0 without a magnet, because the Earth is a giant magnet with a weak field of its own. On the test board it rested near 500. A magnet nearby increases the number, and a strong one held close makes it climb way up.

Clicking gives one reading at a time. To watch a reading change, use the `say` block in a `forever` loop, as you did with `button A` in Chapter 4. Remember the expansion arrow on `say`: it lets one block show two or more values at once.

<div class="script-figure" markdown="1">

![A forever loop containing a say block with tilt x, tilt y and tilt z in its three input slots, and a wait 100 millisecs block](../../img/examples/ch07/say-tilt.png)

[Download script](../../img/examples/ch07/say-tilt.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

!!! question "Predict"
    If you hold the board flat on the desk and click this script, what three numbers do you expect in the bubble? What will happen to them when you rotate the board?

Click the script, hold the board flat and watch the `say` bubble. Then tip it slowly in different directions. Flip it over so the back side is facing up and let it lie flat again. Click the script again to stop it. To watch `light level`, `temperature (°C)` or `magnetic field` change, drag one of them out of the Basic Sensors library into another `forever` `say` script. Run only one `forever` loop at a time, because two loops that both use `say` take turns overwriting each other's bubble.

## Gravity, Acceleration and the Accelerometer

Where do the tilt numbers come from? From a tiny chip called the **accelerometer**, a sensor that measures how the board is being pushed or pulled along three directions at once. To see what it measures, we need two ideas from physics.

**Acceleration** is any change in how fast something moves, or in which direction it moves. You feel it when a car pulls away from a stop and presses you into your seat, and when it turns a corner and leans you sideways. **Gravity** is the pull of the Earth that draws every object toward the ground. It is why a dropped pencil falls, and why "down" is the same direction however you hold the pencil.

Gravity never switches off, so even a board that sits perfectly still feels a steady pull toward the floor. The accelerometer measures that pull, and that is how it knows which way is down.

!!! mascot-thinking "A marble in a tray"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Picture a marble resting in a flat tray. Tip the tray and the marble rolls to the lowest edge. The accelerometer is like a very tiny marble: it leans toward whichever edge of the board is lowest, and the chip turns how far it leans into a number.

The accelerometer reports what it feels through four blocks in the Basic Sensors library. The next section shows how to read them.

## Tilt and Acceleration

An **axis** is a straight line along which something is measured. The micro:bit has three. Hold the board with the buttons facing you and the edge with the USB socket pointing away from you. Then:

- The **x axis** runs left and right across the board.
- The **y axis** runs toward you and away from you.
- The **z axis** runs up out of the board and down through it.

![A micro:bit lying flat with its display facing up. A red arrow labeled x points to the right, a green arrow labeled y points toward you, and a blue arrow labeled z points straight up out of the board.](../../img/chapters/ch07/microbit-axes.svg)

The picture shows the three axes on a board lying flat with its display facing up. Red is x, green is y and blue is z, the same order and colors that the graph lines will use later in this chapter.

**Tilt** is how far the board leans away from lying flat, and the accelerometer reports it with one block for each axis. The `tilt x` block reports the lean along the x axis, so it tells you how far the board is tipped to the left or to the right. The `tilt y` block reports the lean along the y axis, so it tells you how far the board is tipped toward you or away from you. A board lying flat on a table reads 0 for both.

Each of those numbers has a sign. The sign tells you *which way* you tipped, and the size tells you *how far*. The number is positive when the low edge is on the right (for `tilt x`) or nearest you (for `tilt y`), and negative when it is on the other side. A gentle lean, about a third of the way to standing the board on its edge, gives a number near 50. Standing it on its edge gives a number near 100.

The `tilt z` block reads the lean along the z axis, which points straight up out of the face of the board. It follows the same idea with one surprise. Lay the board flat on the table with the display facing up, and the z axis points straight up, so `tilt z` is a large positive number, about 100. Flip the board over so the display faces the table, and `tilt z` is a large negative number, about -100. Stand the board on its edge and the z axis points sideways, so `tilt z` is near 0. That makes `tilt z` different from `tilt x` and `tilt y`: a flat board reads 0 on those two, but not on `tilt z`.

The fourth block, `acceleration`, does not belong to one axis. It combines the pull along all three into a single number: how hard the whole board is being pulled or pushed, in units where about 100 is the pull of gravity itself. Tip the board and gravity's pull moves from one axis to another, so one tilt number grows while another shrinks, but the combined total stays near 100. A quick shake adds a push of its own, and that pushes the number higher. Chapter 10 uses `acceleration` to catch shakes and to measure free fall.

Here are the four blocks side by side.

| Block | What it reports | Flat on the table, face up | What changes it |
|-------|-----------------|----------------------------|-----------------|
| `tilt x` | The lean left or right, along the x axis | About 0 | Positive when the right edge goes down, negative when the left edge goes down |
| `tilt y` | The lean toward or away from you, along the y axis | About 0 | Positive when the edge nearest you goes down, negative when the farthest edge goes down |
| `tilt z` | The lean up or down through the board, along the z axis | About 100 | Positive face up, negative face down, about 0 on its edge |
| `acceleration` | The whole pull on the board, all three axes combined | About 100 | Stays near 100 however you tip the board, and goes higher when you shake it |

!!! question "Predict"
    Hold the board flat and run the `say` script from the last section. Now lift the left edge so the right edge is lower. Will `tilt x` become positive or negative? Which number changes if you lift the edge nearest you instead?

Try all four directions, slowly. Was your guess right? If you guessed differently, you just found something interesting to explore: ask yourself which edge is lowest each time, because gravity always leads you to the answer.

!!! question "Predict"
    You lay the board face up on the desk, and then flip it over so the display faces the desk. What will `tilt z` do? What will `tilt x` and `tilt y` do?

Drag `tilt z` into a third slot of the `say` block, using the expansion arrow, and try it. Was your guess right?

!!! question "Predict"
    You slowly tip the board from lying flat to standing on its edge. What will `acceleration` do? What will it do when you shake the board?

Put `acceleration` into the `say` block and test your guess. Watch `tilt z` fall while `tilt x` or `tilt y` rises, and notice that `acceleration` hardly moves until you shake the board.

!!! mascot-warning "The numbers wobble"
    ![Blocksie warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Even when the board sits still, a sensor reading can wobble by a point or two, because tiny vibrations and electrical noise get in. Don't expect the same number every time: look for the bigger pattern, such as "about 50", and leave a little room when you compare numbers.

## Coordinates on the Display

The tilt numbers share their names with something you have used since Chapter 5: the display. A **pixel** is one dot of the picture, and on the micro:bit it is one LED. The display is a grid of 5 columns and 5 rows, which makes 25 pixels. Every pixel has an address made of two numbers, called its **x and y coordinates**. The x coordinate counts columns, from 1 at the left to 5 at the right. The y coordinate counts rows, from 1 at the top to 5 at the bottom.

You can light one pixel with the `plot x _ y _` block from the LED Display library, which turns on the LED at the coordinates in its two slots. You don't need a script for this: type two numbers into the block and click it, and it runs once. The block `clear display` turns every pixel off again.

!!! question "Predict"
    You type 5 in the x slot and 1 in the y slot of `plot x _ y _`, and then click the block. Which pixel do you think will light: top left, top right, bottom left or bottom right?

Try it. Was your guess right? Click `clear display`, and then try `plot x 1 y 5` and `plot x 3 y 3`. Keep changing the numbers until you can light any pixel you choose on the first try. If the pixel is in the wrong place, you probably swapped x and y: x comes first.

Here is a puzzle. Light `plot x 2 y 4`, then `clear display`, and then light `plot x 4 y 2`. The two pixels are in different places, because swapping x and y moves a pixel. Can you find a pixel that stays put when you swap its x and y? Predict first, and then check with the display: such pixels all lie along one line from corner to corner.

The y numbers on the display grow as you move *down*, and on the board `tilt y` grows when the edge nearest you goes *down*. That is no accident. A pixel at the bottom of the display and a board tipped toward the bottom use the same direction, so x and y mean the same thing in both places. Chapters 8 and 9 use this to make a dot roll around the display as you tip the board.

## Value Range

Every sensor has a lowest number and a highest number that it can report. The span between them is its **value range**. Knowing the range matters because a number only means something when you know where it sits between the two ends. A tilt of 50 is a strong lean if the range ends at 100, and a tiny lean if the range ends at 1000.

The tilt blocks report numbers from -100 to 100 when you tip the board gently. For `tilt x` and `tilt y`, flat is 0, the far end on the right (or nearest you) is 100, and the far end on the other side is -100. For `tilt z`, face up is 100 and face down is -100. A hard shake can push the numbers past those ends for a moment. The `light level` block covers a different set of numbers, from 0 in complete darkness up to about 255 in bright light, and it never goes below zero. `temperature (°C)` has no fixed ends that matter to you, because it just follows the room: indoors it usually sits between about 15 and 30. `magnetic field` rests at a number that depends on your board and your room, near 500 on the test board, and it changes when a magnet comes near, so find the highest number you can make with the magnet you have.

!!! question "Predict"
    Which of these three do you think will report the biggest numbers in a normal room: `tilt x`, `light level` or `temperature (°C)`? Which will report the smallest?

Find out with your own board. Copy this table onto paper and fill it in with the `say` script. For each sensor, create the lowest and highest reading you can, and write both down.

| Sensor | How I made the lowest number | Lowest | How I made the highest number | Highest |
|--------|------------------------------|--------|-------------------------------|---------|
| `tilt x` | | | | |
| `tilt y` | | | | |
| `tilt z` | | | | |
| `light level` | | | | |
| `temperature (°C)` | | | | |
| `magnetic field` | | | | |

!!! mascot-thinking "Range is the ruler"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A number on its own is like a mark with no ruler. Once you know the lowest and highest values, every reading tells you how close you are to either end, and that is the idea you will use in Chapter 9 to turn a sensor reading into a position on the display.

## Graphing Live Sensors

A single bubble shows one moment. To see how a value changes, draw it. The **graph block** draws the numbers you give it as lines, and it can take more than one value, using the same expansion arrow as `say`. The **Data Graph window** is the place where those lines appear. Open it with the small pulse icon at the top of the editor, as you did in Chapter 4. Right-click inside the window to clear the graph, to change how it draws, or to save its data.

A **live sensor graph** is a graph that keeps drawing new readings as the sensor changes. Put a sensor into `graph` inside a `forever` loop, and the loop hands the graph a fresh reading every time it goes around. The `wait` block at the end of the loop sets how often. A wait of 10 ms gives about a hundred readings per second, which draws a smooth line.

<div class="script-figure" markdown="1">

![A forever loop containing a graph block with tilt x and tilt y in its two input slots, and a wait 10 millisecs block](../../img/examples/ch07/graph-tilt.png)

[Download script](../../img/examples/ch07/graph-tilt.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

!!! question "Predict"
    With the board flat, you tip the right edge down, hold it for two seconds, and then lay the board flat again. What shape will the `tilt x` line make? What will the `tilt y` line do?

Open the Data Graph window, click the script, and try it. The first value you drop into `graph` draws a red line and the second draws a green one, so here `tilt x` is red and `tilt y` is green. Was your picture right?

You don't have to graph two values. Put a single sensor in `graph` to watch it alone, or click the expansion arrow again to add a third slot. Here is a script that graphs all three tilt blocks at once.

<div class="script-figure" markdown="1">

![A forever loop containing a graph block with tilt x, tilt y and tilt z in its three input slots, and a wait 10 millisecs block](../../img/examples/ch07/graph-tilt-xyz.png)

[Download script](../../img/examples/ch07/graph-tilt-xyz.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

!!! question "Predict"
    With the board flat and face up, which of the three lines will sit high, and which two will sit near 0? Now you slowly turn the board over. What do you expect to see?

Open the Data Graph window, click the script and hold the board flat. The third line is blue, so `tilt z` is blue, and it should sit high while the red and green lines rest near 0. Now rotate the board slowly, in every direction you can think of, and watch the lines trade places. When you tip the board, one line rises while another falls. Can you find a position where all three lines sit at 0? You can't, because gravity always pulls along at least one axis.

The graph uses one scale for every line, and that scale can hide a small number. Here is a script that graphs `light level` and `temperature (°C)` together.

<div class="script-figure" markdown="1">

![A forever loop containing a graph block with light level and temperature in its two input slots, and a wait 100 millisecs block](../../img/examples/ch07/graph-light-temperature.png)

[Download script](../../img/examples/ch07/graph-light-temperature.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

Run it and cover the display with your hand. The light line swings through a large part of its range, while the temperature line looks nearly flat, even though the temperature is changing a little. The temperature numbers, near 20, are small next to the light numbers, which go up to 255. This is value range again: two lines drawn on one scale only look fair when their ranges are close.

!!! mascot-tip "Draw what you need to compare"
    ![Blocksie sharing a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    If one line looks flat, graph it alone, or graph it with a sensor that has a similar range, such as `tilt x` and `tilt y`. If a line has gone off the top of the window, click the minus magnifier to zoom out.

## Reading a Graph

A graph is a picture with rules, and the rules are quick to learn. The horizontal direction is **time**, and it moves from left to right, so the newest reading is always at the right-hand edge. The vertical direction is the **value**, so a higher point means a bigger number. Each line has a color, and the colors follow the order of the blocks in `graph`. Three questions will read almost any graph:

1. **Which line moved?** A line that stays near 0 tells you its axis was not tipped at all.
2. **Which way did it go?** Above 0 is a positive number, and below 0 is a negative one.
3. **How long did it stay there?** A long flat stretch means the board was held still.

The shape of a line tells a story, and the table below sums up the most common shapes.

| Shape of the line | What happened to the board |
|-------------------|----------------------------|
| A flat line at 0 | The board was lying flat |
| A flat line away from 0 | The board was tipped and held still |
| A slope up or down | The board was being tipped |
| A bump that returns to 0 | The board was tipped and then laid flat again |
| A small wiggle on a flat line | Normal noise, or a slightly shaky hand |
| Two lines changing at different times | The board was tipped in more than one direction |
| One line rises while another falls | The board is turning, so gravity's pull is moving from one axis to another |

Now try it with a virtual board. In the **Tilt and Graph Explorer**, you tip a board by moving two sliders, and the sim draws the `tilt x` and `tilt y` lines as you go. After you have explored, switch to the second activity: the sim shows a finished graph, and you work out which motion drew it. It shows `tilt x` and `tilt y` only, so try `tilt z` on a real board. You can use it with or without a real board.

<iframe src="../../sims/tilt-graph-explorer/main.html" height="624px" width="100%" scrolling="no"></iframe>

[Run the Tilt and Graph Explorer MicroSim Fullscreen](../../sims/tilt-graph-explorer/main.html){ .md-button .md-button--primary }

#### Diagram: Tilt and Graph Explorer

<details markdown="1">
<summary>Tilt and Graph Explorer</summary>
Type: microsim
**sim-id:** tilt-graph-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish which of four described motions of the board drew each of four graphs of tilt x and tilt y, by reading which line moved, which way it went and how long it stayed there, in 4 of 4 graphs.

**Prerequisites:** tilt, tilt x, tilt y, axis, value range, live sensor graph, reading a graph (all defined in the sections "Tilt and Acceleration", "Value Range", "Graphing Live Sensors" and "Reading a Graph" above this block).

**Evidence of Mastery:** In the Match the Graph activity the learner picks one of four motions for each of four graphs and presses Check. A pick is correct when it equals the Correct motion in the table below. Mastery is 4 of 4 graphs correct, each within 2 attempts. The two prediction questions and tipping the virtual board in Explore are exploration, not part of the mastery score.

**Misconceptions:** (1) A positive tilt x means the board was tipped to the left. (2) A line that goes up means the board was lifted up. (3) A flat line away from 0 means the sensor stopped working, rather than that the board was held tipped. (4) The two lines are interchangeable, so tilt x and tilt y can be swapped.

**Instructional Rationale:** Distinguishing at Analyze level means separating a graph into its parts (which line, which direction, how long) and relating each part to a cause. Explore first builds the link between a tip and the lines it draws, after a committed prediction. Match the Graph then runs the link in reverse, from a finished graph to a motion, which the learner cannot do by recall alone.

**Content:**

The virtual board is a micro:bit seen from above, with the buttons facing the learner and the USB edge at the top. Two tilt angles control it, and the sim shows the matching sensor readings.

| Quantity | Meaning | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|---|
| X angle | positive when the right edge goes down, negative when the left edge goes down | -90 | 90 | 5 | 0 | degrees |
| Y angle | positive when the edge nearest the learner goes down, negative when the farthest edge goes down | -90 | 90 | 5 | 0 | degrees |

Readouts: tilt x and tilt y, as whole numbers. The graph shows the last 10 seconds, with time on the horizontal axis and the value on the vertical axis, from -100 to 100. The tilt x line is drawn first and the tilt y line second, and each line is labeled in text.

Two prediction questions are asked before the board can be tipped, in this order:

| # | Question | Choices | Correct | Why (shown as feedback) |
|---|---|---|---|---|
| P1 | The right edge of the board dips down. What does tilt x do? | Goes positive / Goes negative / Stays near 0 | Goes positive | A tip toward the right counts as positive for tilt x. |
| P2 | The edge nearest you dips down. What does tilt y do? | Goes positive / Goes negative / Stays near 0 | Goes positive | A tip toward you counts as positive for tilt y. |

The four motions, each lasting 10 seconds. Each motion is a list of keyframes (time in seconds: angle in degrees), with the angle changing in a straight line between keyframes.

| Motion | Description shown to the learner | X angle keyframes | Y angle keyframes |
|---|---|---|---|
| A | Tip the right edge down a little, hold it, then lay the board flat again | 0:0, 2:0, 3:30, 7:30, 8:0, 10:0 | 0:0, 10:0 |
| B | Tip the edge nearest you down a little, hold it, then lay the board flat again | 0:0, 10:0 | 0:0, 2:0, 3:30, 7:30, 8:0, 10:0 |
| C | Rock the board: left edge down, then flat, then right edge down, then flat | 0:0, 1:0, 2:-30, 4:-30, 5:0, 6:0, 7:30, 9:30, 10:0 | 0:0, 10:0 |
| D | Roll the board in a circle: right edge down, then nearest edge, then left edge, then farthest edge | x angle = 30 cos(phase) between 1 s and 9 s, ramping from 0 to 30 between 0 s and 1 s and from 30 to 0 between 9 s and 10 s | y angle = 30 sin(phase) between 1 s and 9 s, and 0 otherwise |

For motion D, phase runs from 0 to 360 degrees between 1 s and 9 s.

The four graphs, in this order, each with its answer and the feedback for a wrong pick:

| # | Graph drawn from | Correct motion | Feedback after the first wrong pick | Why (shown after a correct pick or after the second wrong pick) |
|---|---|---|---|---|
| 1 | Motion C | C | Check which line moves. Does it go below 0, above 0 or both? | Only tilt x moves. It goes negative (left edge down), returns to 0, then goes positive (right edge down). |
| 2 | Motion A | A | Check which line moves, and which way it goes first. | Only tilt x moves, and it goes positive, stays there while the board is held, then returns to 0. |
| 3 | Motion D | D | Both lines move here. Do they move at the same time, or one after the other? | Both lines rise and fall in a wave, a quarter of a turn apart, because the low edge moves around the board in a circle. |
| 4 | Motion B | B | Check which line moves. Remember that tilt y is the second line. | Only tilt y moves, and it goes positive, stays there while the board is held, then returns to 0. |

**Provenance:** The sensor rules (range -100 to 100, flat is 0, right edge down is positive for tilt x, nearest edge down is positive for tilt y) are from the sections "Tilt and Acceleration" and "Value Range" in this chapter. The motions and graphs are illustrative, computed by the sim and not recorded from a real board. The sim labels them "illustrative".

**Rules:** Each sensor reading is the whole number nearest to 100 × sin(angle), for an angle in degrees, limited to the range -100 to 100. A board lying flat reads 0 on both. A 30 degree tip reads 50 and a 90 degree tip reads 100. In Match the Graph only, a small amount of noise is added to every sample: a whole number from -2 to 2, drawn from a fixed pseudo-random sequence with seed 7, so every learner sees the same four graphs. The graph takes one sample every 100 ms and shows the last 10 seconds, which is 100 samples. In Explore the graph records only while it is running. The Start and Pause control starts and stops it. Moving either angle while it is paused also starts it.

**Learner Activity:**

1. The learner answers the two prediction questions, P1 then P2, by choosing one answer each. After each choice the sim says whether it was right and shows the Why text. Both questions must be answered before the angles can be changed.
2. In Explore, the learner changes the X angle and the Y angle. The virtual board tips, the two readouts update at once, and the graph draws the two lines while it is running. The learner should notice that the sign of each readout follows which edge is lowest, and that a held tip makes a flat line away from 0.
3. The learner can pause, restart or reset. In Explore, Reset returns both angles to 0, empties the graph and stops it. In Match the Graph, Reset returns to graph 1 and clears the results.
4. The learner switches to Match the Graph. The sim shows graph 1 with the four motion descriptions as choices, with nothing chosen.
5. The learner picks a motion and presses Check. If it is correct, the Why text appears and the learner moves on to the next graph. If it is wrong, the first-wrong-pick feedback appears and the learner may pick again. After a second wrong pick the correct motion and the Why text are shown, and the graph counts as missed.
6. After graph 4, the sim shows the result, "Graphs matched: n of 4". The learner can switch back to Explore at any time, and the progress in Match the Graph is kept.

**Feedback:** Prediction questions: one attempt each, and the Why text is shown immediately for both a right and a wrong choice. Match the Graph: four graphs in the fixed order above, two attempts each. A pick is correct when it equals the Correct motion. A correct pick shows "Correct" and the Why text. The first wrong pick shows the feedback from the table, without revealing the answer. The second wrong pick reveals the answer and the Why text. The final line states how many of the four graphs were matched, and mastery is 4 of 4.

**Starting State:** The board lies flat with both angles at 0, the readouts say 0 and 0, the graph is empty, and a status line says it is paused and waiting for the learner to press Start or move a slider. The first prediction question is shown: "The right edge of the board dips down. What does tilt x do?"

**Chapter Anchors:** The sim uses the same sensor rules as the chapter: tilt values run from -100 to 100, a flat board reads 0, tipping the right edge down gives a positive tilt x, and tipping the edge nearest you down gives a positive tilt y. A gentle lean of about 30 degrees reads about 50 and standing the board on its edge reads about 100. The first value in a graph block is drawn first and the second value second. The Data Graph window in MicroBlocks draws the first value as a red line and the second as a green line, but this sim labels its lines in text.
</details>

## Project: Sensor Detective

A good detective works out what happened from the clues left behind. In this project, the graph is the clue and the board is the mystery. You will map your sensors first, and then you will read a graph to find out what someone did to a board you can't see.

**Part 1: map your sensors.** Use the table from the Value Range section. If you haven't filled it in yet, do that now. Then add one more column, and write down what each sensor was doing when you made its highest number. You should end up with the whole range of every sensor on one page.

**Part 2: predict a graph.** Before you build anything, sketch on paper the graph you expect for this story. Draw time left to right, and draw `tilt x` as one line and `tilt y` as another.

!!! question "Predict"
    The board starts flat. Tip the left edge down and hold it for a few seconds. Lay it flat again, and then tip the right edge down and hold it. Which line moves, and where does it go? What does the other line do?

Now run the `graph tilt x tilt y` script from the Graphing Live Sensors section, open the Data Graph window, and tell the story with your hands. Compare the graph with your sketch. Was your guess right? If the lines wobbled more than you drew them, the noise from the sensor is the reason.

**Part 3: the mystery graph.** Work with a partner. Partner A turns the board out of Partner B's sight, under the desk or behind a book, and moves it for about ten seconds while the graph is drawing. Partner B watches only the Data Graph window, and writes the story in a sentence: which way the board tipped, how far, and for how long. Then Partner A shows what they really did. Swap places and do it again with a harder motion, such as a slow circle. For a harder mystery, graph all three tilt blocks, so Partner B has three lines to read.

Connected boards on short cables work best for this. If the cable is short, one partner can look away from the board instead of hiding it.

Finished early? Pick one of these.

**Count steps.** The **Motion** library can count your steps from the up and down movement of the board. Add it from the Libraries button, in the Sensing folder, and build the two scripts below. The first starts the counter when the board starts. The second scrolls the count when you press A.

<div class="script-figure" markdown="1">

![When started: start step counter](../../img/examples/ch07/step-counter-start.png)

[Download script](../../img/examples/ch07/step-counter-start.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

<div class="script-figure" markdown="1">

![When button A is pressed: scroll text step count](../../img/examples/ch07/step-counter-show.png)

[Download script](../../img/examples/ch07/step-counter-show.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

Add a third script yourself: when button B is pressed, use the `clear step count` block to start again from zero. Then plug in a battery pack, put the micro:bit in your pocket and take 20 steps.

!!! question "Predict"
    You take exactly 20 steps, and then you press A. What number do you expect to see? Do you think it will be exactly 20?

Was your count close? The `set step threshold` block changes how much movement counts as a step. A smaller number notices smaller movements, so use a smaller number if you are lighter or take smaller steps. Find the number that gives the best count for you.

**Log data.** Scientists collect numbers and study them later. Your body can't feel a magnetic field, so this is a job for the board. This script graphs `magnetic field` again and again, with a wait of only 20 milliseconds between readings, so the line comes out smooth. Click the script to start it, and stop it with the red stop button.

<div class="script-figure" markdown="1">

![A forever loop containing a graph block with magnetic field in its input slot, and a wait 20 millisecs block](../../img/examples/ch07/log-magnetic-field.png)

[Download script](../../img/examples/ch07/log-magnetic-field.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

!!! question "Predict"
    You start the script, and then you slowly wave the board over different parts of a laptop. Do you think the line will stay steady, or will it change? Where do you think it will change the most?

Open the Data Graph window and try it. Was your guess right? A run of a few seconds is plenty. You are using the board to find out where a laptop hides magnets and electric parts that you can't see or feel.

Now save the numbers. Right-click the Data Graph window and choose **export data to CSV file**. A **CSV file** is a plain table of numbers, with a comma between the columns, and any spreadsheet can open it. Yours will have one column, because the graph has one line, with one reading on each row.

Here is a sample recorded by the book's author, who waved a micro:bit over different parts of a laptop with this same script. It has 303 readings. You can [download the sample CSV file](../../data/ch07/magnetic-field-laptop.csv){ download } and open it in a spreadsheet to make a chart of your own.

![A line graph of 303 magnetic field readings. The line rests near 500, dips to about 210, climbs to a peak of about 2300, dips slightly, climbs to a tall peak of 4000 near reading 213, and then falls back to about 235.](../../img/chapters/ch07/magnetic-field-laptop.svg)

Read it with the three questions from the Reading a Graph section. The line rests near 500 at first, then wanders down to about 210 before it rises. Then it climbs to about 2300, dips a little, and climbs again to a tall peak of 4000. By the end it has settled near 235.

- When was the board closest to something with a strong magnetic field?
- The line starts near 500 and ends near 235. What might make the resting number different at the end? Talk it over with a partner.
- Why might a laptop have magnets inside it? Make a guess, and then look it up.

Now collect your own samples, and go hunting for strong magnetic fields. Waving the board with one hand while you click the script with the other is awkward, so use this script instead. It records for a set time when you press button A, and then it stops by itself.

<div class="script-figure" markdown="1">

![When button A is pressed, repeat 250 times: graph magnetic field, then wait 20 millisecs](../../img/examples/ch07/record-magnetic-field.png)

[Download script](../../img/examples/ch07/record-magnetic-field.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

The `repeat` block runs the two blocks inside it 250 times, and each trip takes about 20 milliseconds, so one press records about 5 seconds. To record for longer, raise the 250. To record for a shorter time, lower it. Each press adds a new stretch to the graph. To start with a clean graph, right-click the Data Graph window and clear it.

!!! question "Predict"
    You will test four places: next to a small magnet, close to your laptop, close to a phone speaker, and out in the middle of the room. Put them in order, from the biggest `magnetic field` number to the smallest. Which one are you least sure about?

Press A, hold the board in the first place, and move it slowly while it records. Look at the graph to find the highest number, and write it down in a table like this one.

| Place | Highest `magnetic field` number |
|-------|---------------------------------|
| Next to a small magnet | |
| Close to my laptop | |
| Close to a phone speaker | |
| Out in the middle of the room | |

Was your order right? Try other places too, such as a fridge door, a pair of headphones or a toy motor. Which place gave the biggest number of all? Some places only give a big number when the board is in just the right spot, so move the board around slowly and keep the highest number you see.

To log for hours, such as the temperature near a window overnight, put `temperature (°C)` in the `graph` block and raise the wait to 1000 milliseconds. The graph is drawn by the MicroBlocks editor on the computer, so the computer must stay awake and the cable must stay plugged in.

!!! note "Teacher note: where sensors go next"
    Students often ask for a turn signal that lights up when the board tilts left or right, or a night light that switches on in the dark. Both need a decision, so they arrive in Chapter 8 with the `when` condition hat and comparison blocks. Chapter 9 uses the value range to turn a tilt into a position on the display, which gives the Bubble Level. Chapter 10 uses `acceleration` to detect shakes and free fall. Chapter 14 sends sensor readings over radio, which lets a second micro:bit log the data and graph it for the whole class. Chapter 16 adds variables and timers to the step counter, which lets students race each other for the most steps in a minute.

## More Senses Are Coming

The Basic Sensors library is only part of what the board can sense. The micro:bit V2 has more senses of its own, and each one has its own blocks, which you will meet later in the book:

- **Hearing.** A tiny microphone on the front of the board measures how loud it is in the room.
- **Touch.** The gold logo above the LED display is a touch sensor. It notices the small electrical charge in your finger, so you don't press it, you just touch it. Pins 0, 1 and 2 on the edge connector can sense touch in the same way.
- **Plug-in parts.** The **edge connector** is the row of gold pins along the bottom of the board. Several of its pins can be attached to external sensors, such as a soil moisture probe, and to external parts that act on the world, such as a motor or a light strip. Chapter 12 shows how to connect them safely.

The microphone and the touch logo are on the micro:bit V2. The original V1 board does not have them.

## What You Can Do Now

Your robot can feel which way is down, and you can see what it feels. Here is the chapter in one picture:

| You want to | Use | Remember |
|-------------|-----|----------|
| Read one sensor once | Click a block from Basic Sensors | A reading is one moment in time |
| Watch a sensor change | `say` inside a `forever` loop | Add a `wait` so the bubble stays readable |
| Know which way the board leans | `tilt x`, `tilt y` and `tilt z` | Right edge down and nearest edge down are positive, and face up is positive for z |
| Know how hard the whole board is pushed | `acceleration` | About 100 when still, however you tip it, and higher when shaken |
| Know how strong a magnetic field is near the board | `magnetic field` | Not 0 even with no magnet, because the Earth is a magnet, and it changes as a magnet comes close |
| Name a pixel | x (column 1 to 5) and y (row 1 to 5) | x comes first, and y grows downward |
| Know how big a sensor's numbers can get | Find its value range | Tilt runs from -100 to 100 and light from 0 to about 255 |
| Draw a sensor as a line | `graph` inside a `forever` loop | The first value is red, the second is green and the third is blue |
| Read a graph | Ask three questions | Which line moved? Which way? How long? |

!!! mascot-celebration "Your robot can feel the world"
    ![Blocksie celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You read sensors, worked out how an accelerometer feels gravity, named pixels with x and y, found value ranges and read live graphs like a detective. In the next chapter your robot learns to decide what to do with what it senses.

Before moving on, make sure you can:

- Say what a sensor reading is, and read every reporter in Basic Sensors: tilt, acceleration, light level, temperature and magnetic field
- Explain in your own words how gravity lets the accelerometer find out which way is down
- Say which edge is lowest when `tilt x` or `tilt y` is positive or negative
- Say what `tilt z` reads face up and face down, and how x, y and z together make up `acceleration`
- Find a pixel from its x and y coordinates, and write the coordinates of a pixel you see
- Say what a value range is and find the range of a sensor with a table
- Open the Data Graph window, graph one, two or three sensor values, and read the lines
- Tell a story from a graph: which line moved, which way, and for how long
