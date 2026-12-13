// A silent, local walkthrough. Its clock, questions and score are illustrative.
(() => {
  const player = document.querySelector('.tour');
  if (!player) return;
  const get = selector => player.querySelector(selector);
  const all = selector => [...player.querySelectorAll(selector)];
  const film = get('.tour-film');
  const stage = get('.tour-stage');
  const work = get('.tour-work');
  const paper = get('.tour-question');
  const confirm = get('.tour-confirm');
  const result = get('.tour-result');
  const reason = get('.tour-reason');
  const outro = get('.tour-outro');
  const cursor = get('.tour-cursor');
  const ripple = get('.tour-ripple');
  const play = get('.tour-play');
  const seek = get('.tour-player input');
  const duration = Number(seek.max);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tabs = all('.tour-tabs span');
  const options = all('.tour-options li');
  const cells = all('.tour-palette li');
  const next = get('.tour-next');
  const clock = get('.tour-clock');
  const elapsed = get('.tour-time');
  const sample = [
    [0, 1, get('.tour-question p').textContent, options.map(el => el.textContent)],
    [7.1, 2, 'Which quantity has both magnitude and direction?', ['Mass', 'Speed', 'Displacement', 'Time']],
    [9, 16, 'Which molecule has a linear shape?', ['H₂O', 'CO₂', 'CH₄', 'NH₃']],
    [9.85, 31, 'What is the derivative of x² at x = 3?', ['3', '6', '9', '12']],
    [10.65, 46, 'Which organelle is the main site of photosynthesis?', ['Nucleus', 'Chloroplast', 'Ribosome', 'Vacuole']],
    [11.62, 47, 'Which molecule carries genetic information in cells?', ['Starch', 'DNA', 'Glucose', 'Cellulose']],
    [12.12, 60, 'Which bases pair in a double strand of DNA?', ['A and G', 'A and T', 'C and T', 'G and T']],
    [19, 18, 'Which molecule has an octahedral shape?', ['PCl₅', 'BF₃', 'SF₆', 'CH₄']],
  ];

  // Each target is an element, so the pointer follows both layouts and font scaling.
  const stops = [
    [2.9, get('.tour-question p'), .81],
    [4.84, options[1], .15],
    [6.95, next],
    [9, tabs[1]],
    [9.85, tabs[2]],
    [10.65, tabs[3]],
    [11.5, get('.tour-flag')],
    [12.82, next],
    [14.6, get('.tour-accept')],
    [18.85, get('.tour-summary span')],
    [20, options[2], .18],
  ];
  const ease = x => x * x * (3 - 2 * x);
  const ramp = (t, a, b) => ease(Math.max(0, Math.min(1, (t - a) / (b - a))));
  const pad = n => String(n).padStart(2, '0');
  const initialTime = 3 * 60 * 60;
  let question, lastSecond, lastScene, points, resettingClock;
  let position = 0, frame = 0, previous;
  let visible = false, requested = !reduced.matches, seeking = false;

  function showQuestion(row) {
    const [, number, prompt, answers] = row;
    const subject = Math.floor((number - 1) / 15);
    tabs.forEach((el, i) => el.classList.toggle('current', i === subject));
    get('.tour-number b').textContent = 'Question ' + number + ' of 60';
    film.classList.toggle('review-mode', number === 18);
    get('.tour-question p').textContent = prompt;
    options.forEach((el, i) => { el.textContent = answers[i]; });
    next.classList.toggle('last', number === 60);
    next.textContent = number === 60 ? 'Submit Test' : 'Save & Next';

    // A subject tab opens its first question. Review flags 46 and advances to 47.
    const count = cells[10].offsetWidth ? cells.length : 10;
    const start = number === 18 ? 21 - count : Math.min(15 * subject + 1, 61 - count);
    cells.forEach((cell, i) => {
      const n = start + i;
      cell.textContent = n;
      let status = '';
      if (n === number) status = 'current';
      else if (number === 18) {
        if ([4, 11].includes(n)) status = 'flagged';
        else status = [7, 14].includes(n) ? 'missed' : 'saved';
      }
      else if (number === 60) {
        if (n === 46) status = 'flagged';
        else status = [44, 45, 57].includes(n) ? 'missed' : 'saved';
      } else if (n === 1) status = 'saved';
      else if (n === 46 && number === 47) status = 'flagged';
      cell.className = status;
    });
    question = row;
    points = null;
  }

  // Cache geometry until the frame or question changes. No measuring on pointer frames.
  function locate([, target, fraction = .52]) {
    let x = target.offsetWidth * fraction, y = target.offsetHeight * .52;
    for (let el = target; el && el !== stage; el = el.offsetParent) {
      x += el.offsetLeft;
      y += el.offsetTop;
    }
    return { x, y };
  }
  function pointer(t) {
    if (reduced.matches || t < 2.9 || t > 20.55 || (t > 14.95 && t < 17.55)) {
      cursor.style.opacity = ripple.style.opacity = 0;
      return;
    }
    if (!points) points = stops.map(locate);
    let i = stops.length - 1;
    while (i > 0 && stops[i][0] > t) i--;
    const j = Math.min(i + 1, stops.length - 1);
    const a = points[i], b = points[j];
    const start = Math.max(stops[i][0] + .16, stops[j][0] - 1.05);
    const u = i === j ? 0 : ramp(t, start, stops[j][0] - .09);
    const x = a.x + u * (b.x - a.x);
    const y = a.y + u * (b.y - a.y) - Math.sin(u * Math.PI) * 11;
    const click = t - stops[i][0];
    const pulse = i && click < .36 ? Math.sin(click / .36 * Math.PI) : 0;
    const entrance = t < 15 ? ramp(t, 2.9, 3.18) * (1 - ramp(t, 14.68, 14.95))
      : ramp(t, 17.55, 17.92) * (1 - ramp(t, 20.15, 20.55));
    cursor.style.opacity = entrance;
    cursor.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + (1 - .13 * pulse) + ')';
    ripple.style.opacity = pulse * entrance;
    if (pulse) ripple.style.transform = 'translate(' + a.x + 'px,' + a.y + 'px) scale(' + (.25 + click * 2.5) + ')';
  }

  function layer(el, amount, zoom = 0) {
    const alpha = reduced.matches ? Number(amount >= .5) : amount;
    const shown = alpha > 0;
    if (shown || el.style.visibility !== 'hidden') {
      el.style.visibility = shown ? 'visible' : 'hidden';
      el.style.opacity = alpha;
      el.style.transform = zoom && !reduced.matches ? 'scale(' + (1 - zoom * (1 - alpha)) + ')' : '';
    }
  }
  const bars = all('.tour-bars dd');
  bars.forEach(el => el.parentNode.style.setProperty('--mark', parseInt(el.textContent, 10) / 60 * 100 + '%'));
  const arcs = all('.tour-donut circle[pathLength]');

  function render(t) {
    const s = Math.floor(t);
    const resetting = t >= 23.65;
    const scene = [3, 6, 9, 12, 15, 19, 24].findIndex(end => t < end) + 1;
    if (lastScene !== scene) {
      player.dataset.scene = scene;
      lastScene = scene;
    }
    if (s !== lastSecond || resetting !== resettingClock) {
      resettingClock = resetting;
      const left = resetting ? initialTime : s >= 12 ? 50 - s : initialTime - s;
      clock.textContent = [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60].map(pad).join(':');
      elapsed.textContent = '00:' + pad(Math.floor(t)) + ' / 00:24';
      lastSecond = s;
    }
    if (!seeking && Number(seek.value) !== Math.round(t * 10) / 10) seek.value = t;
    seek.style.setProperty('--progress', t / duration * 100 + '%');
    let row = sample[0];
    for (const item of sample) {
      if (t < item[0] || resetting) break;
      row = item;
    }
    if (question !== row) showQuestion(row);
    options[1].classList.toggle('selected', (t >= 4.84 && t < 7.1) || row[1] === 60);
    options[2].classList.toggle('correct', row[1] === 18 && t >= 20);

    const scored = ramp(t, 14.85, 15.3);
    const explained = ramp(t, 19, 19.31);
    const end = ramp(t, 22.55, 22.92) * (1 - ramp(t, 23.65, 24));

    const focus = ramp(t, 2.45, 3.65) * (1 - ramp(t, 5.15, 6.33));
    film.classList.toggle('report-mode', scored >= .5 && !resetting);
    const enter = ramp(t, 0, 1.5);
    work.style.opacity = reduced.matches ? 1 : .88 + .12 * enter;
    work.style.transform = reduced.matches ? '' : 'scale(' + (.985 + .015 * enter) + ')';
    const turn = row[0] && !reduced.matches ? 1 - ramp(t, row[0], row[0] + .24) : 0;
    paper.style.opacity = 1 - turn * .6;
    paper.style.transform = reduced.matches ? '' : 'translateY(' + 7 * turn + 'px) scale(' + (1 + .045 * focus) + ')';
    layer(confirm, ramp(t, 12.84, 13.15) * (1 - scored), .035);
    layer(result, scored * (1 - explained), .032);
    layer(reason, row[1] === 18 ? ramp(t, 20.06, 20.41) : 0, .04);
    layer(outro, end, .04);
    if (t >= 14.85 && t < 19.32) {
      const reveal = reduced.matches ? 1 : ramp(t, 15.08, 16.05);
      result.style.setProperty('--reveal', reveal);
      arcs.forEach(el => { el.style.strokeDashoffset = (1 - reveal) * parseFloat(el.getAttribute('stroke-dasharray')); });
    }
    pointer(t);
  }

  function tick(now) {
    frame = 0;
    if (previous !== undefined) position = (position + (now - previous) / 1000) % duration;
    previous = now;
    render(position);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    const playing = visible && !document.hidden && requested;
    play.classList.toggle('playing', playing);
    play.setAttribute('aria-label', playing ? 'Pause demo' : 'Play demo');
    if (playing && !seeking) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      previous = undefined;
      frame = 0;
    }
  }
  play.addEventListener('click', () => {
    requested = !requested;
    sync();
  });
  get('.tour-replay').addEventListener('click', () => {
    previous = undefined;
    position = 0;
    requested = true;
    render(0);
    sync();
  });
  seek.addEventListener('input', () => {
    seeking = true;
    sync();
    position = Math.min(Number(seek.value), duration - .001);
    render(position);
  });
  seek.addEventListener('change', () => { seeking = false; sync(); });
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      requested = false;
      position = 0;
    }
    render(position);
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => { question = null; render(position); }).observe(stage);
  }
  get('.tour-player > div').hidden = false;
  render(0);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .2;
      sync();
    }, { threshold: .2 }).observe(player);
  } else {
    visible = true;
    requested = false;
    sync();
  }
})();