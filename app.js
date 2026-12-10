(function () {
  const SIZES = window.MEDIA_SIZES || {};
  const CONTENT = window.PAGE_CONTENT;

  // Determine initial mode: default is ALWAYS "tech" unless ?view=plain is explicitly set
  const params = new URLSearchParams(window.location.search);
  let mode = params.get("view") === "plain" ? "plain" : "tech";
  let loopEnabled = true;
  let activeFilter = "all";

  try {
    const savedLoop = localStorage.getItem("remKatanaShowLoop");
    if (savedLoop !== null) loopEnabled = savedLoop === "1";
  } catch (e) {}

  // Helper: build a smart lazy video shell (never downloads until near viewport or clicked)
  function videoShellHTML(slug, opts) {
    const portrait = opts && opts.portrait ? " portrait" : "";
    const size = SIZES[slug] || "";
    const src = `media/${slug}.mp4`;
    const poster = `media/${slug}.jpg`;
    return `
      <div class="vid-shell${portrait}" data-slug="${slug}">
        <video data-src="${src}" poster="${poster}" controls playsinline preload="none" ${loopEnabled ? "loop" : ""}></video>
        <div class="vid-overlay" aria-hidden="true">
          <div class="play-circle">&#9654;</div>
          ${size ? `<span class="vid-size-pill">MP4 &middot; ${size}</span>` : ""}
        </div>
      </div>
    `;
  }

  function labelsHTML(labels, extraCols) {
    if (!labels || !labels.length) return "";
    const cols = extraCols || labels.length;
    return `<div class="label-strip cols-${cols}">${labels
      .map((l, i) => `<span class="${i === labels.length - 1 && labels.length > 1 ? "hi" : ""}">${l}</span>`)
      .join("")}</div>`;
  }

  // Build static structural DOM once so mode toggles NEVER disrupt video playback
  function buildSkeleton() {
    const t = CONTENT.tech;

    // 1. Best Takes 4-up grid
    document.getElementById("best-takes-grid").innerHTML = t.best.cards
      .map(
        (c, i) => `
      <article class="take-card${i === 0 ? " featured" : ""}">
        <div class="take-card-head">
          <span class="badge ${c.badgeCls}" id="bt-badge-${i}"></span>
        </div>
        ${videoShellHTML(c.slug, { portrait: true })}
        <h3 id="bt-title-${i}"></h3>
        <p id="bt-desc-${i}"></p>
        <div class="take-meta" id="bt-meta-${i}"></div>
      </article>`
      )
      .join("");

    // 2. Direct Before / After proof
    document.getElementById("best-ba-grid").innerHTML = `
      <div class="media-card">
        <div id="ba1-labels"></div>
        ${videoShellHTML("r7_1e_vs_7d")}
        <p class="cap" id="ba1-cap"></p>
      </div>
      <div class="media-card">
        <div id="ba2-labels"></div>
        ${videoShellHTML("rf_6d_vs_rface")}
        <p class="cap" id="ba2-cap"></p>
      </div>
    `;

    // 3. Lineage Chapters (structural video & image shells built once)
    document.getElementById("lineage-timeline").innerHTML = t.lineage.chapters
      .map((ch, ci) => {
        const blocksHTML = ch.blocks
          .map((blk, bi) => {
            if (blk.type === "wide") {
              return `
                <div class="media-card">
                  <div id="ch-${ci}-b-${bi}-labels"></div>
                  ${videoShellHTML(blk.slug)}
                  <p class="cap" id="ch-${ci}-b-${bi}-cap"></p>
                </div>`;
            }
            if (blk.type === "grid2") {
              return `<div class="grid-2">${blk.items
                .map(
                  (it, ii) => `
                  <div class="media-card">
                    <div id="ch-${ci}-b-${bi}-i-${ii}-labels"></div>
                    ${videoShellHTML(it.slug)}
                    <p class="cap" id="ch-${ci}-b-${bi}-i-${ii}-cap"></p>
                  </div>`
                )
                .join("")}</div>`;
            }
            if (blk.type === "grid3") {
              return `<div class="grid-3">${blk.items
                .map(
                  (it, ii) => `
                  <div class="media-card">
                    <div id="ch-${ci}-b-${bi}-i-${ii}-labels"></div>
                    ${videoShellHTML(it.slug)}
                    <p class="cap" id="ch-${ci}-b-${bi}-i-${ii}-cap"></p>
                  </div>`
                )
                .join("")}</div>`;
            }
            if (blk.type === "spot_img") {
              return `
                <div class="grid-2">
                  <div class="media-card">
                    <div id="ch-${ci}-b-${bi}-labels"></div>
                    ${videoShellHTML(blk.slug)}
                    <p class="cap" id="ch-${ci}-b-${bi}-cap"></p>
                  </div>
                  <div class="media-card">
                    <img class="diag-img" src="${blk.img}" loading="lazy" alt="" id="ch-${ci}-b-${bi}-img" />
                    <p class="cap" id="ch-${ci}-b-${bi}-imgcap"></p>
                  </div>
                </div>`;
            }
            if (blk.type === "image") {
              return `
                <div class="media-card" style="max-width: 640px;">
                  <img class="diag-img" src="${blk.img}" loading="lazy" alt="" id="ch-${ci}-b-${bi}-img" />
                  <p class="cap" id="ch-${ci}-b-${bi}-imgcap"></p>
                </div>`;
            }
            if (blk.type === "grid2_img") {
              return `<div class="grid-2">${blk.items
                .map(
                  (it, ii) => `
                  <div class="media-card">
                    <img class="diag-img" src="${it.img}" loading="lazy" alt="" id="ch-${ci}-b-${bi}-i-${ii}-img" />
                    <p class="cap" id="ch-${ci}-b-${bi}-i-${ii}-cap"></p>
                  </div>`
                )
                .join("")}</div>`;
            }
            if (blk.type === "details") {
              return `
                <details class="more-takes">
                  <summary id="ch-${ci}-b-${bi}-sum"></summary>
                  <div class="fx-grid">${blk.items
                    .map(
                      (it, ii) => `
                      <div class="media-card">
                        ${videoShellHTML(it.slug, { portrait: true })}
                        <strong style="font-family:var(--display);font-size:14.5px;" id="ch-${ci}-b-${bi}-i-${ii}-t"></strong>
                        <p class="cap" id="ch-${ci}-b-${bi}-i-${ii}-cap"></p>
                      </div>`
                    )
                    .join("")}</div>
                </details>`;
            }
            return "";
          })
          .join("");

        return `
          <article class="chapter" data-stage="${ch.id}" id="stage-${ch.id}">
            <div class="chapter-top">
              <div>
                <div class="chapter-id" id="ch-${ci}-badge"></div>
                <h3 id="ch-${ci}-title"></h3>
              </div>
              <span class="chapter-meta" id="ch-${ci}-meta"></span>
            </div>
            <div class="brief-box ${ch.boxCls}">
              <p><span class="btag" id="ch-${ci}-lbl-test"></span><span id="ch-${ci}-test"></span></p>
              <p><span class="btag" id="ch-${ci}-lbl-how"></span><span id="ch-${ci}-how"></span></p>
              <p><span class="btag" id="ch-${ci}-lbl-res"></span><span id="ch-${ci}-res"></span></p>
            </div>
            ${blocksHTML}
          </article>`;
      })
      .join("");

    // 4. Epilogue video shell
    document.getElementById("next-video-wrap").innerHTML = `
      <div class="media-card">
        <div id="next-labels"></div>
        ${videoShellHTML(t.next.slug)}
        <p class="cap" id="next-cap"></p>
      </div>
    `;
  }

  function renderChartCard(id, chart) {
    document.getElementById(id).innerHTML = `
      <h3>${chart.title}</h3>
      <p>${chart.sub}</p>
      <div class="bar-group">
        ${chart.metrics
          .map(
            (m) => `
          <div class="metric-row">
            <div class="metric-head">
              <strong>${m.name}</strong>
              <span>${m.note}</span>
            </div>
            <div class="dual-bars">
              ${m.rows
                .map(
                  (r) => `
                <div class="bar-line">
                  <span class="lbl">${r.lbl}</span>
                  <div class="bar-track"><div class="bar-fill ${r.cls}" style="width:${r.pct}%"></div></div>
                  <span class="num">${r.val}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  function applyFilter(stageId) {
    activeFilter = stageId;
    document.querySelectorAll(".stage-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.stage === stageId);
    });
    document.querySelectorAll(".chapter").forEach((el) => {
      const show = stageId === "all" || el.dataset.stage === stageId;
      el.classList.toggle("hidden", !show);
      if (!show) {
        el.querySelectorAll("video").forEach((v) => {
          if (!v.paused) v.pause();
        });
      }
    });
  }

  function applyMode(nextMode, pushUrl) {
    mode = nextMode;
    const d = CONTENT[mode];

    document.getElementById("btn-tech").classList.toggle("active", mode === "tech");
    document.getElementById("btn-plain").classList.toggle("active", mode === "plain");
    document.getElementById("btn-tech").setAttribute("aria-selected", String(mode === "tech"));
    document.getElementById("btn-plain").setAttribute("aria-selected", String(mode === "plain"));

    if (pushUrl && window.history && window.history.replaceState) {
      const u = new URL(window.location.href);
      if (mode === "plain") u.searchParams.set("view", "plain");
      else u.searchParams.delete("view");
      window.history.replaceState({}, "", u);
    }

    // Top nav links
    document.getElementById("nav-best").textContent = d.nav.best;
    document.getElementById("nav-arch").textContent = d.nav.arch;
    document.getElementById("nav-data").textContent = d.nav.data;
    document.getElementById("nav-lineage").textContent = d.nav.lineage;
    document.getElementById("nav-next").textContent = d.nav.next;

    // Hero
    document.getElementById("c-eyebrow").textContent = d.eyebrow;
    document.getElementById("c-h1").innerHTML = d.h1;
    document.getElementById("c-lead").innerHTML = d.lead;
    document.getElementById("c-mode-hint").innerHTML = d.modeHint;
    document.getElementById("c-specs").innerHTML = d.specs.map((s) => `<span class="spec-chip">${s}</span>`).join("");

    // KPIs
    document.getElementById("c-kpis").innerHTML = d.kpis
      .map(
        (k) => `
      <div class="kpi">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-val ${k.cls}">${k.val}</div>
        <div class="kpi-sub">${k.sub}</div>
      </div>`
      )
      .join("");

    // Best Takes text
    document.getElementById("best-kicker").textContent = d.best.kicker;
    document.getElementById("best-title").textContent = d.best.title;
    document.getElementById("best-sub").innerHTML = d.best.sub;
    d.best.cards.forEach((c, i) => {
      document.getElementById(`bt-badge-${i}`).textContent = c.badge;
      document.getElementById(`bt-title-${i}`).textContent = c.title;
      document.getElementById(`bt-desc-${i}`).innerHTML = c.desc;
      document.getElementById(`bt-meta-${i}`).textContent = c.meta;
    });
    document.getElementById("ba-title").textContent = d.best.beforeAfterTitle;
    document.getElementById("ba-sub").textContent = d.best.beforeAfterSub;
    document.getElementById("ba1-labels").innerHTML = labelsHTML(d.best.ba1Labels, 2);
    document.getElementById("ba1-cap").innerHTML = d.best.ba1Cap;
    document.getElementById("ba2-labels").innerHTML = labelsHTML(d.best.ba2Labels, 2);
    document.getElementById("ba2-cap").innerHTML = d.best.ba2Cap;

    // Architecture
    document.getElementById("arch-kicker").textContent = d.arch.kicker;
    document.getElementById("arch-title").textContent = d.arch.title;
    document.getElementById("arch-sub").innerHTML = d.arch.sub;
    const renderSteps = (steps) =>
      steps
        .map(
          (st, idx) => `
        ${idx ? '<div class="arrow-down">&darr;</div>' : ""}
        <div class="step-box">
          <div><strong>${st.t}</strong><span>${st.d}</span></div>
          <span class="step-cost${st.hot ? " hot" : st.ok ? " ok" : ""}">${st.c}</span>
        </div>`
        )
        .join("");
    document.getElementById("arch-compare").innerHTML = `
      <div class="arch-col old">
        <div class="arch-head"><h3>${d.arch.oldTitle}</h3><span class="arch-tag">${d.arch.oldTag}</span></div>
        ${renderSteps(d.arch.oldSteps)}
      </div>
      <div class="arch-col new">
        <div class="arch-head"><h3>${d.arch.newTitle}</h3><span class="arch-tag">${d.arch.newTag}</span></div>
        ${renderSteps(d.arch.newSteps)}
      </div>
    `;

    // Data & Lessons
    document.getElementById("data-kicker").textContent = d.data.kicker;
    document.getElementById("data-title").textContent = d.data.title;
    document.getElementById("data-sub").innerHTML = d.data.sub;
    renderChartCard("chart-a", d.data.chartA);
    renderChartCard("chart-b", d.data.chartB);
    document.getElementById("lessons-grid").innerHTML = d.data.lessons
      .map(
        (l) => `
      <div class="lesson-card">
        <div class="lesson-num">${l.num}</div>
        <h3>${l.title}</h3>
        <p>${l.body}</p>
      </div>`
      )
      .join("");

    // Lineage header & filters
    document.getElementById("lineage-kicker").textContent = d.lineage.kicker;
    document.getElementById("lineage-title").textContent = d.lineage.title;
    document.getElementById("lineage-sub").innerHTML = d.lineage.sub;
    document.getElementById("lineage-nav").innerHTML = d.lineage.filters
      .map(
        (f) =>
          `<button type="button" class="stage-pill${activeFilter === f.id ? " active" : ""}" data-stage="${f.id}">${f.label}</button>`
      )
      .join("");
    document.querySelectorAll(".stage-pill").forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.stage));
    });

    // Lineage chapters (text updates only — videos stay untouched!)
    const tagLabels = mode === "tech" ? ["Hypothesis", "Method", "Result"] : ["What we tried", "How we did it", "What happened"];
    d.lineage.chapters.forEach((ch, ci) => {
      document.getElementById(`ch-${ci}-badge`).textContent = ch.badge;
      document.getElementById(`ch-${ci}-title`).textContent = ch.title;
      document.getElementById(`ch-${ci}-meta`).textContent = ch.meta;
      document.getElementById(`ch-${ci}-lbl-test`).textContent = tagLabels[0];
      document.getElementById(`ch-${ci}-lbl-how`).textContent = tagLabels[1];
      document.getElementById(`ch-${ci}-lbl-res`).textContent = tagLabels[2];
      document.getElementById(`ch-${ci}-test`).innerHTML = ch.test;
      document.getElementById(`ch-${ci}-how`).innerHTML = ch.how;
      document.getElementById(`ch-${ci}-res`).innerHTML = ch.result;

      ch.blocks.forEach((blk, bi) => {
        if (blk.type === "wide") {
          document.getElementById(`ch-${ci}-b-${bi}-labels`).innerHTML = labelsHTML(blk.labels);
          document.getElementById(`ch-${ci}-b-${bi}-cap`).innerHTML = blk.cap;
        } else if (blk.type === "grid2" || blk.type === "grid3") {
          blk.items.forEach((it, ii) => {
            document.getElementById(`ch-${ci}-b-${bi}-i-${ii}-labels`).innerHTML = labelsHTML(it.labels);
            document.getElementById(`ch-${ci}-b-${bi}-i-${ii}-cap`).innerHTML = it.cap;
          });
        } else if (blk.type === "spot_img") {
          document.getElementById(`ch-${ci}-b-${bi}-labels`).innerHTML = labelsHTML(blk.labels, 2);
          document.getElementById(`ch-${ci}-b-${bi}-cap`).innerHTML = blk.cap;
          document.getElementById(`ch-${ci}-b-${bi}-img`).alt = blk.imgCap;
          document.getElementById(`ch-${ci}-b-${bi}-imgcap`).innerHTML = blk.imgCap;
        } else if (blk.type === "image") {
          document.getElementById(`ch-${ci}-b-${bi}-img`).alt = blk.imgCap;
          document.getElementById(`ch-${ci}-b-${bi}-imgcap`).innerHTML = blk.imgCap;
        } else if (blk.type === "grid2_img") {
          blk.items.forEach((it, ii) => {
            document.getElementById(`ch-${ci}-b-${bi}-i-${ii}-img`).alt = it.cap;
            document.getElementById(`ch-${ci}-b-${bi}-i-${ii}-cap`).innerHTML = it.cap;
          });
        } else if (blk.type === "details") {
          document.getElementById(`ch-${ci}-b-${bi}-sum`).textContent = blk.summary;
          blk.items.forEach((it, ii) => {
            document.getElementById(`ch-${ci}-b-${bi}-i-${ii}-t`).textContent = it.title;
            document.getElementById(`ch-${ci}-b-${bi}-i-${ii}-cap`).innerHTML = it.cap;
          });
        }
      });
    });

    // Epilogue
    document.getElementById("next-kicker").textContent = d.next.kicker;
    document.getElementById("next-title").textContent = d.next.title;
    document.getElementById("next-sub").innerHTML = d.next.sub;
    document.getElementById("next-labels").innerHTML = labelsHTML(d.next.labels, 2);
    document.getElementById("next-cap").innerHTML = d.next.cap;

    // Footer
    document.getElementById("foot-l").innerHTML = d.footer.left;
    document.getElementById("foot-r").innerHTML = d.footer.right;
  }

  // Smart lazy streaming, click-to-load, pause-offscreen, single active audio player
  function initVideoStreaming() {
    const shells = Array.from(document.querySelectorAll(".vid-shell"));

    function attachSource(video) {
      if (!video.getAttribute("src") && video.dataset.src) {
        video.src = video.dataset.src;
        video.preload = "metadata";
      }
    }

    function pauseOthers(currentVideo) {
      document.querySelectorAll("video").forEach((v) => {
        if (v !== currentVideo && !v.paused) v.pause();
      });
    }

    shells.forEach((shell) => {
      const video = shell.querySelector("video");
      if (!video) return;

      shell.addEventListener("click", (e) => {
        if (!shell.classList.contains("started")) {
          e.preventDefault();
          attachSource(video);
          shell.classList.add("started");
          video.play().catch(() => {});
        }
      });

      video.addEventListener("play", () => {
        attachSource(video);
        shell.classList.add("started");
        pauseOthers(video);
      });
    });

    if ("IntersectionObserver" in window) {
      // Only fetch lightweight MP4 metadata (moov atom) when within 350px
      const preloader = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const v = entry.target.querySelector("video");
              if (v) attachSource(v);
              preloader.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "350px 0px" }
      );

      // Pause automatically when scrolled out of view
      const visObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            const v = entry.target.querySelector("video");
            if (v && !v.paused) v.pause();
          }
        });
      });

      shells.forEach((s) => {
        preloader.observe(s);
        visObserver.observe(s);
      });
    }
  }

  function updateLoopUI() {
    const btn = document.getElementById("loop-btn");
    btn.setAttribute("aria-pressed", String(loopEnabled));
    btn.textContent = loopEnabled ? "Loop: On" : "Loop: Off";
    document.querySelectorAll("video").forEach((v) => {
      v.loop = loopEnabled;
    });
  }

  // Boot
  buildSkeleton();
  applyMode(mode, false);
  initVideoStreaming();
  updateLoopUI();

  document.getElementById("btn-tech").addEventListener("click", () => applyMode("tech", true));
  document.getElementById("btn-plain").addEventListener("click", () => applyMode("plain", true));

  document.getElementById("loop-btn").addEventListener("click", () => {
    loopEnabled = !loopEnabled;
    updateLoopUI();
    try {
      localStorage.setItem("remKatanaShowLoop", loopEnabled ? "1" : "0");
    } catch (e) {}
  });

  document.getElementById("theme-btn").addEventListener("click", () => {
    const root = document.documentElement;
    const isLight =
      root.getAttribute("data-theme") === "light" ||
      (!root.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: light)").matches);
    root.setAttribute("data-theme", isLight ? "dark" : "light");
  });
})();
