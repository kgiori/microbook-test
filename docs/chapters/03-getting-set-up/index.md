---
title: "Getting Set Up"
description: "How to prepare laptops and micro:bits before the first class, connect a board over USB or Bluetooth, fix the most common connection problems, and have students make their micro:bit smile in the first few minutes of day one."
generated_by: claude skill chapter-content-generator
updated_manually_by: Kathy Giori
date: "2026-12-16 10:30:00"
version: 1.11
---

# Getting Set Up

## Summary

Walks through running MicroBlocks in the browser or as an app, installing firmware, connecting a board over USB or Bluetooth, and finding blocks, categories and libraries. It removes the setup hurdles that most often derail a first session. After this chapter, readers can get a board connected and ready to program on any computer.

## Concepts Covered

This chapter covers the following 24 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Programming Environment | 501 |
| Web Browser | 2 |
| MicroBlocks Web App | 1 |
| MicroBlocks Desktop App | 1 |
| Settings Menu | 119 |
| USB Cable | 217 |
| USB Connection | 216 |
| MICROBIT Drive | 110 |
| Firmware | 110 |
| Updating Board Firmware | 109 |
| Serial Port | 105 |
| Connection Status Icon | 103 |
| Connecting a Board | 102 |
| Linux Serial Permissions | 2 |
| Bluetooth Low Energy | 3 |
| Wireless BLE Connection | 2 |
| Scripting Area | 155 |
| Block | 473 |
| Block Palette | 121 |
| Block Category | 111 |
| Library | 76 |
| Library Browser | 36 |
| Loading a Library | 35 |
| Advanced Mode | 9 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Physical Computing and MicroBlocks](../01-physical-computing-microblocks/index.md)

---

!!! mascot-welcome "Let's make something smile"
    ![Blocksie waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    In a little while, a tiny computer is going to look up at you and smile, because you drew its face and told it to. All we need is a laptop, a cable and a micro:bit. When those three start talking to each other, what do you think will happen?

This chapter has two parts. [Part 1](#part-1-before-day-one) is for you, the teacher, and anyone from IT who helps you. It happens before students arrive. [Part 2](#part-2-day-one) is day one itself, and it is written for students, so you can read it with them or hand it to them.

The division is deliberate. Installing software and updating boards are necessary, but they make a poor first impression of programming. If that work is done ahead of time, the first thing your students experience is a board that works.

## Part 1: Before Day One

### Two Halves of One Tool

MicroBlocks lives in two places at once. On the laptop is the **programming environment**: the window where you see blocks, drag them around and click them. On the micro:bit is a small program that listens to the laptop and carries out what the blocks say.

Getting set up means getting both halves in place and then connecting them:

1. Put the programming environment on each laptop.
2. Put the MicroBlocks firmware on each micro:bit.
3. Connect the two with a USB cable, or with Bluetooth.

![A laptop with MicroBlocks open in Chrome, connected by a USB cable and a small adapter to a micro:bit with a three-letter code sticker on it](../../img/chapters/ch03/laptop-cable-microbit.jpg)

*The whole kit: a laptop, a USB cable and a micro:bit. This laptop needs a small adapter for the cable to fit, so check what your laptops need.*

### Putting MicroBlocks on the Laptops

School laptops and Chromebooks both work well. There are two ways to run the programming environment on them, and students see the same blocks either way.

The **MicroBlocks web app** runs in a **web browser**, the program you use to visit websites. Open [microblocks.fun](https://microblocks.fun) and click **Run**, and you are programming. There is nothing to download. For a classroom, take one more minute and install it:

1. Open MicroBlocks in Chrome.
2. Click the **Install** button near the right end of the address bar. It's circled in yellow below.
3. Confirm. MicroBlocks opens in its own window and gets its own application icon.

![MicroBlocks open in Chrome, with the Install button near the right end of the address bar circled in yellow](../../img/chapters/ch03/chrome-install-icon.png)

Installed this way, it also works when the school's internet is slow or down. On a Chromebook, this is the way to go.

The **MicroBlocks desktop app** is a regular application that you download and install, with versions for Windows, macOS and Linux. Get it from [microblocks.fun/download](https://microblocks.fun/download), and see [Get Started](https://microblocks.fun/get-started) for notes on your operating system. It also works without internet.

Whichever you choose, finish by making sure there is a MicroBlocks icon that students can find and click. "Click the bunny" (the MicroBlocks logo that is named "Rosa") is a much better first instruction than a web address.

![The MicroBlocks app icon on a Mac: a white bunny with long ears and two front teeth, drawn in black outline on a light gray rounded square](../../img/chapters/ch03/mac-app-icon.png){ width="180" }

*The MicroBlocks app icon on a Mac.*

#### Which browser?

The browser matters, because not every browser can talk to external hardware. Two browser features are involved: one for devices connected using a USB cable (called WebSerial) and one for devices that can communicate over Bluetooth (called WebBLE). Chrome and Edge support both. Firefox added support for USB recently, so it is less tested, and it does not support Bluetooth connections. Safari supports neither.

| Browser | Connect with USB | Connect with Bluetooth |
|---------|:----------------:|:----------------------:|
| Chrome *(recommended)* | Yes | Yes |
| Edge | Yes | Yes |
| Firefox | Yes, but newer and less tested | No |
| Safari | No | No |

On a Mac, this is an easy one to trip over, because Safari is often the default browser, yet [https://microblocks.fun/run](https://microblocks.fun/run) can't enable hardware connectivity when opened with Safari. Fortunately, the MicroBlocks desktop app supports USB and Bluetooth on all operating systems, so installing it avoids the problem of browser differences altogether.

### Installing the Firmware

**Firmware** is software that is stored on a device and runs as soon as the device powers on. A new micro:bit arrives with firmware that knows nothing about MicroBlocks. Luckily, installing the MicroBlocks firmware takes just a few seconds and only has to be done once before students can use the board. Installing firmware on a micro:bit leverages the operating system file manager and a drag and drop operation. Some boards require specific button presses, others can be flashed easily right from within the MicroBlocks IDE. In summary, some boards are more cumbersome than others. It saves time and potential headaches if a teacher or IT staff member performs the initial firmware installation and future upgrades (approximately once or twice a year when the MicroBlocks IDE stable release is updated). One other potential conflict is if the board is programmed using some other programming environment (such as MakeCode, MicroPython, or Arduino) which will overwrite the MicroBlocks firmware. If students switch environments often, it might be worthwhile to teach students how to install the MicroBlocks firmware as well.

Install firmware from the **settings menu**, which is the gear icon at the top left of the MicroBlocks window. When you plug a micro:bit into a computer, it also appears as a drive named **MICROBIT**, much like a memory stick. **Updating the board's firmware** requires saving a file from MicroBlocks and dropping it onto that drive:

1. Plug the micro:bit into the laptop with a USB cable. Look for a drive called **MICROBIT**.

2. In MicroBlocks, click the **gear icon** and choose **update firmware on board**.

    ![The MicroBlocks settings menu with the option update firmware on board highlighted](../../img/chapters/ch03/update-firmware-menu.png){ width="270" }

3. Select **micro:bit** and click **OK**. MicroBlocks tells you a file is coming.

    ![A MicroBlocks message titled Firmware Install that says: Save the firmware file when prompted](../../img/chapters/ch03/firmware-install-message.png){ width="360" }

4. Click **Ok**, then save the file. Your Downloads folder is a good place for it. Its name ends in `.hex`. On a Mac, Chrome may add the line "this site can see edits you make." That's expected, so click **Save**.

    ![A Mac Save As window with a file name ending in .hex, the Downloads folder chosen and a Save button](../../img/chapters/ch03/firmware-save-dialog.png){ width="460" }

5. MicroBlocks reminds you what to do next.

    ![A MicroBlocks message that says: Drag the firmware file you just saved to the MICROBIT drive](../../img/chapters/ch03/firmware-drag-message.png){ width="360" }

6. Drag the file onto the **MICROBIT** drive. A light on the board flickers while it installs. Wait for it to stop. On a Mac, it looks like this: find the file in your Downloads folder, then drag it onto **MICROBIT** in the list on the left.

    ![A Mac Finder window with a .hex file selected in the Downloads folder and the MICROBIT drive listed on the left](../../img/chapters/ch03/hex-to-microbit-drive.png){ width="446" }

    <video controls muted loop playsinline preload="metadata" style="width: 460px; max-width: 100%;" aria-label="Video of the .hex file being dragged from the Downloads folder onto the MICROBIT drive, followed by the copy progress bar">
      <source src="../../img/chapters/ch03/firmware-drag.mp4" type="video/mp4">
    </video>

7. When the install finishes, the board is ready to be connected to MicroBlocks.

    ![A MicroBlocks message titled Firmware Installed that says: Reconnect to the board by clicking the Connect button](../../img/chapters/ch03/firmware-installed-message.png){ width="360" }

8. Click **Ok**, then click **Connect** and check that you can connect to the board.

These steps work for both the micro:bit V1 and V2. Other boards, such as the Calliope mini, Raspberry Pi Pico and ESP32 boards, have their own steps, which are kept up to date in the Board Setup section of [microblocks.fun/get-started](https://microblocks.fun/get-started).

### Let the Setup Test Your Equipment

Here's a trick that ensures your classroom is ready on day one: **install the firmware using your classroom laptops, and use every laptop at least once.** Grab a different cable and a different micro:bit as you go. You have to do the installs anyway, and by the time you finish, you will know that every laptop, USB port, cable and board works.

The cables deserve special attention. A **USB cable** normally has wires for two jobs, carrying power and carrying data. Some cables, especially ones that came with a lamp, a fan or a phone charger, have only the power wires. A micro:bit on one of these **charge-only cables** lights up and looks fine, but the computer will never see it. They look exactly like the good ones. If you bought the micro:bit boards with USB cables, they will most likely be the good ones.

If something won't connect during your prep, the pattern of what fails can be a hint on what to try next:

| What you find | Possible culprit | What to do |
|---------------|----------------|------------|
| One cable fails on a laptop where other cables work | The cable, possibly charge-only or defective | Take it out of the classroom bin so it never reaches a student |
| Good cables fail in one USB port but work in others | USB port is broken or disabled | Put a sticky note on the laptop, and ask IT whether the port can be enabled (or test it with a standard USB memory stick) |
| One micro:bit fails to connect, even on your own laptop | The board | Try the firmware install again. If the BLE ID doesn't scroll when the board is powered up, set the board aside |

!!! note "If your school uses Linux"
    Linux only lets certain users talk to a **serial port**, which is the kind of connection a micro:bit uses over USB. These are called **serial permissions**. If a student can't see a board that works on other computers, have IT check that the student's account is in the `dialout` group:

    ```bash
    sudo usermod -a -G dialout <username>
    ```

    Then log out and back in. [Get Started](https://microblocks.fun/get-started) has more Linux fixes.

### If You Want to Use Bluetooth

When getting started, connecting by USB cable is a good choice. But if your students use tablets or if the board is connected to a battery-powered robot, connecting wirelessly over Bluetooth Low Energy (BLE) can be quite useful. If students need to connect wirelessly, add one small job to your prep: **put a tiny sticker on each micro:bit V2 with its Bluetooth code (BLE ID).**

Every board that can connect over Bluetooth has its own three-letter code, and that code is how students will pick their board out of a list of everyone else's. A micro:bit shows its code on the display when it powers up. If you miss it, power cycle it again. Alternatively, or for a board without a display, connect the board to MicroBlocks using a USB cable, open the **Input** category, and click this block to see the code:

![The BLE id block, which reports the board's three-letter Bluetooth code](../../img/examples/ch03/ble-id.png)

![A micro:bit V2 with a small sticker in its top right corner that reads YRL, clear of the LEDs, buttons and connectors](../../img/chapters/ch03/microbit-ble-sticker.jpg){ width="480" }

*A micro:bit with its Bluetooth code on a sticker. Keep the sticker clear of the lights, buttons and connectors.*

### Try It Yourself First

Before day one, do the activity in Part 2 yourself or ideally with a friend. It takes five minutes, and you will walk into class having already made a micro:bit (and yourself) smile.

You can even "play" without the micro:bit. **Boardie** is a virtual board that can be launched from MicroBlocks. Click **Connect**, choose **open Boardie**, and a little board appears on your screen that runs your blocks. (Note that MicroBlocks scripts are portable -- a script that actuates different LED display images based on button A and B presses will run the same on Boardie as a micro:bit). Boardie is useful when real hardware isn't working or isn't available. The downside of Boardie is that it has limited capabilities and it can't interact with the outside world using external components other than the features of the laptop itself (e.g., keyboard, mouse, sound, mini display).

### Your Checklist

On each classroom laptop, you or your IT staff should:

- ☐ Install MicroBlocks (run or install from the Chrome browser or download and run the installation package)
- ☐ Check that there's a MicroBlocks icon (Rosa bunny logo) students can click to open the application
- ☐ Plug in a micro:bit and install the latest firmware on it
- ☐ Connect the micro:bit to MicroBlocks and make it show a happy face, to prove that the laptop, port, cable and board all work

And before you close the classroom door:

- ☐ Remove any charge-only cables from the classroom bin
- ☐ Mark any laptop with a bad USB port
- ☐ If you plan to use Bluetooth, write the BLE ID on a sticker on each micro:bit V2, and have battery packs ready
- ☐ Try the smiley face activity yourself (and ideally showing a friend), on a micro:bit or on Boardie

## Part 2: Day One

*This part is written for students.*

You have a laptop running MicroBlocks, a USB cable, and a micro:bit. In the next few minutes you are going to connect the hardware to the laptop using the USB cable, connect the micro:bit to the MicroBlocks application so they can communicate, draw a face using the "display" block in MicroBlocks, then have your micro:bit show the expression you made. You can test as many expressions as you want!

![A display block whose red squares draw a silly face: one small eye, one wide eye, a wide mouth and a tongue sticking out](../../img/examples/ch03/silly-face.png)

[Download this silly face](../../img/examples/ch03/silly-face.png){ download }, then drag the file into MicroBlocks to see it on your board. Yours can look completely different.

### Connect Your Board

A **USB connection** does two things at once. It lets your laptop and your micro:bit send messages to each other, and it gives the micro:bit the electricity it needs to run. **Connecting a board** means plugging it in and then telling MicroBlocks which board is yours.

Look at the top right of the MicroBlocks window. You should see a plug icon next to the word **Connect**. That is the **connection status icon**, and its color is how MicroBlocks tells you whether it can talk to your board.

!!! question "Predict"
    What do you think will change on the screen when your micro:bit is fully connected?

Now try it:

1. Physically connect. Plug the small end of the cable into your micro:bit (be careful to match the cable and port shape before pushing them together) and the other end into your laptop. You may need an additional USB adapter for the end that plugs into your laptop. A micro:bit V2 should scroll three letters on its LED screen, and the red LED light on the back should stay lit.

    ![Two hands, one holding a micro:bit and the other lining up the small end of a USB cable with the port on the board's top edge](../../img/chapters/ch03/plugging-in-microbit.jpg){ width="500" }

2. Establish communication. Click **Connect** and choose **connect (USB)**.

    ![The MicroBlocks Connect menu with connect (USB) highlighted, above connect (BLE) and open Boardie](../../img/chapters/ch03/connect-menu-usb.png){ width="238" }

3. A window pops up with a list of **serial ports**. A serial port is one of the places a device can talk to your computer. Pick the one with your micro:bit's name on it, and click **Connect**.

    Here is the pop-up window on a Mac. Yours may look a little different, depending on your computer, so look for **micro:bit** in the list.

    ![A pop-up window saying microblocks.fun wants to connect to a serial port, with BBC micro:bit selected in the list and a Connect button at the bottom](../../img/chapters/ch03/choose-board.png){ width="420" }

4. Look at the plug icon. Did it turn green? Green means go -- you're connected!

    This is what you'll see at the top of MicroBlocks once you're connected:

    ![A green plug icon next to the words micro:bit v2, with a green start button and a red stop button beside it](../../img/chapters/ch03/connected-icon.png){ width="330" }

Was your prediction right? Did you notice anything else change?

### Don't See Your Board? Be a Detective

Sometimes the list pops up and your micro:bit isn't in it. This happens to everybody, including people who have been doing this for years. You have a mystery on your hands, and you can solve it by ruling out one suspect at a time.

1. **Is it the cable connection?** Wiggle your cable. Make sure it's pushed all the way in, at the laptop *and* at the micro:bit. The red power LED on the back should be lit. If not, wiggle and try again.
2. **Is it the USB port?** Move your cable to a different USB port on your laptop. No other ports? Try your neighbor's laptop. If your board shows up now, that first port might be broken or turned off. Let your teacher know!
3. **Is it a bad cable?** Borrow a cable that you know works. Some cables can only carry power, and they look just like the ones that can carry messages.
4. **Is it the board?** Still nothing? Tell your teacher, and ask to try another micro:bit.

!!! mascot-encourage "Every bug is a puzzle"
    ![Blocksie cheering you on](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    A board that won't connect can feel unfair when everyone else's is working. You don't have to sit and wait, though. Click **Connect**, choose **open Boardie**, and draw your face on Boardie while you get help solving the mystery.

### Make Your Board Smile

Everything you can tell your micro:bit to do comes as a **block**. Each block is a simplified instruction, with a shape you can pick up and move with your mouse.

Blocks wait for you on the left side of the window, in a list called the **block palette**. The big open space on the right is the **scripting area**, and that's your workbench. You drag a block from the palette and drop it in the scripting area to use it.

To make a face, look for a block called **display**. The default setting shows a smiley face. It has 25 little squares on it, one for each LED on your micro:bit, and it looks like this:

![The display block, with red squares that draw a smiling face: two eyes and a mouth](../../img/examples/ch03/display-smile.png)

[Download this block](../../img/examples/ch03/display-smile.png){ download }, or better yet, find it yourself:

1. On the left, click **LED Display**.
2. Drag the **display** block into the scripting area.
3. Toggle the little squares to draw your face. Click a square to turn it on (red), and click it again to turn it off (dark blue). Happy, sleepy, silly, surprised: it's up to you.

!!! question "Predict"
    While you edit the LED on/off state on the display block on the screen, your changes will not be reflected on the micro:bit. What do you think needs to happen for your micro:bit to show the face?

On the screen, click the word **display**, or the border around the 25 LED squares. Now look at your micro:bit!

Is that what you predicted? Notice that you didn't press a "send" or "download" button first. You clicked to execute the block, and the board did it.

![A micro:bit plugged in with a USB cable, its red lights showing a smiling face](../../img/chapters/ch03/microbit-smile.jpg){ width="480" }

!!! mascot-warning "I did this wrong the first time"
    ![Blocksie pointing out a common mistake](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    I clicked my face to show it, and nothing happened, so I clicked it eleven more times. Now my face has three eyes and half a mustache! Clicking the little LED squares changes your drawing, but doesn't execute the block. So if your face won't show up, make sure you are clicking the top or the outside border of the block.

Now hold up your micro:bit and show your face to the people around you. Look at theirs. Whose is the happiest? Whose is the strangest? Did anyone draw something that isn't a face at all?

![Students at a classroom table with Chromebooks and tutorial handouts. A micro:bit plugged into one Chromebook shows a smiling face in red lights](../../img/chapters/ch03/microbit-faces.jpg){ width="500" }

*In a real classroom: a micro:bit smiles beside the Chromebook it's plugged into.*

!!! tip "Finished early? Try this"
    Can you make your face wink? You're allowed to use more than one display block and you'll likely want to use the "wait" block found in the Control category. Make a guess about how you might do it, then try your idea and see. The "hat" blocks in the Control category are also worth exploring as you'll need those to make your project work correctly when it's not attached to your laptop.

### Find Your Way Around

You've already used most of the MicroBlocks window without anyone giving you a tour. Here are the names of the places you went.

On the far left is a column of colored labels: Output, Input, Control and so on. Each one is a **block category**, a drawer that holds blocks of one kind. Click a category and the palette fills with its blocks. When you're hunting for a block, start by asking what kind of job it does.

| If you want to | Look in |
|----------------|---------|
| Show or play something | **Output**, or a library such as LED Display |
| Read a button or check the time | **Input** |
| Wait, repeat or make a choice | **Control** |
| Do math or compare numbers | **Operators** |
| Remember a number for later | **Variables** |

There's also a magic shortcut to help you search for blocks. Press **Ctrl+Space** and a search bar pops up.

![The MicroBlocks block search bar with the word button typed in it, and the matching blocks listed below: button A, button B and when button A pressed](../../img/chapters/ch03/block-search.png){ width="520" }

!!! question "Predict"
    Which category do you think will have a block that knows when you press button A? Take a guess, then go and see if you can find it.

Here is a map of the whole window. Explore the block categories, the blocks palette and the scripting area. Then see how many of the other parts you have already used.

[![The MicroBlocks window with its parts labeled. Block categories and the library list are on the left, the blocks palette is in the middle and the scripting area, holding a display block with a smiley face, is on the right. Along the top are the menu bar, project name, graph button, Connect button and start and stop buttons. The help area is along the bottom, with the undo and redo buttons and the block sizing controls just above it. A trash can icon in the blocks palette is labeled: drag scripts to this section to delete them. An arrow button under the libraries is labeled: minimize block navigation labels.](../../img/chapters/ch03/microblocks-window-map.png)](../../img/chapters/ch03/microblocks-window-map.png)

*Click the map to see it full size.*

!!! mascot-thinking "Who's doing the thinking?"
    ![Blocksie thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    When you click a block, it feels like the laptop is doing it. But the laptop is only passing a note, and it's the micro:bit that reads the note and lights up the LEDs or measures an input value. "Hat" blocks in the Control category are necessary to activate blocks when the micro:bit is not connected to your laptop. Instead of a "click" you'll need one or more "when ..." hat blocks to trigger your scripts. If you attach the "when started" hat to the top of your display block (of the face) what will the micro:bit do if you unplug it from the laptop and power it with a battery?

    ![A when started hat block on top of a display block that shows a smiling face](../../img/examples/ch03/when-started-display.png)

    [Download this script](../../img/examples/ch03/when-started-display.png){ download }, then drag the file into MicroBlocks to try it.

### Libraries: More Blocks When You Need Them

The **display** block didn't come from one of the core colored categories. It came from a **library**: a set of extra blocks for a particular part of the board, another component you connect to your board, or a particular kind of project. MicroBlocks has libraries for sound, motors, radio and much more, and it keeps them put away until you want them so the palette doesn't get too crowded.

When you plug in a micro:bit and connect it, MicroBlocks opens two libraries for you by default: **LED Display** and **Basic Sensors**.

!!! mascot-tip "Don't see LED Display?"
    ![Blocksie sharing a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    If you had already started a script before you plugged in, MicroBlocks may not have opened it for you. No problem: click **Add Library** and choose **LED Display**. You can also select **New** from the file menu and it will clear the scripting area and load the two default libraries.

The window that opens when you click **Add Library** is the **library browser**. It lists all the libraries that come with MicroBlocks, some of them sorted into folders. **Loading a library** takes three clicks:

1. Click **Add Library**.
2. Navigate to and click the name of the library you want. For practice, open the **Sensors** folder and select the **TouchPin** library.
3. Click **Open**. The library appears on the left, under LIBRARIES, and its blocks are ready to use. Try them!

![The Add Library window in MicroBlocks. LED Display is selected in the list of libraries, its description is on the right and the Open button is at the bottom](../../img/chapters/ch03/add-library.png)

### Advanced Mode

MicroBlocks also keeps some blocks and tools out of sight until you ask for them. Choosing **advanced mode** in the gear menu brings them out. You won't need it for your first projects. If a book, a video or a friend mentions a block that you can't find anywhere, that's a good time to check whether advanced mode is on.

### No Cable? Connect with Bluetooth

**Bluetooth Low Energy**, or **BLE**, is a way for nearby devices to send each other messages by radio, without a wire. It's the same technology that connects wireless earbuds to a phone. A micro:bit V2 has it built in, so it can make a **wireless BLE connection** to MicroBlocks.

USB is simpler, so use a cable when you can. Bluetooth is useful when:

- It's inconvenient or impossible to connect to USB on a laptop or Chromebook.
- You want to interactively program a moving robot but the USB "tether" gets in the way of its movement.
- You only have a tablet, not a laptop. (Some newer Android tablets can connect with USB however.)

A cable brings power with it and Bluetooth doesn't, so your micro:bit will need a battery pack or a USB charger. Once it's powered up:

1. Find the three-letter code on your board's sticker. No sticker? Watch the display when the board powers up.
2. In MicroBlocks, click **Connect** and choose **connect (BLE)**.

    ![The Connect menu open, with connect (BLE) highlighted between connect (USB) and open Boardie](../../img/chapters/ch03/ble-connect-menu.png){ width="330" }

3. Find *your* code in the list, choose it and click **Pair**. In this picture, the code is **YRL**.

    ![A pop-up window saying microblocks.fun wants to pair, with MicroBlocks YRL selected in the list and a Pair button at the bottom](../../img/chapters/ch03/ble-pair-window.png){ width="460" }

4. Check the plug icon. Green means go.

    ![The top of the MicroBlocks window showing a green plug icon next to the words micro:bit v2, with the start and stop buttons lit](../../img/chapters/ch03/ble-connected-icon.png){ width="380" }

!!! question "Predict"
    Imagine 25 micro:bits are switched on in your classroom, and you pick a code from the list without checking your sticker. Then you click your display block. Where do you think your face will show up?

### You're Set Up

!!! mascot-celebration "You made a computer smile"
    ![Blocksie celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You connected a real computer, solved any mysteries it threw at you, found a block, drew with it and ran it. That's physical computing, and you just did it. In the next chapter we start snapping blocks together, and I have a feeling your face is going to start moving.

Here's what you can do now:

- Connect a micro:bit and tell from the plug icon whether it worked
- Track down why a board isn't showing up: connection, port, cable or board
- Find blocks in the categories and drag them into the scripting area
- Click a block to run it on your board
- Add a library when you need more blocks
- Keep going on Boardie when you don't have a board
