// Sensor or Actuator Sorter - p5.js MicroSim for Learning MicroBlocks, Chapter 1
// CANVAS_HEIGHT: 442
// The learner sorts 12 board parts into "Sensor" (measures the world) or
// "Actuator" (changes the world). One attempt per part, random order,
// feedback with a reason after every answer, then a score and a review
// of any missed parts. Keyboard: S = Sensor, A = Actuator, N or Enter = Next.

// ---- Layout (width responsive, fixed height) ----
let canvasWidth = 400;          // replaced by the container width
let drawHeight = 392;           // drawing region, no controls in here (includes the question band)
let controlHeight = 50;         // one row of buttons
let canvasHeight = drawHeight + controlHeight;
let margin = 20;
let defaultTextSize = 16;
const BANNER_Y = 44;            // the question band sits just under the title
const BANNER_H = 56;
const OFF = 56;                 // everything below the band is shifted down by this much

// ---- Content (from the chapter's specification) ----
// onBoard: true for parts of the micro:bit V2, false for common add-on parts
const PARTS = [
  { name: 'Accelerometer', group: 'Sensor', onBoard: true,
    why: 'It measures tilt and shaking and turns them into a signal.' },
  { name: '5x5 LED display', group: 'Actuator', onBoard: true,
    why: 'It turns signals from the board into light.' },
  { name: 'Microphone', group: 'Sensor', onBoard: true,
    why: 'It measures sound and turns it into a signal.' },
  { name: 'Speaker', group: 'Actuator', onBoard: true,
    why: 'It turns a signal into moving air that we hear as sound.' },
  { name: 'Magnetometer (compass)', group: 'Sensor', onBoard: true,
    why: 'It measures the strength of a magnetic field.' },
  { name: 'Servo motor', group: 'Actuator', onBoard: false,
    why: 'It turns a signal into a turning shaft that stops at an angle.' },
  { name: 'Light sensor', group: 'Sensor', onBoard: false,
    why: 'It measures how bright the surroundings are.' },
  { name: 'Buzzer', group: 'Actuator', onBoard: false,
    why: 'It turns a signal into a loud tone.' },
  { name: 'Temperature sensor', group: 'Sensor', onBoard: false,
    why: 'It measures how warm or cool the surroundings are.' },
  { name: 'Vibration motor', group: 'Actuator', onBoard: false,
    why: 'It turns a signal into shaking that you can feel.' },
  { name: 'Touch-sensitive logo', group: 'Sensor', onBoard: true,
    why: 'It detects a finger touching it.' },
  { name: 'Fan motor', group: 'Actuator', onBoard: false,
    why: 'It turns a signal into spinning blades that move air.' }
];

// ---- State ----
let order = [];        // shuffled indexes into PARTS
let position = 0;      // which part in `order` is showing
let answers = [];      // answers[i] = 'Sensor' | 'Actuator' for PARTS[i], or undefined
let score = 0;
let stage = 'quiz';    // 'quiz' | 'score' | 'review'
let missed = [];       // indexes into PARTS answered wrongly
let reviewPos = 0;

// ---- Confetti reward for a perfect score ----
let confetti = [];     // particles fired by two cannons at the bottom corners
const CONFETTI_COLORS = ['#00779c', '#a95500', '#B1529A', 'gold', 'limegreen', 'tomato', 'deepskyblue'];

// ---- Controls ----
let sensorButton, actuatorButton, nextButton, restartButton;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  textSize(defaultTextSize);

  // Create every control before positioning any of them
  sensorButton = createButton('Sensor');
  sensorButton.parent(document.querySelector('main'));
  sensorButton.mousePressed(() => answer('Sensor'));

  actuatorButton = createButton('Actuator');
  actuatorButton.parent(document.querySelector('main'));
  actuatorButton.mousePressed(() => answer('Actuator'));

  nextButton = createButton('Next');
  nextButton.parent(document.querySelector('main'));
  nextButton.mousePressed(goNext);

  restartButton = createButton('Restart');
  restartButton.parent(document.querySelector('main'));
  restartButton.mousePressed(restart);

  for (const b of [sensorButton, actuatorButton, nextButton, restartButton]) {
    b.style('font-size', '16px');
    b.style('padding', '4px 12px');
  }

  restart();
  positionControls();

  describe('A sorting quiz with 12 board parts. For each part the learner chooses Sensor if it measures the world or Actuator if it changes the world, then sees whether the answer was right and why. A score and a review of missed parts follow.');
}

// Place the buttons left to right in the control region
function positionControls() {
  const y = drawHeight + 10;
  let x = 10;
  for (const b of [sensorButton, actuatorButton, nextButton, restartButton]) {
    b.position(x, y);
    x += b.elt.offsetWidth + 10;
  }
}

function restart() {
  order = shuffle([...Array(PARTS.length).keys()]);
  position = 0;
  answers = [];
  score = 0;
  missed = [];
  reviewPos = 0;
  stage = 'quiz';
  confetti = [];
  updateButtons();
}

function currentPartIndex() {
  if (stage === 'review') return missed[reviewPos];
  return order[position];
}

function answer(choice) {
  if (stage !== 'quiz') return;
  const i = currentPartIndex();
  if (answers[i] !== undefined) return;     // one attempt per part
  answers[i] = choice;
  if (choice === PARTS[i].group) score++;
  else missed.push(i);
  updateButtons();
}

function goNext() {
  if (stage === 'quiz') {
    if (answers[currentPartIndex()] === undefined) return;
    if (position < order.length - 1) position++;
    else {
      stage = 'score';
      if (score === PARTS.length) fireConfetti();
    }
  } else if (stage === 'score') {
    if (missed.length === 0) return;
    stage = 'review';
    reviewPos = 0;
  } else if (stage === 'review') {
    if (reviewPos < missed.length - 1) reviewPos++;
    else stage = 'score';
  }
  updateButtons();
}

// Enable, disable and relabel the buttons for the current stage
function updateButtons() {
  if (!sensorButton) return;
  const answered = stage === 'quiz' && answers[currentPartIndex()] !== undefined;
  sensorButton.elt.disabled = stage !== 'quiz' || answered;
  actuatorButton.elt.disabled = stage !== 'quiz' || answered;

  if (stage === 'quiz') {
    nextButton.html(position === order.length - 1 ? 'See score' : 'Next');
    nextButton.elt.disabled = !answered;
  } else if (stage === 'score') {
    nextButton.html('Review missed');
    nextButton.elt.disabled = missed.length === 0;
  } else {
    nextButton.html(reviewPos === missed.length - 1 ? 'Back to score' : 'Next missed');
    nextButton.elt.disabled = false;
  }
  positionControls();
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
  text('Sensor or Actuator Sorter', canvasWidth / 2, 12);

  drawPromptBanner();
  if (stage === 'score') drawScore();
  else drawPart();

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
  if (stage === 'score') {
    return missed.length === 0 ? 'You have sorted all ' + PARTS.length + ' parts. Read your score below.'
      : 'You have sorted all ' + PARTS.length + ' parts. Read your score, then press Review missed.';
  }
  if (stage === 'review') {
    return 'Missed part ' + (reviewPos + 1) + ' of ' + missed.length + ': read why it belongs where it does, then press ' +
      (reviewPos === missed.length - 1 ? 'Back to score.' : 'Next missed.');
  }
  const n = 'Part ' + (position + 1) + ' of ' + PARTS.length + ': ';
  if (answers[currentPartIndex()] !== undefined) {
    return n + 'checked. Read the feedback, then press ' + (position === order.length - 1 ? 'See score.' : 'Next.');
  }
  return n + 'does this part measure the world or change it? Choose Sensor or Actuator.';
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

function drawPart() {
  const i = currentPartIndex();
  const part = PARTS[i];
  const w = canvasWidth - 2 * margin;

  // Progress line
  noStroke();
  fill('black');
  textSize(defaultTextSize);
  textAlign(LEFT, TOP);
  textAlign(RIGHT, TOP);
  text('Correct so far: ' + score + ' of ' + PARTS.length, canvasWidth - margin, 48 + OFF + 2);

  // Part card
  stroke('silver');
  fill('white');
  rect(margin, 78 + OFF, w, 96, 10);
  noStroke();
  textAlign(CENTER, TOP);
  fill('dimgray');
  textSize(defaultTextSize);
  text(part.onBoard ? 'Part of the micro:bit V2' : 'Common add-on part', canvasWidth / 2, 90 + OFF);
  fill('black');
  textSize(30);
  textStyle(BOLD);
  text(part.name, canvasWidth / 2, 116 + OFF);
  textStyle(NORMAL);
  textSize(defaultTextSize);

  // Feedback area
  const given = answers[i];
  const boxY = 214 + OFF - 24, boxH = 130;
  if (given === undefined) {
    noStroke();
    fill('dimgray');
    textAlign(CENTER, TOP);
    text('Choose Sensor or Actuator below.\nKeyboard: S = Sensor, A = Actuator, N = Next.',
      canvasWidth / 2, boxY + 30);
    return;
  }
  const correct = given === part.group;
  stroke(correct ? 'steelblue' : 'darkorange');
  strokeWeight(2);
  fill(correct ? 'honeydew' : 'seashell');
  rect(margin, boxY, w, boxH, 10);
  strokeWeight(1);
  noStroke();
  fill('black');
  textAlign(LEFT, TOP);
  textSize(20);
  textStyle(BOLD);
  text(correct ? '✓ Correct' : '✗ Not quite', margin + 14, boxY + 12);
  textStyle(NORMAL);
  textSize(defaultTextSize);
  const meaning = part.group === 'Sensor' ? 'a sensor: it measures the world.' : 'an actuator: it changes the world.';
  let lines = 'You chose ' + given + '. This part is ' + meaning + '\n' + part.why;
  text(lines, margin + 14, boxY + 44, w - 28, boxH - 50);
}

function drawScore() {
  const w = canvasWidth - 2 * margin;
  noStroke();
  fill('black');
  textAlign(CENTER, TOP);
  textSize(28);
  textStyle(BOLD);
  text('You got ' + score + ' of ' + PARTS.length + ' right', canvasWidth / 2, 70 + OFF);
  textStyle(NORMAL);
  textSize(20);
  const message = score >= 10
    ? 'You can tell a sensor from an actuator.'
    : 'Try again to improve your score.';
  text(message, canvasWidth / 2, 116 + OFF);

  textSize(defaultTextSize);
  fill('dimgray');
  if (missed.length === 0) {
    text('You placed every part correctly. Press Restart to sort them again in a new order.',
      margin, 170 + OFF, w);
  } else {
    const names = missed.map(i => PARTS[i].name).join(', ');
    text('Missed (' + missed.length + '): ' + names, margin, 160 + OFF, w);
    text('Press Review missed to see why each one belongs where it does.',
      margin, 250 + OFF, w);
  }
}

// Keyboard path for every button
function keyPressed() {
  const k = key.toLowerCase();
  if (k === 's') answer('Sensor');
  else if (k === 'a') answer('Actuator');
  else if (k === 'n' || key === 'Enter') goNext();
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
