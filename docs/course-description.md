# Course Description

**Title:** Learning MicroBlocks

**Target Audience:** Beginners to programming and physical computing: upper
elementary and middle school students (roughly ages 10–14) learning in a
classroom, club or at home, plus the teachers, parents and adult hobbyists who
guide them. The material also suits adult beginners who want a gentle,
hands-on introduction to microcontrollers.

**Prerequisites:** None. Learners need basic computer skills (using a mouse,
a web browser and a file explorer). No prior programming or electronics
experience is assumed. Hardware needed: a computer with a USB port, a USB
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
in one sitting, so teachers can use them directly as classroom activities.

Physical computing connects code to real phenomena such as gravity, magnetism,
voltage and sound waves, so this course is also a doorway into science and
mathematics. Learners who finish it will be able to read sensor data, reason
about it, and turn their own ideas into working devices, a foundation that
carries over to text-based languages and to more advanced electronics.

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
- **Projects:** mood badge, scrolling billboard, heartbeat, falling sand,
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

## Learning Outcomes

After completing this course, students will be able to:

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

### Analyze
*Breaking material into constituent parts and determining how the parts relate to one another and to an overall structure or purpose.*

- Break a finished project into its scripts and explain the job of each one
- Debug a project that only works some of the time by tracing the order in
  which parallel scripts run
- Compare different ways of solving the same task (drawing letters by hand
  vs. `display character` vs. `scroll`) and the trade-offs of each
- Examine noisy sensor data and decide whether averaging is needed
- Work out the rule that maps a Maya digit to dots and lines on the display

### Evaluate
*Making judgments based on criteria and standards through checking and critiquing.*

- Judge whether a program is well structured, and replace duplicated blocks
  with loops or custom blocks
- Assess whether a sensor threshold is reliable and adjust it by testing
- Critique a game's design for fairness and fun, and propose rule changes
- Decide which sensor best fits a project idea, considering accuracy and
  environment (for example, light level vs. tilt for an instrument)
- Check a measurement (such as a battery reading) against an expected value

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

## Source and Credit

The project sequence for this course follows *Microbook* by Bernat Romagosa
Carrasquer, published at <https://gitlab.com/bromagosa/microbook> under the
Creative Commons Attribution-ShareAlike 4.0 International license
(CC BY-SA 4.0).
