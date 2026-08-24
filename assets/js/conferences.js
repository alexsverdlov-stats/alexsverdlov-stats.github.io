(function(){
  var MODE_LABELS = {
    "onsite":"On-site",
    "online":"Online"
  };
  var TYPE_LABELS = {
    "presentation":"Presentation",
    "panel":"Panel discussion"
  };

  var state = {
    years: null,   // null = all years
    modes: new Set(Object.keys(MODE_LABELS)),
    types: new Set(Object.keys(TYPE_LABELS))
  };

  function buildFilterPanel(){
    var yearCounts = {};
    CONFERENCES.forEach(function(c){ yearCounts[c.year] = (yearCounts[c.year]||0) + 1; });
    var years = Object.keys(yearCounts).map(Number).sort(function(a,b){return b-a;});
    var yearList = document.getElementById("filter-years");
    years.forEach(function(y){
      var wrap = document.createElement("label");
      wrap.innerHTML = '<span><input type="checkbox" data-year="' + y + '" checked> ' + y + '</span><span class="cnt">' + yearCounts[y] + '</span>';
      yearList.appendChild(wrap);
    });

    var modeGroup = document.getElementById("filter-modes");
    Object.keys(MODE_LABELS).forEach(function(key){
      var wrap = document.createElement("label");
      wrap.innerHTML = '<input type="checkbox" checked data-mode="' + key + '"> ' + MODE_LABELS[key];
      modeGroup.appendChild(wrap);
    });

    var typeGroup = document.getElementById("filter-types");
    Object.keys(TYPE_LABELS).forEach(function(key){
      var wrap = document.createElement("label");
      wrap.innerHTML = '<input type="checkbox" checked data-type="' + key + '"> ' + TYPE_LABELS[key];
      typeGroup.appendChild(wrap);
    });

    document.getElementById("filter-panel").addEventListener("change", function(e){
      var t = e.target;
      if (t.dataset.year){
        if (!state.years) state.years = new Set(years);
        if (t.checked) state.years.add(Number(t.dataset.year)); else state.years.delete(Number(t.dataset.year));
      } else if (t.dataset.mode){
        if (t.checked) state.modes.add(t.dataset.mode); else state.modes.delete(t.dataset.mode);
      } else if (t.dataset.type){
        if (t.checked) state.types.add(t.dataset.type); else state.types.delete(t.dataset.type);
      }
      render();
    });

    document.getElementById("reset-filters").addEventListener("click", function(){
      state.years = null;
      state.modes = new Set(Object.keys(MODE_LABELS));
      state.types = new Set(Object.keys(TYPE_LABELS));
      document.querySelectorAll('#filter-panel input[type=checkbox]').forEach(function(cb){ cb.checked = true; });
      render();
    });
  }

  function render(){
    var results = CONFERENCES.filter(function(c){
      if (state.years && !state.years.has(c.year)) return false;
      if (!state.modes.has(c.mode)) return false;
      if (!state.types.has(c.type)) return false;
      return true;
    });

    document.getElementById("conf-count").textContent = results.length + " of " + CONFERENCES.length + " presentations shown";

    var byYear = {};
    results.forEach(function(c){
      byYear[c.year] = byYear[c.year] || [];
      byYear[c.year].push(c);
    });
    var years = Object.keys(byYear).map(Number).sort(function(a,b){return b-a;});

    var container = document.getElementById("conf-results");
    container.innerHTML = "";

    if (!years.length){
      container.innerHTML = '<p class="pub-empty">No presentations match the selected filters.</p>';
      return;
    }

    years.forEach(function(y){
      var group = document.createElement("div");
      group.className = "pub-year-group";
      var heading = document.createElement("div");
      heading.className = "pub-year-heading";
      heading.textContent = y;
      group.appendChild(heading);

      byYear[y].forEach(function(c){
        var entry = document.createElement("div");
        entry.className = "pub-entry";

        var eventLine = c.event + (c.location ? " &middot; " + c.location : "") + " &middot; " + c.dates;
        var eventHtml = c.url
          ? '<a href="' + c.url + '" target="_blank" rel="noopener">' + eventLine + "</a>"
          : eventLine;

        var sessionHtml = c.session ? '<div class="pub-meta">Session: <em>' + c.session + "</em></div>" : "";

        var slidesHtml = c.slides
          ? '<div class="pill-row"><a class="pill outline" href="' + c.slides + '" target="_blank">&#8681; ' + c.slidesLabel + "</a></div>"
          : '<div class="section-note">Slides not publicly available for this talk.</div>';

        var modeTag = '<span class="tag' + (c.mode === "online" ? ' status-wip' : ' status-pub') + '">' + MODE_LABELS[c.mode] + "</span>";
        var typeTag = '<span class="tag">' + TYPE_LABELS[c.type] + "</span>";

        entry.innerHTML =
          '<div class="pub-title">' + c.title + "</div>" +
          '<div class="pub-meta">' + c.label + " &middot; " + eventHtml + "</div>" +
          sessionHtml +
          '<div class="pub-tags">' + modeTag + typeTag + "</div>" +
          slidesHtml;
        group.appendChild(entry);
      });
      container.appendChild(group);
    });
  }

  function renderShortCourses(){
    var container = document.getElementById("short-courses");
    container.innerHTML = "";
    SHORT_COURSES.forEach(function(sc){
      var card = document.createElement("div");
      card.className = "card";

      var venueLine = sc.venue + (sc.dates ? " &middot; " + sc.dates : "");
      var venueHtml = sc.url
        ? '<a href="' + sc.url + '" target="_blank" rel="noopener">' + venueLine + "</a>"
        : venueLine;

      var slidesHtml = "";
      if (sc.slides && sc.slides.length){
        slidesHtml = '<div class="pill-row">' + sc.slides.map(function(s){
          return '<a class="pill outline" href="' + s.file + '" target="_blank">&#8681; ' + s.label + "</a>";
        }).join("") + "</div>";
      } else {
        slidesHtml = '<p class="section-note">Slides not publicly available for this course.</p>';
      }

      card.innerHTML =
        "<h3>" + sc.title + "</h3>" +
        '<p class="pub-meta">' + venueHtml + " &middot; " + sc.format + "</p>" +
        "<p>" + sc.description + "</p>" +
        slidesHtml;
      container.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", function(){
    buildFilterPanel();
    render();
    renderShortCourses();
  });
})();
