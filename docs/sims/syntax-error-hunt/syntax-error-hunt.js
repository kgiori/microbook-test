// Syntax Error Hunt - p5.js MicroSim for Learning MicroBlocks, Chapter 1
// CANVAS_HEIGHT: 556
// The learner classifies 8 illustrative text-code snippets as "Runs correctly",
// "Syntax error" or "Runs but is wrong", by comparing each snippet with its
// goal. After each answer the sim reveals the reason and shows the same idea
// in blocks. Keyboard: 1, 2, 3 = the three answers, N or Enter = Next.

// ---- Layout (width responsive, fixed height) ----
let canvasWidth = 400;
let drawHeight = 476;           // drawing region, no controls in here (includes the question band)
let controlHeight = 80;         // two rows of buttons
let canvasHeight = drawHeight + controlHeight;
let margin = 20;
let defaultTextSize = 16;
const BANNER_Y = 44;            // the question band sits just under the title
const BANNER_H = 56;
const OFF = 56;                 // everything below the band is shifted down by this much

const CHOICES = ['Runs correctly', 'Syntax error', 'Runs but is wrong'];

// ---- Content (from the chapter's specification) ----
// blocks: what the blocks panel shows after the answer
//   { kind: 'say', text }            a single say block
//   { kind: 'c', head, inner }       a C-shaped block holding one say block
//   { kind: 'none' }                 blocks cannot be put together this way
const SNIPPETS = [
  { code: 'print("Hello")', goal: 'Show Hello', answer: 'Runs correctly',
    why: 'The quote marks and brackets are all closed.',
    blocks: { kind: 'say', text: 'say "Hello"' } },
  { code: 'print("Hello"', goal: 'Show Hello', answer: 'Syntax error',
    why: 'The closing bracket is missing, so the computer cannot read the line.',
    blocks: { kind: 'none' } },
  { code: 'print("Hello)', goal: 'Show Hello', answer: 'Syntax error',
    why: 'The closing quote mark is missing.',
    blocks: { kind: 'none' } },
  { code: 'for i in range(3) print(i)', goal: 'Count three times', answer: 'Syntax error',
    why: 'A colon is missing after the first part of the line.',
    blocks: { kind: 'none' } },
  { code: 'x = 5 +', goal: 'Add 5 and 3 and store the result', answer: 'Syntax error',
    why: 'The plus sign has nothing after it to add.',
    blocks: { kind: 'none' } },
  { code: 'print("Helo")', goal: 'Show Hello', answer: 'Runs but is wrong',
    why: 'The line is readable, but the word is misspelled, so it shows the wrong word.',
    blocks: { kind: 'say', text: 'say "Helo"' } },
  { code: 'for i in range(3): print(i)', goal: 'Show 1, 2, 3', answer: 'Runs but is wrong',
    why: 'It shows 0, 1, 2 because counting starts at 0.',
    blocks: { kind: 'c', head: 'repeat with i = 0, 1, 2', inner: 'say i' } },
  { code: 'if x > 5: print("big")', goal: 'Show big when x is 5 or more', answer: 'Runs but is wrong',
    why: 'When x is exactly 5 the test is false, so nothing is shown.',
    blocks: { kind: 'c', head: 'if x > 5', inner: 'say "big"' } }
];

// ---- State ----
let current = 0;
let answers = [];      // answers[i] = one of CHOICES, or undefined
let score = 0;
let finished = false;

// ---- Confetti reward for a perfect score ----
let confetti = [];     // particles fired by two cannons at the bottom corners
const CONFETTI_COLORS = ['#00779c', '#a95500', '#B1529A', 'gold', 'limegreen', 'tomato', 'deepskyblue'];

// ---- Controls ----
let choiceButtons = [];
let nextButton, restartButton;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  textSize(defaultTextSize);

  // Create every control before positioning any of them
  CHOICES.forEach((label, n) => {
    const b = createButton((n + 1) + '. ' + label);
    b.parent(document.querySelector('main'));
    b.mousePressed(() => choose(label));
    choiceButtons.push(b);
  });
  nextButton = createButton('Next');
  nextButton.parent(document.querySelector('main'));
  nextButton.mousePressed(goNext);
  restartButton = createButton('Restart');
  restartButton.parent(document.querySelector('main'));
  restartButton.mousePressed(restart);

  for (const b of [...choiceButtons, nextButton, restartButton]) {
    b.style('font-size', '16px');
    b.style('padding', '4px 10px');
  }

  restart();
  positionControls();

  describe('A quiz with 8 short pieces of illustrative text code, each with a goal. For each one the learner decides whether it runs correctly, has a syntax error, or runs but does the wrong thing, then sees the reason and the same idea built from blocks.');
}

// Row 1: the three answer buttons. Row 2: Next and Restart.
function positionControls() {
  let x = 10;
  for (const b of choiceButtons) {
    b.position(x, drawHeight + 8);
    x += b.elt.offsetWidth + 8;
  }
  nextButton.position(10, drawHeight + 44);
  restartButton.position(10 + nextButton.elt.offsetWidth + 8, drawHeight + 44);
}

function restart() {
  current = 0;
  answers = [];
  score = 0;
  finished = false;
  confetti = [];
  updateButtons();
}

function choose(label) {
  if (finished || answers[current] !== undefined) return;   // one attempt each
  answers[current] = label;
  if (label === SNIPPETS[current].answer) score++;
  updateButtons();
}

function goNext() {
  if (finished || answers[current] === undefined) return;
  if (current < SNIPPETS.length - 1) current++;
  else {
    finished = true;
    if (score === SNIPPETS.length) fireConfetti();
  }
  updateButtons();
}

function updateButtons() {
  if (!nextButton) return;
  const answered = answers[current] !== undefined;
  for (const b of choiceButtons) b.elt.disabled = finished || answered;
  nextButton.html(current === SNIPPETS.length - 1 ? 'See score' : 'Next');
  nextButton.elt.disabled = finished || !answered;
  positionControls();
}

function draw() {
  updateCanvasSize();

  stroke('silver');
  strokeWeight(1);
  fill('aliceblue');
  rect(0, 0, canvasWidth, drawHeight);
  fill('white');
  rect(0, drawHeight, canvasWidth, controlHeight);

  noStroke();
  fill('black');
  textAlign(CENTER, TOP);
  textSize(24);
  text('Syntax Error Hunt', canvasWidth / 2, 10);

  drawPromptBanner();
  if (finished) drawScore();
  else drawSnippet();

  // Label the code as illustrative (required by the specification)
  noStroke();
  fill('dimgray');
  textSize(14);
  textAlign(LEFT, BOTTOM);
  text('Illustrative code in a Python-like language.', margin, drawHeight - 6);

  drawConfetti();
}

// Two cannons, one in each bottom corner of the drawing region, aimed
// up and toward the middle
function fireConfetti() {
  confetti = [];
  for (let side = 0; side < 2; side++) {
    const x0 = side === 0 ? 0 : canvasWidth;
    const dir = side === 0 ? 1 : -1;
    for (let n = 0; n < 90; n++) {
      const angle = radians(random(50, 75));     // degrees above horizontal
      const speed = random(9, 17);
      confetti.push({
        x: x0, y: drawHeight - 4,
        vx: dir * cos(angle) * speed,
        vy: -sin(angle) * speed,
        size: random(6, 11),
        spin: random(-0.3, 0.3),
        angle: random(TWO_PI),
        color: random(CONFETTI_COLORS),
        life: random(160, 240)                    // frames before it fades out
      });
    }
  }
}

function drawConfetti() {
  if (confetti.length === 0) return;
  noStroke();
  for (const p of confetti) {
    p.vy += 0.25;            // gravity
    p.vx *= 0.99;            // air drag
    p.vy *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.angle += p.spin;
    p.life--;
    // Only draw inside the drawing region, never over the buttons
    if (p.y > drawHeight - p.size) continue;
    push();
    translate(p.x, p.y);
    rotate(p.angle);
    const c = color(p.color);
    c.setAlpha(constrain(p.life * 4, 0, 255));
    fill(c);
    rect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    pop();
  }
  confetti = confetti.filter(p => p.life > 0 && p.y < drawHeight + 40);
}

// The question or task for the current step: large, bold, in a colored band under the title
function currentPrompt() {
  if (finished) return 'You have classified all ' + SNIPPETS.length + ' snippets. Read your score below.';
  const n = 'Snippet ' + (current + 1) + ' of ' + SNIPPETS.length + ': ';
  if (answers[current] !== undefined) {
    return n + 'checked. Read the feedback, then press ' + (current === SNIPPETS.length - 1 ? 'See score.' : 'Next.');
  }
  return n + 'will this code run correctly, have a syntax error, or run but do the wrong thing? Choose an answer.';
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

function drawSnippet() {
  const s = SNIPPETS[current];
  const w = canvasWidth - 2 * margin;

  // Progress
  noStroke();
  fill('black');
  textSize(defaultTextSize);
  textAlign(RIGHT, TOP);
  text('Correct so far: ' + score + ' of ' + SNIPPETS.length, canvasWidth - margin, 44 + OFF + 4);

  // Goal and code
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  text('Goal: ' + s.goal, margin, 72 + OFF);
  textStyle(NORMAL);
  stroke('silver');
  fill('white');
  rect(margin, 98 + OFF, w, 46, 6);
  noStroke();
  fill('black');
  textFont('monospace');   // code must be shown in a fixed-width font
  textSize(20);
  textAlign(LEFT, CENTER);
  text(s.code, margin + 14, 121 + OFF);
  textFont('sans-serif');
  textSize(defaultTextSize);

  const given = answers[current];
  if (given === undefined) {
    fill('dimgray');
    textAlign(LEFT, TOP);
    text('Keyboard: 1, 2, 3 to answer, N for Next.', margin, 172 + OFF);
    return;
  }

  // Feedback
  const right = given === s.answer;
  stroke(right ? 'steelblue' : 'darkorange');
  strokeWeight(2);
  fill(right ? 'honeydew' : 'seashell');
  rect(margin, 156 + OFF, w, 92, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  text(right ? '✓ Correct: ' + s.answer : '✗ Not quite: the answer is ' + s.answer,
    margin + 12, 166 + OFF);
  textStyle(NORMAL);
  text(s.why, margin + 12, 192 + OFF, w - 24);

  // Blocks version
  fill('black');
  textStyle(BOLD);
  text('The same idea in blocks:', margin, 260 + OFF);
  textStyle(NORMAL);
  drawBlocks(s.blocks, margin, 288 + OFF);
}

// Draw one rounded command block with a small notch on top
function drawCommandBlock(x, y, label) {
  textSize(defaultTextSize);
  const bw = textWidth(label) + 28;
  stroke('rebeccapurple');
  fill('mediumpurple');
  rect(x, y, bw, 32, 6);
  noStroke();
  fill('rebeccapurple');
  rect(x + 14, y, 18, 5, 0, 0, 3, 3);
  fill('white');
  textAlign(LEFT, CENTER);
  text(label, x + 14, y + 17);
  return bw;
}

function drawBlocks(b, x, y) {
  textAlign(LEFT, TOP);
  if (b.kind === 'none') {
    stroke('darkorange');
    drawingContext.setLineDash([6, 5]);
    noFill();
    rect(x, y, 180, 32, 6);
    drawingContext.setLineDash([]);
    noStroke();
    fill('black');
    text('✗ Blocks cannot be put together this way.', x + 196, y + 2, canvasWidth - x - 196 - margin);
    fill('dimgray');
    text('A missing piece means the block will not snap in.', x, y + 44, canvasWidth - 2 * margin);
    return;
  }
  if (b.kind === 'say') {
    drawCommandBlock(x, y, b.text);
  } else {
    // C-shaped block: header, inner block, bottom arm
    textSize(defaultTextSize);
    const headW = textWidth(b.head) + 28;
    stroke('darkgoldenrod');
    fill('goldenrod');
    rect(x, y, headW, 30, 6, 6, 0, 0);
    rect(x, y + 30, 16, 38);
    rect(x, y + 68, headW, 14, 0, 0, 6, 6);
    noStroke();
    fill('black');
    textAlign(LEFT, CENTER);
    text(b.head, x + 14, y + 15);
    drawCommandBlock(x + 16, y + 33, b.inner);
  }
  // Snippets 6 to 8 run but are wrong: blocks can have this mistake too
  if (SNIPPETS[current].answer === 'Runs but is wrong') {
    noStroke();
    fill('black');
    textAlign(LEFT, TOP);
    const noteX = x + 250;
    text('Blocks can still have this kind of mistake.', noteX, y + 4, canvasWidth - noteX - margin);
  }
}

function drawScore() {
  const w = canvasWidth - 2 * margin;
  noStroke();
  fill('black');
  textAlign(CENTER, TOP);
  textSize(28);
  textStyle(BOLD);
  text('You got ' + score + ' of ' + SNIPPETS.length + ' right', canvasWidth / 2, 56 + OFF);
  textStyle(NORMAL);
  textSize(20);
  text(score >= 7 ? 'You can tell the three apart.' : 'Try again to improve your score.',
    canvasWidth / 2, 98 + OFF);

  textSize(defaultTextSize);
  textAlign(LEFT, TOP);
  const missed = SNIPPETS.map((s, i) => i).filter(i => answers[i] !== SNIPPETS[i].answer);
  if (missed.length === 0) {
    text('You classified every snippet correctly.', margin, 146 + OFF, w);
    return;
  }
  text('Missed snippets and their answers:', margin, 140 + OFF);
  missed.forEach((i, row) => {
    const y = 168 + OFF + row * 26;
    fill('black');
    textFont('monospace');
    text((i + 1) + '. ' + SNIPPETS[i].code, margin, y);
    textFont('sans-serif');
    fill('dimgray');
    textAlign(RIGHT, TOP);
    text(SNIPPETS[i].answer, canvasWidth - margin, y);
    textAlign(LEFT, TOP);
  });
}

function keyPressed() {
  if (key === '1' || key === '2' || key === '3') choose(CHOICES[Number(key) - 1]);
  else if (key.toLowerCase() === 'n' || key === 'Enter') goNext();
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
