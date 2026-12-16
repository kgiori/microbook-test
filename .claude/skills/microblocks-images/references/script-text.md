# Writing MicroBlocks scripts as text

This is the text MicroBlocks uses for copy and paste, and the text it stores
inside a script picture. Everything on this page has been drawn by the pilot
editor. For anything else, ask the editor (`await mb.blocks('<library>')`) and
look at the picture before trusting it.

## Shape of an example

```
depends 'LED Display'

script 10 10 {
whenStarted
'[display:mbDisplayOff]'
}
```

- `depends` names the libraries to add to the palette, each in single quotes.
  Leave the line out if the script uses only built-in blocks.
- `script 10 10 { ... }` is one script at position 10, 10. The first line
  inside is the hat block.
- Variables don't need declaring. Using one creates it.

## Common blocks

| Block in MicroBlocks | Text |
|----------------------|------|
| when started | `whenStarted` |
| when button A pressed | `whenButtonPressed 'A'` |
| forever | `forever { ... }` |
| repeat 5 | `repeat 5 { ... }` |
| if | `if (count > 4) { ... }` |
| if / else | `if (roll == 6) { ... } else { ... }` |
| wait 500 millisecs | `waitMillis 500` |
| set count to 0 | `count = 0` |
| change count by 1 | `count += 1` |
| count (the variable) | `count` |
| random 1 to 6 | `(random 1 6)` |
| roll = 6 (equals) | `(roll == 6)` |
| count > 4 | `(count > 4)` |

## LED Display library

These need `depends 'LED Display'`.

| Block in MicroBlocks | Text |
|----------------------|------|
| display (5x5 picture, here a smile) | `'[display:mbDisplay]' 15237440` |
| display image heart | `led_displayImage 'heart'` |
| clear display | `'[display:mbDisplayOff]'` |
| plot x 2 y 3 | `'[display:mbPlot]' 2 3` |
| scroll text Done! | `scroll_text 'Done!'` |

## Optional inputs

Write only the inputs a block shows before it is expanded. Each value you add
past that draws another input on the block.

| Text | Picture |
|------|---------|
| `led_displayImage 'heart'` | display image heart ▶ |
| `led_displayImage 'heart' 1 1` | display image heart x 1 y 1 ◀ |

## Reading a library's block definitions

`await mb.blocks('LED Display')` prints lines like this:

```
spec ' ' '[display:mbUnplot]' 'unplot x _ y _' 'num num' 3 3
```

In order: the kind of block (`' '` command, `'r'` reporter), the name to write
in script text, the label on the block with `_` for each input, the input
types, and the default values. So that block is written
`'[display:mbUnplot]' 3 3`.

A `:` in the label starts the optional inputs. In
`'scroll text _ : pausing _ ms'`, the text is always shown and the pause is
optional.

Quote a name if it contains anything other than letters, numbers and
underscores. A reporter used as an input goes in parentheses.
