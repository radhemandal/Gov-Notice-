/* Page rendering */

/* Read a query parameter */
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* Escape text for HTML */
function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* Format a date */
function prettyDate(value) {
  const d = new Date(value + "T00:00:00");
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function categoryName(key) {
  return CATEGORIES[key] ? CATEGORIES[key].name : "Notices";
}

/* Sort newest first */
function sortedNotices(list) {
  return list.slice().sort(function (a, b) {
    return new Date(b.date) - new Date(a.date);
  });
}

/* Build a notice row */
function noticeRow(notice) {
  const date = prettyDate(notice.date);
  const dateParts = date ? date.split(" ") : ["", ""];

  return (
    '<li class="notice-item">' +
      '<div class="notice-date">' +
        '<span class="day">' + esc(dateParts[0]) + "</span>" +
        '<span class="month">' + esc(dateParts[1]) + "</span>" +
      "</div>" +
      '<div class="notice-body">' +
        '<span class="tag">' + esc(categoryName(notice.category)) + "</span>" +
        '<h3><a href="notice.html?id=' + esc(notice.id) + '">' + esc(notice.title) + "</a></h3>" +
        '<p class="notice-summary">' + esc(notice.summary) + "</p>" +
        '<p class="notice-meta">' + esc(notice.department) + " &middot; " + esc(date) + "</p>" +
      "</div>" +
    "</li>"
  );
}

/* Home page */
function renderHome() {
  const list = document.getElementById("latest-list");
  if (!list) return;

  const latest = sortedNotices(NOTICES).slice(0, 4);
  list.innerHTML = latest.map(noticeRow).join("");
}

/* Notice list page */
function renderList() {
  const list = document.getElementById("notice-list");
  if (!list) return;

  const category = getParam("category");
  const query = (getParam("q") || "").trim();

  let notices = NOTICES;

  // Apply category filter
  if (category && CATEGORIES[category]) {
    notices = notices.filter(function (n) { return n.category === category; });
    document.getElementById("page-title").textContent = CATEGORIES[category].name;
    document.getElementById("page-subtitle").textContent = CATEGORIES[category].description;
    document.getElementById("crumb-current").textContent = CATEGORIES[category].name;
    document.title = CATEGORIES[category].name + " — Notice Board";
  } else if (query) {
    document.getElementById("page-title").textContent = 'Results for "' + query + '"';
    document.getElementById("page-subtitle").textContent = "Showing notices that match your search.";
    document.getElementById("crumb-current").textContent = "Search";
    document.title = "Search — Notice Board";
  } else {
    document.getElementById("page-subtitle").textContent = "Every notice currently published, newest first.";
  }

  // Apply search filter
  if (query) {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    notices = notices.filter(function (n) {
      const haystack = (n.title + " " + n.summary + " " + n.department + " " + categoryName(n.category)).toLowerCase();
      return words.every(function (word) { return haystack.indexOf(word) !== -1; });
    });
  }

  const input = document.getElementById("search-input");
  if (input && query) input.value = query;

  list.innerHTML = sortedNotices(notices).map(noticeRow).join("");
  document.getElementById("empty").hidden = notices.length > 0;
}

/* Single notice page */
function renderNotice() {
  const page = document.getElementById("notice-page");
  if (!page) return;

  const id = getParam("id");
  const notice = NOTICES.find(function (n) { return n.id === id; });

  if (!notice) {
    page.innerHTML =
      '<h1>Notice not found</h1>' +
      '<p class="hero-text">This notice may have been removed. <a href="notices.html">See all notices</a>.</p>';
    return;
  }

  const crumb = document.getElementById("crumb-category");
  crumb.textContent = categoryName(notice.category);
  crumb.href = "notices.html?category=" + encodeURIComponent(notice.category);

  document.title = notice.title + " — Notice Board";

  let attachment = "";
  if (notice.file) {
    attachment =
      '<div class="attachment">' +
        '<span class="attachment-icon" aria-hidden="true">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M5 4h11l3 3v13H5z"/><path d="M16 4v3h3"/><path d="M8 11h8M8 15h8"/>' +
          "</svg>" +
        "</span>" +
        "<div>" +
          "<strong>" + esc(notice.file) + "</strong>" +
          "<span>Attached document</span>" +
        "</div>" +
      "</div>";
  }

  page.innerHTML =
    '<span class="tag">' + esc(categoryName(notice.category)) + "</span>" +
    "<h1>" + esc(notice.title) + "</h1>" +
    '<p class="notice-meta big-meta">' + esc(notice.department) + " &middot; Published " + esc(prettyDate(notice.date)) + "</p>" +
    "<hr />" +
    '<div class="notice-text">' +
      notice.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
    "</div>" +
    attachment +
    '<p class="back-link"><a href="notices.html?category=' + encodeURIComponent(notice.category) + '">&larr; Back to ' + esc(categoryName(notice.category)) + "</a></p>";
}

/* Render the current page */
renderHome();
renderList();
renderNotice();
