(() => {
  const { PROJECTS, ART, CONTACTS } = window;
  const MONTHS = 16; // вересень 2025 – грудень 2026

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const byId = (id) => PROJECTS.find((p) => p.id === id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const clamp = (n) => Math.max(0, Math.min(1, n));

  /* ---------- Шаблони ---------- */
  const art = (id) => `<svg class="art" viewBox="0 0 520 210" aria-hidden="true">${ART[id] || ''}</svg>`;
  const badge = (p) => (p.status ? `<span class="badge${p.tone ? ` badge--${p.tone}` : ''}">${esc(p.status)}</span>` : '');
  const tags = (list) => `<ul class="tags">${list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

  const card = (p, side, withDate) => `
    <article class="card reveal reveal--${side}" data-id="${p.id}">
      ${p.small ? '' : art(p.id)}
      <div class="card__body">
        ${withDate ? `<span class="card__date">${esc(p.period)}</span>` : ''}
        ${badge(p)}
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <a href="#project-${p.id}">Детальніше про проєкт</a>
      </div>
    </article>`;

  const stop = (p, cardLeft) => {
    const date = `<div class="stop__date reveal reveal--up"><strong>${esc(p.period)}</strong>${p.note ? `<span>${esc(p.note)}</span>` : ''}</div>`;
    const c = card(p, cardLeft ? 'left' : 'right');
    return `<div class="stop">${cardLeft ? c + date : date + c}</div>`;
  };

  const branch = (d, box, height) =>
    `<svg class="fork__branch" viewBox="0 0 992 ${box}" height="${height}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;

  const fork = (a, b) => `
    <div class="fork"><div class="fork__inner">
      ${branch('M496 0C496 60 230 36 230 96M496 0C496 60 762 36 762 96', 96, 76)}
      <div class="fork__label reveal reveal--pop"><span>Паралельно</span></div>
      <div class="fork__cards">${card(a, 'left', true)}${card(b, 'right', true)}</div>
      ${branch('M230 0C230 50 496 30 496 80M762 0C762 50 496 30 496 80', 80, 60)}
    </div></div>`;

  /* ---------- Роадмап ---------- */
  const road = $('#road');
  {
    const paired = new Set(PROJECTS.map((p) => p.pair).filter(Boolean));
    let year;
    let left = true;
    let html = '<div class="road__line" aria-hidden="true"></div><div class="road__line road__line--done" aria-hidden="true"></div><div class="road__tip" aria-hidden="true"></div>';
    for (const p of PROJECTS) {
      if (paired.has(p.id)) continue; // намальований разом зі своєю парою
      if (p.year !== year) {
        year = p.year;
        html += `<div class="road__year reveal reveal--pop"><h3>${year}</h3></div>`;
      }
      if (p.pair) {
        html += fork(p, byId(p.pair));
      } else {
        html += stop(p, left);
        left = !left;
      }
    }
    road.innerHTML = html;
    $$('.art', road).forEach((svg) => [...svg.children].forEach((el, i) => el.style.setProperty('--i', i)));
  }

  /* ---------- Графік ---------- */
  {
    const pct = (n) => (n / MONTHS) * 100;
    const rows = PROJECTS.map((p, i) => `
      <a class="chart__row" data-id="${p.id}" href="#project-${p.id}" aria-label="${esc(p.name)}, ${esc(p.period)}">
        <span>${esc(p.short || p.name)}</span>
        <span class="chart__track"><span class="chart__bar" style="left:${pct(p.start)}%;width:${pct(p.months)}%;--i:${PROJECTS.length - 1 - i}"></span></span>
      </a>`).join('');
    $('#chart').innerHTML = `
      <div class="chart__plot">
        <div class="chart__grid" aria-hidden="true">${[0, 4, 8, 12, 16].map((m) => `<i style="left:${pct(m)}%"${m === 4 ? ' class="is-year"' : ''}></i>`).join('')}</div>
        ${rows}
      </div>
      <div class="chart__axis" aria-hidden="true">
        <span style="left:0">вер<span class="is-wide" style="position:static"> 2025</span></span>
        <span style="left:${pct(4)}%">січ 2026</span>
        <span class="is-wide" style="left:${pct(8)}%">тра</span>
        <span>груд</span>
      </div>
      <div class="chart__info" aria-live="polite"></div>`;

    const info = $('.chart__info');
    const pick = (row) => {
      const p = byId(row.dataset.id);
      $$('.chart__row').forEach((r) => r.classList.toggle('is-active', r === row));
      info.innerHTML = `<b>${esc(p.name)}</b><span>${esc(p.period)}</span>${esc(p.desc)}`;
    };
    $$('.chart__row').forEach((row) => {
      row.addEventListener('pointerenter', () => pick(row));
      row.addEventListener('focus', () => pick(row));
    });
    pick($('.chart__row'));
  }

  /* ---------- Контакти ---------- */
  {
    const list = [];
    if (CONTACTS.telegram) list.push(['Telegram', `https://t.me/${CONTACTS.telegram}`, `@${CONTACTS.telegram}`, 'Написати в Telegram']);
    if (CONTACTS.email) list.push(['Пошта', `mailto:${CONTACTS.email}`, CONTACTS.email, 'Написати на пошту']);
    if (CONTACTS.github) list.push(['GitHub', `https://github.com/${CONTACTS.github}`, `github.com/${CONTACTS.github}`, 'Відкрити GitHub']);
    $('#contact-list').innerHTML = list.map(([name, url, text]) => `<dt>${name}</dt><dd><a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a></dd>`).join('');
    const btn = $('#contact-btn');
    if (list.length) {
      btn.href = list[0][1];
      btn.textContent = list[0][3];
    } else {
      btn.hidden = true;
    }
  }

  /* ---------- Сторінка проєкту ---------- */
  // Скрін у рамці: вікно браузера, телефон або просто картка для фрагмента
  const shot = (s, p) => {
    const kind = s.kind || 'desktop';
    const bar = kind === 'desktop'
      ? `<div class="shot__bar" aria-hidden="true"><i></i><i></i><i></i>${p.links[0] ? `<span>${esc(p.links[0].label)}</span>` : ''}</div>`
      : '';
    return `
      <figure class="shot shot--${kind}">
        <div class="shot__frame">${bar}<img src="${esc(s.src)}" alt="${esc(s.caption)}" loading="lazy"></div>
        <figcaption><strong>${esc(s.caption)}</strong>${s.note ? `<span>${esc(s.note)}</span>` : ''}</figcaption>
      </figure>`;
  };

  const projectPage = (p) => {
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    const text = (title, value) => (value ? `<section><h2>${title}</h2><p>${esc(value)}</p></section>` : '');
    const first = text('Задача', p.task) + text('Результат', p.result)
      + (p.links.length ? `<section><h2>Посилання</h2><div class="links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div></section>` : '');
    const second = (p.done.length ? `<section><h2>Що зроблено</h2><ul class="done">${p.done.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></section>` : '')
      + (p.stack.length ? `<section class="stack"><h3>Стек</h3>${tags(p.stack)}</section>` : '');
    return `
      <section class="project-hero on-dark"><div class="container">
        <a class="back" href="#home">До всіх проєктів</a>
        <div class="project-hero__grid">
          <div class="project-hero__text">
            ${badge(p)}
            <h1 tabindex="-1">${esc(p.name)}</h1>
            <p>${esc(p.desc)}</p>
            <dl class="facts">
              <div><dt>Період</dt><dd>${esc(p.period)}</dd></div>
              ${p.role ? `<div><dt>Роль</dt><dd>${esc(p.role)}</dd></div>` : ''}
            </dl>
          </div>
          <div class="project-hero__art">${art(p.id)}</div>
        </div>
      </div></section>
      <div class="container project-body">
        ${first || second ? `<div class="project-info">${first ? `<div>${first}</div>` : ''}${second ? `<div>${second}</div>` : ''}</div>` : ''}
        ${p.diagram ? `<section><h2>Як це працює</h2><div class="diagram">${art(p.id)}</div><p>${esc(p.diagram)}</p></section>` : ''}
      </div>
      ${p.shots.length ? `<section class="gallery"><div class="container"><h2>Екрани</h2><div class="shots">${p.shots.map((s) => shot(s, p)).join('')}</div></div></section>` : ''}
      <div class="container project-end">
        <a class="next" href="#project-${next.id}"><span>Наступний проєкт</span><strong>${esc(next.name)}</strong></a>
      </div>`;
  };

  /* ---------- Прокрутка: лінія, гілки, хедер ---------- */
  const home = $('#view-home');
  const project = $('#view-project');
  const line = $('.road__line--done');
  const tip = $('.road__tip');
  const branches = $$('.fork__branch');
  let current = 'home';
  let homeScroll = 0;

  const markNav = (section) => $$('.site-nav__link').forEach((a) => {
    const on = a.dataset.section === section;
    a.classList.toggle('is-active', on);
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });

  const draw = () => {
    const isHome = current === 'home';
    document.body.classList.toggle('is-past-hero', !isHome || scrollY > $('#top').offsetHeight - 120);
    if (!isHome) return markNav('roadmap');
    markNav($('#about').getBoundingClientRect().top < innerHeight * 0.4 ? 'about' : 'roadmap');

    if (calm.matches) {
      line.style.transform = 'none';
      branches.forEach((b) => { b.style.clipPath = 'none'; });
      return undefined;
    }
    const y = innerHeight * 0.66; // на цій висоті екрана тримається кінець лінії
    const r = road.getBoundingClientRect();
    const progress = clamp((y - r.top) / r.height);
    line.style.transform = `scaleY(${progress})`;
    tip.style.top = `${progress * 100}%`;
    branches.forEach((b) => {
      const q = b.getBoundingClientRect();
      b.style.clipPath = `inset(0 0 ${(1 - clamp((y - q.top) / (q.height || 1))) * 100}% 0)`;
    });
    return undefined;
  };

  let queued = false;
  const queueDraw = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  };
  addEventListener('scroll', queueDraw, { passive: true });
  addEventListener('resize', queueDraw);
  calm.addEventListener('change', draw);

  const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    reveal.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  $$('.reveal').forEach((el) => reveal.observe(el));

  /* ---------- Переходи між головною і проєктом ---------- */
  const cardArt = (id) => $(`.card[data-id="${id}"] .art`);
  const onScreen = (el) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  };

  function show(id, anchor) {
    const from = current;
    if (id === from) {
      if (anchor) $(`#${anchor}`).scrollIntoView();
      return;
    }
    if (from === 'home') homeScroll = scrollY;

    const swap = () => {
      const p = byId(id);
      if (p) project.innerHTML = projectPage(p);
      home.hidden = Boolean(p);
      project.hidden = !p;
      current = id;
      document.title = p ? `${p.name}, Артем Сторожук` : 'Артем Сторожук, портфоліо';
      if (anchor) $(`#${anchor}`).scrollIntoView({ behavior: 'instant' });
      else scrollTo({ top: p ? 0 : homeScroll, behavior: 'instant' });
      if (p) $('h1', project).focus({ preventScroll: true });
      draw();
    };

    if (!document.startViewTransition || calm.matches) {
      swap();
      return;
    }
    // Малюнок картки «переїжджає» у верх сторінки проєкту і назад
    const before = from === 'home' ? cardArt(id) : id === 'home' ? $('.project-hero .art') : null;
    let after = null;
    if (onScreen(before)) before.style.viewTransitionName = 'art';
    const t = document.startViewTransition(() => {
      if (before) before.style.viewTransitionName = '';
      swap();
      if (!before) return;
      after = id === 'home' ? cardArt(from) : $('.project-hero .art');
      if (onScreen(after)) after.style.viewTransitionName = 'art';
    });
    t.ready.catch(() => {});
    t.finished.finally(() => { if (after) after.style.viewTransitionName = ''; });
  }

  function route() {
    const hash = location.hash.slice(1);
    const id = hash.startsWith('project-') ? hash.slice(8) : '';
    if (byId(id)) show(id);
    else if (hash === 'contact') $('#contact').scrollIntoView();
    else if (['top', 'roadmap', 'about'].includes(hash)) show('home', hash);
    else show('home');
  }

  history.scrollRestoration = 'manual';
  addEventListener('hashchange', route);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault();
      const href = a.getAttribute('href');
      if (location.hash === href) route(); else location.hash = href;
      return;
    }
    const c = e.target.closest('.card');
    if (c && !String(getSelection())) $('a', c).click();
  });

  draw();
  route();
})();
