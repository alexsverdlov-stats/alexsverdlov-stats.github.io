(function(){
  var CATEGORY_LABELS = {
    "books":"Books",
    "book-chapters":"Book chapters",
    "stat-journals":"Peer-reviewed — statistical journals",
    "biomed-journals":"Peer-reviewed — biomedical journals",
    "editorials":"Editorials, letters & invited discussions",
    "conference":"Conference proceedings"
  };
  var STATUS_LABELS = {
    "published":"Published",
    "submitted":"Submitted / under review"
  };

  var state = {
    categories: new Set(Object.keys(CATEGORY_LABELS)),
    statuses: new Set(["published","submitted"]),
    years: null // null = all years
  };

  function boldName(str){
    return str.replace(/Sverdlov,?\s?O\.?/g, '<strong>Sverdlov O</strong>')
              .replace(/Sverdlov/g, '<strong>Sverdlov</strong>');
  }

  function buildFilterPanel(){
    var catGroup = document.getElementById("filter-categories");
    Object.keys(CATEGORY_LABELS).forEach(function(key){
      var id = "cat-" + key;
      var wrap = document.createElement("label");
      wrap.innerHTML = '<input type="checkbox" id="' + id + '" checked data-cat="' + key + '"> ' + CATEGORY_LABELS[key];
      catGroup.appendChild(wrap);
    });

    var statusGroup = document.getElementById("filter-status");
    Object.keys(STATUS_LABELS).forEach(function(key){
      var id = "status-" + key;
      var wrap = document.createElement("label");
      wrap.innerHTML = '<input type="checkbox" id="' + id + '" checked data-status="' + key + '"> ' + STATUS_LABELS[key];
      statusGroup.appendChild(wrap);
    });

    var yearCounts = {};
    PUBLICATIONS.forEach(function(p){ yearCounts[p.year] = (yearCounts[p.year]||0) + 1; });
    var years = Object.keys(yearCounts).map(Number).sort(function(a,b){return b-a;});
    var yearList = document.getElementById("filter-years");
    years.forEach(function(y){
      var wrap = document.createElement("label");
      wrap.innerHTML = '<span><input type="checkbox" data-year="' + y + '" checked> ' + y + '</span><span class="cnt">' + yearCounts[y] + '</span>';
      yearList.appendChild(wrap);
    });

    document.getElementById("filter-panel").addEventListener("change", function(e){
      var t = e.target;
      if (t.dataset.cat){
        if (t.checked) state.categories.add(t.dataset.cat); else state.categories.delete(t.dataset.cat);
      } else if (t.dataset.status){
        if (t.checked) state.statuses.add(t.dataset.status); else state.statuses.delete(t.dataset.status);
      } else if (t.dataset.year){
        if (!state.years) state.years = new Set(years);
        if (t.checked) state.years.add(Number(t.dataset.year)); else state.years.delete(Number(t.dataset.year));
      }
      render();
    });

    document.getElementById("reset-filters").addEventListener("click", function(){
      state.categories = new Set(Object.keys(CATEGORY_LABELS));
      state.statuses = new Set(Object.keys(STATUS_LABELS));
      state.years = null;
      document.querySelectorAll('#filter-panel input[type=checkbox]').forEach(function(cb){ cb.checked = true; });
      render();
    });
  }

  function render(){
    var results = PUBLICATIONS.filter(function(p){
      if (!state.categories.has(p.category)) return false;
      if (!state.statuses.has(p.status)) return false;
      if (state.years && !state.years.has(p.year)) return false;
      return true;
    });

    document.getElementById("pub-count").textContent = results.length + " of " + PUBLICATIONS.length + " publications shown";

    var byYear = {};
    results.forEach(function(p){
      byYear[p.year] = byYear[p.year] || [];
      byYear[p.year].push(p);
    });
    var years = Object.keys(byYear).map(Number).sort(function(a,b){return b-a;});

    var container = document.getElementById("pub-results");
    container.innerHTML = "";

    if (!years.length){
      container.innerHTML = '<p class="pub-empty">No publications match the selected filters.</p>';
      return;
    }

    years.forEach(function(y){
      var group = document.createElement("div");
      group.className = "pub-year-group";
      var heading = document.createElement("div");
      heading.className = "pub-year-heading";
      heading.textContent = y >= new Date().getFullYear()+1 ? y + " (forthcoming)" : y;
      group.appendChild(heading);

      byYear[y].forEach(function(p){
        var entry = document.createElement("div");
        entry.className = "pub-entry";
        var doiHtml = "";
        if (p.doi){
          var url = p.doi.indexOf("arXiv") === 0 ? "https://arxiv.org/abs/" + p.doi.split(":")[1]
                    : "https://doi.org/" + p.doi;
          doiHtml = ' &middot; <a href="' + url + '" target="_blank" rel="noopener">' + p.doi + "</a>";
        }
        var statusTag = p.status === "published"
          ? '<span class="tag status-pub">Published</span>'
          : '<span class="tag status-wip">' + STATUS_LABELS[p.status] + '</span>';
        entry.innerHTML =
          '<div class="pub-title">' + p.title + "</div>" +
          '<div class="pub-meta">' + boldName(p.authors) + " (" + p.year + "). <em>" + p.venue + "</em>" + doiHtml + "</div>" +
          '<div class="pub-tags"><span class="tag">' + CATEGORY_LABELS[p.category] + "</span>" + statusTag + "</div>";
        group.appendChild(entry);
      });
      container.appendChild(group);
    });
  }

  document.addEventListener("DOMContentLoaded", function(){
    buildFilterPanel();
    render();
  });
})();
