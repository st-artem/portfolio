# Мій стиль: зведення з проєктів

Зібрано з кодової бази основних проєктів (грудень 2026). Мета — бачити, що повторюється з проєкту в проєкт, і мати готову основу для наступних сайтів.

| Проєкт | Репозиторій | Тип | Де стилі |
|---|---|---|---|
| Socrates 2.0 (student / teacher / deanery) | `student_portal`, `teacher_portal`, `deanery_portal` | вебзастосунок, кабінет | `src/client/index.css`, `components/ui/*.css` |
| AgroPath | `digital-education-pwa` | публічний сайт + PWA | `src/client/index.css`, `components/sections/*.css` |
| Sekvoia | `sekvoia-project/apps/storefront` | інтернет-магазин (Next.js + Tailwind v4) | `app/globals.css` (`@theme`) |
| Кіоски в корпусах | `kiosk-web` | тач-кіоск, темна тема | `src/client/index.css` |
| Бібліотека / вибір дисциплін | `online-library-react`, `subject-choice` | ранні проєкти | `index.css`, `style.css` |
| Портфоліо | `portfolio` | вітрина, статичний сайт | `css/style.css` |

---

## 1. Що є «моїм почерком»

Ці речі повторюються майже всюди — це і є основа стилю:

1. **Зелений як головний колір.** Socrates `#006831`, AgroPath `#206554`, Sekvoia `#16663a`, кіоск `#06231C` / `#018804`, бібліотека `#0d4d4d`, портфоліо `#006831` / `#0f4a2a`. Жодного проєкту на «дефолтному синьому», крім ранніх експериментів.
2. **Теплий жовтий акцент для головної дії.** Socrates `#ffb600`, Sekvoia `#ffd23f`. Текст на жовтому — **темний**, не білий.
3. **Нейтральні кольори з зеленим відтінком**, а не чисто сірі: фони `#f2f4f3`, `#f6faf8`, `#f6faf4`; текст `#1a231f`, `#17352c`; рамки `#c7d0cb`, `#d7e5df`.
4. **Inter** як робочий шрифт інтерфейсу (Socrates, AgroPath, кнопки кіоска). Для «вітринних» сайтів — геометричний гротеск з кирилицею (Montserrat, Manrope, Unbounded).
5. **Усе на CSS-змінних** у `:root` (або `@theme` у Tailwind), з коментарями українською, що означає кожен токен.
6. **Пігулки (`999px`)** для бейджів, тегів, eyebrow-підписів і пунктів навігації.
7. **Доступність як звичка:** подвійне кільце фокусу, `prefers-reduced-motion`, `.sr-only`, `font: inherit` для кнопок, кириличні subsets у шрифтах.

---

## 2. Кольори

### 2.1 Socrates 2.0 — найповніша палітра (взірець для застосунків)

```css
/* Бренд */
--color-primary:        #006831;  /* заголовки сторінок, посилання, активні стани */
--color-primary-light:  #5cd690;
--color-accent:         #ffb600;  /* головна кнопка, лічильники, demo-бейдж */
--color-accent-dark:    #d82d05;  /* небезпечні дії, помилки */

/* Нейтральні */
--color-bg:             #f2f4f3;
--color-surface:        #ffffff;
--color-surface-muted:  #eaeeec;  /* шапка й підвал картки */
--color-text:           #1a231f;
--color-text-muted:     #5f6b66;
--color-border:         #c7d0cb;
--color-field-border:   #7d8a84;  /* рамка полів — темніша за звичайну */
--color-skeleton:       #e1e7e4;
--color-overlay:        rgba(26, 35, 31, 0.5);

/* Відтінки primary */
--color-primary-tint:        #e3f1e9;
--color-primary-wash:        #eef6f1;
--color-primary-wash-border: #b9d8c6;

/* Статуси: пара «фон / текст» */
--color-success-bg: #dcf3e5;  --color-success-text: #004d24;
--color-warning-bg: #fff0c7;  --color-warning-text: #5c4300;
--color-danger-bg:  #fde3db;  --color-danger-text:  #9a1f00;
--color-danger-wash: #fff7f5;
```

### 2.2 AgroPath — м'якший, «повітряний» варіант

```css
--primary: #206554;   --primary-dark: #265831;
--accent:  #196889;   --accent-light: #629cab;   /* бірюзово-синій другий колір */
--warm:    #6d3827;
--bg: #fdfdfd;  --surface: #fff;  --surface-muted: #f6faf8;
--text: #17352c;  --muted: #5f706a;  --border: #d7e5df;
```

Фон сторінки — градієнти з легкими зеленою та бірюзовою плямами у верхніх кутах.

### 2.3 Sekvoia — найяскравіший, комерційний

```css
--color-ink:       #16181d;  /* текст, у т.ч. на жовтому */
--color-brand-900: #0f4a2a;  /* топбар, футер */
--color-brand-700: #16663a;  /* основні кнопки */
--color-brand-600: #2e8b45;  /* hover */
--color-brand-100: #e6f2e9;  /* hover пунктів меню */
--color-lime:      #9cc23a;  /* проміжна точка градієнта зелений → жовтий */
--color-amber:     #ffd23f;  /* акцент: CTA, знижки, лічильники */
--color-danger:    #b0463d;
--color-heart:     #e23744;  /* «в обране» — окремо від danger */
--color-sand:      #e5e9ee;  /* рамки */
--color-paper:     #f6faf4;  /* фон сторінки */
--color-fog:       #cde8d3;  /* текст на темно-зеленому */
--color-steel:     #7a8494;  /* другорядний текст */
```

### 2.4 Кіоск — темна тема

```css
--background:      #06231c;   /* глибокий зелений замість чорного */
--foreground:      #e8eef2df;
--cards-backround: rgba(155, 184, 175, 0.15);  /* напівпрозорі картки поверх фону */
--main-btn-background: #018804;
```

### 2.5 Портфоліо — єдина основа на практиці

Нейтральні й статуси взяті з Socrates, темно-зелений з Sekvoia. Hero, хедер і футер на `--color-primary-deep`, решта на світлому фоні.

```css
--color-primary:       #006831;  /* лінія роадмапу, посилання, дати */
--color-primary-deep:  #0f4a2a;  /* хедер, hero, футер */
--color-primary-line:  #2f6a4a;  /* роздільники на темно-зеленому */
--color-accent:        #ffb600;  /* головна дія; текст на ньому темний */
--color-accent-shadow: #b98300;  /* «натискання» жовтої кнопки */
--color-on-deep-muted: #cde8d3;  /* другорядний текст на темно-зеленому */
--color-primary-tint:  #e3f1e9;  /* фон малюнків, тегів, бейджів */
/* bg, surface, surface-muted, text, text-muted, border, warning-* — як у Socrates */
```

### 2.6 Що вибивається

- **subject-choice**: синя гама (`#4b81ca`, `#1e3d77`) — ранній експеримент.
- **online-library-react**: бірюза з неоновим світінням (`rgba(0,255,234,…)`) на `#2e3436` — найдальше від решти.

---

## 3. Шрифти

| Проєкт | Основний | Заголовки | Накреслення | Підключення |
|---|---|---|---|---|
| Socrates 2.0 | **Inter** | Inter | 400 / 500 / 600 (700 на головній кнопці) | Google Fonts `@import` |
| AgroPath | **Inter** | Inter | до 800–950 у hero | системний fallback |
| Sekvoia | **Manrope** | **Montserrat** (`font-display`) | variable, `font-extrabold` / `font-black` | `next/font`, subsets `latin` + `cyrillic` |
| Кіоск | **Golos Text** | Golos Text | — | локальні `.ttf` (офлайн) |
| Кіоск (кнопки) | Inter | — | — | локально |
| subject-choice | Manrope | **Unbounded** | 700 | — |
| Портфоліо | **Inter** | **Montserrat** | заголовки 800–900, кнопки 700 | локальні variable `.woff2`, latin + cyrillic |

Fallback-стек у застосунках: `'Inter', 'Segoe UI', Arial, sans-serif`.

**Висновок:** два режими.
- **Інтерфейс (кабінети, адмінки):** Inter, спокійні ваги 400–600.
- **Вітрина (лендинги, магазини):** Manrope для тексту + жирний геометричний гротеск для заголовків (Montserrat 800–900), великий кегль через `clamp()`.

---

## 4. Типографічна шкала

### Інтерфейс (Socrates) — дрібний крок 1/16 rem

Найчастіші розміри в `teacher_portal` (за кількістю використань):

| rem | px | Де |
|---|---|---|
| 0.6875 | 11 | demo-бейдж |
| 0.75 | 12 | перемикач мови |
| 0.8125 | 13 | бейджі, блок авторизації, підписи |
| **0.875** | **14** | маленькі кнопки, notice, таблиці (найчастіший) |
| **0.9375** | **15** | кнопки, лейбли, prose, повідомлення |
| 1 | 16 | базовий текст |
| 1.0625 | 17 | заголовок картки (`h2` у `.ui-card-head`) |
| 1.1875 | 19 | заголовок діалогу, порожнього стану |
| 1.625 | 26 | `h1` сторінки (на мобільному 1.4375 = 23px), колір primary |

`line-height`: 1.25 для заголовків, 1.6 для тексту.

### Вітрина (AgroPath, Sekvoia) — плавна шкала

```css
.hero-acronym  { font-size: clamp(3.5rem, 8vw, 6.5rem); font-weight: 950; line-height: .84; }
.hero h1       { font-size: clamp(1.6rem, 3.2vw, 3.1rem); line-height: 1.08; }
.hero p        { font-size: clamp(1.05rem, 2vw, 1.28rem); line-height: 1.7; }
.section h2    { font-size: clamp(1.8rem, 4vw, 3rem); }
```

Sekvoia: `font-display text-lg font-black` для заголовків блоків, `text-2xl sm:text-[30px]` для заголовків сторінок, кнопки `font-extrabold`.

### Eyebrow (надзаголовок секції)

```css
.eyebrow {
  display: inline-flex; padding: .35rem .7rem; border-radius: 999px;
  color: var(--primary-dark); background: rgba(98, 156, 171, .16);
  font-weight: 700; font-size: .8rem; letter-spacing: .04em; text-transform: uppercase;
}
```

---

## 5. Форма: радіуси, тіні, відступи

### Радіуси

| Контекст | Значення |
|---|---|
| Застосунки (Socrates) | `--radius: 6px` — на кнопках, полях, картках (100+ використань); діалог 8px; скелетон 4px |
| AgroPath | картки `1.25rem` (20px), кнопки `1rem`, дрібні елементи `.8rem` |
| Sekvoia | поля й кнопки `rounded-xl` (12px), картки `rounded-3xl` (24px), рядки `rounded-2xl` |
| Кіоск | картки 18px |
| Портфоліо | кнопки 12px, картки, графік і скріни 20px |
| Скрізь | `999px` для бейджів, тегів, навігації; `50%` для іконок-кружечків |

**Висновок:** застосунок → 6px, сайт → 12–24px.

### Тіні

```css
/* Застосунки: ледь помітні */
--shadow-card:    0 1px 2px rgba(0, 0, 0, .05);
--shadow-popover: 0 6px 18px rgba(0, 0, 0, .12);
--shadow-dialog:  0 12px 40px rgba(0, 0, 0, .2);

/* AgroPath: великі, розмиті, з відтінком тексту */
--shadow:      0 18px 44px rgba(23, 53, 44, .08);
--shadow-soft: 0 10px 26px rgba(23, 53, 44, .06);
/* кольорова тінь під головною кнопкою */
box-shadow: 0 12px 30px rgba(32, 101, 84, .22);
```

Sekvoia обходиться майже без тіней: рамка `border-sand` + білий фон.

### Сітка й контейнер

- Ширина контейнера: **1160px** (Socrates), **1180px** (AgroPath), 1040px (портфоліо).
- AgroPath: `width: min(var(--container), calc(100% - clamp(2rem, 8vw, 6rem)))`.
- Брейкпоінти: **768px** (Socrates), 520 / 860 / 1200px (AgroPath), 760px (портфоліо).
- Відступи кратні 4: 4, 6, 8, 10, 12, 16, 20, 24, 32, 40.
- Шапка sticky, висота `6rem` → `3.5rem` на мобільному.

---

## 6. Компоненти, що повторюються

### Кнопки

**Головна кнопка Socrates — жовта, з ефектом «натискання»** (найхарактерніший елемент):

```css
.ui-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 40px; padding: 8px 16px;
  border: 1px solid var(--color-border); border-radius: var(--radius);
  background: var(--color-surface); color: var(--color-text);
  font-weight: 600; font-size: .9375rem;
  transition: transform .05s, box-shadow .05s, background-color .1s;
}
.ui-btn-primary         { background: var(--color-accent); font-weight: 700; box-shadow: 0 2px 0 var(--color-border); }
.ui-btn-primary:hover   { transform: translateY(1px); box-shadow: 0 1px 0 var(--color-border); }
.ui-btn-primary:active  { transform: translateY(2px); box-shadow: none; }
```

Варіанти: `-sm` (34px), `-danger` (червоний текст), `-danger-solid`, `-link` (підкреслене посилання кольору primary).

**AgroPath:** зелена кнопка з кольоровою тінню; вторинна — `rgba(primary, .1)` фон і темно-зелений текст.

**Sekvoia:** `rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-extrabold text-white hover:bg-brand-600 disabled:opacity-60`; outline-варіант із заливкою на hover.

### Бейджі (пігулки)

```css
.ui-badge { padding: 2px 9px; border-radius: 999px; font-size: .8125rem; font-weight: 600; }
/* -ok / -warn / -danger / -muted = пара *-bg + *-text з палітри */
.ui-badge-count { background: var(--color-accent); color: var(--color-text); }
```

### Картка з шапкою й підвалом

Білий фон, рамка `--color-border`, шапка й підвал на `--color-surface-muted`, заголовок `1.0625rem / 600`, внутрішній відступ 16px (шапка 12px 16px).

### Інше в UI-наборі Socrates

- **Dialog** — нативний `<dialog>`, max-width 520 / 640px, `::backdrop` = `--color-overlay`.
- **Notice** — інфоблок на `--color-primary-wash` з іконкою кольору primary.
- **StateCard** — порожній стан / помилка: іконка в кружечку 56px, заголовок 19px, текст до `52ch`.
- **Skeleton** — пульсація `opacity: .5`, вимикається при `prefers-reduced-motion`.
- **PageHead** — `h1` кольору primary, посилання «назад» над ним, кнопки справа (на мобільному — на всю ширину).
- **Перемикач мови** — сегментований контрол у рамці, активна кнопка — білий текст на primary (UA / EN є майже в кожному проєкті).
- **Prose** — стилі для HTML з бази: 15px / 1.6, цитата з лівою смугою 3px.

### Шапка

- Socrates: sticky, білий фон, нижня рамка, логотип зліва, авторизація й мова справа.
- AgroPath: напівпрозорий фон `rgba(253,253,253,.9)` + `backdrop-filter: blur(18px)`, навігація пігулками з hover `rgba(primary, .12)`.
- Sekvoia: темно-зелений топбар `brand-900` з текстом `fog`, жовта смуга під шапкою.

### Іконки

**Font Awesome** (`@fortawesome/react-fontawesome`, solid + regular) у Socrates і кіоску, CDN-версія в AgroPath. У кіоску додатково `lucide-react`. Відступ іконки від тексту — `.4em`.

---

## 7. Технічні звички

- Токени в `:root` / Tailwind `@theme`, назви `--color-*`, коментарі з поясненням призначення.
- `* { box-sizing: border-box }`, `html { scroll-behavior: smooth }`, `button, a { font: inherit }`, `a { color: inherit }`.
- Фокус: `--focus-ring: 0 0 0 3px var(--color-surface), 0 0 0 5px var(--color-primary)` через `:focus-visible`. Портфоліо спрощує до `outline: 3px solid` кольору primary, на темно-зеленому — accent.
- `overflow-x: clip` замість `hidden`, щоб не ламати `position: sticky` (Sekvoia).
- Шрифти з `subsets: ['latin', 'cyrillic']`, `display: swap`.
- `<meta name="theme-color" content="#006831">`.
- Кіоск: локальні шрифти, вимкнене виділення тексту й tap-highlight.
- Окремий CSS-файл на компонент (`Button.css` поруч із `Button.tsx`), префікс `ui-` для базових компонентів.

---

## 8. Запропонована єдина основа

Взято Socrates 2.0 як найбільш зрілу систему, додано вітринний режим з AgroPath і Sekvoia.

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@700;800;900&display=swap&subset=cyrillic');

:root {
  /* Бренд */
  --color-primary:       #006831;
  --color-primary-hover: #2e8b45;
  --color-primary-deep:  #0f4a2a;   /* топбар, футер, темні секції */
  --color-accent:        #ffb600;   /* головна дія; текст на ньому — --color-text */
  --color-danger:        #d82d05;

  /* Нейтральні з зеленим відтінком */
  --color-bg:            #f2f4f3;
  --color-surface:       #ffffff;
  --color-surface-muted: #eaeeec;
  --color-text:          #1a231f;
  --color-text-muted:    #5f6b66;
  --color-border:        #c7d0cb;
  --color-field-border:  #7d8a84;
  --color-overlay:       rgba(26, 35, 31, .5);

  /* Відтінки primary */
  --color-primary-tint:  #e3f1e9;
  --color-primary-wash:  #eef6f1;

  /* Статуси */
  --color-success-bg: #dcf3e5;  --color-success-text: #004d24;
  --color-warning-bg: #fff0c7;  --color-warning-text: #5c4300;
  --color-danger-bg:  #fde3db;  --color-danger-text:  #9a1f00;

  /* Шрифти */
  --font-body:    'Inter', 'Segoe UI', Arial, sans-serif;
  --font-display: 'Montserrat', var(--font-body);

  /* Шкала інтерфейсу */
  --text-xs: .8125rem;   /* 13 */
  --text-sm: .875rem;    /* 14 */
  --text-md: .9375rem;   /* 15 */
  --text-base: 1rem;     /* 16 */
  --text-lg: 1.0625rem;  /* 17 */
  --text-xl: 1.1875rem;  /* 19 */
  --text-2xl: 1.625rem;  /* 26 */

  /* Форма */
  --radius:      6px;     /* застосунки */
  --radius-lg:   12px;    /* вітрина: кнопки й поля */
  --radius-xl:   20px;    /* вітрина: картки */
  --radius-pill: 999px;

  --shadow-card:    0 1px 2px rgba(0, 0, 0, .05);
  --shadow-popover: 0 6px 18px rgba(0, 0, 0, .12);
  --shadow-dialog:  0 12px 40px rgba(0, 0, 0, .2);
  --shadow-soft:    0 18px 44px rgba(26, 35, 31, .08);  /* вітрина */

  --focus-ring: 0 0 0 3px var(--color-surface), 0 0 0 5px var(--color-primary);
  --container-width: 1160px;
}

/* Темна тема — за мотивами кіоска */
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg:            #06231c;
    --color-surface:       #0b2e25;
    --color-surface-muted: #12382e;
    --color-text:          #e8eef2;
    --color-text-muted:    #9bb8af;
    --color-border:        #24493f;
    --color-primary:       #5cd690;
  }
}
```

### Правила, які варто зафіксувати

1. Зелений — головний, жовтий — лише для однієї головної дії на екрані.
2. На жовтому завжди темний текст.
3. Нейтральні тони беремо з зеленої палітри, а не чисто сірі.
4. Застосунок: Inter, 6px, ледь помітні тіні. Вітрина: + Montserrat для заголовків, 12–20px, м'які великі тіні, `clamp()`-кегль.
5. Бейджі, теги, eyebrow і навігація — пігулки.
6. Обов'язкові `:focus-visible`, `prefers-reduced-motion`, кирилиця в шрифтах, перемикач UA / EN.
7. Портфоліо вже на цій основі (вітринний режим) і може слугувати зразком для наступних сайтів.
