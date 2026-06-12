/* ===========================================================
   CONSTELLATION NARRATIVE CHILLS · V3 · APPLICATION
   PAMOJA Bénin 2026 · ONG RAES
   Tout le code vit dans une IIFE : aucun global hors CHILLS_DATA.
   =========================================================== */

(function () {
  "use strict";
  const D = window.CHILLS_DATA;
  const themeById = {};
  D.THEMES.forEach(function (t) { themeById[t.id] = t; });
  const audById = {};
  D.AUDIENCES.forEach(function (a) { audById[a.id] = a; });

  function lighten(hex, amount) {
    const c = d3.color(hex);
    const l = d3.hsl(c);
    l.l = Math.min(0.92, l.l + amount);
    l.s = Math.max(0.25, l.s - 0.15);
    return l.formatHex();
  }

  /* ================= HERO ================= */
  document.getElementById("hero-question").textContent = D.QUESTION_MERE;
  document.getElementById("hero-insight-text").textContent = D.INSIGHT;
  document.getElementById("matrix-principle").textContent = D.MATRIX_PRINCIPLE;
  document.getElementById("principe-text").textContent = D.PRINCIPE;
  const dotsEl = document.getElementById("hero-dots");
  D.THEMES.forEach(function (t) {
    const i = document.createElement("i");
    i.style.background = t.color;
    dotsEl.appendChild(i);
  });

  /* ================= GRAPHE ================= */
  const svg = d3.select("#graph");
  const graphEl = document.querySelector(".graph-area");
  let width = graphEl.clientWidth || 800;
  let height = document.getElementById("graph").clientHeight || 640;
  svg.attr("viewBox", [0, 0, width, height]);

  const nodes = [];
  const links = [];

  nodes.push({ id: "CHILLS", kind: "center", label: "CHILLS", r: 34, color: "#5B2A86" });

  D.THEMES.forEach(function (t) {
    nodes.push({ id: t.id, kind: "theme", label: t.id, r: 20, color: t.color, data: t });
    links.push({ source: "CHILLS", target: t.id, w: 1.4 });
  });

  D.CHARACTERS.forEach(function (c) {
    nodes.push({ id: c.id, kind: "char", label: c.name, r: 17, color: "#20222F", data: c });
    c.themes.forEach(function (tid) {
      links.push({ source: c.id, target: tid, w: 1 });
    });
  });

  D.RECITS.forEach(function (r) {
    nodes.push({ id: r.id, kind: "recit", label: "", r: 5.5, color: lighten(themeById[r.theme].color, 0.18), data: r });
    links.push({ source: r.theme, target: r.id, w: 0.7 });
  });

  const adjacency = {};
  function addAdj(a, b) {
    (adjacency[a] = adjacency[a] || new Set()).add(b);
    (adjacency[b] = adjacency[b] || new Set()).add(a);
  }
  links.forEach(function (l) { addAdj(l.source, l.target); });

  const sim = d3.forceSimulation(nodes)
    .force("link", d3.forceLink(links).id(function (d) { return d.id; })
      .distance(function (l) {
        const t = l.target.kind || "";
        if (t === "theme") return 130;
        if (t === "recit") return 46;
        return 110;
      }).strength(0.6))
    .force("charge", d3.forceManyBody().strength(function (d) {
      return d.kind === "recit" ? -28 : -340;
    }))
    .force("center", d3.forceCenter(width / 2, height / 2))
    .force("collide", d3.forceCollide().radius(function (d) { return d.r + 4; }));

  const linkSel = svg.append("g").selectAll("line")
    .data(links).join("line")
    .attr("class", "graph-link")
    .attr("stroke-width", function (d) { return d.w; });

  const nodeSel = svg.append("g").selectAll("circle")
    .data(nodes).join("circle")
    .attr("class", "graph-node")
    .attr("r", function (d) { return d.r; })
    .attr("fill", function (d) { return d.color; })
    .attr("stroke", "#FFFFFF")
    .attr("stroke-width", function (d) { return d.kind === "recit" ? 1 : 2; })
    .call(d3.drag()
      .on("start", function (event, d) { if (!event.active) sim.alphaTarget(0.25).restart(); d.fx = d.x; d.fy = d.y; })
      .on("drag", function (event, d) { d.fx = event.x; d.fy = event.y; })
      .on("end", function (event, d) { if (!event.active) sim.alphaTarget(0); d.fx = null; d.fy = null; }));

  const labelSel = svg.append("g").selectAll("text")
    .data(nodes.filter(function (d) { return d.kind !== "recit"; })).join("text")
    .attr("class", "graph-label")
    .attr("font-size", function (d) { return d.kind === "center" ? 15 : 12; })
    .attr("fill", function (d) { return d.kind === "theme" ? "#FFFFFF" : "#20222F"; })
    .attr("dy", function (d) { return d.kind === "theme" ? 4 : d.r + 16; })
    .text(function (d) { return d.label; });

  sim.on("tick", function () {
    nodes.forEach(function (d) {
      d.x = Math.max(d.r + 4, Math.min(width - d.r - 4, d.x));
      d.y = Math.max(d.r + 4, Math.min(height - d.r - 4, d.y));
    });
    linkSel
      .attr("x1", function (d) { return d.source.x; }).attr("y1", function (d) { return d.source.y; })
      .attr("x2", function (d) { return d.target.x; }).attr("y2", function (d) { return d.target.y; });
    nodeSel.attr("cx", function (d) { return d.x; }).attr("cy", function (d) { return d.y; });
    labelSel
      .attr("x", function (d) { return d.x; })
      .attr("y", function (d) { return d.kind === "theme" ? d.y : d.y; });
  });

  function highlight(id) {
    if (!id) {
      nodeSel.classed("is-dim", false);
      linkSel.classed("is-dim", false);
      labelSel.classed("is-dim", false);
      return;
    }
    const near = adjacency[id] || new Set();
    nodeSel.classed("is-dim", function (d) { return d.id !== id && !near.has(d.id); });
    labelSel.classed("is-dim", function (d) { return d.id !== id && !near.has(d.id); });
    linkSel.classed("is-dim", function (d) { return d.source.id !== id && d.target.id !== id; });
  }

  nodeSel
    .on("mouseover", function (event, d) { highlight(d.id); })
    .on("mouseout", function () { highlight(null); })
    .on("click", function (event, d) { showPanel(d); });

  document.getElementById("btn-recenter").addEventListener("click", function () {
    sim.force("center", d3.forceCenter(width / 2, height / 2));
    sim.alpha(0.6).restart();
  });

  window.addEventListener("resize", function () {
    width = graphEl.clientWidth || width;
    svg.attr("viewBox", [0, 0, width, height]);
    sim.force("center", d3.forceCenter(width / 2, height / 2));
    sim.alpha(0.3).restart();
  });

  /* ================= PANNEAU DE DÉTAIL ================= */
  const panel = document.getElementById("panel");

  function tagHtml(text, color) {
    if (color) return '<span class="tag tag-solid" style="background:' + color + '">' + text + "</span>";
    return '<span class="tag">' + text + "</span>";
  }

  function audTags(ids) {
    return ids.map(function (a) {
      return tagHtml(a + " · " + (audById[a] ? audById[a].name : a));
    }).join("");
  }

  function showPanel(d) {
    if (d.kind === "center") {
      panel.innerHTML =
        '<p class="panel-kicker" style="color:#5B2A86">La série</p>' +
        "<h3>CHILLS</h3>" +
        "<p>Dix épisodes de fiction urbaine ancrée à Cotonou et Porto-Novo. CHILLS est une série, pas une campagne déguisée : c'est précisément parce qu'elle est une série pleine et entière qu'elle peut ouvrir des conversations qu'une campagne directe ne permettrait pas.</p>" +
        '<p class="muted">' + D.QUESTION_MERE + "</p>";
      return;
    }
    if (d.kind === "theme") {
      const t = d.data;
      const recits = D.RECITS.filter(function (r) { return r.theme === t.id; });
      panel.innerHTML =
        '<p class="panel-kicker" style="color:' + t.color + '">' + t.id + " · Thème culturel</p>" +
        "<h3>" + t.name + "</h3>" +
        '<p class="muted"><em>' + t.question + "</em></p>" +
        '<div class="panel-meta">' + tagHtml("Valeur : " + t.value, t.color) + tagHtml("S'y oppose : " + t.opposes) + "</div>" +
        '<p class="panel-block-label">Arc du thème en 5 mouvements</p>' +
        "<ol>" + t.movements.map(function (m) { return "<li>" + m + "</li>"; }).join("") + "</ol>" +
        '<p class="panel-block-label">Pollinisation</p>' +
        '<p class="muted">' + t.pollinisation + "</p>" +
        '<p class="panel-block-label">' + recits.length + " récits dans cette constellation</p>" +
        '<p class="muted">' + recits.map(function (r) { return "R" + r.num + " " + r.title; }).join(" · ") + "</p>";
      return;
    }
    if (d.kind === "char") {
      const c = d.data;
      panel.innerHTML =
        '<p class="panel-kicker" style="color:#20222F">Personnage · Porte d\u2019entrée</p>' +
        "<h3>" + c.name + ", " + c.age + " ans · <em>" + c.tagline + "</em></h3>" +
        "<p>" + c.note + "</p>" +
        '<div class="panel-meta">' + c.themes.map(function (tid) {
          const t = themeById[tid];
          return tagHtml(tid + " · " + t.name, t.color);
        }).join("") + "</div>";
      return;
    }
    /* récit */
    const r = d.data;
    const t = themeById[r.theme];
    panel.innerHTML =
      '<p class="panel-kicker" style="color:' + t.color + '">' + t.id + " · R" + r.num + " · Récit satellite</p>" +
      "<h3>" + r.title + "</h3>" +
      "<p>" + r.desc + "</p>" +
      '<p class="panel-block-label">Format</p><p class="muted">' + r.format + "</p>" +
      '<p class="panel-block-label">Audiences</p><div class="panel-meta">' + audTags(r.audiences) + "</div>" +
      '<p class="panel-block-label">Arc(s) activé(s)</p><div class="panel-meta">' +
      r.arcs.map(function (a) {
        const arc = D.ARCS.find(function (x) { return x.id === a; });
        return tagHtml(a, arc ? arc.color : "#6B7280");
      }).join("") + "</div>" +
      '<p class="panel-block-label">Valeur travaillée</p><p class="muted">' + t.value + "</p>";
  }

  /* ================= MATRICE ================= */
  const audSelector = document.getElementById("aud-selector");
  const doorsEl = document.getElementById("doors");
  const audDetail = document.getElementById("aud-detail");
  let currentAud = "A1";

  D.AUDIENCES.forEach(function (a) {
    const b = document.createElement("button");
    b.className = "aud-btn";
    b.textContent = a.id + " · " + a.name;
    b.addEventListener("click", function () { currentAud = a.id; renderMatrix(); });
    b.dataset.aud = a.id;
    audSelector.appendChild(b);
  });

  function renderMatrix() {
    audSelector.querySelectorAll(".aud-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.aud === currentAud);
    });
    const m = D.MATRIX[currentAud];
    const a = audById[currentAud];
    doorsEl.innerHTML = "";
    D.THEMES.forEach(function (t) {
      const div = document.createElement("div");
      div.className = "door";
      let state = "is-neutral";
      let stateLabel = "Disponible en vague suivante";
      if (t.id === m.main) { state = "is-main"; stateLabel = "Porte principale" + (m.mainNote ? " (" + m.mainNote + ")" : ""); }
      else if (t.id === m.secondary) { state = "is-secondary"; stateLabel = "Porte secondaire" + (m.secondaryNote ? " (" + m.secondaryNote + ")" : ""); }
      else if (t.id === m.avoid) { state = "is-avoid"; stateLabel = "À éviter en première intention"; }
      div.classList.add(state);
      if (state === "is-main") div.style.background = t.color;
      if (state === "is-secondary") { div.style.borderColor = t.color; div.style.color = "#20222F"; }
      div.innerHTML =
        '<span class="door-code">' + t.id + "</span>" +
        '<div class="door-name">' + t.name + "</div>" +
        '<span class="door-state">' + stateLabel + "</span>";
      doorsEl.appendChild(div);
    });
    const mainT = themeById[m.main], secT = themeById[m.secondary];
    audDetail.innerHTML =
      "<p><strong>" + a.id + " · " + a.name + ".</strong> " + a.who + " On les touche : " + a.where + "</p>" +
      "<p style='margin-top:0.6rem'>Chemin recommandé : entrer par <strong>" + m.main + " (" + mainT.name + ")</strong>, " +
      "approfondir en deuxième vague par <strong>" + m.secondary + " (" + secT.name + ")</strong>. " +
      "À éviter en première intention : <strong>" + m.avoidNote + "</strong>. " +
      "Les autres thèmes restent accessibles par capillarité une fois l'engagement installé.</p>" +
      '<p class="aud-role">' + a.role + "</p>";
  }
  renderMatrix();

  /* ================= ARCS + EXPLORATEUR DES 60 RÉCITS ================= */
  const arcsRow = document.getElementById("arcs-row");
  D.ARCS.forEach(function (a, i) {
    const counts = D.RECITS.filter(function (r) { return r.arcs.indexOf(a.id) !== -1; }).length;
    const div = document.createElement("div");
    div.className = "arc-card";
    div.innerHTML =
      '<h3 style="color:' + a.color + '">' + "0" + (i + 1) + " · " + a.id + "</h3>" +
      "<p>" + a.audience + "</p>" +
      '<p class="arc-formats">Formats type : ' + a.formats + " · <strong>" + counts + " récits</strong></p>";
    arcsRow.appendChild(div);
  });

  const filters = { theme: "all", audience: "all", arc: "all" };

  function buildChips(containerId, label, items, key) {
    const el = document.getElementById(containerId);
    const lab = document.createElement("span");
    lab.className = "filter-label";
    lab.textContent = label;
    el.appendChild(lab);
    const all = document.createElement("button");
    all.className = "chip active";
    all.textContent = "Tous";
    all.dataset.value = "all";
    el.appendChild(all);
    items.forEach(function (it) {
      const b = document.createElement("button");
      b.className = "chip";
      b.textContent = it.label;
      b.dataset.value = it.value;
      if (it.color) b.dataset.color = it.color;
      el.appendChild(b);
    });
    el.addEventListener("click", function (e) {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      filters[key] = chip.dataset.value;
      el.querySelectorAll(".chip").forEach(function (c) {
        const active = c === chip;
        c.classList.toggle("active", active);
        if (active && c.dataset.color) c.style.background = c.dataset.color;
        else c.style.background = "";
      });
      renderRecits();
    });
  }

  buildChips("filter-theme", "Thème", D.THEMES.map(function (t) {
    return { value: t.id, label: t.id + " " + t.name, color: t.color };
  }), "theme");
  buildChips("filter-audience", "Audience", D.AUDIENCES.map(function (a) {
    return { value: a.id, label: a.id + " " + a.name };
  }), "audience");
  buildChips("filter-arc", "Arc", D.ARCS.map(function (a) {
    return { value: a.id, label: a.id, color: a.color };
  }), "arc");

  const grid = document.getElementById("recit-grid");
  const countEl = document.getElementById("recit-count");

  function renderRecits() {
    const list = D.RECITS.filter(function (r) {
      if (filters.theme !== "all" && r.theme !== filters.theme) return false;
      if (filters.audience !== "all" && r.audiences.indexOf(filters.audience) === -1) return false;
      if (filters.arc !== "all" && r.arcs.indexOf(filters.arc) === -1) return false;
      return true;
    });
    countEl.textContent = list.length + " récit" + (list.length > 1 ? "s" : "") + " sur 60";
    grid.innerHTML = list.map(function (r) {
      const t = themeById[r.theme];
      return '<div class="recit-card">' +
        '<div class="recit-top">' +
          '<span class="recit-id" style="background:' + t.color + '">' + r.theme + " · R" + r.num + "</span>" +
          '<span class="recit-format">' + r.format + "</span>" +
        "</div>" +
        '<div class="recit-title">' + r.title + "</div>" +
        '<div class="recit-desc">' + r.desc + "</div>" +
        '<div class="recit-meta">' +
          r.audiences.map(function (a) { return '<span class="tag">' + a + "</span>"; }).join("") +
          r.arcs.map(function (a) {
            const arc = D.ARCS.find(function (x) { return x.id === a; });
            return '<span class="tag tag-solid" style="background:' + (arc ? arc.color : "#6B7280") + '">' + a + "</span>";
          }).join("") +
        "</div>" +
      "</div>";
    }).join("");
  }
  renderRecits();

  /* ================= PERSONNAGES ================= */
  const charGrid = document.getElementById("char-grid");
  charGrid.innerHTML = D.CHARACTERS.map(function (c) {
    return '<div class="char-card">' +
      '<div class="char-head">' +
        '<div class="char-initial">' + c.name.charAt(0) + "</div>" +
        '<div><div class="char-name">' + c.name + '</div><div class="char-age">' + c.age + " ans</div></div>" +
      "</div>" +
      '<div class="char-tagline">' + c.tagline + "</div>" +
      '<div class="char-note">' + c.note + "</div>" +
      '<div class="recit-meta">' + c.themes.map(function (tid) {
        const t = themeById[tid];
        return '<span class="tag tag-solid" style="background:' + t.color + '">' + tid + " · " + t.name + "</span>";
      }).join("") + "</div>" +
    "</div>";
  }).join("");

  /* ================= BOUSSOLE ================= */
  const bGrid = document.getElementById("boussole-grid");
  bGrid.innerHTML = D.BOUSSOLE.map(function (q, i) {
    return '<div class="boussole-card"><span class="boussole-num">0' + (i + 1) + "</span><p>" + q + "</p></div>";
  }).join("");

})();
