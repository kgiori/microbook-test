// Heartbeat Frame-Delay Explorer - p5.js MicroSim for Learning MicroBlocks, Chapter 6
// CANVAS_HEIGHT: 562
// A heartbeat animation has three frames: small heart, big heart, blank. Each frame is held
// for a wait, in milliseconds. One beat takes the sum of the three waits, and
//   beats per minute = 60,000 / (wait 1 + wait 2 + wait 3).
// Phases:
//   guess     - the learner types a guess for the default heart, then presses Reveal.
//   explore   - the three sliders are free; the animation and both readouts follow them.
//   challenge - three target rates (60, 100, 150). Set the waits, press Check. 3 attempts each.
//   done      - shows "Challenges solved: n of 3".
// The sim opens paused. Pressing Start, or moving a slider, runs the animation.

// ---- Layout (width responsive, fixed height) ----
let canvasWidth = 400;            // replaced by the container width
let drawHeight = 412;             // drawing region, no controls in here (includes the question band)
let controlHeight = 150;          // four rows of controls: buttons, then three sliders
let canvasHeight = drawHeight + controlHeight;
let margin = 20;
let sliderLeftMargin = 190;       // room for the slider labels
let defaultTextSize = 16;
const BANNER_Y = 40;              // the question band sits just under the title
const BANNER_H = 56;
const OFF = 56;                   // everything below the band is shifted down by this much

// ---- Content (from the chapter's specification) ----
// X = LED on, . = LED off. These are the small heart and heart pictures of the
// MicroBlocks LED Display library, as 5x5 grids.
const FRAMES = [
  { name: 'Small heart', rows: ['.....', '.X.X.', '.XXX.', '..X..', '.....'] },
  { name: 'Big heart',   rows: ['.X.X.', 'XXXXX', 'XXXXX', '.XXX.', '..X..'] },
  { name: 'Blank',       rows: ['.....', '.....', '.....', '.....', '.....'] }
];
const DEFAULT_WAITS = [250, 250, 300];       // ms, from the chapter's heartbeat script
const WAIT_MIN = 50, WAIT_MAX = 1000, WAIT_STEP = 50;   // ms
const TOLERANCE = 5;                          // beats per minute
const MAX_ATTEMPTS = 3;
const CHALLENGES = [
  { target: 60,  answer: [250, 250, 500],
    hint: 'One beat must take 60,000 \u00F7 60 = 1000 ms. Add the three waits to see your total.' },
  { target: 100, answer: [200, 200, 200],
    hint: 'One beat must take 60,000 \u00F7 100 = 600 ms.' },
  { target: 150, answer: [100, 100, 200],
    hint: 'One beat must take 60,000 \u00F7 150 = 400 ms.' }
];

// ---- State ----
let phase = 'guess';              // 'guess' | 'explore' | 'challenge' | 'done'
let running = false;              // REQUIRED: MicroSims open paused
let beatClock = 0;                // ms into the animation; advances only while running
let guessValue = null;            // the learner's guess, once revealed
let message = '';
let challengeIndex = 0;
let attemptsLeft = MAX_ATTEMPTS;
let resolved = false;             // current challenge solved or missed
let results = [];                 // results[i] = true (solved) or false (missed)
let slidersTouched = false;       // first slider move in explore phase swaps the message

// ---- Controls ----
let waitSliders = [];
let startButton, resetButton, guessInput, revealButton, tryButton, checkButton, nextButton;
const ROW_Y = 5;                  // first row y offset inside the control region
const ROW_STEP = 35;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  textSize(defaultTextSize);

  // Create every control before positioning any of them
  startButton = makeButton('Start', toggleRunning);
  resetButton = makeButton('Reset', resetAll);
  guessInput = createInput('', 'number');
  guessInput.parent(document.querySelector('main'));
  guessInput.attribute('min', '1');
  guessInput.attribute('max', '9999');
  guessInput.attribute('aria-label', 'Your guess: beats in one minute');
  guessInput.style('font-size', '16px');
  guessInput.style('width', '70px');
  guessInput.elt.addEventListener('keydown', (e) => { if (e.key === 'Enter') onReveal(); });
  revealButton = makeButton('Reveal', onReveal);
  tryButton = makeButton('Try the challenges', onTryChallenges);
  checkButton = makeButton('Check', onCheck);
  nextButton = makeButton('Next challenge', onNext);
  for (let i = 0; i < 3; i++) {
    const s = createSlider(WAIT_MIN, WAIT_MAX, DEFAULT_WAITS[i], WAIT_STEP);
    s.parent(document.querySelector('main'));
    s.attribute('aria-label', FRAMES[i].name + ' wait in milliseconds');
    s.input(onSliderChanged);
    waitSliders.push(s);
  }

  resetAll();
  positionControls();

  describe('A heartbeat animation on a 5 by 5 LED grid with three frames: a small heart, a big heart and a blank display. The learner sets how long each frame is held, in milliseconds, and sees how many beats per minute result. First the learner guesses the rate of the default heart, then explores with three sliders, then solves three challenges that give a target rate of 60, 100 and 150 beats per minute.');
}

function makeButton(label, handler) {
  const b = createButton(label);
  b.parent(document.querySelector('main'));
  b.mousePressed(handler);
  b.style('font-size', '16px');
  b.style('padding', '4px 12px');
  return b;
}

// ---- Model (the Rules in the specification) ----
function waits() { return waitSliders.map(s => s.value()); }
function totalMs() { return waits().reduce((a, b) => a + b, 0); }
function beatsPerMinute() { return 60000 / totalMs(); }   // total is at least 150, so never zero

function setWaits(arr) { arr.forEach((v, i) => waitSliders[i].value(v)); }
function lockSliders(locked) { waitSliders.forEach(s => { s.elt.disabled = locked; }); }

// ---- Actions ----
function toggleRunning() {
  running = !running;
  startButton.html(running ? 'Pause' : 'Start');
}

// Reset returns to the paused opening state
function resetAll() {
  phase = 'guess';
  running = false;
  beatClock = 0;
  guessValue = null;
  guessInput.value('');
  challengeIndex = 0;
  attemptsLeft = MAX_ATTEMPTS;
  resolved = false;
  results = [];
  slidersTouched = false;
  setWaits(DEFAULT_WAITS);
  lockSliders(true);
  startButton.html('Start');
  message = 'Press Start if you want to watch the heart before you guess.';
  updateControls();
}

function onSliderChanged() {
  // The learner's own change restarts the animation with the new waits, and runs it
  beatClock = 0;
  running = true;
  startButton.html('Pause');
  if (phase === 'explore' && !slidersTouched) {
    slidersTouched = true;
    message = 'Make any wait longer and the heart slows down. Try each slider.';
  }
}

function onReveal() {
  if (phase !== 'guess') return;
  const g = parseInt(guessInput.value(), 10);
  if (isNaN(g) || g < 1 || g > 9999) {
    message = 'Type a whole number from 1 to 9999 first, then press Reveal.';
    return;
  }
  guessValue = g;
  phase = 'explore';
  lockSliders(false);
  const total = totalMs();
  const rate = Math.round(beatsPerMinute());
  message = 'The heart beats ' + rate + ' times a minute. Your guess was ' + guessValue + '. Working: 60,000 \u00F7 ' +
    total + ' = ' + rate + '.';
  updateControls();
}

function onTryChallenges() {
  if (phase !== 'explore') return;
  phase = 'challenge';
  challengeIndex = 0;
  startChallenge();
}

function startChallenge() {
  setWaits(DEFAULT_WAITS);
  lockSliders(false);
  beatClock = 0;
  attemptsLeft = MAX_ATTEMPTS;
  resolved = false;
  message = '';
  updateControls();
}

function onCheck() {
  if (phase !== 'challenge' || resolved) return;
  const c = CHALLENGES[challengeIndex];
  const exact = beatsPerMinute();
  const rate = Math.round(exact);
  if (Math.abs(exact - c.target) <= TOLERANCE) {
    results[challengeIndex] = true;
    resolved = true;
    lockSliders(true);
    message = 'Correct: ' + rate + ' beats per minute, within ' + TOLERANCE + ' of the target ' + c.target + '.';
  } else {
    attemptsLeft--;
    if (attemptsLeft <= 0) {
      results[challengeIndex] = false;
      resolved = true;
      setWaits(c.answer);
      beatClock = 0;
      lockSliders(true);
      const total = c.answer.reduce((a, b) => a + b, 0);
      message = 'Out of attempts. One answer is ' + c.answer.join(', ') + ' ms. One beat takes ' + total +
        ' ms, so the rate is ' + c.target + ' beats per minute. This challenge is counted as missed.';
    } else {
      const direction = exact > c.target ? 'faster' : 'slower';
      message = 'Not yet: your heart beats ' + direction + ' than the target of ' + c.target +
        ' beats per minute. ' + c.hint + ' Making any wait longer slows the beat.';
    }
  }
  updateControls();
}

function onNext() {
  if (phase !== 'challenge' || !resolved) return;
  if (challengeIndex < CHALLENGES.length - 1) {
    challengeIndex++;
    startChallenge();
  } else {
    phase = 'done';
    lockSliders(true);
    const solved = results.filter(r => r === true).length;
    message = 'Challenges solved: ' + solved + ' of 3.' +
      (solved === 3 ? ' You set the waits to hit every target.' : ' Press Reset to try again.');
    updateControls();
  }
}

// ---- Control visibility and placement ----
function updateControls() {
  show(guessInput, phase === 'guess');
  show(revealButton, phase === 'guess');
  show(tryButton, phase === 'explore');
  show(checkButton, phase === 'challenge' && !resolved);
  show(nextButton, phase === 'challenge' && resolved);
  nextButton.html(challengeIndex < CHALLENGES.length - 1 ? 'Next challenge' : 'See result');
  positionControls();
}

function show(el, on) { if (on) el.show(); else el.hide(); }

function positionControls() {
  if (!resetButton) return;
  const row0 = drawHeight + ROW_Y;
  let x = 10;
  startButton.position(x, row0);
  x += startButton.elt.offsetWidth + 8;
  resetButton.position(x, row0);
  x += resetButton.elt.offsetWidth + 16;
  const phaseControls = [guessInput, revealButton, tryButton, checkButton, nextButton];
  for (const el of phaseControls) {
    if (el.elt.style.display === 'none') continue;
    el.position(x, row0 + (el === guessInput ? 1 : 0));
    x += el.elt.offsetWidth + 8;
  }
  for (let i = 0; i < 3; i++) {
    waitSliders[i].position(sliderLeftMargin, drawHeight + ROW_Y + (i + 1) * ROW_STEP + 4);
    waitSliders[i].size(canvasWidth - sliderLeftMargin - margin);
  }
}

// ---- Drawing ----
function draw() {
  updateCanvasSize();

  // Background regions (drawing region, then controls region), each with a silver border
  fill('aliceblue');
  stroke('silver');
  rect(0, 0, canvasWidth, drawHeight);
  fill('white');
  rect(0, drawHeight, canvasWidth, controlHeight);

  // Time advances only while running
  const total = totalMs();
  if (running) beatClock += min(deltaTime, 200);
  const t = beatClock % total;
  const w = waits();
  const frameIndex = t < w[0] ? 0 : (t < w[0] + w[1] ? 1 : 2);

  // Title
  noStroke();
  fill('black');
  textSize(24);
  textAlign(CENTER, TOP);
  text('Heartbeat Frame-Delay Explorer', canvasWidth / 2, 10);
  textSize(defaultTextSize);

  drawPromptBanner();
  drawLedGrid(FRAMES[frameIndex].rows, margin, 48 + OFF, 30);
  drawReadouts(margin + 150 + 24, 48 + OFF, total);
  drawTimeline(margin, 210 + OFF, canvasWidth - 2 * margin, 26, w, total, t, frameIndex);
  drawMessage(margin, 246 + OFF, canvasWidth - 2 * margin, 106);
  drawControlLabels(w);
}

// The question or task for the current step: large, bold, in a colored band under the title
function currentPrompt() {
  if (phase === 'guess') return 'Predict: how many times will this heart beat in one minute? Type a whole number and press Reveal.';
  if (phase === 'explore') return 'Explore: move the three wait sliders and watch the heart. When you are ready, press Try the challenges.';
  if (phase === 'challenge') {
    const n = 'Challenge ' + (challengeIndex + 1) + ' of 3: ';
    if (resolved) return n + 'finished. Read the feedback, then press ' + (challengeIndex < CHALLENGES.length - 1 ? 'Next challenge.' : 'See result.');
    return n + 'make the heart beat ' + CHALLENGES[challengeIndex].target + ' times a minute, then press Check. Attempts left: ' + attemptsLeft + '.';
  }
  return 'You have finished all three challenges.';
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

// 5x5 LED display like the micro:bit: bright squares are LEDs that are on
function drawLedGrid(rows, x0, y0, cell) {
  stroke('black');
  fill('midnightblue');
  rect(x0 - 4, y0 - 4, cell * 5 + 8, cell * 5 + 8, 6);
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const on = rows[r][c] === 'X';
      stroke('midnightblue');
      fill(on ? 'red' : 'darkslateblue');
      rect(x0 + c * cell + 2, y0 + r * cell + 2, cell - 4, cell - 4, 4);
    }
  }
}

function drawReadouts(x, y, total) {
  const hideRate = phase === 'guess' || (phase === 'challenge' && !resolved);
  const rateText = hideRate ? '?' : String(Math.round(beatsPerMinute()));
  noStroke();
  fill('black');
  textAlign(LEFT, TOP);
  textSize(defaultTextSize);
  let line = y;
  text('One beat: ' + total + ' ms', x, line);
  line += 26;
  textStyle(BOLD);
  text('Beats per minute: ' + rateText, x, line);
  textStyle(NORMAL);
  line += 26;
  if (phase === 'challenge' || phase === 'done') {
    const solved = results.filter(r => r === true).length;
    if (phase === 'challenge') text('Target: ' + CHALLENGES[challengeIndex].target, x, line);
    line += 26;
    text('Solved: ' + solved + ' of 3', x, line);
  } else if (phase === 'explore' && guessValue !== null) {
    text('Your guess: ' + guessValue, x, line);
  }
  if (!running) {
    noStroke();
    fill('dimgray');
    text('Paused: press Start', x, y + 124);
  }
}

// One bar for one beat: each segment is as wide as its wait. The line shows where the beat is now.
function drawTimeline(x, y, w, h, waitsArr, total, t, activeFrame) {
  let sx = x;
  for (let i = 0; i < 3; i++) {
    const sw = w * waitsArr[i] / total;
    stroke('black');
    strokeWeight(i === activeFrame ? 3 : 1);
    fill(i === activeFrame ? 'gold' : 'white');
    rect(sx, y, sw, h);
    strokeWeight(1);
    const label = (i === 0 ? 'Small' : i === 1 ? 'Big' : 'Blank') + ' ' + waitsArr[i];
    if (textWidth(label) + 8 < sw) {
      noStroke();
      fill('black');
      textAlign(CENTER, CENTER);
      text(label, sx + sw / 2, y + h / 2);
    }
    sx += sw;
  }
  const px = x + w * t / total;
  stroke('black');
  strokeWeight(3);
  line(px, y - 5, px, y + h + 5);
  strokeWeight(1);
}

function drawMessage(x, y, w, h) {
  noStroke();
  fill('black');
  textAlign(LEFT, TOP);
  textSize(defaultTextSize);
  text(message, x, y, w, h);
}

function drawControlLabels(w) {
  noStroke();
  fill('black');
  textAlign(LEFT, CENTER);
  textSize(defaultTextSize);
  for (let i = 0; i < 3; i++) {
    text(FRAMES[i].name + ': ' + w[i] + ' ms', 10, drawHeight + ROW_Y + (i + 1) * ROW_STEP + 14);
  }
}

// ---- Responsive width ----
function windowResized() {
  updateCanvasSize();
  resizeCanvas(canvasWidth, canvasHeight);
  positionControls();
}

function updateCanvasSize() {
  const container = document.querySelector('main');
  if (container) {
    const w = container.offsetWidth;
    if (w !== canvasWidth) {
      canvasWidth = w;
      if (waitSliders.length === 3) {
        waitSliders.forEach(s => s.size(canvasWidth - sliderLeftMargin - margin));
      }
    }
  }
}
