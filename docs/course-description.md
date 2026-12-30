---
title: Course Description for Learning MicroBlocks
description: A detailed course description for Learning MicroBlocks including overview, topics covered and learning objectives in the format of the 2001 Bloom Taxonomy
quality_score: 98
---

# Course Description

**Title:** Learning MicroBlocks

**Target Audience:** Educators who teach programming and physical computing
to others: classroom teachers and instructors, after-school and club mentors,
and volunteers in libraries, makerspaces and outreach programs. Many are new
to MicroBlocks and microcontrollers themselves. The book is written for these
educators, but some lessons and student-facing materials are written at a
younger reading level (upper elementary and middle school, roughly ages
10–14) so they can be shared directly with the students being taught.

**Prerequisites:** None. Educators need basic computer skills (using a mouse,
a web browser and a file explorer). No prior programming, electronics or
teaching-with-technology experience is assumed. Hardware needed: a computer with a USB port, a USB
cable, and a BBC micro:bit (v2 recommended) or another MicroBlocks-supported
board with a 5x5 LED display or screen, buttons, accelerometer and speaker.
A few projects also use a battery pack, alligator clips, a magnet, or a second
board for radio.

## Course Overview

This course teaches programming and physical computing through MicroBlocks, a
free blocks-based language for microcontrollers, using the BBC micro:bit as the
main board. MicroBlocks is *live* (changes take effect on the board instantly,
with no compile or upload step), *parallel* (many scripts run at the same
time), and *autonomous* (programs keep running on the board after it is
unplugged from the computer). Because blocks snap together, learners never hit
syntax errors and can focus on ideas: sensing the world, making decisions, and
producing light, sound and motion.

The course is built around the project sequence in
[Microbook](https://gitlab.com/bromagosa/microbook) by Bernat Romagosa
Carrasquer: 15 short, step-by-step projects grouped into digital toys, science
experiments, games, sound, and a final project. Each project introduces one or
two new programming ideas (loops, conditions, variables, lists, messages,
custom blocks) in the context of something learners can hold, wear, shake or
play with. Projects grow in difficulty, but each stays short enough to finish
in one sitting, so educators can learn a project themselves and then run it
as a classroom, club or workshop activity.

Physical computing connects code to real phenomena such as gravity, magnetism,
voltage and sound waves, so this course is also a doorway into science and
mathematics. Learners who finish it will be able to read sensor data, reason
about it, and turn their own ideas into working devices, a foundation that
carries over to text-based languages and to more advanced electronics.

## Course Goal

The main goal is for students to have an early STEM experience that
succeeds. Learning MicroBlocks should leave young learners engaged,
curious and confident, believing that they *can* make technology do what
they imagine, and eager to keep exploring science, technology, engineering
and math.

The book helps educators reach that goal. Every project gives students a
quick, visible win (something lights up, beeps or moves within minutes),
then invites them to tinker, ask "what if?", and make the project their
own. Before students try each new step, they are asked to predict what will
happen, then compare the result with their guess, so every step becomes a
small experiment. Mistakes and bugs are treated as a normal, even fun, part of building
things, not as failure. Educators learn how to set up sessions so every
student succeeds, how to spark and follow students' questions, and how to
point curious students toward their next STEM adventure.

## Main Topics Covered

- **MicroBlocks and the micro:bit:** what a microcontroller is; live, parallel
  and autonomous programming; blocks vs. text languages; hardware-agnostic
  boards
- **Setup and connection:** web app vs. desktop app, installing firmware,
  connecting over USB and Bluetooth (BLE), loading libraries, advanced mode
- **Blocks and scripts:** command blocks, reporter blocks, hat blocks
  (`when started`, `when button pressed`, `when` condition), running and
  stopping scripts
- **Output on the LED display:** drawing images, displaying characters,
  scrolling text, plotting and unplotting pixels, clearing the display,
  animation with timed waits
- **Control flow:** `repeat`, `forever`, `for` (over numbers and over lists),
  `repeat until`, `if` / `else`, `wait`
- **Sensors and input:** buttons, tilt, acceleration, magnetic field, light
  level, timer, analog input pins
- **Data and operators:** comparisons, Boolean logic (`and`), random numbers,
  arithmetic, `rescale` to map one range onto another, averaging noisy readings
- **Variables, lists and text:** creating and setting variables, lists and
  `item`, splitting text into characters, Unicode values
- **Concurrency and messages:** parallel scripts, `broadcast` and
  `when I receive`, `stop other scripts`, race conditions from uninitialized
  variables
- **Radio communication:** sending and receiving messages between several
  boards
- **Custom blocks (abstraction):** defining command blocks with inputs,
  reusing them, inspecting library block definitions
- **Data visualization:** graphing live sensor values to understand range and
  behavior
- **Physics with sensors:** gravity and free fall, magnetism, battery voltage
  and analog-to-digital conversion
- **Sound and synthesis:** notes, octaves, MIDI numbers, noise vs. signal,
  damping, square/sine/triangle waves, frequency and amplitude
- **Number systems:** bases other than ten, using the base-20 Maya numerals
- **Teaching for engagement and confidence:** quick first wins, predicting
  before trying, tinkering and open-ended challenges, asking "what if?"
  questions, treating bugs as
  puzzles, pair programming, celebrating and sharing student creations,
  adapting projects for different ages and reading levels, connecting
  projects to STEM careers and everyday life
- **Running a session:** preparing boards and computers, fixing common
  connection and firmware problems, pacing a 45–60 minute session, managing
  a room full of beeping boards
- **Projects:** robot face emotions, digital message board, heartbeat, falling sand,
  bubble level, free fall, magnet finder, battery tester, rock-paper-scissors,
  haunted board, mumble speech, treasure hunt, tambourine, tilt tone, Maya
  numerals

## Topics Not Covered

- Text-based programming languages (Python, C/C++, Arduino, JavaScript)
- Building circuits on breadboards, soldering, or designing electronics
  beyond alligator-clip connections to the board's pins
- External motors, servos, NeoPixel strips and other add-on hardware
  (MicroBlocks supports them, but they are outside this course)
- Binary arithmetic and low-level computer architecture (number bases are
  taught through Maya numerals instead)
- Internet of Things, Wi-Fi networking and cloud services
- Writing MicroBlocks firmware or extending the virtual machine
- Formal physics or music theory beyond what each project needs
- Building the non-electronic parts of a project, such as a cardboard-and-craft robot
  body (photos show how fun it is, but the book does not teach the crafting)

## Learning Outcomes

After completing this course, educators will be able to lead MicroBlocks
sessions that leave students engaged, curious and confident, and their
students will be able to do what is listed below. Outcomes marked
*(Educator)* describe teaching skills; all others describe what students
learn.

### Remember
*Retrieving, recognizing, and recalling relevant knowledge from long-term memory.*

- Name the built-in sensors and outputs of the micro:bit (buttons, LED
  display, accelerometer, magnetometer, light sensor, speaker, radio, pins)
- Recall the three properties that make MicroBlocks special: live, parallel
  and autonomous
- Identify the shapes of command, reporter and hat blocks and the categories
  where common blocks live
- List the ranges of common sensor values (tilt −100 to 100, acceleration in
  centi-G, analog 0 to 1023)
- Recall the steps to install firmware and connect a board over USB or BLE
- *(Educator)* List the common setup problems (missing firmware, wrong serial
  port, library not loaded, Linux permissions) and their quick fixes

### Understand
*Constructing meaning from instructional messages, including oral, written, and graphic communication.*

- Explain what a microcontroller is and how it differs from a laptop
- Describe how a live environment lets you test blocks while the program runs
- Explain why a `wait` is needed to make animations and LED plots visible
- Interpret a live sensor graph, including the free-fall dip in acceleration
- Explain how a variable stores a value and why variables start at zero
- Describe how scripts running in parallel can interfere with each other
- Explain the difference between noise and a signal, and between analog and
  digital input
- *(Educator)* Explain why quick visible wins, tinkering and a "bugs are
  puzzles" attitude build students' confidence and curiosity

### Apply
*Carrying out or using a procedure in a given situation.*

- Use loops, conditions and hat blocks to build a working project from a
  step-by-step description
- Use `rescale` to map a sensor range onto display coordinates or sound
  frequencies
- Use `broadcast` and `when I receive` to split a program into cooperating
  scripts
- Send and receive radio messages to coordinate several boards
- Create a custom block with an input and reuse it in more than one project
- Read an analog pin to measure a battery's voltage
- *(Educator)* Run a project as a classroom or club session, including setup,
  a quick first win, open tinkering time, and sharing at the end
- *(Educator)* Use "what if?" prompts to turn a step-by-step project into an
  open-ended challenge
- *(Educator)* Pause before each new step to collect students' predictions,
  then help them compare what happened with what they expected

### Analyze
*Breaking material into constituent parts and determining how the parts relate to one another and to an overall structure or purpose.*

- Break a finished project into its scripts and explain the job of each one
- Predict what a block or script will do before running it, then explain
  any difference between the prediction and the result
- Debug a project that only works some of the time by tracing the order in
  which parallel scripts run
- Compare different ways of solving the same task (drawing letters by hand
  vs. `display character` vs. `scroll`) and the trade-offs of each
- Examine noisy sensor data and decide whether averaging is needed
- Work out the rule that maps a Maya digit to dots and lines on the display
- *(Educator)* Diagnose where a struggling student is stuck (setup, a
  missing block, a logic error, or lost interest) and choose the right kind
  of help

### Evaluate
*Making judgments based on criteria and standards through checking and critiquing.*

- Judge whether a program is well structured, and replace duplicated blocks
  with loops or custom blocks
- Assess whether a sensor threshold is reliable and adjust it by testing
- Critique a game's design for fairness and fun, and propose rule changes
- Decide which sensor best fits a project idea, considering accuracy and
  environment (for example, light level vs. tilt for an instrument)
- Check a measurement (such as a battery reading) against an expected value
- *(Educator)* Judge whether a project fits a group's age, reading level and
  attention span, and simplify or stretch it as needed
- *(Educator)* Assess student engagement and confidence from what students
  say, build and share, not only from whether the project works

### Create
*Putting elements together to form a coherent or functional whole; reorganizing elements into a new pattern or structure.*

- Design a new wearable or toy that reacts to buttons or motion
- Extend a game with scoring, restarts or a timer
- Compose a simple instrument or sound effect using synthesis blocks
- Build a library of custom blocks for a new kind of display output
- **Capstone:** design and build a project that converts numbers into
  another number system and displays them, such as the Maya numerals
  converter, optionally sending numbers between boards by radio
- **Capstone alternative:** invent an original multi-board game or science
  experiment that combines sensors, variables, messages and custom blocks
- *(Educator)* Design a multi-session MicroBlocks program (for example, a
  six-week club) that builds from quick wins to a student-chosen final
  project and ends with a showcase for families or peers
- *(Educator)* Write a new project or "what if?" challenge in kid-friendly
  language that connects MicroBlocks to a STEM topic students care about

## Source and Credit

The project sequence for this course follows *Microbook* by Bernat Romagosa
Carrasquer, published at <https://gitlab.com/bromagosa/microbook> under the
Creative Commons Attribution-ShareAlike 4.0 International license
(CC BY-SA 4.0).
