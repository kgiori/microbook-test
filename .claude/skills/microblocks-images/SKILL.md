---
name: microblocks-images
description: Makes pictures of MicroBlocks scripts for the examples in this book. The pictures are drawn by the real MicroBlocks pilot editor and carry the script inside the PNG, so a reader can drag one into MicroBlocks and run it. Use whenever a chapter, lesson, activity, quiz or FAQ needs to show MicroBlocks blocks or a code example, and when the author hands over a PNG saved from MicroBlocks to add to the book.
---

# MicroBlocks Images

Every picture of MicroBlocks code in this book comes from MicroBlocks itself,
using **save picture of script**. MicroBlocks stores the script and the names
of the libraries it needs inside the PNG. Dropping the file onto the editor
rebuilds the script and adds those libraries to the palette.

Never draw blocks some other way, and never use a screenshot: neither one opens
in MicroBlocks.

Use the **pilot** editor, `https://microblocks.fun/run-pilot/`.

## Where pictures go

```
docs/img/examples/ch05/robot-face-happy.png     one folder per chapter
```

Names are lowercase with hyphens and say what the script does. One script per
picture.

## A. The author supplies a PNG

1. Check that the script is inside it:

    ```bash
    python3 .claude/skills/microblocks-images/scripts/check.py path/to/file.png
    ```

2. If it passes, copy it unmodified into the chapter's folder under
   `docs/img/examples/`. Don't resize, crop, convert or optimize it, because
   that strips the script out.
3. If it says there is no script inside, tell the author. It is probably a
   screenshot. Offer to remake it with path B.

## B. Make a PNG from a description

1. **Write the script as text.** Syntax is in
   [references/script-text.md](references/script-text.md). Keep it short enough
   for a student to read at a glance, about 12 blocks or fewer. Put a `depends`
   line at the top naming every library the script uses.

2. **Start the studio** in the background (`run_in_background: true`), giving
   it a scratch folder for output, not the repo:

    ```bash
    python3 .claude/skills/microblocks-images/scripts/studio.py <scratch-folder>
    ```

3. **Open it** in the built-in browser:
   `http://127.0.0.1:8768/run-pilot/microblocks.html`

4. **Make the picture** with `javascript_tool`. No clicking is needed:

    ```js
    await mb.make('count-to-five', `depends 'LED Display'

    script 10 10 {
    whenStarted
    count = 0
    repeat 5 {
      count += 1
      '[display:mbPlot]' count 3
      waitMillis 500
    }
    }
    `)
    ```

    The result lists the libraries that loaded. If one you named on the
    `depends` line is missing from that list, fix the name before going on.

    **Don't show optional inputs.** Many blocks have extra inputs that
    MicroBlocks hides behind a small arrow, such as the `x` and `y` of
    *display image*. Leave their values out of the script text and the block
    is drawn in its short form. `mb.make` refuses to save a picture that shows
    them. Pass `{showOptional: true}` as a third argument only if the author
    asks to see them, or if the script needs a value other than the default
    to work (and tell the author when that is why).

5. **Look at the PNG** with Read. MicroBlocks will draw a script that is valid
   but not the one you meant, so check every block, label and number against
   the lesson.

6. **Open it again as a reader would:**

    ```js
    await mb.open('count-to-five')
    ```

    The editor is cleared first. The script and the libraries must both come
    back.

7. **Check it and copy it in:**

    ```bash
    python3 .claude/skills/microblocks-images/scripts/check.py <scratch-folder>/count-to-five.png
    ```

    Then copy the file into `docs/img/examples/chNN/`.

8. **Stop the studio** you started, and close its browser tab.

## Putting a picture in a chapter

Show pictures at their natural size, with no `width`: that puts the block text
at about the size of the body text, which students can read. Every example gets
alt text that says what the script does, and a download link, because the
download is what students drag into MicroBlocks. The first picture in a
chapter gets the full help sentence, including the Boardie sentence, so readers
without hardware know they can run the example. Every later picture gets a short
hint in a `script-figure` box, which puts the hint beside the picture on a wide
page and below it on a narrow one. Leave Boardie out only if the script needs
something Boardie can't do.

For a picture in `docs/chapters/08-.../index.md`:

The first picture in a chapter:

```markdown
![When button A is pressed, pick a number from 1 to 6. If it is 6, show a heart. Otherwise clear the display.](../../img/examples/ch08/dice-six.png)

[Download this script](../../img/examples/ch08/dice-six.png){ download }, then drag the file into MicroBlocks to try it. No board? Connect to **Boardie**, the virtual board in MicroBlocks.
```

Every later picture (use "scripts" and "them" when the picture holds several
scripts):

```markdown
<div class="script-figure" markdown="1">

![When button A is pressed, pick a number from 1 to 6. If it is 6, show a heart. Otherwise clear the display.](../../img/examples/ch08/dice-six.png)

[Download script](../../img/examples/ch08/dice-six.png){ download } and drag the file into MicroBlocks to run it.
{ .script-hint }

</div>
```

The book's *Predict Before You Try* rule applies: put a `!!! question "Predict"`
admonition between the picture and any instruction to run it.

Finish with `mkdocs build --strict`.

## When something doesn't work

- **A block you need isn't in the syntax reference.** Ask the editor. In the
  page, `await mb.libraries()` lists the library files and
  `await mb.blocks('LED Display')` prints one library's block definitions.
- **`mb` is not defined.** The page is not being served by the studio. Check
  the address starts with `http://127.0.0.1:8768/` (`localhost` does not work
  as well), and reload.
- **Port 8768 is in use.** A studio from an earlier session may still be
  running. Check with `lsof -nP -iTCP:8768 -sTCP:LISTEN` before stopping it.
- **`mb.make` stops working after a MicroBlocks update.** The pilot changes
  often, and the helper in `scripts/studio.py` calls the editor's own
  functions (`pasteScriptText`, `exportScriptImage`, `processDroppedFile`).
  Look for renamed functions in
  `https://microblocks.fun/run-pilot/engine/mb-editor.js`. As a fallback, the
  author can right-click the script in MicroBlocks, choose **save picture of
  script**, and hand you the PNG for path A.
