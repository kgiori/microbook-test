---
title: "Make a Robot Show Emotions"
description: "Draw faces on the 5x5 LED display, choose emotions with buttons A, B and A+B, and run a robot face from batteries."
generated_by: claude skill chapter-content-generator
updated_manually_by: Kathy Giori
date: "2026-12-28 22:50:12"
version: 1.11
---

# Make a Robot Show Emotions

## Summary

Draws images on the 5x5 LED display, responds to buttons, and powers the board from batteries to give a robot face emotions, one part of a Make a Robot project. It delivers the first quick visible win: students attach the micro:bit and a battery pack to a robot they build from cardboard and craft materials. Building the robot body is outside this book, but workshop photos show how fun it is. After this chapter, students can draw emotions on the display, change them with buttons and run a program away from the computer.

## Concepts Covered

This chapter covers the following 19 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| LED | 61 |
| 5x5 LED Display | 60 |
| Pixel | 22 |
| X and Y Coordinates | 21 |
| Plot Pixel | 8 |
| LED Display Library | 33 |
| Drawing an Image | 14 |
| Unplot Pixel | 2 |
| Clear Display | 5 |
| TFT and OLED Screens | 1 |
| Buttons A and B | 5 |
| Button Press | 4 |
| When Button Pressed Hat | 3 |
| Voltage | 26 |
| Battery | 18 |
| Battery Pack Power | 13 |
| Unplugged Operation | 6 |
| Robot Face Emotions Project | 1 |
| Make a Robot Project | 4 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Physical Computing and MicroBlocks](../01-physical-computing-microblocks/index.md)
- [Chapter 3: Getting Set Up](../03-getting-set-up/index.md)
- [Chapter 4: Blocks, Scripts and Predictions](../04-blocks-scripts-predictions/index.md)

---

!!! mascot-welcome "Give your robot a face"
    ![Blocksie waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter your robot will show how it feels, using the feelings you choose, when you press its buttons. It will do it on battery power, with no computer attached. What do you think will happen when you press both buttons at once?

In Chapter 4 you made one LED blink. This chapter uses all 25 of them to make faces. The faces are one part of a bigger **Make a Robot** project: you build a robot body from cardboard and craft supplies, and the micro:bit becomes its face and brain. Here is the plan:

- **Understand the display:** it is a grid of 25 tiny lights, and a face is a pattern of lights that are on and off.
- **Draw faces:** pick a face from a menu, or draw your own.
- **Choose feelings with buttons:** button A, button B and both together each show a feeling that you choose.
- **Cut the cord:** run the robot from a battery pack so it can go anywhere.

Keep a micro:bit (or Boardie) connected to MicroBlocks, and follow along. Boardie works for everything except the battery section, because a virtual board has no battery.

## The Display Is a Grid of Lights

An **LED** (light-emitting diode) is a small electronic part that gives off light when a little electricity flows through it. The power light on a phone charger and the lights on a bike are LEDs. They are bright and use very little power, so a small battery can keep them lit for a long time.

The micro:bit has 25 LEDs on its front, arranged in five rows of five. Together they are called the **5x5 LED display**. Each LED is either on or off, and your program controls each one on its own. That is all the display can do, but 25 lights make a surprising number of pictures. A face is one of them.

You already know the easiest way to control those lights. The **display** block from Chapter 3 shows a small 5x5 grid right on the block. Each square stands for one LED: a red square is on and a dark square is off. Click a square to switch it on or off.

![A display block with red squares that draw a smiling face: two eyes and a mouth](../../img/examples/ch03/display-smile.png)

A new `display` block already shows a smiley face, as in the picture. Click a square to change it, and click it again to change it back, so you never have to start over. Click the block itself to see the picture on the board.

Each LED is one dot of the picture, which is called a **pixel**. When a block needs to name one pixel, MicroBlocks uses two numbers, **x** and **y**, called its **x and y coordinates**. The number x counts across from the left and the number y counts down from the top, so (1, 1) is the top left corner and (5, 5) is the bottom right. You have already seen these numbers on the `plot` block in Chapter 4.

!!! tip "Challenge: give your smiley a nose"
    The **plot** block turns on one LED, and its two inputs are the x and y numbers of that LED. Snap a `plot` block under your `display` block to add a nose to the smiley face, then click the stack to run it from the top. Predict the x and y numbers before you type them. Which numbers did you use?

!!! mascot-thinking "A face is just a pattern"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The display doesn't know it is showing a face. It only knows which of its 25 lights are on, and we are the ones who see eyes and a mouth. Every picture on the display, from a heart to a letter, works the same way.

## Faces from the LED Display Library

Clicking squares is great when you want your own design, but there is a quicker way when you want a classic face. The **LED Display library** is the set of blocks for drawing on the display. It is one of the two libraries MicroBlocks opens for you when you connect a micro:bit. **Drawing an image** means putting a whole picture on the display with one block. The `display` block does it by clicking squares. The **display image** block does it from a drop-down menu of ready-made pictures.

The menu holds hearts, a house, a duck and more, and it includes nine faces: `happy`, `sad`, `confused`, `angry`, `asleep`, `surprised`, `silly`, `fabulous` and `meh`. Click the small arrow at the end of the `display image` block and two more inputs appear, `x` and `y`. They shift where the picture is drawn. That helps if your display is larger than 5x5 or you want to animate an image, but you don't need them in this chapter.

!!! question "Predict"
    Drag a `display image` block into the scripting area and choose `surprised`. Draw what you expect it to look like before you run it. Does a surprised face need a round mouth or a flat one?

Click the block and compare the board with your guess. Then try the other faces on the menu. Which one would your robot use when something goes wrong?

Now let's customize a ready-made face. You used `plot` to add a nose to the smiley. Its opposite is the **unplot** block, which turns one LED off. Put it *under* a `display image` block, so the face is drawn first and then changed.

Here is a hint. In the `happy` face the eyes are at (2, 2) and (4, 2), so turning off one of those makes it wink. Pick any face you like, though.

!!! question "Predict"
    Pick a face from the menu. Which LED would you turn off to make the face wink?

Stack an `unplot` block under your `display image` block and type in the x and y numbers. Click the stack to run it from the top. Did the face end up the way you pictured it? If it didn't, the number you chose may have been one off. Check which way x and y count, and try again. What happens if you swap the two blocks so the `unplot` is first?

To wipe the display completely, use the **clear display** block, which turns all 25 LEDs off. Click it while your face is showing and the board goes dark. A blank display makes a robot look switched off.

!!! mascot-tip "Test without a hat"
    ![Blocksie sharing a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    You don't need a hat block to try out a small stack. Click anywhere on the stack and MicroBlocks runs it from top to bottom, so you can test a face before you build the rest of your robot.

!!! note "Boards with a screen"
    Some boards have a TFT or OLED screen instead of 25 LEDs. Boardie, the virtual board, shows the 5x5 picture on your computer screen. The LED Display library works the same way on real TFT and OLED screens, so it "just works". You can keep drawing with 5x5 faces for now, and come back to the screen's extra abilities later.

## Three Buttons, Three Feelings

A **button press** is the moment a finger pushes a button down. Your micro:bit has **buttons A and B** on its front, one on each side of the display. In Chapter 4 you learned that a hat block starts a script when something happens. The **when button pressed** hat block waits for a button press, and then runs the script under it once. Its drop-down menu has three choices: **A**, **B** and **A+B**, which means both buttons pressed together. Boardie has all three choices too.

Now it is your turn to decide. A robot can have any feelings you like, and you choose one for each of the three button choices: **A**, **B** and **A+B**. Think about which feelings suit your robot's personality. Is it grumpy, shy, silly or proud?

For each feeling, ask the same question: is there a face on the `display image` menu that already looks right? If there is, use that block. If there isn't, draw your own expression by clicking squares on a `display` block, as you did earlier in this chapter. Either way, the face goes under the hat block. Write your plan before you build. You can copy this table onto paper:

| Press | The feeling I chose | How I'll show it (menu face, or my own drawing) |
|-------|---------------------|-----------------------------------------------|
| Button A | | |
| Button B | | |
| Buttons A+B | | |

Here is one example of a finished plan. Yours can be completely different. Button A shows `happy` and button B shows `sad`, both from the menu. Buttons A+B show a winking face that the student drew by hand, because no menu face winks. Under the drawing, the student added a `wait 400 millisecs` block and a `display image happy` block. The eye closes for a moment and then opens again, which looks more like a real wink than an eye that stays shut.

<div class="script-figure" markdown="1">

![Three scripts. When button A is pressed, display image happy. When button B is pressed, display image sad. When buttons A+B are pressed, a display block with red squares draws a winking smile with one eye, then wait 400 millisecs, then display image happy.](../../img/examples/ch05/robot-faces.png)

[Download the three scripts](../../img/examples/ch05/robot-faces.png){ download } and drag the file into MicroBlocks to run them.
{ .script-hint }

</div>

To build your own, repeat these steps for each button choice in your plan:

1. From the **Control** category, drag **when button A pressed** into the scripting area. Use the hat's menu to choose **A**, **B** or **A+B**.
2. From the **LED Display** library, drag a **display image** block under the hat and choose your face from its menu. Or drag a **display** block under the hat and click squares to draw your own.
3. Click the face blocks one at a time to check that each looks the way you meant, and change anything that doesn't.

!!! question "Predict"
    What will the board show before you press anything? When you press each button choice in your plan, which of your faces do you expect to see?

Press the buttons and watch the board. Was your prediction right? Before any press nothing has told the display to show anything, so it stays dark (unless a picture from earlier is still on it). Each press changes the face, and the new face stays until the next press replaces it. Nothing clears the display in between, because each face block draws over the whole display.

If the face for A flashes before the face for A+B, you pressed A a tiny moment before B. Try pressing both buttons at the same instant.

!!! mascot-thinking "Waiting for the right moment"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Think of your robot as a little event machine. Nothing happens until a button press says "now", and then the matching script runs. All three scripts wait at the same time, just like the two blinkers in Chapter 4.

Finished early? Show your robot to a partner without telling them the feelings. Can your partner guess each feeling from the face alone? If one is hard to guess, change a few squares or choose a different menu face, and let them guess again.

## Going Unplugged (Autonomous Mode)

A robot that is stuck to your laptop by a cable can't go anywhere, so now let's cut the cord. In [Chapter 1](../01-physical-computing-microblocks/index.md#autonomous-programs) you learned that MicroBlocks stores and executes your program on the board itself as you write it. That is why the program keeps running when the board is disconnected from the computer. This is called **unplugged operation**, or **autonomous mode**: the board runs your scripts on its own, with no MicroBlocks window controlling it.

The board still needs power. A **battery** is a stored supply of electrical energy. A **battery pack** is a plastic holder that holds one or more batteries and has wires with a plug on the end. **Battery pack power** means the board gets its electricity from that pack instead of from the computer. The micro:bit has a small white socket called the battery connector, and a battery pack plugs into it. The plug is shaped to fit only one way, so don't force it.

You can power the board in several ways, and your scripts work the same way with all of them.

| Power source | How it connects | Notes |
|--------------|-----------------|-------|
| Two AAA batteries in a holder | White JST plug into the battery connector | The most common choice for just a micro:bit |
| An extension board with its own battery holder | The batteries power the micro:bit through the board (pins 3V and GND) | Examples: Elecfreaks ring:bit (three AAA batteries) and Keyestudio mini servo expansion shield (four AAA batteries) |
| A rechargeable LiPo pack | White JST plug into the battery connector | You can recharge it, but its thin wires break easily, so handle it gently |
| Other battery holders and shields | White JST plug or connection to 3V and GND | Several sizes exist |
| USB cable to a laptop | USB port on the board | Works even if MicroBlocks isn't open |
| USB cable to a wall power adapter | USB port on the board | A USB wall adapter works |

The board is designed to run on 3.3 volts from a battery pack or 5 volts from a USB cable. Two AAA batteries give about 3 volts, which is just right for the micro:bit board. If you need a reminder of what a volt is, look at the water-pipe picture in [Chapter 1](../01-physical-computing-microblocks/index.md#electricity).

Here is what a 2xAAA battery pack looks like by itself, and then plugged in. Push the white plug into the white socket marked **BATTERY** on the board. A cardboard holder like the one in the photos can keep the pack attached to the back of the board. The cardboard wraps around to the front, with the buttons poking through its holes.

<div class="photo-row" markdown="1">

<figure markdown="1">
![A black battery pack for two AAA batteries with a red wire and a black wire ending in a small white plug.](../../img/chapters/ch05/battery-pack-2xaaa.jpg)
<figcaption>A 2xAAA battery pack with its white plug</figcaption>
</figure>

<figure markdown="1">
![The front of a micro:bit held in a green cardboard holder, with the battery plug at the top and the LED display showing a happy face.](../../img/chapters/ch05/microbit-with-battery-front.jpg)
<figcaption>Front: the board runs on batteries and shows a happy face</figcaption>
</figure>

<figure markdown="1">
![The back of the same board with the white plug pushed into the battery socket and the battery pack wrapped in green cardboard behind it.](../../img/chapters/ch05/microbit-with-battery-back.jpg)
<figcaption>Back: the plug in the BATTERY socket, with the pack held on by the cardboard</figcaption>
</figure>

</div>

The pictured board is not plugged into a computer at all. Its robot face comes from the battery alone.

A second option is an extension board with a battery holder built in. The micro:bit screws onto the front of the board. Some boards hold three AAA batteries, like the [Elecfreaks **ring:bit 2**](https://shop.elecfreaks.com/products/elecfreaks-micro-bit-ring-bit-v2), and some hold four AAA batteries, like the [Keyestudio mini servo expansion shield](https://www.keyestudio.com/products/ks4042-foxbit-mini-3-channel-servo-expansion-board-compatible-with-microbit). Many add connectors for servo motors and RGB lights. The shield holds more batteries because the add-on components, especially servos, draw more power than the micro:bit. You don't need the exact products in the photos. Look for a micro:bit-compatible shield with a battery holder.

A third option is a **LiPo** (lithium polymer) pack, which you can recharge instead of replacing the batteries. Some LiPo packs come with the same white plug, so they connect to the battery socket just like the AAA pack. The pack in the photos is marked 3.7V 500mAh. Its thin wires are the weak spot: they can snap off where they leave the pack, so handle the pack gently and don't tug on the cable.

The photos below show all four options together. Each one powers a micro:bit that shows the same happy face.

<figure class="photo-wide" markdown="1">
![Four micro:bit boards, each showing a happy face. In the back row are a black four-battery extension board, a micro:bit with a 2xAAA pack on a red and black cable, and a micro:bit on a white ring:bit 2 board with two blue lights. In front is a micro:bit connected to a flat yellow LiPo pack.](../../img/chapters/ch05/four-options-front.jpg)
<figcaption>Front. Back row, left to right: four-battery extension board, 2xAAA pack, ring:bit 2 (3xAAA). In front: a LiPo pack with its micro:bit</figcaption>
</figure>

<figure class="photo-wide" markdown="1">
![The backs of the same four power options. In the back row are a ring:bit 2 holder with three orange AAA batteries, a green cardboard holder with the 2xAAA pack, and a black holder with four AAA batteries. In front is the back of a micro:bit connected by a white plug to a flat yellow LiPo pack.](../../img/chapters/ch05/four-options-back.jpg)
<figcaption>Back. Back row, left to right: ring:bit 2 (3xAAA), 2xAAA pack, four-battery extension board. In front: the back of a micro:bit and its LiPo pack</figcaption>
</figure>

!!! note "More batteries, more power for motors"
    All four options give the micro:bit the right voltage, so your face scripts work the same on each one. The difference is how much **current** (the flow of electricity) they can supply. A few LEDs need very little. Servo motors, DC motors and long strands of NeoPixel RGB LEDs draw much more, and they pull extra when they start up. Boards with three or four AAA batteries can supply that, which is why robots with motors often use them.

!!! mascot-warning "Not a phone power bank"
    ![Blocksie warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A USB power bank made for charging phones will power the micro:bit for a moment and then turn itself off, because the board uses so little electricity that the power bank thinks nothing is connected. Use a battery pack or a plain USB wall adapter instead.

Now let's give the robot a face the moment it wakes up. Every `when started` hat runs when the board gets power, so use a `when started` hat to set the first face. A sleeping robot is one idea, shown here with the `asleep` face. Choose whatever first face suits your robot.

<div class="script-figure" markdown="1">

![When started, display image asleep](../../img/examples/ch05/robot-wakes-up.png)

[Download script](../../img/examples/ch05/robot-wakes-up.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>

!!! question "Predict"
    With this script and your three button scripts on the board, you unplug the USB cable and plug in a battery pack. What will the display show? What do you have to do to change the face?

Try it on a real board. The sleeping face appears shortly after the batteries are connected (the board's three-letter name will scroll across the display first). The buttons still wake up the robot to show how it is feeling. If the LEDs don't light up, check that the white plug is pushed all the way in and that the batteries are fresh. If your script runs on Boardie but not the micro:bit, try a neighbor's battery pack to rule out a hardware problem.

## Put the Face on a Robot

Your **robot face emotions project** is now complete: three feelings that you chose, one for each button choice, and a program that starts on its own. It is one element of the larger **Make a Robot project**, where students give the face a body. They attach the micro:bit and battery pack to a robot made from cardboard and craft materials, and then use the buttons to let the robot show how it feels. Building the robot body is outside the scope of this book, but the photos below show how much fun it is.

A few things to keep in mind when you attach the board:

- Cut a window so the LED display shows, and keep both buttons where a finger can reach them.
- Fasten the battery pack so its wire doesn't get pulled out of the board's socket.
- Make sure you can still plug in the USB cable, because you will want to change the program again.

!!! note "Teacher note: craft supplies"
    The workshop robots were made from colored paper, cardboard, pipe cleaners, tape, scissors, markers, and felt or other fabrics. Any scrap material works. Ask students to name their robot and to decide which three feelings it will show before they start building.

## Robots Made at a Workshop

Students at a workshop turned a micro:bit, a battery pack and craft supplies into robots, and each robot uses the LED display as its face. Let students build the whole robot from craft materials. You'll see how creative they can be!

<div class="scrapbook" markdown="1">

![A robot made from a box wrapped in brown paper, with a pencil-drawn astronaut, a black pipe-cleaner antenna, and a micro:bit whose LED display glows through a cut-out window](../../img/chapters/ch05/01-brown-paper-astronaut-robot.jpg)

![A yellow box robot named Wall-E with a drawn face, brown-and-black pipe-cleaner antennae, and a micro:bit on top with a battery pack wire and a face on its LED display](../../img/chapters/ch05/04-wall-e-yellow-box-robot.jpg)

![A green paper robot shaped like a blob, with a micro:bit and battery wire in a cut-out window, an orange pipe-cleaner ear, and a student's hand resting on it](../../img/chapters/ch05/02-green-blob-robot-with-hand.jpg)

![A red paper robot with a pink paper bow, black and yellow pipe-cleaner arms and a micro:bit display glowing through a square window, standing on a brown body with a colorful strip](../../img/chapters/ch05/05-red-robot-with-bow.jpg)

![Two students' hands holding a robot body covered in blue tape, with green pipe-cleaner legs and a micro:bit showing a face on its display](../../img/chapters/ch05/03-blue-taped-robot-body-held.jpg)

![A white paper robot with long ears, a pink paper bow tie and a micro:bit with a battery wire, while a student's finger presses a pink paper button](../../img/chapters/ch05/06-white-paper-robot-finger-on-button.jpg)

![A student pointing at MicroBlocks display image blocks on a computer screen, next to a yellow robot with pipe-cleaner hair whose micro:bit shows a face](../../img/chapters/ch05/07-student-pointing-at-blocks-yellow-robot.jpg)

</div>

## What You Can Do Now

You gave a robot a face, three feelings and the freedom to go anywhere. Here is the chapter in one picture:

| You want to | Use | Remember |
|-------------|-----|----------|
| Change one LED | `plot x _ y _` or `unplot x _ y _` | (1, 1) is the top left; x goes across and y goes down |
| Turn every LED off | `clear display` | A blank display looks switched off |
| Show a ready-made picture | `display image` | The menu includes nine faces |
| Draw your own picture | `display` | Click squares on the block |
| React to a button | `when button pressed` | Choose A, B or A+B |
| Set a first face at power-up | `when started` | It runs when the board gets power |
| Go without the computer | A battery pack or USB wall adapter | Not a phone power bank |

!!! mascot-celebration "Your robot has feelings"
    ![Blocksie celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You drew a face on a 5x5 display, chose faces from the library, chose three emotions for A, B and A+B, and ran it all from a battery. In the next chapter we'll make the display scroll words and keep time.

Before moving on, make sure you can:

- Say which corner is (1, 1), and use `plot` and `unplot` to change one LED
- Show a face with the `display image` block and design your own with the `display` block
- Make button A, button B and buttons A+B each show a different face
- Power a micro:bit from a battery pack and say which kinds of USB power won't work
- Describe how the robot face emotions project fits into a Make a Robot project
