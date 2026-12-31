---
title: "Physical Computing with MicroBlocks"
description: "What computer programs running on microcontrollers can do, how MicroBlocks makes the coding aspect human-friendly, and why educational hardware such as the BBC micro:bit benefits learners by enabling user-friendly electronic sensing, programmable logic, and customized actuation applied to the physical world. All ages that can use a computer or tablet will benefit from hands-on physical computing projects since it makes theoretical concepts more tangible and interesting. Note that MicroBlocks software is free to use, open source, can be downloaded or run in a browser, and is the only live, parallel, and autonomous blocks language for physical computing. It was inspired by the liveness and tinkerability of Scratch compared to typical embedded hardware development that requires compiling and downloading code to a microcontroller (which can frustrate learners). It was founded by John Maloney, one of the co-creators of Scratch."
generated_by: claude skill chapter-content-generator
updated_manually_by: kathy giori
date: "2026-12-14 13:34:24"
version: 1.11
---

# Physical Computing With MicroBlocks

!!! mascot-welcome "Hi, I'm Blocksie!"
    ![Blocksie waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    I'm Blocksie, a MicroBlocks coding buddy, and I love finding out what happens when blocks snap together. I show up in this book to do six jobs, always in the same order:

    1. **Welcome:** I open a chapter and tell you what you will be able to build.
    2. **Think:** I mark an idea worth pausing on, where a solid mental picture can improve your understanding.
    3. **Tip:** I hand you a shortcut you can use right away.
    4. **Warn:** I point out a trap before you fall into it, and show you the way out.
    5. **Encourage:** I cheer you on when a topic is genuinely tricky.
    6. **Celebrate:** I name exactly what you just accomplished.

    If I'm not doing one of those six things, I'm not in the chapter. So, what do you think will happen when we start?

## Summary

Introduces computers, programming, microcontrollers, the BBC micro:bit, and what makes MicroBlocks an excellent live, parallel and autonomous blocks language for physical computing. It gives educators and creative professionals the big picture before any hands-on work. After this chapter, readers can explain what a microcontroller does and why MicroBlocks is a friendly first language for young learners. Because of its human-friendly nature, it is also used for advanced projects by creative makers and by professionals who require real-world electronic prototypes to solve problems, often using design-thinking techniques.

## Concepts Covered

This chapter covers the following 23 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Computer | 3220 |
| Program | 1337 |
| Programming Language | 1048 |
| Algorithm | 63 |
| Electricity | 591 |
| Electrical Signal | 564 |
| Microcontroller | 1126 |
| Input | 267 |
| Output | 270 |
| Sensor | 261 |
| Actuator | 269 |
| Physical Computing | 1 |
| Microcontroller Board | 553 |
| BBC Micro:bit | 195 |
| Micro:bit V2 | 1 |
| Blocks-Based Language | 1045 |
| Text-Based Language | 2 |
| Syntax Error | 1 |
| MicroBlocks | 571 |
| Live Programming | 50 |
| Parallel Programming | 10 |
| Autonomous Programs | 7 |
| Hardware-Agnostic Language | 2 |

## Prerequisites

This chapter assumes only the prerequisites listed in the [course description](../../course-description.md).

## Why Start With the Big Picture

Most of what a learner does in the next eighteen chapters is simple to describe: snap a few blocks together, click them, and watch a small board react. That simplicity hides a lot of ideas. When a student asks "what do the x and y values mean in the LED Display blocks for 'plot' and 'unplot'?" or "how does it know I tilted it?", you will want a clear, short answer ready. This chapter builds those answers.

You do not need to memorize any of it. Read it once for the shape of the whole subject, and come back to a section when a student's question sends you looking. Each idea is built from the ones before it: computers run programs, programs are written in languages, a tiny kind of computer called a microcontroller is the "brain" of a BBC micro:bit board, and the board contains other components that can sense and act on the physical world. The microcontroller is programmed using MicroBlocks, a blocks-based language designed to make physical computing easy.

## Computers, Microcontrollers, Programs and Algorithms

### What a Computer Is

A **computer** is a machine that follows a stored list of instructions to take in information, work on it, and produce a result. Every computer, from a classroom laptop to the chip in a car key, does the same four jobs:

1. **Take in** information (typing, a touch, a temperature, a sound).
2. **Process** it by following instructions (add numbers, compare values, make a decision).
3. **Remember** things for a while (a score, a name, the last button pressed).
4. **Send out** a result (pixels on a screen, a beep, a motor turning).

**Microcontrollers** are essentially tiny computers with limited functionality. They are integrated in most electronic devices these days. Electronic devices are far more common than the machines we call "computers". The table below lists a few everyday devices. Each one does the same four jobs, even though none of them looks like a laptop.

| Everyday device | What it takes in | What it processes | What it sends out |
|-----------------|------------------|-------------------|-------------------|
| Microwave oven | Button presses, door switch | Counts down the time you set | Heat, beeps, numbers on the display |
| Voice assistant | Audio input to a microphone | Converts speech to text | Speaker output of spoken language (synthetic voice) of a text result |
| Automatic door | A sensor that notices a person | Decides "someone is here" | A motor that opens the door |
| Thermostat | Room temperature | Compares it to a target | Switches heating or cooling on or off |
| Fitness band | Wrist movement | Counts steps | Number on a small screen |

!!! question "Predict"
    Look around the room you are in. How many things do you think contain a microcontroller? Write down a number before you start counting.

Now count. Include anything with a button, a screen, a speaker, or a source of power (battery or plug). Compare your count with others. Most people guess too low. If your number was lower than your count, you just found out how much of the world runs on microcontrollers that never look like laptop or desktop computers. This is exactly the kind of guess-then-check habit this book asks students to practice.

!!! mascot-thinking "A Computer Does What It's Told"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A traditional computer never guesses what you meant. It follows the instructions you gave, even if its output may not be what you wanted. Note that in the modern age of artificial intelligence (AI) and machine learning (ML), a fixed computational AI or ML model that runs on a computer can produce different results for the same query. That is, AI and ML are "statistical" models that can produce different results in response to the same query. In this introduction to physical computing with MicroBlocks, we won't cover AI and ML, even though running small models locally on a microcontroller is possible. Statistical models are useful for processing a complex and quickly changing input stream such as detecting specific audio, recognizing certain images, or identifying a unique input data pattern.

### Programs and Algorithms

The list of instructions a computer follows is a **program**. A program is written ahead of time, stored in the computer's memory, and carried out step by step. Changing the program changes what the computer does, without changing any hardware. That is why one smartphone can be a camera, a map, and a game console. A typical microcontroller program runs only one application. One example application is operating a microwave oven. A second application is running a dishwasher. Even if the microcontroller chip in both those appliances is the same, the program running on it, what it takes in, and what it sends out would be different.

An **algorithm** is the idea behind a program: a precise, step-by-step method for solving a problem or finishing a task. An algorithm is not tied to any programming language. You can describe it in plain words, in a drawing, or as blocks. A program is an algorithm written down so that a computer can carry it out.

Here is a worked example. Suppose a student wants a night light that turns on when the room gets dark. The algorithm, in plain words, is:

1. Measure how bright the room is.
2. If the brightness is below a chosen level, turn the light on.
3. Otherwise, turn the light off.
4. Go back to step 1 and keep repeating.

Notice what the algorithm leaves out. It does not say which brightness number counts as "dark", and it does not say which kind of computer or language will run it. Those choices come when the algorithm becomes a program. The same four steps could become a program in MicroBlocks, in Python, or in the circuitry of a streetlight.

Algorithms matter for a second reason: writing one forces a learner to say exactly what they mean. The unplugged activity below makes that visible without any equipment.

!!! question "Predict"
    You are about to write instructions for drawing a simple house, then read them to a partner who must follow them exactly and draw only what you say. How close do you think their drawing will be to the picture in your head?

**Try it: Draw A House (about 10 minutes, no equipment).**

1. Each student secretly draws a simple house (a square, a triangle roof, a door) on one sheet of paper.
2. Each student writes numbered instructions, in words only, that would let someone else draw the same house.
3. Partners swap instruction sheets, then follow them literally, with no ability to ask questions.
4. Partners compare the two drawings.

Were the two houses the same? Most pairs find that the second drawing is different from the original, and that is the point. "Draw a triangle on top" does not say how big, where, or which way up. If a drawing came out differently than expected, the pair just found a **bug** in their algorithm, and the fix is to be more precise. Ask each student to improve at least one instruction and try again with a different partner.

!!! mascot-tip "Make It a Game"
    ![Blocksie giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Let one student play the "computer" and have the rest of the class follow a set of instructions word for word to make a drawing. Even when the results are funny and not as intended, laughing at the drawings takes the sting out of the mistake, and students quickly learn to improve their own instructions.

### Programming Languages

Without AI, a computer would have a hard time following an algorithm written in plain English, because ordinary language is full of gaps and double meanings ("draw a big triangle" is not a precise instruction). A **programming language** is a strictly defined set of words, symbols and rules for writing instructions so that there is only one way a computer can read them.

Every programming language has rules for what a valid instruction looks like, and a way for the computer to turn those instructions into something it can run. Different languages make different trade-offs, as the table shows.

| Language family | Example | How instructions are written | Good for |
|-----------------|---------|------------------------------|----------|
| Blocks-based | Scratch, MicroBlocks, Snap*!* | Snapping together blocks | Young learners, prototyping, creative making, live experimenting, ease of sharing and understanding each other's algorithms |
| General-purpose text | Python | Typed text with strict rules | Web development, teaching text coding |
| Low-level text | C | Compiled text that runs close to the hardware | Operating systems, fast or tiny programs, hardware-specific tasks |

Languages are tools, not levels on a ladder. A blocks language is not a lesser language: it expresses the same ideas (sequence, repetition, decisions) in a form where beginners cannot make typing mistakes and experts can more quickly develop their algorithms when liveness is supported. Later in this chapter we return to blocks and text and compare them directly.

## Electricity and Electrical Signals

### Electricity

Every computer is built from electrical parts, so one more idea is needed before we meet the small computer this book introduces. **Electricity** is the flow of electric charge through a material, usually through a metal wire. A battery or power coming from a USB port pushes the charge, and the charge does work as it flows: it lights an LED, spins a motor, meets changing resistance, and is needed to power a computer chip.

A water analogy helps. Think of wires as pipes and electric charge as water. A battery acts like a pump that pushes water through the pipes. The push is called **voltage** and is measured in volts. The amount of water flowing past a point each second is called **current**. A tiny computer chip needs only a gentle push, about three volts, which is why a small battery pack can run it. (Chapter 12 goes deeper into voltage and measures a real battery. For now, "voltage is the push" is enough.)

!!! mascot-warning "A Picture Is Not a Proof"
    ![Blocksie warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Analogies like "wires are pipes" help you picture electricity, but they are not exactly how it works. If a student pushes the water picture too far (for example, asking where the "water" is stored), say it is a helpful model and move on.

### Electrical Signals

Electricity can carry power, and it can also carry information. An **electrical signal** is a voltage that changes over time in a way that stands for information. A signal is a message sent by changing the push.

The simplest signal has just two voltage levels. One level, "high", stands for on or yes. The other, "low", stands for off or no. A button is a good example. When nothing is pressing it, the wire connected to it sits at one voltage level. When a finger presses it, the wire voltage changes to the other level. The computer watches that wire, and a change in voltage becomes the message "the button was pressed".

Other signals are not just on or off. A light sensor, for example, can produce a voltage that rises smoothly as the room gets brighter. A signal that can take any value in a range is called **analog**, and a signal that uses only two levels is called **digital**. Chapter 12 explains both in detail and shows how a board reads each kind.

| Signal | What the voltage does | What it tells the computer | Type |
|--------|----------------------|----------------------------|----------|
| Button not pressed | Stays at one level | "No press" | Digital |
| Button pressed | Switches to the other level | "A press happened" | Digital |
| Light sensor at night | A low voltage | "It is dark" | Analog |
| Light sensor in daytime or a bright room | A higher voltage | "It is bright" | Analog |

!!! mascot-thinking "Everything Becomes a Signal"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The sensors that detect light, sound, tilt, and touch all become voltages before a computer can use them. Once the world is turned into signals, the computer only has to work with numbers.

## Microcontrollers and Microcontroller Boards

### What a Microcontroller Is

As mentioned briefly in the prior section, a **microcontroller** is a complete small computer built on a single chip: it holds a processor that follows instructions, a little memory to hold the program and its data, and connection points called pins that carry signals to and from the outside world. Microcontrollers are designed to monitor and control things. They sit inside microwave ovens, remote controls, toys, thermostats, washing machines, and cars.

A microcontroller is not a smaller laptop. A laptop is built to run many programs at once and to look good doing it. A microcontroller is built to do one job reliably, cheaply and with very little electricity, sometimes for years on a small battery. The comparison below uses rough figures to show the difference in scale.

| | Laptop | Microcontroller (micro:bit V2 chip) |
|---|--------|-------------------------------------|
| Processor speed | Billions of steps per second | About 64 million steps per second |
| Memory for running programs | Billions of bytes (gigabytes) | About 128 thousand bytes (kilobytes) |
| Typical job | Many programs, windows, web | One small program running all the time |
| Power | Plugged in and/or charged daily | Can often run on a small battery for a long time |
| Cost | Hundreds of dollars | About 20 dollars for a board |

The figures are approximate and vary by vendor, but the pattern holds. A microcontroller is slower and smaller than a laptop, and still far more than fast enough to read a button and light an LED many times each second.

### Microcontroller Boards

A bare chip is hard to use: its connection points are tiny, and it needs a power supply and other support parts to be useful. A **microcontroller board** is a circuit board that carries a microcontroller together with the extra parts that make it usable: a USB port to connect to a computer, power circuitry, and often built-in lights, buttons and sensors. When people say "I'm programming a micro:bit", they mean the board. The microcontroller is the main chip on it.

!!! mascot-warning "Board or Chip?"
    ![Blocksie warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    It is easy to say "microcontroller" when you mean "board". Use "board" or "micro:bit" for the whole thing students hold, and "microcontroller" for the chip inside, so a student who hears both words is not left wondering whether they are two different things.

## Input, Output, Sensors and Actuators

### Physical Computing

**Physical computing** is the practice of building computer programs that sense the physical world and respond to it with light, sound or motion. A board that notices you tilting it and changes a picture on its display is doing physical computing. This is the heart of the book, and it is what makes learning to program feel real to students: the program does something they can see, hear and hold.

### Input, Output, Sensors and Actuators

Physical computing rests on four related ideas. Before we define them, here is the picture they fit into. A computer takes something in, works on it, and sends something out. Everything a board does is built from that loop.

An **input** is information that goes into a computer from the outside world, such as a button press, a tilt, or a sound. An **output** is information or an effect that comes out of a computer, such as a picture, a beep, or a spinning motor.

Inputs and outputs can be categorized as two special kinds of parts that connect the board to the physical world. A **sensor** is a part that measures something physical, such as tilt, light, sound, temperature or magnetism, and turns it into an electrical signal the computer can read. A sensor produces an input. An **actuator** is a part that turns an electrical signal into a physical effect, such as light, sound or movement. An actuator carries out an output command provided by the computer.

| Idea | Direction | In one sentence | Example on a micro:bit V2 |
|------|-----------|-----------------|---------------------------|
| Input | Into the computer | Information the computer receives | A button press |
| Output | Out of the computer | A result the computer sends | A picture on the display |
| Sensor | Physical part that produces an input | Measures the physical world | The accelerometer measures tilt |
| Actuator | Part that carries out an output | Changes the physical world | The speaker modifies air waves to make sound |

A worked example makes the loop concrete. A micro:bit board can be programmed to act like an automatic night light. The **sensor** is a light sensor, which measures brightness and produces an electrical signal. That signal is the **input**. The program compares the brightness to a chosen level and decides whether or not to turn on the light. The decision becomes an **output**: a signal that controls an LED. The LED is the **actuator**, because it changes the physical world by giving off light.

!!! question "Predict"
    In a hands-on activity, three students will act as a sensor, a processor, and an actuator. Before you start, which role do you think will be the busiest?

**Try it: The Human Microcontroller (about 15 minutes, three students per group, index cards).**

1. The **sensor** student holds a card with a number from 1 to 9 on it, and says only that number, aloud, when asked.
2. The **processor** student holds a rule card, for example "If the number is 5 or more, say CLAP. Otherwise say STAY." The processor follows the rule exactly.
3. The **actuator** student does exactly what the processor says: claps, or stays still.
4. Run it for five numbers, then swap roles.

Was the guess right? Many groups say the processor is busiest, but the sensor and actuator are also essential: without a sensor the program has nothing to react to, and without an actuator nobody can tell the program did anything. Ask the groups where, in the activity, the input, the output and the signals were. The answers map directly onto a real board.

The activity also shows that each part of the loop can be swapped without changing the others: any number can come from the sensor, and any rule can run in the processor. The same is true of real boards.

!!! mascot-encourage "Lots of New Words"
    ![Blocksie encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Input, output, sensor and actuator are four new words at once, and it is normal to mix them up at first. Use the table above as a cheat sheet, and sort real examples a few times until the words feel natural.

The sorting activity below lets learners practice exactly that.

#### Diagram: Sensor or Actuator Sorter

<iframe src="../../sims/sensor-actuator-sorter/main.html" height="446px" width="100%" scrolling="no"></iframe>

[Run the Sensor or Actuator Sorter MicroSim Fullscreen](../../sims/sensor-actuator-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Sensor or Actuator Sorter</summary>
Type: microsim
**sim-id:** sensor-actuator-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish sensors from actuators in a set of 12 board parts by deciding whether each part measures the physical world or changes it.

**Prerequisites:** sensor, actuator, input, output (all defined in the section "Input, Output, Sensors and Actuators" above this block).

**Evidence of Mastery:** The learner places each of 12 parts into one of two groups, "Sensor" or "Actuator". A placement is correct when it matches the Group column in Content. Mastery is 10 of 12 correct on the first attempt. Reading the hint text is exploration, not evidence.

**Misconceptions:** (1) Anything with a light is a sensor. (2) Sensors only measure light. (3) A speaker is an input because sound is involved. (4) A motor measures how fast it spins.

**Instructional Rationale:** Distinguishing needs the learner to look at each part and decide which way information crosses the line between the board and the world. Committing to a group, then seeing the reason, builds the habit of asking "does this measure the world, or change it?".

**Content:**

| # | Part shown to the learner | Group | Why (shown as feedback) |
|---|---------------------------|-------|-------------------------|
| 1 | Accelerometer | Sensor | It measures tilt and shaking and turns them into a signal. |
| 2 | 5x5 LED display | Actuator | It turns signals from the board into light. |
| 3 | Microphone | Sensor | It measures sound and turns it into a signal. |
| 4 | Speaker | Actuator | It turns a signal into moving air that we hear as sound. |
| 5 | Magnetometer (compass) | Sensor | It measures the strength of a magnetic field. |
| 6 | Servo motor | Actuator | It turns a signal into a turning shaft that stops at an angle. |
| 7 | Light sensor | Sensor | It measures how bright the surroundings are. |
| 8 | Buzzer | Actuator | It turns a signal into a loud tone. |
| 9 | Temperature sensor | Sensor | It measures how warm or cool the surroundings are. |
| 10 | Vibration motor | Actuator | It turns a signal into shaking that you can feel. |
| 11 | Touch-sensitive logo | Sensor | It detects a finger touching it. |
| 12 | Fan motor | Actuator | It turns a signal into spinning blades that move air. |

**Provenance:** Items 1 to 5 and 11 are parts of the micro:bit V2 as described in the section "The BBC micro:bit" below. Items 6 to 10 and 12 are common add-on parts, which the chapter's definitions of sensor and actuator cover. The sim labels these six as "common add-on part".

**Rules:** The 12 parts are shown one at a time in a random order chosen when the sim starts. Each part is answered once. Score = number of correct placements. The sim never lists the Group column before the learner answers.

**Learner Activity:**

1. The learner reads the name of the part on screen and the question "Does this part measure the world or change it?".
2. The learner chooses "Sensor" or "Actuator".
3. The sim shows whether the answer was right and the sentence from the Why column.
4. The learner continues to the next part until all 12 are placed.
5. At the end the sim shows the score and lists any parts the learner missed with their Why sentences.

**Feedback:** 12 items, random order, one attempt per item, no re-answering until the learner restarts. Correct: "Correct: <Why sentence>". Incorrect: "Not quite: <Why sentence>". The correct group is revealed immediately after each answer. A running count "Correct so far: n of 12" is shown. At the end: "10 or more: you can tell a sensor from an actuator", otherwise "Try again to improve your score".

**Starting State:** The first part's name is shown with the two choices and the question "Does this part measure the world or change it?". The score reads 0 of 12.

**Chapter Anchors:** The chapter defines a sensor as measuring a physical quantity and producing an input, and an actuator as turning an electrical signal into a physical effect. The chapter lists the micro:bit V2 accelerometer, microphone, speaker, magnetometer, LED display and touch-sensitive logo.
</details>

## The BBC micro:bit

### The Board

The **BBC micro:bit** is a small, inexpensive microcontroller board, small enough to hold in the palm of your hand, designed for teaching. It was created for schools in the United Kingdom by the BBC and partners, and the first version was given to a whole year group of students in 2016. Today it is made and supported by the Micro:bit Educational Foundation and is used by schools around the world.

The micro:bit's strength is that its useful parts are already on the board, so a learner needs no extra wiring to start. It has a grid of 25 LEDs arranged five by five that can show pictures, numbers and scrolling text. It has two buttons labeled A and B, an accelerometer that senses tilt and shaking, and a magnetometer that senses magnetic fields. It also has a wireless radio. With MicroBlocks, the original micro:bit (V1) talks to other boards using a library of simple radio protocol blocks, and the V2 adds the option of standard Bluetooth Low Energy (BLE), described below. Along the bottom edge are connection points, called pins, for connecting the board to outside parts such as motors or sensors. A USB port connects it to a computer and provides power, and a separate connector optionally accepts a small battery pack so that it can be operated independently of a laptop. 

### The micro:bit V2

The **micro:bit V2** is the second version of the board, released in 2020. It keeps everything above and adds a built-in speaker, a built-in microphone, and a touch-sensitive gold logo on the front. It also has a faster processor and more memory than the first version. MicroBlocks works with the earlier version, which has less memory and no speaker or microphone, but this book assumes the V2 because several projects play sounds. The V2 can even be programmed by MicroBlocks over the BLE radio, rather than having to be tethered by a USB cable. This capability is particularly useful when programming the micro:bit V2 is part of a movable robot kit.

With MicroBlocks, the V2 has two ways to send messages wirelessly. It can use the same simple radio protocol as the V1, or it can use BLE to communicate with other microcontrollers, smartphones, tablets, laptops, or any other device that supports the standard BLE protocol. When both boards are programmed with MicroBlocks, even BLE is easy to use: a simplified "BLE Radio" library sends and receives simple text strings and numbers.

| Part | Where it is | Input or output | What it does |
|------|-------------|-----------------|--------------|
| 5x5 LED display | Front | Output | Shows pictures, numbers and text |
| Button A and Button B | Front | Input | Tell the program a button was pressed |
| Touch-sensitive logo | Front | Input | Notices a finger touching it |
| Microphone | Front | Input | Measures sound |
| Speaker | Back | Output | Plays tones and sounds |
| Accelerometer | Back | Input | Measures tilt, shaking and movement |
| Magnetometer | Back | Input | Measures magnetic fields |
| Bluetooth radio | Back | Input and output | Send and receive messages wirelessly |
| Pins on the edge connector | Bottom edge front and back | Input and output | Connect outside parts |
| USB port | Top edge back | Power and data | Connects to a computer and powers the board |
| Battery connector | Back | Power | Lets the board run on a battery pack |

!!! question "Predict"
    The next activity lets you click on parts of the micro:bit to learn what each does. Which part of the board do you think students will be most curious about?

#### Diagram: micro:bit V2 Parts Explorer

<iframe src="../../sims/microbit-v2-parts-explorer/main.html" height="630px" width="100%" scrolling="no"></iframe>

[Run the micro:bit V2 Parts Explorer MicroSim Fullscreen](../../sims/microbit-v2-parts-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>micro:bit V2 Parts Explorer</summary>
Type: infographic
**sim-id:** microbit-v2-parts-explorer<br/>
**Library:** html<br/>
**Status:** Specified<br/>
**Bloom Level:** Remember<br/>
**Bloom Verb:** identify<br/>
**Learning Objective:** The learner will identify each of the 14 parts of the micro:bit V2 shown in this sim and state whether each is an input, an output, both, power, or the processor.

**Prerequisites:** input, output, sensor, actuator, micro:bit V2 (all defined in the sections above this block).

**Evidence of Mastery:** In quiz mode the learner is shown 6 prompts and selects the part that matches each. A selection is correct when it matches the Answer column below. Mastery is 5 of 6 correct on the first attempt. Opening a part's description in explore mode is exploration, not evidence.

**Misconceptions:** (1) The microphone and the speaker are the same part. (2) Buttons are outputs because they "do something". (3) The LED display is a sensor because it shows what is happening.

**Instructional Rationale:** Remembering the board's parts is a recall task, so the learner first sees each part with its role, then is asked to find parts from descriptions, which requires recalling what each one does rather than recognizing a label.

**Content:**

Explore mode shows a picture of the micro:bit V2 with each of these parts selectable. Selecting a part shows its name, its role (Input, Output, Both, Power, or Processor) and its description.

| # | Part | Role | Description shown |
|---|------|------|-------------------|
| 1 | 5x5 LED display | Output | 25 LEDs in a five-by-five grid that show pictures, numbers and text. |
| 2 | Button A | Input | Left button on the front. Tells the program when it is pressed. |
| 3 | Button B | Input | Right button on the front. Tells the program when it is pressed. |
| 4 | Touch-sensitive logo | Input | The gold logo on the front. Notices a finger touching it. |
| 5 | Microphone | Input | Measures sound. |
| 6 | Speaker | Output | Plays tones and sounds. |
| 7 | Accelerometer | Input | Measures tilt, shaking and movement in three directions: x (left and right), y (forward and back) and z (up and down). |
| 8 | Magnetometer | Input | Measures magnetic fields, like a compass. |
| 9 | Bluetooth radio | Input and output | Send and receive messages wirelessly. |
| 10 | Pins on the edge connector | Input and output | Connection points along the bottom edge for adding outside parts. |
| 11 | USB port | Power and data | Connects to a computer, and powers the board. |
| 12 | Battery connector | Power | Connector on the back for a small battery pack. |
| 13 | Reset button | Input | Small button on the back, next to the USB port. Pressing it restarts the board, so the program starts again from the beginning. |
| 14 | Microcontroller (nRF52833) | Processor | The brain of the board: a small computer on one chip, the nRF52833, made by Nordic Semiconductor. It runs your MicroBlocks program, reads the inputs, controls the outputs, and runs the radio. |

Quiz mode prompts, in this order:

| # | Prompt | Answer | Feedback when wrong |
|---|--------|--------|---------------------|
| 1 | Which part shows a picture made of small lights? | 5x5 LED display | The display is an output: it turns signals into light. |
| 2 | Which parts tell the program that a finger pressed them? | Button A and/or Button B | Buttons are inputs: they send information in, not out. |
| 3 | Which part makes sound? | Speaker | The speaker is an output. The microphone is a different part that measures sound. |
| 4 | Which part measures tilt and shaking? | Accelerometer | The accelerometer senses movement and turns it into a signal. |
| 5 | Which part lets the board talk to another board without wires? | Bluetooth radio | The radio can pass messages in both directions (transmit and receive). |
| 6 | Which part powers the board from a computer? | USB port | The USB port carries power, and it also carries data to and from the computer. |

**Provenance:** The part list and descriptions come from the section "The BBC micro:bit" in this chapter, which follows the micro:bit V2 hardware description published by the Micro:bit Educational Foundation at microbit.org. Role labels follow the definitions of input and output in this chapter.

**Rules:** Quiz mode shows the 6 prompts in the fixed order above, one at a time. The learner has one attempt per prompt. Score = number of correct selections. The picture shows the front of the board with a button that flips it to show the back, so the speaker, microphone and battery connector are reachable.

**Learner Activity:**

1. In explore mode, the learner selects any part of the picture and reads its name, role and description.
2. The learner can flip the board to the back and select parts there too.
3. When ready, the learner starts quiz mode. Each prompt is shown with the picture.
4. The learner selects the part that matches the prompt.
5. The sim marks the answer right or wrong and shows the feedback text. The correct part is highlighted after each answer.

**Feedback:** 6 prompts, fixed order, one attempt each. Correct: "Correct: <part name>, <role>". Incorrect: the Feedback when wrong text for that prompt. After each answer the correct part is highlighted. A running count "Correct so far: n of 6" is shown, and at the end the sim reports the score and lists the missed prompts.

**Starting State:** The front of the board is shown with every part selectable and the text "Select a part to learn what it does".

**Chapter Anchors:** The chapter's parts table has 11 rows because it combines Buttons A and B in one row; this sim lists them separately and adds the microcontroller chip and the reset button, so it has 14 parts. The chapter says the micro:bit has a 5x5 grid of 25 LEDs, two buttons A and B, an accelerometer, a magnetometer, a Bluetooth radio, pins on the bottom edge, a USB port and a battery connector. It says the V2 adds a speaker, a microphone and a touch-sensitive logo.
</details>

!!! mascot-tip "Use the Board's Own Display"
    ![Blocksie giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    The 25 LEDs on the board are the easiest way for a student to see a program work, with no extra parts. For early learner success, start with example projects showing some sort of output on the display, and add outside parts later.

## Blocks and Text: Two Ways to Write Programs

Back in the section on programming languages, we described two broad families of programming methods. Now that we know what a board can do, it is time to compare those methods directly.

A **text-based language** is a programming language in which instructions are typed as lines of text following exact rules for spelling, punctuation and layout. Python, C and JavaScript are text-based. A **blocks-based language** is a programming language in which instructions are colored to help distinguish their type, and shaped in ways that can snap together (or not). The shapes themselves show which blocks are commands (perform an action), which are queries (respond with a value), and which perform some other logical role. Scratch, Snap*!* and MicroBlocks are blocks-based. MicroBlocks programs run directly on a microcontroller whereas Scratch and Snap*!* run on a computer. The programming editors for all three languages run on a laptop, tablet or smartphone.

There are several other blocks-based tools for programming microcontrollers, but none of them are "live". They build and compile the code from the laptop or other programming computer into a binary blob, then send that blob to the microcontroller to run. It is more difficult to develop and debug a program when it isn't executing live on the microcontroller.

The most important practical difference, whether using a blocks-based user interface or text-based commands, is what happens when a learner makes a mistake in the grammar of the language or the logical steps of the tasks. A **syntax error** is a mistake in the written form of a program, such as a missing bracket, a missing quote mark or a misspelled keyword, that stops a computer from reading the program at all. In a text-based language, a single missing character can stop a program from running, and the error message may be hard for a beginner to read.

In a blocks-based language, a block that does not fit simply will not snap into place. A learner cannot forget a closing bracket because there is no bracket to forget. That removes the whole category of typing and "syntax" errors, so students can spend more effort on ideas.

A **logic error** occurs when the program can't perform one of its algorithm tasks. These can occur in any programming language, but they are easiest to spot and correct in a "live" programming language. In a live language such as Scratch, Snap*!* and MicroBlocks, programs can be tested immediately, with every added, modified, or deleted block. For compiled programming languages, a functional program must be completed first, then built and compiled (a process that would identify syntax errors), and finally downloaded to the microcontroller to run. If the running program doesn't function as the developer expects, it is far more difficult to guess where it went wrong. Any line or block of the program could be at fault. Testing becomes a lengthy trial and error guessing game.

!!! question "Predict"
    In the next activity, you will look at short pieces of text code and decide for each one whether it will run, fail to be read, or run but do the wrong thing. Before you start, how many of the 8 pieces do you think will have a syntax error?

| Kind of mistake | In a text language | In a blocks language |
|-----------------|--------------------|-----------------------|
| Missing bracket or quote | Syntax error, program will not run | Cannot happen, blocks have no brackets to forget |
| Misspelled command word | Syntax error or "unknown name" error | Cannot happen, blocks are chosen from a palette |
| Block or statement in the wrong place | Syntax error or odd behavior | Block will either not snap in or may produce odd behavior |
| Wrong idea (for example, off by one) | Runs, does the wrong thing | Runs, does the wrong thing |

The last row of the table is the one to remember. Blocks remove syntax errors, but they do not remove **bugs**, which are mistakes in the logic or the idea behind a program. A program built from perfectly snapped blocks can still do the wrong thing. Fixing those is real programming, and it is a skill students build in Chapters 4 and 15. Fortunately, the "live" aspect of MicroBlocks makes it the most intuitive environment for programming and debugging microcontroller applications.

!!! mascot-warning "Blocks Can Still Have Bugs"
    ![Blocksie warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Do not tell students that blocks "can't go wrong", or they will be confused the first time a script behaves strangely. Say instead that blocks can't have typing mistakes, and that finding and fixing bugs is a normal part of the fun.

#### Diagram: Syntax and Logic Error Hunt (Python-like)

<iframe src="../../sims/syntax-error-hunt/main.html" height="560px" width="100%" scrolling="no"></iframe>

[Run the Syntax Error Hunt MicroSim Fullscreen](../../sims/syntax-error-hunt/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Syntax Error Hunt (Python-like)</summary>
Type: microsim
**sim-id:** syntax-error-hunt<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify each of 8 short text-code snippets as "Runs correctly", "Syntax error" or "Runs but is wrong" by comparing the snippet with its stated goal.

**Prerequisites:** syntax error, bug, text-based language, blocks-based language (all defined in the section "Blocks and Text: Two Ways to Write Programs" above this block).

**Evidence of Mastery:** For each of 8 snippets the learner first commits a classification, then the sim reveals the correct one. A classification is correct when it matches the Answer column in Content. Mastery is 7 of 8 correct on the first attempt. Reading the explanation after the answer is exploration, not evidence.

**Misconceptions:** (1) Code that looks neat must work. (2) A program that runs must be right. (3) A syntax error and a bug are the same thing. (4) Blocks programs cannot have any mistakes.

**Instructional Rationale:** Classifying snippets into three kinds makes the learner separate "the computer cannot read this" from "the computer read this and did what it was told, which was wrong". Committing before the reveal exposes the misconception that running means correct.

**Content:**

The snippets are written in a Python-like text language, labeled "illustrative" on screen. Each is shown with its goal.

| # | Snippet | Goal | Answer | Why (shown as feedback) |
|---|---------|------|--------|-------------------------|
| 1 | `print("Hello")` | Show Hello | Runs correctly | The quote marks and brackets are all closed. |
| 2 | `print("Hello"` | Show Hello | Syntax error | The closing bracket is missing, so the computer cannot read the line. |
| 3 | `print("Hello)` | Show Hello | Syntax error | The closing quote mark is missing. |
| 4 | `for i in range(3) print(i)` | Count three times | Syntax error | A colon is missing after the first part of the line. |
| 5 | `x = 5 +` | Add 5 and 3 and store the result | Syntax error | The plus sign has nothing after it to add. |
| 6 | `print("Helo")` | Show Hello | Runs but is wrong | The line is readable, but the word is misspelled, so it shows the wrong word. |
| 7 | `for i in range(3): print(i)` | Show 1, 2, 3 | Runs but is wrong | It shows 0, 1, 2 because counting starts at 0 in Python. |
| 8 | `if x > 5: print("big")` | Show big when x is 5 or more | Runs but is sometimes wrong | When x is exactly 5 the test is false, so nothing is shown. |

After each answer the sim also shows a blocks version of the same snippet: for snippets 2 to 5 it shows the message "Blocks cannot be put together this way", and for the others it shows the matching blocks with the note "Blocks can still have this kind of mistake" on snippets 6 to 8.

**Provenance:** The snippets are illustrative and invented for this sim, written in a Python-like language. The sim labels them "illustrative". Python's counting from 0 in snippet 7 is a documented behavior of that language. Note that MicroBlocks "for" blocks start counting at 1, not 0.

**Rules:** The 8 snippets appear in the fixed order above. Each is answered once. Score = number of correct classifications. The explanation is hidden until the learner has chosen.

**Learner Activity:**

1. The learner reads the snippet and its goal.
2. The learner predicts whether it will run correctly, have a syntax error, or run but be wrong, and chooses one of the three buttons.
3. The sim reveals the correct classification, the Why sentence, and the blocks version.
4. The learner moves to the next snippet.
5. After snippet 8 the sim shows the score and lists missed snippets.

**Feedback:** 8 items, fixed order, one attempt each. Correct: "Correct: <Why sentence>". Incorrect: "Not quite: <Why sentence>". The correct answer is revealed immediately after each choice. A running count "Correct so far: n of 8" is shown. At the end: "7 or more: you can tell the three apart", otherwise "Try again to improve your score".

**Starting State:** Snippet 1 is shown with its goal and three classification buttons. The question on screen is "Will this run, fail to be read, or run but be wrong?".

**Chapter Anchors:** The chapter defines a syntax error as a mistake in the written form that stops a computer from reading the program, and says blocks remove syntax errors but not logic bugs.
</details>

## MicroBlocks

### What MicroBlocks Is

**MicroBlocks** is a free, open-source, blocks-based programming language designed for physical computing on microcontroller boards. It was created by John Maloney, an early developer of Scratch, and Bernat Romagosa, and it is used by students and teachers around the world. Its blocks look and snap together like the blocks in Scratch, but its blocks control a real board with real lights, sound and sensors.

MicroBlocks has three qualities that set it apart. They are worth learning as a set, because together they explain why it suits beginners and attracts advanced professionals who are focused on making, prototyping, and experimenting with ease. The table gives all three, and the next subsections explain each.

| Quality | In one sentence | What it means for a classroom |
|---------|-----------------|--------------------------------|
| Live | Changes take effect on the board instantly | Students see the result of each idea right away |
| Parallel | Many scripts can run at the same time | Students can easily add a new behavior without rewriting the old one |
| Autonomous | Programs keep running without the computer | A finished project can be carried around and shown off |

### Live Programming

**Live programming** means changing a program while it is running on the board and seeing the effect right away. In MicroBlocks, a learner can click a single block and the board carries it out immediately. Editing a script updates the behavior of the board almost at once. There is no separate step to build, compile or upload the program.

Many other tools work in a longer cycle: edit the program, press a button to build it, copy the result to the board, wait, and then see what happened. Each wait, even a short one, breaks a student's train of thought. With live programming the loop shrinks to a click.

A worked example: a student wants to know what a "display a smiley" block does. In a build-and-upload tool they would assemble a program, send it to the board and wait. They might forget to include steps to trigger the smiley face to appear. In MicroBlocks they click the block and the smiley appears on the board's display straight away. If it is the wrong picture, they change it and click again. This is the same predict-try-compare cycle that Chapter 4 formalizes: guess, click, look, adjust.

!!! mascot-thinking "A Block Is a Question You Can Ask the Board"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Because blocks run the moment you click them, every click is a tiny experiment that answers "what do you think will happen?" in a second or two. That is why this book can ask for a prediction before almost every step.

### Parallel Programming

**Parallel programming** means writing a program as several independent scripts that run at the same time, with each script doing its own job. A micro:bit does not have multiple processors, so it does this by switching between scripts so quickly that they appear to run at once. For a learner, the effect is the same as having many helpers working side by side.

Here is a worked example. Suppose a student wants a board that blinks a light over and over and also plays a sound whenever a button is pressed. In a language that runs one list of instructions in order, the blinking would have to be tangled together with the button check, or the board could miss a press while waiting. Also, the blinking would be interrupted while the sound is playing. In MicroBlocks, the student writes two short scripts: one that blinks forever, and one that waits for the button then plays a sound if pressed. Neither needs to know about the other.

!!! question "Predict"
    A board has two scripts at once. One keeps a light blinking. The other plays a sound when button A is pressed. What do you think happens to the blinking while the sound is playing?

Whatever the student guesses, they will be able to test it directly in the next hands-on chapters, and Chapter 14 returns to parallel scripts in depth, including how they coordinate with messages.

### Autonomous Programs

An **autonomous program** is one that keeps running on the board after the board is unplugged from the computer. MicroBlocks stores the program on the board itself as it is being written. Once a learner has built a project they are happy with, they can simply disconnect the board from the computer. They can power the board from a small battery pack, or apply power through the USB port from a laptop or a USB wall adapter. (A USB power bank made for charging phones usually doesn't work: it turns itself off because the board uses so little electricity.) It's easy to transport in a pocket or a backpack, and the program carries on without a computer whenever power is applied. Chapter 5 builds the first such project, a robot face that shows different emotions.

This matters for motivation. A project that can leave the computer becomes a thing a student owns: they can show a friend, wear it, or take it home. That sense of ownership is a large part of why physical computing builds confidence. Another magical aspect of MicroBlocks is that students can share their project with others simply by sharing their micro:bit board. Students can select "Open from board" from the MicroBlocks File menu, then connect the board to the computer, and very quickly the blocks of the program reappear in the editor window. The board acts like a USB memory stick for easily sharing various files across different computers.

### Hardware-Agnostic Language

A **hardware-agnostic language** is a language that works the same way on many different kinds of hardware. MicroBlocks runs on a range of boards, including the micro:bit and other nRF52 boards, the Raspberry Pi Pico (both versions), various ESP32 boards, and hardware with other popular microcontroller chips such as STM32 and SAMD21. The blocks for a given job are the same on each, although boards differ in which parts they have, resulting in different functions they can or cannot support. A board with no speaker, for example, cannot play a sound, so those blocks do nothing useful on it. A board with no wireless radio cannot pass messages to other boards (unless a radio is attached as an added module).

For educators this means that skills transfer rather than only being associated with specific vendor boards and kits. A student who learns on a micro:bit can move to another board without learning a new language, and a school can choose boards based on cost or availability instead of being locked into one.

| Feature | micro:bit V2 | A board without a built-in display |
|---------|--------------|--------------------------------------|
| Same blocks for loops, decisions, variables | Yes | Yes |
| Display blocks show pictures on the board | Yes | Needs an outside display attached |
| Speaker blocks play sound | Yes | Needs an outside speaker attached |

## Putting It All Together

Here is the chain of ideas from this chapter. A **computer** follows a **program**, an **algorithm** written in a **programming language**. Computers run on **electricity** and send information as **electrical signals**. A **microcontroller** is a small computer on one chip, and a **microcontroller board** such as the **micro:bit** includes many support parts that make it immediately usable. Using **sensors** (which create **inputs**) and **actuators** (which carry out **outputs**), a board takes part in **physical computing**. **MicroBlocks** is a **blocks-based language** that helps students avoid syntax errors. Among blocks-based languages for programming microcontrollers, it is uniquely **live**, **parallel**, **autonomous** and **hardware-agnostic**.

!!! mascot-celebration "You Know the Big Picture"
    ![Blocksie celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now explain what a microcontroller does, how a sensor differs from an actuator, and why MicroBlocks benefits from being live, parallel and autonomous. That is the whole map for the rest of the book.

### Questions to Reflect On

1. Which everyday device in your own classroom or home would make the best first example of a sensor and an actuator working together?
2. Which of the three MicroBlocks qualities (live, parallel, autonomous) do you expect to matter most to your learners, and why?
3. Where in your teaching could a "write instructions, follow them literally" activity like "Draw A House" help students see what an algorithm is?
4. What word from this chapter are you least sure you could explain to a ten-year-old, and how might a quick drawing or action help?

!!! note "Share With Your Students"
    A computer follows a list of steps called a program. A tiny computer on one chip is called a microcontroller, and the micro:bit is a board built around one. Sensors let it notice things like tilt, sound and buttons. Actuators let it do things like show light and make sound. In MicroBlocks you snap blocks together, click them, and see the board react right away.
