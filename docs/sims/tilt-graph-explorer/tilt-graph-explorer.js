// Tilt and Graph Explorer - p5.js MicroSim for Learning MicroBlocks, Chapter 7
// CANVAS_HEIGHT: 696
// The learner tips a virtual micro:bit with two angle sliders. The board reports
//   tilt x = round(100 * sin(x angle))   (right edge down is positive)
//   tilt y = round(100 * sin(y angle))   (the edge nearest the learner down is positive)
// and a graph draws both values over the last 10 seconds.
// Activities:
//   predict - two committed predictions about the signs of tilt x and tilt y.
//   explore - free tipping with a live graph (records only while running).
//   match   - four finished graphs; pick which of four motions drew each one (2 attempts).
// The sim opens paused. Pressing Start, or moving a slider, runs the graph.

// ---- Layout (width responsive, fixed height) ----
let canvasWidth = 400;            // replaced by the container width
let drawHeight = 546;             // drawing region, no controls in here
let controlHeight = 150;          // four rows of controls
let canvasHeight = drawHeight + controlHeight;
let margin = 20;
let sliderLeftMargin = 190;       // room for the slider labels
let defaultTextSize = 16;
const BANNER_Y = 40;              // the question or task band, just under the title
const BANNER_H = 72;
const CONTENT_Y = 120;            // everything else starts below the band
const ROW_Y = 5;                  // first row y offset inside the control region
const ROW_STEP = 35;

// ---- Content (from the chapter's specification) ----
const ANGLE_MIN = -90, ANGLE_MAX = 90, ANGLE_STEP = 5;   // degrees
const SAMPLE_MS = 100;            // one graph sample every 100 ms
const HISTORY_MAX = 100;          // 100 samples = the last 10 seconds
const NOISE_SEED = 7;
const MAX_ATTEMPTS = 2;

const CHOICES = ['Goes positive', 'Goes negative', 'Stays near 0'];
const PREDICTIONS = [
  { q: 'The right edge of the board dips down. What does tilt x do?',
    answer: 0, why: 'A tip toward the right counts as positive for tilt x.' },
  { q: 'The edge nearest you dips down. What does tilt y do?',
    answer: 0, why: 'A tip toward you counts as positive for tilt y.' }
];

// Keyframes are [time in seconds, angle in degrees], joined by straight lines.
const HOLD_30 = [[0, 0], [2, 0], [3, 30], [7, 30], [8, 0], [10, 0]];
const ZERO = [[0, 0], [10, 0]];
const MOTIONS = {
  A: { desc: 'Tip the right edge down a little, hold it, then lay the board flat again',
       x: (t) => keyframe(HOLD_30, t), y: (t) => keyframe(ZERO, t) },
  B: { desc: 'Tip the edge nearest you down a little, hold it, then lay the board flat again',
       x: (t) => keyframe(ZERO, t), y: (t) => keyframe(HOLD_30, t) },
  C: { desc: 'Rock the board: left edge down, then flat, then right edge down, then flat',
       x: (t) => keyframe([[0, 0], [1, 0], [2, -30], [4, -30], [5, 0], [6, 0], [7, 30], [9, 30], [10, 0]], t),
       y: (t) => keyframe(ZERO, t) },
  D: { desc: 'Roll the board in a circle: right edge down, then nearest edge, then left edge, then farthest edge',
       x: (t) => (t < 1 ? 30 * t : (t <= 9 ? 30 * Math.cos(circlePhase(t)) : 30 * (10 - t))),
       y: (t) => (t >= 1 && t <= 9 ? 30 * Math.sin(circlePhase(t)) : 0) }
};
const MOTION_KEYS = ['A', 'B', 'C', 'D'];
const GRAPHS = [
  { motion: 'C',
    wrong: 'Check which line moves. Does it go below 0, above 0 or both?',
    why: 'Only tilt x moves. It goes negative (left edge down), returns to 0, then goes positive (right edge down).' },
  { motion: 'A',
    wrong: 'Check which line moves, and which way it goes first.',
    why: 'Only tilt x moves, and it goes positive, stays there while the board is held, then returns to 0.' },
  { motion: 'D',
    wrong: 'Both lines move here. Do they move at the same time, or one after the other?',
    why: 'Both lines rise and fall in a wave, a quarter of a turn apart, because the low edge moves around the board in a circle.' },
  { motion: 'B',
    wrong: 'Check which line moves. Remember that tilt y is the dashed line.',
    why: 'Only tilt y moves, and it goes positive, stays there while the board is held, then returns to 0.' }
];

function circlePhase(t) { return (t - 1) / 8 * TWO_PI; }

function keyframe(frames, t) {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 1; i < frames.length; i++) {
    if (t <= frames[i][0]) {
      const [t0, a0] = frames[i - 1];
      const [t1, a1] = frames[i];
      return a0 + (a1 - a0) * (t - t0) / (t1 - t0);
    }
  }
  return frames[frames.length - 1][1];
}

// ---- State ----
let mode = 'explore';             // 'explore' | 'match'
let predIndex = 0;                // 0, 1 = question being asked; 2 = both answered
let predAnswered = false;         // the current question has been answered
let running = false;              // REQUIRED: MicroSims open paused
let history = [];                 // explore samples: [tiltX, tiltY]
let sampleClock = 0;              // ms toward the next sample
let message = '';
let feedbackText = '';            // the answer to the last question, shown in the band where the question was
let feedbackOk = true;            // true: the learner was right (or it is plain information)
let matchData = [];               // built once: matchData[i] = { x: [...], y: [...] }
let matchIndex = 0;
let attemptsLeft = MAX_ATTEMPTS;
let resolved = false;
let matchDone = false;
let results = [];                 // results[i] = true (matched) or false (missed)

// ---- Controls ----
let xSlider, ySlider;
let startButton, resetButton, exploreButton, matchButton, nextQButton, checkButton, nextButton, motionSelect;
let choiceButtons = [];

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  textSize(defaultTextSize);

  matchData = buildMatchData();

  // Create every control before positioning any of them
  startButton = makeButton('Start', toggleRunning);
  resetButton = makeButton('Reset', onReset);
  exploreButton = makeButton('Explore', () => setMode('explore'));
  matchButton = makeButton('Match the graph', () => setMode('match'));
  for (let i = 0; i < CHOICES.length; i++) {
    choiceButtons.push(makeButton(CHOICES[i], () => onPredict(i)));
  }
  nextQButton = makeButton('Next question', onNextQuestion);
  motionSelect = createSelect();
  motionSelect.parent(document.querySelector('main'));
  motionSelect.option('Pick a motion', '');
  MOTION_KEYS.forEach(k => motionSelect.option(k, k));
  motionSelect.selected('');
  motionSelect.attribute('aria-label', 'Choose the motion that drew this graph');
  motionSelect.style('font-size', '16px');
  checkButton = makeButton('Check', onCheck);
  nextButton = makeButton('Next graph', onNextGraph);
  xSlider = makeSlider('X angle in degrees, right edge down is positive');
  ySlider = makeSlider('Y angle in degrees, edge nearest you down is positive');

  resetAll();
  positionControls();

  describe('A virtual micro:bit seen from above, with a marble that rolls toward the lowest edge, and a graph of tilt x and tilt y over the last 10 seconds. The learner first predicts the sign of tilt x and tilt y, then tips the board with two sliders, then matches four finished graphs to four descriptions of how the board was moved.');
}

function makeButton(label, handler) {
  const b = createButton(label);
  b.parent(document.querySelector('main'));
  b.mousePressed(handler);
  b.style('font-size', '16px');
  b.style('padding', '4px 12px');
  return b;
}

function makeSlider(label) {
  const s = createSlider(ANGLE_MIN, ANGLE_MAX, 0, ANGLE_STEP);
  s.parent(document.querySelector('main'));
  s.attribute('aria-label', label);
  s.input(onSliderChanged);
  return s;
}

// ---- Model (the Rules in the specification) ----
function tiltFromAngle(deg) {
  return constrain(Math.round(100 * Math.sin(radians(deg))), -100, 100);
}
function tiltX() { return tiltFromAngle(xSlider.value()); }
function tiltY() { return tiltFromAngle(ySlider.value()); }

// Four fixed graphs. Noise is a whole number from -2 to 2 from a fixed pseudo-random sequence.
function buildMatchData() {
  let seed = NOISE_SEED;
  const noise = () => {
    seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
    return Math.floor(seed / 65536) % 5 - 2;
  };
  return GRAPHS.map(g => {
    const m = MOTIONS[g.motion];
    const xs = [], ys = [];
    for (let k = 0; k <= HISTORY_MAX; k++) {
      const t = k * SAMPLE_MS / 1000;
      xs.push(constrain(tiltFromAngle(m.x(t)) + noise(), -100, 100));
      ys.push(constrain(tiltFromAngle(m.y(t)) + noise(), -100, 100));
    }
    return { x: xs, y: ys };
  });
}

function lowestEdgeText() {
  const ax = xSlider.value(), ay = ySlider.value();
  const parts = [];
  if (ax >= 5) parts.push('right');
  if (ax <= -5) parts.push('left');
  if (ay >= 5) parts.push('nearest you');
  if (ay <= -5) parts.push('farthest from you');
  return parts.length ? parts.join(' and ') : 'none (the board is flat)';
}

// ---- Actions ----
function toggleRunning() {
  running = !running;
  startButton.html(running ? 'Pause' : 'Start');
  positionControls();
}

// Page load and Reset return to the paused state; in Explore the board goes flat and the graph empties
function resetExplore() {
  running = false;
  sampleClock = 0;
  history = [];
  xSlider.value(0);
  ySlider.value(0);
  startButton.html('Start');
  positionControls();
}

function resetMatch() {
  matchIndex = 0;
  attemptsLeft = MAX_ATTEMPTS;
  resolved = false;
  matchDone = false;
  results = [];
  motionSelect.selected('');
  message = matchIntro();
  feedbackText = '';
}

function resetAll() {
  resetExplore();
  predIndex = 0;
  predAnswered = false;
  resetMatch();
  mode = 'explore';
  message = '';
  feedbackText = '';
  lockSliders(true);
  updateControls();
}

function onReset() {
  if (mode === 'explore') {
    resetExplore();
    if (predIndex >= 2) message = 'The board is flat again. Press Start or move a slider to draw a new graph.';
  } else {
    resetMatch();
  }
  updateControls();
}

function lockSliders(locked) {
  xSlider.elt.disabled = locked;
  ySlider.elt.disabled = locked;
}

function setMode(m) {
  if (m === 'match' && predIndex < 2) return;       // answer both predictions first
  mode = m;
  feedbackText = '';
  if (m === 'match' && !matchDone && !resolved && results.length === 0) message = matchIntro();
  if (m === 'explore' && predIndex >= 2 && history.length === 0) {
    message = 'Move the X angle slider (right edge down is positive) and the Y angle slider (the edge nearest you down is positive).';
  }
  updateControls();
}

function onPredict(choice) {
  if (mode !== 'explore' || predIndex > 1 || predAnswered) return;
  const p = PREDICTIONS[predIndex];
  const right = choice === p.answer;
  predAnswered = true;
  const verdict = right ? 'Right: ' : 'Not quite: ';
  feedbackOk = right;
  message = '';
  if (predIndex === 1) {
    predIndex = 2;
    lockSliders(false);
    feedbackText = verdict + p.why + ' Now move the sliders to tip the board.';
  } else {
    feedbackText = verdict + p.why + ' Press Next question.';
  }
  updateControls();
}

function onNextQuestion() {
  if (predIndex !== 0 || !predAnswered) return;
  predIndex = 1;
  predAnswered = false;
  message = '';
  feedbackText = '';
  updateControls();
}

function onSliderChanged() {
  // The learner's own change starts the graph
  if (!running) {
    running = true;
    startButton.html('Pause');
    positionControls();
  }
  if (predIndex >= 2 && mode === 'explore') feedbackText = '';
  if (predIndex >= 2 && history.length === 0) {
    message = 'Hold a tip for a moment and watch the line go flat. Tip the other way and watch the number change sign.';
  }
}

function matchIntro() {
  return 'Read the four motions, pick the one that drew this graph and press Check. You get two attempts.';
}

function onCheck() {
  if (mode !== 'match' || resolved || matchDone) return;
  const pick = motionSelect.value();
  if (pick === '') {
    feedbackText = 'Pick a motion from the list first, then press Check.';
    feedbackOk = false;
    return;
  }
  const g = GRAPHS[matchIndex];
  if (pick === g.motion) {
    results[matchIndex] = true;
    resolved = true;
    feedbackText = 'Correct: ' + g.motion + '. ' + g.why + ' Press ' + (matchIndex < GRAPHS.length - 1 ? 'Next graph.' : 'See result.');
    feedbackOk = true;
  } else {
    attemptsLeft--;
    if (attemptsLeft <= 0) {
      results[matchIndex] = false;
      resolved = true;
      feedbackText = 'Out of attempts. The answer is ' + g.motion + '. ' + g.why + ' This graph counts as missed. Press ' + (matchIndex < GRAPHS.length - 1 ? 'Next graph.' : 'See result.');
      feedbackOk = false;
    } else {
      feedbackText = 'Not yet. ' + g.wrong + ' Attempts left: ' + attemptsLeft + '.';
      feedbackOk = false;
    }
  }
  updateControls();
}

function onNextGraph() {
  if (mode !== 'match' || !resolved) return;
  if (matchIndex < GRAPHS.length - 1) {
    matchIndex++;
    attemptsLeft = MAX_ATTEMPTS;
    resolved = false;
    motionSelect.selected('');
    message = 'You get two attempts.';
    feedbackText = '';
  } else {
    matchDone = true;
    const n = results.filter(r => r === true).length;
    feedbackText = 'Graphs matched: ' + n + ' of 4.' +
      (n === 4 ? ' You read every graph.' : ' Press Reset to try again.');
    feedbackOk = n === 4;
    message = '';
  }
  updateControls();
}

// ---- Control visibility and placement ----
function updateControls() {
  const exploring = mode === 'explore';
  show(startButton, exploring);
  show(resetButton, true);
  exploreButton.elt.disabled = exploring;
  matchButton.elt.disabled = predIndex < 2 || !exploring;
  choiceButtons.forEach(b => show(b, exploring && predIndex <= 1 && !predAnswered));
  show(nextQButton, exploring && predIndex === 0 && predAnswered);
  show(motionSelect, !exploring && !matchDone && !resolved);
  show(checkButton, !exploring && !matchDone && !resolved);
  show(nextButton, !exploring && resolved && !matchDone);
  nextButton.html(matchIndex < GRAPHS.length - 1 ? 'Next graph' : 'See result');
  show(xSlider, exploring);
  show(ySlider, exploring);
  positionControls();
}

function show(el, on) { if (on) el.show(); else el.hide(); }

function positionControls() {
  if (!resetButton) return;
  const row0 = drawHeight + ROW_Y;
  let x = 10;
  for (const b of [startButton, resetButton]) {
    if (b.elt.style.display === 'none') continue;
    b.position(x, row0);
    x += b.elt.offsetWidth + 8;
  }
  x += 8;
  exploreButton.position(x, row0);
  x += exploreButton.elt.offsetWidth + 8;
  matchButton.position(x, row0);

  const row1 = drawHeight + ROW_Y + ROW_STEP;
  let x1 = 10;
  const rowControls = [...choiceButtons, nextQButton, motionSelect, checkButton, nextButton];
  for (const el of rowControls) {
    if (el.elt.style.display === 'none') continue;
    el.position(x1, row1 + (el === motionSelect ? 2 : 0));
    x1 += el.elt.offsetWidth + 8;
  }
  xSlider.position(sliderLeftMargin, drawHeight + ROW_Y + 2 * ROW_STEP + 4);
  ySlider.position(sliderLeftMargin, drawHeight + ROW_Y + 3 * ROW_STEP + 4);
  xSlider.size(canvasWidth - sliderLeftMargin - margin);
  ySlider.size(canvasWidth - sliderLeftMargin - margin);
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

  // Samples are added only while the graph is running
  if (mode === 'explore' && running) {
    sampleClock += min(deltaTime, 200);
    while (sampleClock >= SAMPLE_MS) {
      sampleClock -= SAMPLE_MS;
      history.push([tiltX(), tiltY()]);
      if (history.length > HISTORY_MAX) history.shift();
    }
  }

  noStroke();
  fill('black');
  textSize(24);
  textAlign(CENTER, TOP);
  text('Tilt and Graph Explorer', canvasWidth / 2, 8);
  textSize(defaultTextSize);

  drawPromptBanner();
  if (mode === 'explore') drawExploreTop();
  else drawMatchTop();
  drawGraph();
  drawControlLabels();
}

// The question or task for the current step: large, bold, in a colored band under the title
function currentPrompt() {
  if (feedbackText) return feedbackText;
  if (mode === 'explore') {
    if (predIndex <= 1) {
      return 'Question ' + (predIndex + 1) + ' of 2: ' + PREDICTIONS[predIndex].q;
    }
    return 'Tip the board: move the X angle and Y angle sliders, and watch the numbers and the lines.';
  }
  if (matchDone) return 'You have finished all four graphs.';
  return 'Graph ' + (matchIndex + 1) + ' of 4: which motion drew this graph? Pick one and press Check.';
}

function drawPromptBanner() {
  const answered = feedbackText !== '';
  stroke(answered ? (feedbackOk ? 'steelblue' : 'darkorange') : 'goldenrod');
  strokeWeight(2);
  fill(answered ? (feedbackOk ? 'honeydew' : 'seashell') : 'lemonchiffon');
  rect(margin / 2, BANNER_Y, canvasWidth - margin, BANNER_H, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  textStyle(BOLD);
  // Longer feedback gets a slightly smaller size so it always fits inside the band
  const w = canvasWidth - 2 * margin;
  const str = currentPrompt();
  let size = 18;
  while (size > 14 && wrappedLines(str, w, size) * size * 1.25 > BANNER_H - 10) size--;
  textSize(size);
  textAlign(LEFT, CENTER);
  text(str, margin, BANNER_Y, w, BANNER_H);
  textStyle(NORMAL);
  textSize(defaultTextSize);
}

// How many lines p5 will wrap this text into, at this size, in bold
function wrappedLines(str, w, size) {
  textSize(size);
  let lines = 1, line = '';
  for (const word of str.split(' ')) {
    const t = line ? line + ' ' + word : word;
    if (textWidth(t) > w && line) { lines++; line = word; } else line = t;
  }
  return lines;
}

function drawExploreTop() {
  const bx = margin, by = CONTENT_Y, bs = 150;
  drawBoard(bx, by, bs);
  noStroke();
  fill('black');
  textAlign(LEFT, TOP);
  textSize(defaultTextSize);
  const rx = bx + bs + 24;
  textStyle(BOLD);
  text('tilt x: ' + tiltX(), rx, CONTENT_Y + 2);
  text('tilt y: ' + tiltY(), rx, CONTENT_Y + 28);
  textStyle(NORMAL);
  fill('dimgray');
  text(running ? 'Recording the graph' : 'Paused: press Start or move a slider', rx, CONTENT_Y + 56);
  fill('black');
  text('Lowest edge: ' + lowestEdgeText(), rx, CONTENT_Y + 78);
  text(message, rx, CONTENT_Y + 104, canvasWidth - rx - margin, 100);
}

// Top view of the board. The marble rolls toward the lowest edge, like the accelerometer's tiny weight.
function drawBoard(x, y, s) {
  const ax = xSlider.value(), ay = ySlider.value();
  stroke('black');
  strokeWeight(2);
  fill('midnightblue');
  rect(x, y, s, s, 10);
  strokeWeight(1);
  // LED grid, buttons, USB end and pins end
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      stroke('midnightblue');
      fill('darkslateblue');
      rect(x + s / 2 - 35 + c * 14 + 1, y + s / 2 - 35 + r * 14 + 1, 12, 12, 2);
    }
  }
  fill('lightgray');
  stroke('black');
  circle(x + 18, y + s / 2, 16);
  circle(x + s - 18, y + s / 2, 16);
  noStroke();
  fill('white');
  textSize(11);
  textAlign(CENTER, CENTER);
  text('A', x + 18, y + s / 2);
  text('B', x + s - 18, y + s / 2);
  text('USB end', x + s / 2, y + 9);
  fill('gold');
  rect(x + 20, y + s - 10, s - 40, 6);
  textSize(defaultTextSize);

  // Mark the lowest edges
  stroke('tomato');
  strokeWeight(5);
  if (ax >= 5) line(x + s, y + 6, x + s, y + s - 6);
  if (ax <= -5) line(x, y + 6, x, y + s - 6);
  if (ay >= 5) line(x + 6, y + s, x + s - 6, y + s);
  if (ay <= -5) line(x + 6, y, x + s - 6, y);
  strokeWeight(1);

  // The marble
  const reach = s * 0.36;
  const mx = x + s / 2 + tiltX() / 100 * reach;
  const my = y + s / 2 + tiltY() / 100 * reach;
  stroke('black');
  fill('gold');
  circle(mx, my, 20);
}

function drawMatchTop() {
  noStroke();
  fill('black');
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(14);
  let y = CONTENT_Y;
  for (const k of MOTION_KEYS) {
    textStyle(BOLD);
    text(k + '.', margin, y);
    textStyle(NORMAL);
    text(MOTIONS[k].desc, margin + 22, y, canvasWidth - 2 * margin - 22, 36);
    y += textWidth(MOTIONS[k].desc) > canvasWidth - 2 * margin - 22 ? 38 : 20;
  }
  text(message, margin, max(y + 6, CONTENT_Y + 88), canvasWidth - 2 * margin, 70);
  textSize(defaultTextSize);
}

function plotBox() {
  const px = 56, py = 342;
  return { x: px, y: py, w: canvasWidth - px - margin, h: 156 };
}

function valueToY(v, b) { return b.y + b.h * (100 - v) / 200; }

function drawGraph() {
  const b = plotBox();
  noStroke();
  fill('black');
  textSize(14);
  textAlign(LEFT, CENTER);
  text('Solid line: tilt x', b.x, b.y - 18);
  text('Dashed line: tilt y', b.x + 150, b.y - 18);
  // Gridlines and value labels
  textAlign(RIGHT, CENTER);
  for (const v of [-100, -50, 0, 50, 100]) {
    const gy = valueToY(v, b);
    stroke(v === 0 ? 'dimgray' : 'lightgray');
    strokeWeight(v === 0 ? 2 : 1);
    line(b.x, gy, b.x + b.w, gy);
    noStroke();
    fill('black');
    text(v, b.x - 6, gy);
  }
  strokeWeight(1);
  stroke('silver');
  noFill();
  rect(b.x, b.y, b.w, b.h);
  noStroke();
  fill('black');
  textAlign(CENTER, TOP);
  text(mode === 'explore' ? 'time: the last 10 seconds, newest on the right' : 'time: 0 to 10 seconds (illustrative graph, not recorded from a real board)', b.x + b.w / 2, b.y + b.h + 6);
  textSize(defaultTextSize);

  if (mode === 'explore') {
    if (history.length === 0) {
      noStroke();
      fill('dimgray');
      textAlign(CENTER, CENTER);
      text('No data yet', b.x + b.w / 2, b.y + b.h / 2 - 20);
      return;
    }
    const dx = b.w / HISTORY_MAX;
    drawLine(history.map(s => s[0]), b, dx, false, b.x + b.w - (history.length - 1) * dx);
    drawLine(history.map(s => s[1]), b, dx, true, b.x + b.w - (history.length - 1) * dx);
  } else {
    const d = matchData[matchDone ? GRAPHS.length - 1 : matchIndex];
    const dx = b.w / HISTORY_MAX;
    drawLine(d.x, b, dx, false, b.x);
    drawLine(d.y, b, dx, true, b.x);
  }
}

function drawLine(values, b, dx, dashed, startX) {
  noFill();
  strokeWeight(3);
  stroke(dashed ? 'darkorange' : 'royalblue');
  drawingContext.setLineDash(dashed ? [8, 6] : []);
  beginShape();
  values.forEach((v, i) => vertex(startX + i * dx, valueToY(v, b)));
  endShape();
  drawingContext.setLineDash([]);
  strokeWeight(1);
}

function drawControlLabels() {
  noStroke();
  fill('black');
  textAlign(LEFT, CENTER);
  textSize(defaultTextSize);
  if (mode === 'explore') {
    text('X angle: ' + xSlider.value() + '\u00B0', 10, drawHeight + ROW_Y + 2 * ROW_STEP + 14);
    text('Y angle: ' + ySlider.value() + '\u00B0', 10, drawHeight + ROW_Y + 3 * ROW_STEP + 14);
    if (predIndex <= 1) {
      fill('dimgray');
      text('Sliders unlock after you answer both questions', 10, drawHeight + ROW_Y + 2.5 * ROW_STEP + 14);
    }
  } else {
    const n = results.filter(r => r === true).length;
    text('Graphs matched so far: ' + n + ' of 4', 10, drawHeight + ROW_Y + 2 * ROW_STEP + 14);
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
      if (xSlider && ySlider) {
        xSlider.size(canvasWidth - sliderLeftMargin - margin);
        ySlider.size(canvasWidth - sliderLeftMargin - margin);
      }
    }
  }
}
