// Block Shape Sorter - p5.js MicroSim for Learning MicroBlocks, Chapter 4
// CANVAS_HEIGHT: 550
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
let drawHeight = 426;           // drawing region, no controls in here (includes the question band)
let controlHeight = 124;        // three rows of controls
let canvasHeight = drawHeight + controlHeight;
let margin = 20;
let defaultTextSize = 16;
const BANNER_Y = 44;            // the question band sits just under the title
const BANNER_H = 48;
const OFF = 56;                 // everything below the band is shifted down by this much

// ---- Content (from the chapter's specification) ----
// label: plain-text name for the results list. img: the block picture saved from the
// MicroBlocks editor (shown at natural size, never scaled).
const BLOCKS = [
  { label: 'when started', img: '01-when-started.png', shape: 'Hat', bubble: false,
    why: "A hat block starts the script below it and doesn't report a value." },
  { label: 'button A', img: '02-button-a.png', shape: 'Reporter', bubble: true,
    why: 'A reporter hands back a value, here true or false.' },
  { label: 'display (smiley face)', img: '03-display-smiley.png', shape: 'Command', bubble: false,
    why: "It draws on the board's LEDs and reports nothing back." },
  { label: 'timer', img: '04-timer.png', shape: 'Reporter', bubble: true,
    why: 'A reporter hands back a value, here the number of seconds on the timer.' },
  { label: 'reset timer', img: '05-reset-timer.png', shape: 'Command', bubble: false,
    why: 'It sets the timer to zero. Its flat top and bottom show it is a command.' },
  { label: 'say 123', img: '06-say-123.png', shape: 'Command', bubble: true,
    why: 'It is a command block, but showing a bubble is its job.' },
  { label: 'when button A pressed', img: '07-when-button-a-pressed.png', shape: 'Hat', bubble: false,
    why: 'A hat block triggers the script below it when its event happens.' },
  { label: 'wait 500 millisecs', img: '08-wait-500.png', shape: 'Command', bubble: false,
    why: 'It pauses the script and reports nothing back.' },
  { label: 'board type', img: '09-board-type.png', shape: 'Reporter', bubble: true,
    why: 'A reporter hands back a value, here the name of the board.' },
  { label: 'plot x 3 y 3', img: '10-plot-x3-y3.png', shape: 'Command', bubble: false,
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

let blockImages = [];        // loaded p5.Image for each block, same order as BLOCKS

// ---- Controls ----
let shapeButtons = {};       // keyed by shape name
let bubbleButtons = {};      // keyed by 'Yes' / 'No'
let checkButton, restartButton;

const SHAPES = ['Hat', 'Command', 'Reporter'];
const ROW1 = 8, ROW2 = 46, ROW3 = 84;     // y offsets inside the control region
const LABEL_W = 190;                     // room for the row labels

async function setup() {
  updateCanvasSize();
  // p5.js 2.x loads images with await, not preload()
  blockImages = await Promise.all(BLOCKS.map(b => loadImage('blocks/' + b.img)));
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

  drawPromptBanner();
  if (stage === 'score') drawScore();
  else drawQuiz();

  drawControlLabels();
}

// The question or task for the current step: large, bold, in a colored band under the title
function currentPrompt() {
  if (stage === 'score') return 'You have finished all ' + BLOCKS.length + ' blocks. Read your score below.';
  const n = 'Block ' + (position + 1) + ' of ' + BLOCKS.length + ': ';
  if (locked) return n + 'checked. Read the feedback, then press ' + (position === BLOCKS.length - 1 ? 'See score.' : 'Next.');
  return n + 'what shape is this block, and does a bubble appear when you click it?';
}

function drawPromptBanner() {
  stroke('goldenrod');
  strokeWeight(2);
  fill('lemonchiffon');
  rect(margin / 2, BANNER_Y, canvasWidth - margin, BANNER_H, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(18);
  textAlign(LEFT, CENTER);
  text(currentPrompt(), margin, BANNER_Y, canvasWidth - 2 * margin, BANNER_H);
  textStyle(NORMAL);
  textSize(defaultTextSize);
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
  textAlign(RIGHT, TOP);
  text('Score so far, shape: ' + countTrue(shapeResults) + '  bubble: ' + countTrue(bubbleResults), canvasWidth - margin, 48 + OFF);

  // Card holding the block
  stroke('silver');
  fill('white');
  rect(margin, 76 + OFF, w, 160, 10);
  const img = blockImages[position];
  if (img) image(img, Math.round(canvasWidth / 2 - img.width / 2), Math.round(156 + OFF - img.height / 2));

  // Feedback area
  const boxY = 246 + OFF, boxH = 114;
  noStroke();
  fill('dimgray');
  textAlign(CENTER, TOP);
  textSize(defaultTextSize);
  if (!locked) {
    text('Choose a shape and a Yes or No below, then press Check.\nKeyboard: H, C, R for shape. Y, N for bubble. Enter to check.',
      margin, boxY + 30, w);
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
  text(b.why, margin + 14, boxY + 62, w - 28, boxH - 66);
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
    margin, 70 + OFF, w);
  textStyle(NORMAL);
  textSize(20);
  const mastered = shapeScore >= 8 && bubbleScore >= 8;
  text(mastered ? 'You can read a block by its shape.' : 'Try again to get at least 8 of 10 on both.',
    margin, 112 + OFF, w);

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
    text('You got every shape and every bubble right. Press Restart to try again.', margin, 160 + OFF, w);
  } else {
    text('Missed:\n' + lines.join('\n') + '\nPress Restart to try again.', margin, 160 + OFF, w);
  }
}

function blockLabel(b) {
  return b.label;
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
