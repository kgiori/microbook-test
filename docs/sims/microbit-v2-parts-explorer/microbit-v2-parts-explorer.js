// micro:bit V2 Parts Explorer - HTML/SVG MicroSim for Learning MicroBlocks, Chapter 1
// CANVAS_HEIGHT: 626
// Explore mode: select any part of a drawing of the micro:bit V2 (front or
// back) to read its name, role and description. Quiz mode: six fixed
// prompts; the learner selects the matching part, one attempt each. A prompt
// can accept more than one part, listed in its `answers` array.
// Part positions are simplified for teaching, not an exact board layout.

const PARTS = {
  display:  { name: '5x5 LED display', role: 'Output', side: 'front',
              desc: '25 LEDs in a five-by-five grid that show pictures, numbers and text.' },
  buttonA:  { name: 'Button A', role: 'Input', side: 'front',
              desc: 'Left button on the front. Tells the program when it is pressed.' },
  buttonB:  { name: 'Button B', role: 'Input', side: 'front',
              desc: 'Right button on the front. Tells the program when it is pressed.' },
  logo:     { name: 'Touch-sensitive logo', role: 'Input', side: 'front',
              desc: 'The gold logo on the front. Notices a finger touching it.' },
  mic:      { name: 'Microphone', role: 'Input', side: 'front',
              desc: 'Measures sound.' },
  speaker:  { name: 'Speaker', role: 'Output', side: 'back',
              desc: 'Plays tones and sounds.' },
  accel:    { name: 'Accelerometer', role: 'Input', side: 'back',
              desc: 'Measures tilt, shaking and movement in three directions: x (left and right), y (forward and back) and z (up and down).' },
  magnet:   { name: 'Magnetometer', role: 'Input', side: 'back',
              desc: 'Measures magnetic fields, like a compass.' },
  radio:    { name: 'Bluetooth radio', role: 'Both', side: 'back',
              desc: 'Send and receive messages wirelessly. The drawing shows the antenna.' },
  pins:     { name: 'Pins on the edge connector', role: 'Both', side: 'both',
              desc: 'Connection points along the bottom edge for adding outside parts.' },
  usb:      { name: 'USB port', role: 'Power', side: 'back',
              desc: 'Connects to a computer, and powers the board.' },
  battery:  { name: 'Battery connector', role: 'Power', side: 'back',
              desc: 'Connector on the back for a small battery pack.' },
  reset:    { name: 'Reset button', role: 'Input', side: 'back',
              desc: 'Small button on the back, next to the USB port. Pressing it restarts the board, ' +
                    'so the program starts again from the beginning.' },
  mcu:      { name: 'Microcontroller (nRF52833)', role: 'Processor', side: 'back',
              desc: 'The brain of the board: a small computer on one chip, the nRF52833 made by Nordic Semiconductor. ' +
                    'It runs your MicroBlocks program, reads the inputs, controls the outputs and runs the radio.' }
};

const ROLE_TEXT = {
  Input: 'Input: information goes into the board',
  Output: 'Output: the board sends something out',
  Both: 'Both: information goes in and out',
  Power: 'Power: brings electricity to the board',
  Processor: 'Processor: follows the program and decides what happens'
};

const QUIZ = [
  { prompt: 'Which part shows a picture made of small lights?', answers: ['display'],
    wrong: 'The display is an output: it turns signals into light.' },
  { prompt: 'Which parts tell the program that a finger pressed them?', answers: ['buttonA', 'buttonB'],
    wrong: 'Buttons are inputs: they send information in, not out.' },
  { prompt: 'Which part makes sound?', answers: ['speaker'],
    wrong: 'The speaker is an output. The microphone is a different part that measures sound.' },
  { prompt: 'Which part measures tilt and shaking?', answers: ['accel'],
    wrong: 'The accelerometer senses movement and turns it into a signal.' },
  { prompt: 'Which part lets the board talk to another board without wires?', answers: ['radio'],
    wrong: 'The radio can pass messages in both directions (transmit and receive).' },
  { prompt: 'Which part powers the board from a computer?', answers: ['usb'],
    wrong: 'The USB port carries power, and it also carries data to and from the computer.' }
];

const SVG_NS = 'http://www.w3.org/2000/svg';
let mode = 'explore';     // 'explore' | 'quiz'
let side = 'front';       // 'front' | 'back'
let selected = null;      // part id selected in explore mode
let q = 0;                // current quiz question
let quizAnswer = null;    // part id chosen for the current question, or null
let quizScore = 0;
let quizMissed = [];      // indexes of missed questions
let quizDone = false;

// ---------- drawing helpers ----------
function el(tag, attrs, parent) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

// A selectable part: visible artwork drawn by `art`, plus a hit outline
function part(svg, id, hit, art) {
  const g = el('g', { class: 'part', 'data-id': id, tabindex: 0, role: 'button' }, svg);
  art(g);
  if (hit.r) el('circle', { class: 'hit', cx: hit.cx, cy: hit.cy, r: hit.r }, g);
  else el('rect', { class: 'hit', x: hit.x, y: hit.y, width: hit.w, height: hit.h, rx: 8 }, g);
  g.addEventListener('click', () => choose(id));
  g.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(id); }
  });
  return g;
}

// A small dark sensor chip with short legs on its left and right sides
function sensorChip(g, x, y, w, h) {
  for (let i = 0; i < 4; i++) {
    const py = y + 16 + i * (h - 32) / 3;
    el('rect', { x: x - 5, y: py - 2, width: 6, height: 4, fill: 'silver' }, g);
    el('rect', { x: x + w - 1, y: py - 2, width: 6, height: 4, fill: 'silver' }, g);
  }
  el('rect', { x: x, y: y, width: w, height: h, rx: 4, fill: '#111', stroke: 'dimgray' }, g);
}

// An axis line with a triangular arrowhead at (x2, y2)
function arrow(g, x1, y1, x2, y2, color) {
  const a = Math.atan2(y2 - y1, x2 - x1), len = 9, half = 5;
  const bx = x2 - len * Math.cos(a), by = y2 - len * Math.sin(a);
  el('line', { x1: x1, y1: y1, x2: bx, y2: by, stroke: color, 'stroke-width': 3 }, g);
  const px = -Math.sin(a) * half, py = Math.cos(a) * half;
  el('polygon', { points: `${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`, fill: color }, g);
}

function label(g, x, y, txt, color) {
  const t = el('text', { x: x, y: y, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 'bold', fill: color }, g);
  t.textContent = txt;
}

function drawBoardBase(svg) {
  el('rect', { x: 10, y: 10, width: 500, height: 400, rx: 26, fill: '#22303c', stroke: 'black', 'stroke-width': 2 }, svg);
}

function drawPins(svg) {
  part(svg, 'pins', { x: 14, y: 336, w: 492, h: 72 }, g => {
    el('rect', { x: 14, y: 340, width: 492, height: 66, fill: '#22303c' }, g);
    // small gold fingers
    for (let x = 24; x < 500; x += 10) {
      el('rect', { x: x, y: 392, width: 5, height: 16, fill: 'goldenrod' }, g);
    }
    // five large rings: 0, 1, 2, 3V, GND
    const labels = ['0', '1', '2', '3V', 'GND'];
    [70, 165, 260, 355, 450].forEach((x, i) => {
      el('rect', { x: x - 30, y: 346, width: 60, height: 62, rx: 6, fill: 'goldenrod' }, g);
      el('circle', { cx: x, cy: 372, r: 13, fill: '#22303c' }, g);
      const t = el('text', { x: x, y: 404, 'text-anchor': 'middle', 'font-size': 12, fill: 'black', 'font-weight': 'bold' }, g);
      t.textContent = labels[i];
    });
  });
}

function drawFront(svg) {
  drawBoardBase(svg);

  // Touch-sensitive logo
  part(svg, 'logo', { x: 214, y: 30, w: 92, h: 50 }, g => {
    el('rect', { x: 222, y: 38, width: 76, height: 34, rx: 17, fill: 'none', stroke: 'goldenrod', 'stroke-width': 6 }, g);
    el('circle', { cx: 245, cy: 55, r: 6, fill: 'goldenrod' }, g);
    el('circle', { cx: 275, cy: 55, r: 6, fill: 'goldenrod' }, g);
  });

  // Microphone hole with its small indicator light
  part(svg, 'mic', { cx: 345, cy: 55, r: 20 }, g => {
    el('circle', { cx: 345, cy: 58, r: 6, fill: 'black', stroke: 'silver', 'stroke-width': 2 }, g);
    el('rect', { x: 340, y: 40, width: 10, height: 6, rx: 2, fill: 'dimgray' }, g);
  });

  // 5x5 LED display (a smiley is lit, as an example picture)
  const lit = new Set(['1,1', '3,1', '0,3', '4,3', '1,4', '2,4', '3,4']);
  part(svg, 'display', { x: 168, y: 100, w: 184, h: 214 }, g => {
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const on = lit.has(c + ',' + r);
        el('rect', { x: 186 + c * 34, y: 114 + r * 40, width: 12, height: 22, rx: 2,
                     fill: on ? 'red' : '#4a4a4a' }, g);
      }
    }
  });

  // Buttons A and B
  [['buttonA', 90, 'A'], ['buttonB', 430, 'B']].forEach(([id, x, letter]) => {
    part(svg, id, { x: x - 48, y: 150, w: 96, h: 120 }, g => {
      const t = el('text', { x: x, y: 172, 'text-anchor': 'middle', 'font-size': 22, fill: 'white', 'font-weight': 'bold' }, g);
      t.textContent = letter;
      el('rect', { x: x - 30, y: 186, width: 60, height: 60, rx: 6, fill: 'silver' }, g);
      el('circle', { cx: x, cy: 216, r: 20, fill: 'black' }, g);
    });
  });

  drawPins(svg);
}

function drawBack(svg) {
  drawBoardBase(svg);

  // Bluetooth radio antenna (top left)
  part(svg, 'radio', { x: 26, y: 26, w: 130, h: 56 }, g => {
    el('path', { d: 'M36 70 L36 40 L60 40 L60 70 L84 70 L84 40 L108 40 L108 70 L132 70 L132 40 L146 40',
                 fill: 'none', stroke: 'goldenrod', 'stroke-width': 5 }, g);
  });

  // USB port (top edge)
  part(svg, 'usb', { x: 214, y: 6, w: 92, h: 56 }, g => {
    el('rect', { x: 226, y: 12, width: 68, height: 40, rx: 4, fill: 'silver', stroke: 'dimgray', 'stroke-width': 2 }, g);
    el('rect', { x: 240, y: 22, width: 40, height: 12, rx: 3, fill: 'dimgray' }, g);
  });

  // Battery connector (top right): the white connector, with a tiny zap
  // between its two pin slots to show that it brings power
  part(svg, 'battery', { x: 370, y: 14, w: 84, h: 60 }, g => {
    el('rect', { x: 380, y: 22, width: 64, height: 44, rx: 3, fill: 'white', stroke: 'dimgray', 'stroke-width': 2 }, g);
    el('rect', { x: 386, y: 32, width: 14, height: 18, rx: 2, fill: 'dimgray' }, g);   // two pin slots
    el('rect', { x: 424, y: 32, width: 14, height: 18, rx: 2, fill: 'dimgray' }, g);
    el('polygon', { points: '414.8,28 404,44.8 410.6,44.8 406.4,60.4 420.8,40 413.6,40 418.4,28',
                    fill: 'gold', stroke: 'darkgoldenrod', 'stroke-width': 1, 'stroke-linejoin': 'round' }, g);
  });

  // Reset button, between the USB port and the battery connector
  part(svg, 'reset', { x: 308, y: 14, w: 40, h: 46 }, g => {
    el('rect', { x: 314, y: 22, width: 28, height: 28, rx: 4, fill: 'silver', stroke: 'dimgray', 'stroke-width': 1.5 }, g);
    el('circle', { cx: 328, cy: 36, r: 9, fill: 'black' }, g);
  });

  // Speaker: a speaker cone sending out sound waves and music notes
  part(svg, 'speaker', { x: 50, y: 138, w: 184, h: 156 }, g => {
    const cx = 100, cy = 222;
    el('circle', { cx: cx, cy: cy, r: 40, fill: 'black', stroke: 'silver', 'stroke-width': 3 }, g);
    for (let i = 0; i < 3; i++) {
      el('circle', { cx: cx, cy: cy, r: 9 + i * 10, fill: 'none', stroke: 'dimgray', 'stroke-width': 2 }, g);
    }
    el('circle', { cx: cx, cy: cy, r: 6, fill: 'silver' }, g);
    // three sound waves, fading as they travel away from the speaker
    [52, 68, 84].forEach((R, i) => {
      const a = 38 * Math.PI / 180;
      el('path', { d: `M ${cx + R * Math.cos(a)} ${cy - R * Math.sin(a)} ` +
                      `A ${R} ${R} 0 0 1 ${cx + R * Math.cos(a)} ${cy + R * Math.sin(a)}`,
                   fill: 'none', stroke: 'deepskyblue', 'stroke-width': 4, 'stroke-linecap': 'round',
                   opacity: 1 - i * 0.25 }, g);
    });
    // music notes drifting up and away
    [[196, 186, 30, '\u266B'], [214, 158, 24, '\u266A'], [176, 160, 20, '\u266A']].forEach(([x, y, size, note]) => {
      const t = el('text', { x: x, y: y, 'font-size': size, fill: 'gold', 'text-anchor': 'middle' }, g);
      t.textContent = note;
    });
  });

  // Microcontroller: Nordic Semiconductor nRF52833
  part(svg, 'mcu', { x: 238, y: 108, w: 94, h: 94 }, g => {
    for (let i = 0; i < 6; i++) {               // short pins on all four sides
      const o = 258 + i * 10;
      el('rect', { x: o, y: 114, width: 4, height: 8, fill: 'silver' }, g);
      el('rect', { x: o, y: 188, width: 4, height: 8, fill: 'silver' }, g);
      el('rect', { x: 244, y: o - 128, width: 8, height: 4, fill: 'silver' }, g);
      el('rect', { x: 318, y: o - 128, width: 8, height: 4, fill: 'silver' }, g);
    }
    el('rect', { x: 250, y: 120, width: 70, height: 70, rx: 4, fill: '#111', stroke: 'dimgray' }, g);
    el('circle', { cx: 259, cy: 129, r: 3, fill: 'dimgray' }, g);
    const t = el('text', { x: 285, y: 159, 'text-anchor': 'middle', 'font-size': 12, fill: 'silver' }, g);
    t.textContent = 'nRF52';
  });

  // Accelerometer chip: x, y and z axes, the three directions it measures
  part(svg, 'accel', { x: 290, y: 204, w: 100, h: 116 }, g => {
    sensorChip(g, 296, 208, 88, 108);
    const ox = 330, oy = 280;                   // where the three axes meet
    arrow(g, ox, oy, 368, oy, 'tomato');        // x: left and right
    arrow(g, ox, oy, ox, 222, 'deepskyblue');   // z: up and down
    arrow(g, ox, oy, 308, 302, 'limegreen');    // y: forward and back, drawn toward you
    label(g, 362, 302, 'x', 'tomato');
    label(g, 344, 232, 'z', 'deepskyblue');
    label(g, 324, 310, 'y', 'limegreen');
  });

  // Magnetometer chip: a compass face with a needle pointing north
  part(svg, 'magnet', { x: 398, y: 204, w: 100, h: 116 }, g => {
    sensorChip(g, 404, 208, 88, 108);
    const cx = 448, cy = 270, r = 26;
    el('circle', { cx: cx, cy: cy, r: r, fill: '#2a2a2a', stroke: 'silver', 'stroke-width': 2.5 }, g);
    for (let i = 0; i < 4; i++) {               // tick marks at N, E, S, W
      const a = i * Math.PI / 2;
      el('line', { x1: cx + Math.sin(a) * (r - 6), y1: cy - Math.cos(a) * (r - 6),
                   x2: cx + Math.sin(a) * r, y2: cy - Math.cos(a) * r,
                   stroke: 'silver', 'stroke-width': 2 }, g);
    }
    const needle = el('g', { transform: `rotate(20 ${cx} ${cy})` }, g);
    el('polygon', { points: `${cx},${cy - 20} ${cx + 6},${cy} ${cx - 6},${cy}`, fill: 'tomato' }, needle);
    el('polygon', { points: `${cx - 6},${cy} ${cx + 6},${cy} ${cx},${cy + 20}`, fill: 'white' }, needle);
    el('circle', { cx: cx, cy: cy, r: 2.5, fill: 'dimgray' }, g);
    label(g, cx, cy - r - 6, 'N', 'tomato');
  });

  drawPins(svg);
}

// ---------- rendering ----------
function render() {
  const svg = document.getElementById('board');
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  if (side === 'front') drawFront(svg); else drawBack(svg);
  document.getElementById('side-label').textContent = side === 'front' ? 'Front of the board' : 'Back of the board';
  document.getElementById('flip-btn').textContent = side === 'front' ? 'Show back of board' : 'Show front of board';

  // Accessible names: real names in explore mode, neutral names in quiz mode
  svg.querySelectorAll('.part').forEach(g => {
    const id = g.getAttribute('data-id');
    g.setAttribute('aria-label', mode === 'explore' ? PARTS[id].name : 'Board part');
    g.classList.toggle('selected', mode === 'explore' && id === selected);
    g.classList.toggle('correct', mode === 'quiz' && quizAnswer !== null && QUIZ[q].answers.includes(id));
  });
  renderPanel();
}

function roleBadge(role) {
  return '<span class="role ' + role + '">' + role + '</span>';
}

// The question or task for the current step goes in the colored band under the toolbar
function setPrompt(text) {
  document.getElementById('prompt').textContent = text;
}

function renderPanel() {
  const p = document.getElementById('panel');
  if (mode === 'explore') {
    if (!selected) {
      setPrompt('Select a part of the board to learn what it does.');
      p.innerHTML = '<h2>How to explore</h2>' +
        '<p class="muted">Click or tap any part of the board, or use Tab and Enter. ' +
        'Use "Show back of board" to see the parts on the other side. Positions are simplified.</p>';
      return;
    }
    const part = PARTS[selected];
    setPrompt('Select another part, or press Quiz when you are ready to test yourself.');
    p.innerHTML = '<h2>' + part.name + roleBadge(part.role) + '</h2>' +
      '<p>' + part.desc + '</p><p class="muted">' + ROLE_TEXT[part.role] + '.</p>';
    return;
  }

  // quiz mode
  if (quizDone) {
    setPrompt('You have finished the quiz. Read your score below.');
    const missedText = quizMissed.length === 0 ? 'You found every part.' :
      'Missed: ' + quizMissed.map(i => (i + 1) + '. ' + QUIZ[i].prompt).join(' ');
    p.innerHTML = '<h2>You got ' + quizScore + ' of ' + QUIZ.length + ' right</h2>' +
      '<p>' + (quizScore >= 5 ? 'You can identify the parts of the micro:bit V2.' :
        'Explore the board again, then retake the quiz.') + '</p>' +
      '<p class="muted">' + missedText + '</p>' +
      '<div class="row"><button id="retake-btn">Retake quiz</button></div>';
    document.getElementById('retake-btn').onclick = startQuiz;
    return;
  }
  const item = QUIZ[q];
  const qn = 'Question ' + (q + 1) + ' of ' + QUIZ.length + ': ';
  setPrompt(quizAnswer === null ? qn + item.prompt
    : qn + 'checked. Read the feedback, then press ' + (q === QUIZ.length - 1 ? 'See score.' : 'Next question.'));
  let html = '<h2>Question ' + (q + 1) + ' of ' + QUIZ.length + '</h2>';
  if (quizAnswer === null) {
    html += '<p class="muted">Select the part on the board. Some parts are on the back. ' +
            'Correct so far: ' + quizScore + ' of ' + QUIZ.length + '</p>';
  } else {
    const right = item.answers.includes(quizAnswer);
    const target = PARTS[right ? quizAnswer : item.answers[0]];
    const highlighted = item.answers.length > 1
      ? ' The answers are highlighted: ' + item.answers.map(id => PARTS[id].name).join(' or ') + '.'
      : ' The answer is highlighted: ' + target.name + '.';
    html += '<div class="feedback ' + (right ? 'right' : 'wrong') + '">' +
      (right ? '&#10003; Correct: ' + target.name + ', ' + target.role
             : '&#10007; Not quite. ' + item.wrong + highlighted) +
      '</div>' +
      '<div class="row"><button id="next-btn">' + (q === QUIZ.length - 1 ? 'See score' : 'Next question') +
      '</button><span class="muted">Correct so far: ' + quizScore + ' of ' + QUIZ.length + '</span></div>';
  }
  p.innerHTML = html;
  const nb = document.getElementById('next-btn');
  if (nb) nb.onclick = nextQuestion;
}

// ---------- interaction ----------
function choose(id) {
  if (mode === 'explore') {
    selected = id;
    render();
    return;
  }
  if (quizDone || quizAnswer !== null) return;   // one attempt per question
  quizAnswer = id;
  if (QUIZ[q].answers.includes(id)) quizScore++;
  else quizMissed.push(q);
  // show the side where the correct part is, so it can be highlighted
  const s = PARTS[QUIZ[q].answers[0]].side;
  if (s !== 'both') side = s;
  render();
  const nb = document.getElementById('next-btn');
  if (nb) nb.focus();
}

function nextQuestion() {
  if (q < QUIZ.length - 1) { q++; quizAnswer = null; side = 'front'; }
  else {
    quizDone = true;
    if (quizScore === QUIZ.length) fireConfetti();
  }
  render();
}

// ---------- confetti reward for a perfect quiz score ----------
// Two cannons in the bottom corners of the board area fire confetti
// on a canvas laid over the sim; it lets clicks pass through.
const CONFETTI_COLORS = ['#00779c', '#a95500', '#B1529A', 'gold', 'limegreen', 'tomato', 'deepskyblue'];
let confetti = [];
let confettiRunning = false;

function fireConfetti() {
  const canvas = document.getElementById('confetti');
  const main = document.querySelector('main');
  canvas.width = main.clientWidth;
  canvas.height = main.clientHeight;
  const floorY = document.querySelector('.board-wrap').getBoundingClientRect().bottom -
                 main.getBoundingClientRect().top;
  confetti = [];
  const rand = (a, b) => a + Math.random() * (b - a);
  for (let side = 0; side < 2; side++) {
    const dir = side === 0 ? 1 : -1;
    for (let n = 0; n < 90; n++) {
      const angle = rand(50, 75) * Math.PI / 180;
      const speed = rand(9, 17);
      confetti.push({
        x: side === 0 ? 0 : canvas.width, y: floorY,
        vx: dir * Math.cos(angle) * speed, vy: -Math.sin(angle) * speed,
        size: rand(6, 11), spin: rand(-0.3, 0.3), angle: rand(0, 2 * Math.PI),
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        life: rand(160, 240)
      });
    }
  }
  if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(stepConfetti); }
}

function stepConfetti() {
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of confetti) {
    p.vy += 0.25; p.vx *= 0.99; p.vy *= 0.99;
    p.x += p.vx; p.y += p.vy; p.angle += p.spin; p.life--;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 4 / 255));
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  }
  confetti = confetti.filter(p => p.life > 0 && p.y < canvas.height + 40);
  if (confetti.length > 0) requestAnimationFrame(stepConfetti);
  else { confettiRunning = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
}

function startQuiz() {
  confetti = [];
  mode = 'quiz';
  q = 0; quizAnswer = null; quizScore = 0; quizMissed = []; quizDone = false;
  side = 'front';
  setModeButtons();
  render();
}

function startExplore() {
  mode = 'explore';
  selected = null;
  setModeButtons();
  render();
}

function setModeButtons() {
  document.getElementById('explore-btn').setAttribute('aria-pressed', mode === 'explore');
  document.getElementById('quiz-btn').setAttribute('aria-pressed', mode === 'quiz');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('explore-btn').onclick = startExplore;
  document.getElementById('quiz-btn').onclick = startQuiz;
  document.getElementById('flip-btn').onclick = () => {
    side = side === 'front' ? 'back' : 'front';
    render();
  };
  render();
});
