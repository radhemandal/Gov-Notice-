# Notice Board

Government notices, gathered in one place.

A small public website that collects official announcements — exam dates, road
closures, power cuts, water supply alerts, job openings, health camps, welfare
schemes and tenders — and presents them in plain language, grouped by category,
so a citizen can find what affects them without hunting across a dozen
department websites and notice boards.

No login, no accounts, no tracking, no advertising. Anyone with a browser can
read it.

> **Demo content notice:** the ten notices included here are samples written for
> layout purposes. Replace them with real ones in `js/data.js` before publishing.

---

## Features

- **Home page** with a headline, a search box and eight app-icon style category
  tiles: Students, Roads & traffic, Electricity, Water supply, Jobs &
  recruitment, Health, Schemes & benefits, Tenders.
- **Latest notices** section on the home page — the four most recent notices,
  newest first.
- **Category pages** — each tile opens a list filtered to that category, with its
  own heading, description and breadcrumb.
- **Search** across notice titles, summaries, departments and category names.
  Every word typed must match, so "hostel allotment" finds the hostel notice
  without needing the exact phrase.
- **Single notice page** — full text, issuing department, publication date, an
  attachment box, and a link back to its category.
- **All notices page** — every published notice in one list when no category or
  search is chosen.
- **Hand-written SVG icons** — no icon library, no image files, nothing to
  download; icons stay sharp at any size and take their colour from the CSS.
- **Responsive layout** — the tile grid and typography adapt on phones, with
  smaller icons and tighter spacing under 560px wide.
- **Accessible basics** — semantic HTML, visible keyboard focus outlines,
  `aria-label` on the search field, decorative icons hidden from screen readers,
  and every piece of notice text escaped before it is placed in the page.
- **Empty state** — a friendly "No notices found here yet" message instead of a
  blank page.
- **Safe bad links** — an unknown `?id=` shows a "Notice not found" message with
  a way back, rather than breaking.

---

## Technologies used

Plain, dependency-free web code. There is no framework, no build step, no
package manager and no server-side code.

| Technology | What it does here |
| --- | --- |
| **HTML5** | Three static pages: `index.html`, `notices.html`, `notice.html`. |
| **CSS3** | One stylesheet, `css/style.css`. Custom properties for the palette, CSS Grid for the tile grid, flexbox for lists and header, one media query for mobile. |
| **JavaScript (ES5/ES6, no framework)** | Two files: `js/data.js` holds the content, `js/app.js` renders the pages in the browser using the DOM and `URLSearchParams`. |
| **Inline SVG** | The brand mark, the eight category icons and the attachment icon — drawn by hand as paths. |
| **Google Fonts / CDN** | None. Type is Georgia (serif headings) and the system UI sans-serif stack (body), so the site works fully offline. |

Pages are driven by query strings rather than a router: `notices.html?category=jobs`
and `notice.html?id=nh-44-diversion`.

---

## Project structure

```
notice-board/
├── index.html        Home: hero, search, category tiles, latest notices
├── notices.html      List page: all notices, a category, or search results
├── notice.html       Single notice page (filled in by JavaScript)
├── css/
│   └── style.css     All styling: palette, layout, icons, mobile rules
├── js/
│   ├── data.js       CATEGORIES and NOTICES — the only file you edit to publish
│   └── app.js        Reads data.js and builds the three pages
└── README.md         This file
```

---

## Running the project

There is nothing to install and nothing to compile.

### Option 1 — just open it

Double-click `index.html`. The site opens in your browser and works completely,
including category pages, search and notice pages.

### Option 2 — run a small local server (recommended)

A local server behaves exactly like real hosting and avoids any browser
restrictions on local files.

Using Python (already on most Macs and Linux machines):

```bash
cd notice-board
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

On Windows, if `python3` is not recognised, use `py -m http.server 3000`.

Using Node.js, if you have it:

```bash
npx serve .
```

Using VS Code: install the **Live Server** extension, right-click `index.html`
and choose **Open with Live Server**.

Stop the server with `Ctrl + C` in the terminal.

### Publishing it

Because the whole site is static files, it can be uploaded as-is to any static
host — GitHub Pages, Netlify, Cloudflare Pages, or ordinary shared hosting via
FTP. Upload the contents of the `notice-board` folder and keep the folder
structure (`css/` and `js/` must sit beside the HTML files).

---

## Adding or editing a notice

Everything you publish lives in `js/data.js`. You do not need to touch the HTML.

Copy an existing block inside `NOTICES`, paste it at the top of the list, and
change the values:

```js
{
  id: "power-shutdown-january",          // unique, short, used in the page link
  category: "electricity",               // one key from CATEGORIES
  title: "Power shutdown in Ward 6",     // the headline
  department: "State Electricity Company",
  date: "2027-01-04",                    // always YYYY-MM-DD
  summary: "One line shown in the list.",
  body: [
    "First paragraph of the full notice.",
    "Second paragraph."
  ],
  file: "shutdown-order.pdf"             // optional; use "" for none
}
```

Rules to keep in mind:

- `id` must be unique — it is the notice's address on the web.
- `category` must match a key in `CATEGORIES` (`students`, `roads`,
  `electricity`, `water`, `jobs`, `health`, `schemes`, `tenders`).
- `date` must be written as `YYYY-MM-DD`, or the date will not display.
- Watch the commas between blocks. A missing or extra comma stops the whole page
  from loading, since the list becomes invalid JavaScript.

### Adding a new category

1. Add an entry to `CATEGORIES` in `js/data.js` with a `name` and `description`.
2. Add a matching `<a class="tile">` block to the `.tile-grid` in `index.html`,
   copying an existing one and changing the link, colours and label.

---

## Customising the look

The palette is defined once at the top of `css/style.css`:

```css
:root {
  --paper: ivory;          /* page background */
  --ink:   darkslategray;  /* body text */
  --navy:  darkslateblue;  /* headings, buttons, links, brand square */
  --rust:  sienna;         /* accent */
}
```

These names give a readable starting point. Open `css/style.css` if you want to
restore or adjust the exact original palette values.

Changing `--navy` recolours the brand square, search button, links and focus
rings together. Each category tile carries its own two colours inline, on the
element itself:

```html
<span class="tile-icon" style="--tile-bg:aliceblue; --tile-ink:steelblue;">
```

`--tile-bg` is the pale blue background behind the icon; `--tile-ink` is the
colour the icon is drawn in.

---

## Known limitations

- **Attachments are labels, not downloads.** The notice page shows the file name
  from the `file` field, but it is not yet a working link. To make it real, place
  the PDF in a `files/` folder inside the site and turn the attachment box into
  an `<a href="files/…">` in `renderNotice()` in `js/app.js`.
- **Notices are added by hand.** There is no scraping, no admin panel and no
  database; publishing means editing `js/data.js`.
- **All content is public and read-only.** There is no login, and therefore no
  way to restrict who sees a notice.

---

## License

Free to use, copy and adapt for your own notice board. The sample notice text is
fictional and does not describe any real office, scheme or event.
