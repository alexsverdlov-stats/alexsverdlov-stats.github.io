// Shared header/footer injected on every page so nav only needs to be edited in one place.
(function(){
  var NAV = [
    {href:"index.html", label:"About Me", key:"about"},
    {href:"publications.html", label:"Publications", key:"publications"},
    {href:"research.html", label:"Statistical Innovation", key:"research"},
    {href:"products.html", label:"Products", key:"products"},
    {href:"software.html", label:"Software", key:"software"},
    {href:"conferences.html", label:"Conferences", key:"conferences"},
    {href:"collaborations.html", label:"Collaborations", key:"collaborations"},
    {href:"leadership.html", label:"Leadership", key:"leadership"},
    {href:"people.html", label:"People Development", key:"people"}
  ];

  var page = document.body.getAttribute("data-page") || "";

  var navHtml = NAV.map(function(item){
    var cls = item.key === page ? "active" : "";
    return '<a href="' + item.href + '" class="' + cls + '">' + item.label + "</a>";
  }).join("");

  var headerHtml =
    '<div class="header-inner">' +
      '<a href="index.html" class="brand">Alex Sverdlov, PhD' +
        '<small>Statistical Innovation &middot; Biopharmaceutical R&amp;D</small>' +
      "</a>" +
      '<nav class="main-nav">' + navHtml + "</nav>" +
    "</div>";

  var footerHtml =
    '&copy; ' + new Date().getFullYear() + ' Alex (Oleksandr) Sverdlov, PhD. ' +
    'Built as a personal/professional site &mdash; content updated periodically.';

  var headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.innerHTML = headerHtml;
  }
  var footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML = footerHtml;
  }
})();
