/* TeamField project page: video gallery and result charts. No dependencies. */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs, parent) => {
    const e = document.createElementNS(SVGNS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  /* ------------------------------------------------------------------ top navigation */
  const nav = $('#topnav');
  const hero = $('#hero');
  if (nav && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => nav.classList.toggle('show', !e.isIntersecting),
      { rootMargin: '-40px 0px 0px 0px' }).observe(hero);
    const links = $$('.navlinks a');
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((a) => { const s = $(a.getAttribute('href')); if (s) spy.observe(s); });
  }

  /* ------------------------------------------------------------------ videos */
  const CATS = [
    { id: 'id', name: 'In-domain courses', tag: 'In-domain test layout',
      desc: 'New test layouts of the eight course types seen in training.' },
    { id: 'ood', name: 'Out-of-domain courses', tag: 'Out-of-domain test layout',
      desc: 'Course types held out from training.' },
    { id: 'indoor', name: 'Indoor scenes', tag: 'Indoor test scene',
      desc: 'Test scenes from ProcTHOR-10K and InteriorGS, unseen in training.' },
    { id: 'gen', name: 'Other tables and teams', tag: 'Without retraining',
      desc: 'Larger tables, other team sizes, and a long course, with the same policies.' },
  ];
  const VIDEOS = [
    { cat: 'id', file: 'ID_width', title: 'Narrow corridor', desc: 'A straight, narrow corridor.', ev: [5.8, 5.97, 9.5, 14.53] },
    { cat: 'id', file: 'ID_turn', title: 'Turn', desc: 'One corner with a turn angle of up to 90°.', ev: [3.6, 5.2, 9.4, 15.57] },
    { cat: 'id', file: 'ID_sharp', title: 'Sharp turn', desc: 'One corner with a turn angle between 95° and 155°.', ev: [7.17, 7.53, 10.67, 28.03] },
    { cat: 'id', file: 'ID_shift', title: 'Shift', desc: 'A block directs the team to one side of the hallway.', ev: [6.9, 7.17, 12.83, 17.87] },
    { cat: 'id', file: 'ID_gate', title: 'Gate', desc: 'Blocks on both walls leave a narrow opening.', ev: [4.63, 5.1, 5.97, 17.1] },
    { cat: 'id', file: 'ID_island', title: 'Island', desc: 'A free-standing block leaves a gap on one side that is too narrow for the team.', ev: [4.73, 8.07, 11.8, 17.07] },
    { cat: 'id', file: 'ID_slalom', title: 'Slalom', desc: 'Two blocks on alternating walls, spaced far apart.', ev: [4.33, 6.9, 10.17, 22.5] },
    { cat: 'id', file: 'ID_chicane', title: 'Chicane', desc: 'Two blocks on alternating walls, spaced close together.', ev: [2.47, 4.67, 3.2, 18.5] },
    { cat: 'ood', file: 'OOD_double', title: 'Double turn', desc: 'Two successive corners.', ev: [4.87, 18.03, 20.33, 24.97] },
    { cat: 'ood', file: 'OOD_blocks', title: 'Blocks', desc: 'Several blocks in a corridor, with passages narrower than the narrowest in-domain test passage.', ev: [3.53, 7, 8.4, 18] },
    { cat: 'ood', file: 'OOD_pillars', title: 'Pillars', desc: 'Free-standing pillars in a hall, with passages narrower than the narrowest in-domain test passage.', ev: [3.63, 4.2, 4.77, 13.63] },
    { cat: 'ood', file: 'OOD_zigzag', title: 'Zigzag', desc: 'A sequence of alternating turns.', ev: [5.4, 4.47, 4.83, 13] },
    { cat: 'indoor', file: 'ProcTHOR_1', title: 'ProcTHOR-10K, house 1', desc: 'A ProcTHOR-10K test house, with its floor plan and furniture enlarged to fit the team.', ev: [9, 10, 11.77, 24.4] },
    { cat: 'indoor', file: 'ProcTHOR_2', title: 'ProcTHOR-10K, house 2', desc: 'A ProcTHOR-10K test house, with its floor plan and furniture enlarged to fit the team.', ev: [8.37, 9.03, 9.53, 14] },
    { cat: 'indoor', file: 'InteriorGS_1', title: 'InteriorGS, scene 1', desc: 'An InteriorGS test scene.', ev: [4.03, 5, 5.33, 9.33] },
    { cat: 'indoor', file: 'InteriorGS_2', title: 'InteriorGS, scene 2', desc: 'An InteriorGS test scene.', ev: [3.6, 8.17, 8.2, 12.27] },
    { cat: 'indoor', file: 'InteriorGS_3', title: 'InteriorGS, scene 3', desc: 'An InteriorGS test scene.', ev: [5.83, 6.8, 6.6, 11.73] },
    { cat: 'gen', file: 'LongTable', title: 'Long table', desc: 'A 3.0 × 1.2 m table. All policies were trained only with the 2.0 × 1.2 m table.', ev: [5.47, 9.1, 11.83, 17.17] },
    { cat: 'gen', file: 'LargeTable', title: 'Large table', desc: 'A 3.0 × 1.4 m table. All policies were trained only with the 2.0 × 1.2 m table.', ev: [5.63, 6.77, 7.97, 19.9] },
    { cat: 'gen', file: 'FourHumanoids', title: 'Four humanoids', desc: 'A team of four. All policies were trained only with eight humanoids.', ev: [7.97, 8.7, 9.4, 13.67] },
    { cat: 'gen', file: 'SixHumanoids', title: 'Six humanoids', desc: 'A team of six. All policies were trained only with eight humanoids.', ev: [8.73, 12.27, 14.3, 21.07] },
    { cat: 'gen', file: 'LongCourse', title: 'Long course', desc: 'A long in-domain test course with several consecutive challenges.', ev: [5.77, 29.43, 40.3, 45.03] },
  ];

  const player = $('#player');
  const tabsBox = $('#video-tabs');
  const thumbsBox = $('#thumbs');
  if (player && tabsBox && thumbsBox) {
    const vTitle = $('#video-title');
    const vTag = $('#video-tag');
    const vDesc = $('#video-desc');
    const tabDesc = $('#tab-desc');
    let current = VIDEOS.find((v) => v.file === 'ID_sharp');
    let currentCat = current.cat;
    let started = false;
    let resumeOnView = false;

    const play = () => { const p = player.play(); if (p && p.catch) p.catch(() => {}); };

    const load = (v, autoplay) => {
      if (v !== current) {
        current = v;
        player.pause();
        player.poster = `static/posters/${v.file}.jpg`;
        player.querySelector('source').src = `static/videos/${v.file}.mp4`;
        player.load();
        vTitle.textContent = v.title;
        vTag.textContent = CATS.find((c) => c.id === v.cat).tag;
        vDesc.textContent = v.desc;
      }
      $$('.thumb', thumbsBox).forEach((t) => t.setAttribute('aria-current', String(t.dataset.file === v.file)));
      if (autoplay) { started = true; play(); }
    };

    const showCat = (catId, pickFirst) => {
      currentCat = catId;
      $$('.tab', tabsBox).forEach((t) => {
        const on = t.dataset.cat === catId;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      tabDesc.textContent = CATS.find((c) => c.id === catId).desc;
      thumbsBox.textContent = '';
      VIDEOS.filter((v) => v.cat === catId).forEach((v) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'thumb';
        b.dataset.file = v.file;
        b.setAttribute('aria-label', `Play ${v.title}`);
        const img = document.createElement('img');
        img.src = `static/thumbs/${v.file}.jpg`;
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        const lab = document.createElement('span');
        lab.className = 'tlabel';
        lab.textContent = v.title;
        b.append(img, lab);
        b.addEventListener('click', () => load(v, true));
        thumbsBox.appendChild(b);
      });
      if (pickFirst) load(VIDEOS.find((v) => v.cat === catId), true);
      else load(current, false);
    };

    CATS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tab';
      b.setAttribute('role', 'tab');
      b.dataset.cat = c.id;
      b.textContent = c.name;
      const n = document.createElement('span');
      n.className = 'count';
      n.textContent = VIDEOS.filter((v) => v.cat === c.id).length;
      b.appendChild(n);
      b.addEventListener('click', () => { if (c.id !== currentCat) showCat(c.id, true); });
      b.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const i = CATS.findIndex((x) => x.id === currentCat);
        const j = (i + (e.key === 'ArrowRight' ? 1 : CATS.length - 1)) % CATS.length;
        showCat(CATS[j].id, true);
        $$('.tab', tabsBox)[j].focus();
      });
      tabsBox.appendChild(b);
    });
    showCat(currentCat, false);

    // Start playing (muted) when the player scrolls into view, pause when it leaves.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          if ((!started && !reduceMotion) || resumeOnView) { started = true; play(); }
        } else {
          resumeOnView = !player.paused;
          player.pause();
        }
      }, { threshold: 0.45 }).observe(player);
    }

    /* time bar: dragging it moves all four panels through time; marks at each baseline's first contact and TeamField's arrival */
    const range = $('#tl-range');
    const timeOut = $('#tl-time');
    const marksBox = $('#tl-marks');
    const btnPlay = $('#tl-play');
    const btnFull = $('#tl-full');
    const viewer = $('#viewer');
    if (range && timeOut && marksBox && btnPlay) {
      // order of the times in each video's ev: TeamHOI, HumanoidPF, HOTICE contact, then TeamField's Success
      const EVENTS = [
        { name: 'TeamHOI', what: 'first contact', kind: 'contact', color: 'var(--teamhoi)' },
        { name: 'HumanoidPF', what: 'first contact', kind: 'contact', color: 'var(--hpf)' },
        { name: 'HOTICE', what: 'first contact', kind: 'contact', color: 'var(--hotice)' },
        { name: 'TeamField', what: 'reaches the goal', kind: 'success', color: 'var(--tf)' },
      ];
      let dur = 0;
      let dragging = false;
      let pending = null;
      let raf = 0;

      const show = (t) => {
        const p = dur > 0 ? Math.max(0, Math.min(100, (t / dur) * 100)) : 0;
        range.value = String(t);
        range.style.setProperty('--p', `${p}%`);
        range.setAttribute('aria-valuetext', `${t.toFixed(1)} seconds`);
        timeOut.textContent = `${t.toFixed(1)} s`;
      };
      // one seek at a time: while the video is still seeking, keep only the newest target
      const seekTo = (t) => {
        const c = Math.max(0, Math.min(dur || 0, t));
        show(c);
        if (player.seeking) { pending = c; return; }
        pending = null;
        player.currentTime = c;
      };
      player.addEventListener('seeked', () => {
        if (pending !== null) {
          const t = pending;
          pending = null;
          player.currentTime = t;
        } else if (!dragging) {
          show(player.currentTime);
        }
      });

      const frame = () => {
        if (!dragging) show(player.currentTime);
        raf = player.paused ? 0 : requestAnimationFrame(frame);
      };
      const syncButton = () => {
        btnPlay.classList.toggle('is-playing', !player.paused);
        btnPlay.setAttribute('aria-label', player.paused ? 'Play' : 'Pause');
      };
      player.addEventListener('play', () => { syncButton(); if (!raf) raf = requestAnimationFrame(frame); });
      player.addEventListener('pause', () => { syncButton(); if (!dragging && pending === null) show(player.currentTime); });

      const drawMarks = () => {
        marksBox.textContent = '';
        const ev = current && current.ev;
        if (!ev || !(dur > 0)) return;
        const width = marksBox.clientWidth || 1;
        const lastX = [-1e9, -1e9];
        EVENTS.map((e, i) => Object.assign({ t: ev[i] }, e))
          .filter((e) => typeof e.t === 'number')
          .sort((a, b) => a.t - b.t)
          .forEach((e) => {
            const x = (e.t / dur) * width;
            const row = x - lastX[0] >= 16 ? 0 : (x - lastX[1] >= 16 ? 1 : 0);
            lastX[row] = x;
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `tl-mark ${e.kind}${row ? ' row1' : ''}`;
            b.style.left = `${(e.t / dur) * 100}%`;
            b.style.setProperty('--c', e.color);
            b.title = `${e.name}: ${e.what}`;
            b.setAttribute('aria-label', `Go to ${e.name}: ${e.what}`);
            b.addEventListener('click', () => { started = true; player.pause(); seekTo(e.t + 0.1); });
            marksBox.appendChild(b);
          });
      };
      if ('ResizeObserver' in window) new ResizeObserver(drawMarks).observe(marksBox);

      const fromMetadata = () => {
        dur = player.duration || 0;
        range.max = String(dur);
        drawMarks();
        show(player.currentTime);
      };
      player.addEventListener('loadstart', () => { dur = 0; pending = null; marksBox.textContent = ''; show(0); });
      player.addEventListener('loadedmetadata', fromMetadata);
      if (player.readyState >= 1) fromMetadata();

      const toggle = () => {
        if (player.paused) { started = true; play(); } else player.pause();
      };
      btnPlay.addEventListener('click', toggle);
      player.addEventListener('click', toggle);

      // dragging pauses the video and leaves it at the chosen moment
      // a user who has touched the time bar keeps control: the scroll-in autoplay no longer starts the video
      range.addEventListener('pointerdown', () => { dragging = true; started = true; player.pause(); });
      range.addEventListener('input', () => { started = true; player.pause(); seekTo(parseFloat(range.value)); });
      const release = () => { dragging = false; };
      range.addEventListener('pointerup', release);
      range.addEventListener('pointercancel', release);
      range.addEventListener('change', release);
      range.addEventListener('keydown', (e) => {
        let step = 0;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') step = e.shiftKey ? 1 : 1 / 30;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') step = e.shiftKey ? -1 : -1 / 30;
        else if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); return; }
        else return;
        e.preventDefault();
        started = true;
        player.pause();
        seekTo((pending !== null ? pending : player.currentTime) + step);
      });

      if (btnFull && viewer) {
        btnFull.addEventListener('click', () => {
          const inFull = document.fullscreenElement || document.webkitFullscreenElement;
          if (inFull) {
            (document.exitFullscreen || document.webkitExitFullscreen).call(document);
            return;
          }
          const req = viewer.requestFullscreen || viewer.webkitRequestFullscreen;
          if (req) {
            const r = req.call(viewer);
            if (r && r.catch) r.catch(() => {});
          } else if (player.webkitEnterFullscreen) {
            player.webkitEnterFullscreen();
          }
        });
      }
      syncButton();
    }
  }

  /* ------------------------------------------------------------------ charts */
  const METHODS = [
    { key: 'pre', name: 'TeamHOI', sub: 'pre', color: '#A2A8B3' },
    { key: 'teamhoi', name: 'TeamHOI', color: '#4E9F6D' },
    { key: 'hpf', name: 'HumanoidPF', color: '#8A74B8' },
    { key: 'hotice', name: 'HOTICE', color: '#CF8A55' },
    { key: 'tf', name: 'TeamField (Ours)', short: 'TeamField', color: '#4F7FBF', ours: true },
  ];
  const CARRY = [
    { title: 'In-Domain test', sub: 'SR (%), mean ± std over three seeds for fine-tuned methods',
      v: { pre: [75.1], teamhoi: [79.6, 5.0], hpf: [85.1, 1.3], hotice: [87.4, 1.1], tf: [99.5, 0.1] } },
    { title: 'Out-Of-Domain test', sub: 'SR (%), course types absent from training',
      v: { pre: [69.0], teamhoi: [71.2, 4.5], hpf: [79.2, 1.6], hotice: [83.5, 1.6], tf: [99.3, 0.1] } },
  ];
  const INDOOR = [
    { title: 'ProcTHOR-10K ×2.5', sub: '917 layout pairs', v: { pre: [52.1], teamhoi: [53.1], hpf: [56.6], hotice: [56.0], tf: [95.0] } },
    { title: 'ProcTHOR-10K ×3', sub: '960 layout pairs', v: { pre: [64.6], teamhoi: [66.5], hpf: [73.1], hotice: [69.0], tf: [97.8] } },
    { title: 'InteriorGS ×1', sub: '61 layout pairs', v: { pre: [69.7], teamhoi: [69.3], hpf: [69.5], hotice: [73.0], tf: [97.3] } },
    { title: 'InteriorGS ×2', sub: '220 layout pairs', v: { pre: [64.9], teamhoi: [67.9], hpf: [68.0], hotice: [71.5], tf: [93.6] } },
  ];

  const tip = $('#tooltip');
  const showTip = (evt, m, panel, val, sd) => {
    tip.textContent = '';
    const v = document.createElement('span');
    v.className = 'tv';
    v.textContent = sd != null ? `${val.toFixed(1)} ± ${sd.toFixed(1)}%` : `${val.toFixed(1)}%`;
    const k = document.createElement('span');
    k.className = 'tk';
    k.style.background = m.color;
    tip.append(v, k, document.createTextNode(`${m.name}${m.sub ? ' ' + m.sub : ''} · ${panel}`));
    let x, y;
    if (evt && evt.clientX != null && evt.type !== 'focus') { x = evt.clientX; y = evt.clientY; }
    else { const r = evt.currentTarget.getBoundingClientRect(); x = r.left + r.width * 0.6; y = r.top; }
    tip.classList.add('show');
    const tw2 = tip.offsetWidth, th = tip.offsetHeight;
    tip.style.left = `${Math.min(window.innerWidth - tw2 - 8, Math.max(8, x + 14))}px`;
    tip.style.top = `${Math.max(8, y - th - 12)}px`;
  };
  const hideTip = () => tip.classList.remove('show');

  const barPanel = (host, panel) => {
    const wrap = document.createElement('div');
    wrap.className = 'chart';
    const h = document.createElement('h5');
    h.textContent = panel.title;
    const sub = document.createElement('p');
    sub.className = 'csub';
    sub.textContent = panel.sub;
    wrap.append(h, sub);
    host.appendChild(wrap);

    const render = () => {
      const old = wrap.querySelector('svg');
      if (old) old.remove();
      const W = Math.max(220, wrap.clientWidth);
      const narrow = W < 300;
      const labW = narrow ? 82 : 128, valW = 40, pitch = 30, bh = 16, top = 4, axisH = 24;
      const H = top + METHODS.length * pitch + axisH;
      const x0 = labW, x1 = W - valW;
      const X = (val) => x0 + (x1 - x0) * val / 100;
      const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'group', 'aria-label': `${panel.title}, ${panel.sub}` });
      const grid = svgEl('g', null, svg);
      [0, 25, 50, 75, 100].forEach((t) => {
        svgEl('line', { x1: X(t), y1: top, x2: X(t), y2: H - axisH + 2, stroke: t === 0 ? '#C9CED8' : '#E8EBF0', 'stroke-width': 1 }, grid);
        const tx = svgEl('text', { x: X(t), y: H - 6, 'text-anchor': 'middle', 'font-size': 11.5, fill: '#8A93A3' }, grid);
        tx.textContent = t;
      });
      METHODS.forEach((m, i) => {
        const [val, sd] = panel.v[m.key];
        const yc = top + i * pitch + pitch / 2;
        const g = svgEl('g', { class: 'row', tabindex: 0, role: 'img',
          'aria-label': `${m.name}${m.sub ? ' ' + m.sub : ''}: ${val}${sd != null ? ' plus or minus ' + sd : ''} percent` }, svg);
        svgEl('rect', { class: 'hit', x: 0, y: yc - pitch / 2, width: W, height: pitch, fill: 'transparent', rx: 6 }, g);
        const lab = svgEl('text', { x: labW - 10, y: yc + 4.5, 'text-anchor': 'end', 'font-size': narrow ? 12 : 13,
          fill: '#262B36', 'font-weight': m.ours ? 750 : 500 }, g);
        lab.textContent = narrow && m.short ? m.short : m.name;
        if (m.sub) { const t = svgEl('tspan', { dy: 3.5, 'font-size': narrow ? 9 : 10 }, lab); t.textContent = m.sub; }
        // bar: square at the baseline, 4px rounded data end
        const xe = X(val), r = Math.min(4, (xe - x0) / 2), y0 = yc - bh / 2;
        svgEl('path', { d: `M${x0},${y0} H${xe - r} a${r},${r} 0 0 1 ${r},${r} V${y0 + bh - r} a${r},${r} 0 0 1 ${-r},${r} H${x0} Z`, fill: m.color }, g);
        let labelX = xe + 6;
        if (sd != null && sd > 0) {
          const xa = X(val - sd), xb = X(Math.min(100, val + sd));
          svgEl('line', { x1: xa, y1: yc, x2: xb, y2: yc, stroke: '#14213D', 'stroke-width': 1.5, opacity: 0.75 }, g);
          [xa, xb].forEach((xx) => svgEl('line', { x1: xx, y1: yc - 4, x2: xx, y2: yc + 4, stroke: '#14213D', 'stroke-width': 1.5, opacity: 0.75 }, g));
          labelX = Math.max(labelX, xb + 6);
        }
        const vt = svgEl('text', { x: labelX, y: yc + 4.5, 'font-size': 12.5, fill: m.ours ? '#14213D' : '#576074',
          'font-weight': m.ours ? 750 : 500, style: 'font-variant-numeric: tabular-nums' }, g);
        vt.textContent = val.toFixed(1);
        g.addEventListener('pointermove', (e) => showTip(e, m, panel.title, val, sd));
        g.addEventListener('pointerleave', hideTip);
        g.addEventListener('focus', (e) => showTip(e, m, panel.title, val, sd));
        g.addEventListener('blur', hideTip);
      });
      wrap.appendChild(svg);
    };
    render();
    if ('ResizeObserver' in window) {
      let last = wrap.clientWidth;
      new ResizeObserver(() => { if (Math.abs(wrap.clientWidth - last) > 2) { last = wrap.clientWidth; render(); } }).observe(wrap);
    }
  };

  const legend = $('#legend-main');
  if (legend) {
    METHODS.forEach((m) => {
      const k = document.createElement('span');
      k.className = 'key';
      const i = document.createElement('i');
      i.style.background = m.color;
      const t = document.createElement('span');
      t.textContent = m.name;
      if (m.sub) { const s = document.createElement('sub'); s.textContent = m.sub; t.appendChild(s); }
      k.append(i, t);
      legend.appendChild(k);
    });
  }
  const carry = $('#chart-carrybench');
  if (carry) CARRY.forEach((p) => barPanel(carry, p));
  const indoor = $('#chart-indoor');
  if (indoor) INDOOR.forEach((p) => barPanel(indoor, p));

  /* ------------------------------------------------------------------ table toggles, BibTeX copy */
  $$('.toggle-table').forEach((b) => b.addEventListener('click', () => {
    const t = document.getElementById(b.getAttribute('aria-controls'));
    const open = t.hidden;
    t.hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? 'Hide table' : 'Show as table';
  }));

  const copyBtn = $('#copy-bib');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = $('#bib').textContent;
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const r = document.createRange();
        r.selectNodeContents($('#bib'));
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        document.execCommand('copy');
        sel.removeAllRanges();
      }
      copyBtn.textContent = 'Copied';
      setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1600);
    });
  }
})();
