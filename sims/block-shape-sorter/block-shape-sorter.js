// Block Shape Sorter - p5.js MicroSim for Learning MicroBlocks, Chapter 4
// CANVAS_HEIGHT: 454
// The learner sees 10 MicroBlocks blocks, one at a time, in a fixed order.
// For each block they answer two questions before any feedback:
//   1. What shape is it: hat, command or reporter?
//   2. If you click it, does a bubble appear?
// Both answers are locked in together with the Check button. The sim then shows
// whether each was right, with a one-sentence reason. After block 10 it shows
// the two scores. Mastery is 8 of 10 on both.
// Keyboard: H, C, R = shape; Y, N = bubble; Enter = Check, then Next.

// ---- Layout (width responsive, fixed height) ----
let canvasWidth = 400;          // replaced by the container width
let drawHeight = 330;           // drawing region, no controls in here
let controlHeight = 124;        // three rows of controls
let canvasHeight = drawHeight + controlHeight;
let margin = 20;
let defaultTextSize = 16;

// ---- Block colors, close to the MicroBlocks palette ----
const COLORS = { Control: '#C8861C', Input: '#9B3FA3', Output: '#4A55A8' };

// ---- Content (from the chapter's specification) ----
// tokens: plain strings are block text, {slot: 'x'} is an input slot holding x
const BLOCKS = [
  { tokens: ['when started'], shape: 'Hat', bubble: false, color: 'Control',
    why: "A hat block starts the script below it and doesn't report a value." },
  { tokens: ['button A'], shape: 'Reporter', bubble: true, color: 'Input',
    why: 'A reporter hands back a value, here true or false.' },
  { tokens: ['display', { smiley: true }], shape: 'Command', bubble: false, color: 'Output',
    why: "It draws on the board's LEDs and reports nothing back." },
  { tokens: ['timer'], shape: 'Reporter', bubble: true, color: 'Input',
    why: 'A reporter hands back a value, here the number of seconds on the timer.' },
  { tokens: ['reset timer'], shape: 'Command', bubble: false, color: 'Input',
    why: 'It sets the timer to zero. Its flat top and bottom show it is a command.' },
  { tokens: ['say', { slot: '123' }], shape: 'Command', bubble: true, color: 'Output',
    why: 'It is a command block, but showing a bubble is its job.' },
  { tokens: ['when button A pressed'], shape: 'Hat', bubble: false, color: 'Control',
    why: 'A hat block triggers the script below it when its event happens.' },
  { tokens: ['wait', { slot: '500' }, 'millisecs'], shape: 'Command', bubble: false, color: 'Control',
    why: 'It pauses the script and reports nothing back.' },
  { tokens: ['board type'], shape: 'Reporter', bubble: true, color: 'Input',
    why: 'A reporter hands back a value, here the name of the board.' },
  { tokens: ['plot x', { slot: '3' }, 'y', { slot: '3' }], shape: 'Command', bubble: false, color: 'Output',
    why: 'It turns on one LED and reports nothing back.' }
];

// ---- State ----
let position = 0;            // which block is showing
let chosenShape = null;      // 'Hat' | 'Command' | 'Reporter' | null (not chosen yet)
let chosenBubble = null;     // true | false | null
let locked = false;          // true once Check has been pressed for this block
let shapeResults = [];       // shapeResults[i] = true/false once block i is checked
let bubbleResults = [];
let stage = 'quiz';          // 'quiz' | 'score'

// ---- Controls ----
let shapeButtons = {};       // keyed by shape name
let bubbleButtons = {};      // keyed by 'Yes' / 'No'
let checkButton, restartButton;

const SHAPES = ['Hat', 'Command', 'Reporter'];
const ROW1 = 8, ROW2 = 46, ROW3 = 84;     // y offsets inside the control region
const LABEL_W = 190;                     // room for the row labels

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  textSize(defaultTextSize);

  // Create every control before positioning any of them
  for (const s of SHAPES) {
    shapeButtons[s] = makeButton(s, () => chooseShape(s));
  }
  bubbleButtons['Yes'] = makeButton('Yes', () => chooseBubble(true));
  bubbleButtons['No'] = makeButton('No', () => chooseBubble(false));
  checkButton = makeButton('Check', onCheck);
  restartButton = makeButton('Restart', restart);

  restart();
  positionControls();

  describe('A sorting quiz with 10 MicroBlocks blocks. For each block the learner chooses its shape, hat, command or reporter, and whether clicking it shows a bubble. Then the learner sees whether each answer was right and why. Two scores follow at the end.');
}

function makeButton(label, handler) {
  const b = createButton(label);
  b.parent(document.querySelector('main'));
  b.mousePressed(handler);
  b.style('font-size', '16px');
  b.style('padding', '4px 12px');
  return b;
}

// Place the buttons in the control region, three rows
function positionControls() {
  const top = drawHeight;
  let x = LABEL_W;
  for (const s of SHAPES) {
    shapeButtons[s].position(x, top + ROW1);
    x += shapeButtons[s].elt.offsetWidth + 8;
  }
  x = LABEL_W;
  for (const k of ['Yes', 'No']) {
    bubbleButtons[k].position(x, top + ROW2);
    x += bubbleButtons[k].elt.offsetWidth + 8;
  }
  checkButton.position(10, top + ROW3);
  restartButton.position(10 + checkButton.elt.offsetWidth + 10, top + ROW3);
}

function restart() {
  position = 0;
  shapeResults = [];
  bubbleResults = [];
  stage = 'quiz';
  resetChoices();
  updateButtons();
}

function resetChoices() {
  chosenShape = null;
  chosenBubble = null;
  locked = false;
}

function chooseShape(s) {
  if (stage !== 'quiz' || locked) return;
  chosenShape = s;
  updateButtons();
}

function chooseBubble(v) {
  if (stage !== 'quiz' || locked) return;
  chosenBubble = v;
  updateButtons();
}

// One button does two jobs: Check locks both answers in, then it becomes Next
function onCheck() {
  if (stage !== 'quiz') return;
  if (!locked) {
    if (chosenShape === null || chosenBubble === null) return;
    locked = true;
    const b = BLOCKS[position];
    shapeResults[position] = chosenShape === b.shape;
    bubbleResults[position] = chosenBubble === b.bubble;
  } else if (position < BLOCKS.length - 1) {
    position++;
    resetChoices();
  } else {
    stage = 'score';
  }
  updateButtons();
}

function countTrue(arr) {
  return arr.filter(v => v === true).length;
}

// Enable, disable, highlight and relabel the buttons for the current state
function updateButtons() {
  if (!checkButton) return;
  const inQuiz = stage === 'quiz';
  for (const s of SHAPES) {
    const on = inQuiz && chosenShape === s;
    styleChoice(shapeButtons[s], on, !inQuiz || locked);
  }
  styleChoice(bubbleButtons['Yes'], inQuiz && chosenBubble === true, !inQuiz || locked);
  styleChoice(bubbleButtons['No'], inQuiz && chosenBubble === false, !inQuiz || locked);

  if (!inQuiz) {
    checkButton.html('Check');
    checkButton.elt.disabled = true;
  } else if (!locked) {
    checkButton.html('Check');
    checkButton.elt.disabled = chosenShape === null || chosenBubble === null;
  } else {
    checkButton.html(position === BLOCKS.length - 1 ? 'See score' : 'Next');
    checkButton.elt.disabled = false;
  }
  positionControls();
}

// A chosen button is filled blue with a check mark so color is not the only cue
function styleChoice(btn, chosen, disabled) {
  const label = btn.elt.dataset.label || btn.elt.textContent.replace('✓ ', '');
  btn.elt.dataset.label = label;
  btn.html((chosen ? '✓ ' : '') + label);
  btn.style('background-color', chosen ? '#00779c' : '');
  btn.style('color', chosen ? 'white' : '');
  btn.elt.disabled = disabled;
}

function draw() {
  updateCanvasSize();

  // Drawing region and control region
  stroke('silver');
  strokeWeight(1);
  fill('aliceblue');
  rect(0, 0, canvasWidth, drawHeight);
  fill('white');
  rect(0, drawHeight, canvasWidth, controlHeight);

  // Title
  noStroke();
  fill('black');
  textAlign(CENTER, TOP);
  textSize(24);
  textStyle(NORMAL);
  text('Block Shape Sorter', canvasWidth / 2, 12);

  if (stage === 'score') drawScore();
  else drawQuiz();

  drawControlLabels();
}

function drawControlLabels() {
  noStroke();
  fill('black');
  textSize(defaultTextSize);
  textAlign(LEFT, CENTER);
  text('What shape is it?', 10, drawHeight + ROW1 + 15);
  text('Bubble when clicked?', 10, drawHeight + ROW2 + 15);
}

function drawQuiz() {
  const b = BLOCKS[position];
  const w = canvasWidth - 2 * margin;

  // Progress line
  noStroke();
  fill('black');
  textSize(defaultTextSize);
  textAlign(LEFT, TOP);
  text('Block ' + (position + 1) + ' of ' + BLOCKS.length, margin, 48);
  textAlign(RIGHT, TOP);
  text('Shape: ' + countTrue(shapeResults) + '  Bubble: ' + countTrue(bubbleResults), canvasWidth - margin, 48);

  // Card holding the block
  stroke('silver');
  fill('white');
  rect(margin, 76, w, 88, 10);
  drawBlock(b, canvasWidth / 2, 120);

  // Feedback area
  const boxY = 176, boxH = 146;
  noStroke();
  fill('dimgray');
  textAlign(CENTER, TOP);
  textSize(defaultTextSize);
  if (!locked) {
    text('Choose a shape and a Yes or No below, then press Check.\nKeyboard: H, C, R for shape. Y, N for bubble. Enter to check.',
      margin, boxY + 22, w);
    return;
  }

  const bothRight = shapeResults[position] && bubbleResults[position];
  stroke(bothRight ? 'steelblue' : 'darkorange');
  strokeWeight(2);
  fill(bothRight ? 'honeydew' : 'seashell');
  rect(margin, boxY, w, boxH, 10);
  strokeWeight(1);
  noStroke();
  fill('black');
  textAlign(LEFT, TOP);
  textSize(defaultTextSize);

  const shapeLine = shapeResults[position]
    ? '✓ Shape: ' + b.shape + '. Correct.'
    : '✗ Shape: you chose ' + chosenShape + '. It is a ' + b.shape + '.';
  const yesNo = v => (v ? 'Yes' : 'No');
  const bubbleLine = bubbleResults[position]
    ? '✓ Bubble: ' + yesNo(b.bubble) + '. Correct.'
    : '✗ Bubble: you chose ' + yesNo(chosenBubble) + '. The answer is ' + yesNo(b.bubble) + '.';
  textStyle(BOLD);
  text(shapeLine + '\n' + bubbleLine, margin + 14, boxY + 12, w - 28);
  textStyle(NORMAL);
  text(b.why, margin + 14, boxY + 72, w - 28, boxH - 78);
}

function drawScore() {
  const w = canvasWidth - 2 * margin;
  const shapeScore = countTrue(shapeResults);
  const bubbleScore = countTrue(bubbleResults);
  noStroke();
  fill('black');
  textAlign(CENTER, TOP);
  textSize(28);
  textStyle(BOLD);
  text('Shape: ' + shapeScore + ' of ' + BLOCKS.length + '. Bubble: ' + bubbleScore + ' of ' + BLOCKS.length + '.',
    margin, 70, w);
  textStyle(NORMAL);
  textSize(20);
  const mastered = shapeScore >= 8 && bubbleScore >= 8;
  text(mastered ? 'You can read a block by its shape.' : 'Try again to get at least 8 of 10 on both.',
    margin, 112, w);

  // List the blocks missed on either question
  textSize(defaultTextSize);
  fill('black');
  const lines = [];
  for (let i = 0; i < BLOCKS.length; i++) {
    const miss = [];
    if (!shapeResults[i]) miss.push('shape');
    if (!bubbleResults[i]) miss.push('bubble');
    if (miss.length) lines.push(blockLabel(BLOCKS[i]) + ' (' + miss.join(' and ') + ')');
  }
  textAlign(LEFT, TOP);
  if (lines.length === 0) {
    text('You got every shape and every bubble right. Press Restart to try again.', margin, 160, w);
  } else {
    text('Missed:\n' + lines.join('\n') + '\nPress Restart to try again.', margin, 160, w);
  }
}

function blockLabel(b) {
  return b.tokens.map(t => (typeof t === 'string' ? t : (t.slot !== undefined ? t.slot : 'smiley face'))).join(' ');
}

// ---- Drawing a block with its real shape ----
const PAD_X = 16, BLOCK_H = 44, SLOT_PAD = 9, FACE_W = 60;

function tokenWidth(t) {
  textStyle(BOLD);
  textSize(18);
  if (typeof t === 'string') return textWidth(t);
  if (t.smiley) return FACE_W;
  return textWidth(t.slot) + 2 * SLOT_PAD;
}

function drawBlock(b, cx, cy) {
  const widths = b.tokens.map(tokenWidth);
  const gap = 8;
  const inner = widths.reduce((a, v) => a + v, 0) + gap * (widths.length - 1);
  let bw = inner + 2 * PAD_X;
  let bh = b.tokens.some(t => t.smiley) ? 64 : BLOCK_H;
  const x = cx - bw / 2, y = cy - bh / 2;
  const col = color(COLORS[b.color]);

  noStroke();
  fill(col);
  if (b.shape === 'Hat') {
    // Rounded hump on top-left, flat bottom with a tab below
    rect(x, y, bw, bh, 4);
    arc(x + 40, y + 2, 80, 36, PI, TWO_PI, CHORD);
    rect(x + 10, y + bh, 18, 5, 0, 0, 4, 4);
  } else if (b.shape === 'Command') {
    // Flat top with a notch, flat bottom with a matching tab
    rect(x, y, bw, bh, 4);
    rect(x + 10, y + bh, 18, 5, 0, 0, 4, 4);
    fill('white');
    rect(x + 10, y, 18, 4);        // the notch the tab above would fit into
    fill(col);
  } else {
    // Reporter: fully rounded ends, no notch, no tab
    rect(x, y, bw, bh, bh / 2);
  }

  // Block contents
  let tx = x + PAD_X;
  textAlign(LEFT, CENTER);
  for (let i = 0; i < b.tokens.length; i++) {
    const t = b.tokens[i];
    const w = widths[i];
    textStyle(BOLD);
    textSize(18);
    if (typeof t === 'string') {
      fill('white');
      noStroke();
      text(t, tx, cy);
    } else if (t.smiley) {
      drawSmiley(tx, cy - 26, w);
    } else {
      fill('white');
      noStroke();
      rect(tx, cy - 14, w, 28, 14);
      fill('black');
      textAlign(CENTER, CENTER);
      text(t.slot, tx + w / 2, cy);
      textAlign(LEFT, CENTER);
    }
    tx += w + gap;
  }
  textStyle(NORMAL);
}

// A small 5x5 LED grid showing a smiling face
function drawSmiley(x, y, w) {
  const faces = [
    [0, 1, 0, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 0, 0, 0],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0]
  ];
  const cell = w / 5;
  const top = y + 0;
  noStroke();
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      fill(faces[r][c] ? 'red' : '#2B3068');
      rect(x + c * cell + 1, top + r * 10.4 + 1, cell - 2, 8.4, 2);
    }
  }
}

// Keyboard path for every button
function keyPressed() {
  const k = key.toLowerCase();
  if (k === 'h') chooseShape('Hat');
  else if (k === 'c') chooseShape('Command');
  else if (k === 'r') chooseShape('Reporter');
  else if (k === 'y') chooseBubble(true);
  else if (k === 'n') chooseBubble(false);
  else if (key === 'Enter') onCheck();
}

function windowResized() {
  updateCanvasSize();
  resizeCanvas(canvasWidth, canvasHeight);
  positionControls();
}

function updateCanvasSize() {
  const container = document.querySelector('main');
  if (container) canvasWidth = Math.floor(container.getBoundingClientRect().width);
}
