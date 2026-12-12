(function () {
  "use strict";

  const DATA = window.WORKFLOW_DATA;
  if (!DATA) {
    console.error("Không tìm thấy WORKFLOW_DATA từ data.js");
    return;
  }

  // ==========================================================================
  // SVG ICONS
  // ==========================================================================
  const ICONS = {
    store: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg>`,
    truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
    laptop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>`,
    scooter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="2.5"/><circle cx="5.5" cy="17.5" r="2.5"/><path d="M15 6h2l2 6h-6l-2-4H7"/><path d="M5.5 15H12l2-3"/><path d="M8 17.5h8"/></svg>`,
    building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
    warehouse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/><rect x="6" y="10" width="12" height="12"/></svg>`,
    "building-check": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/></svg>`,
    delivery: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
    video: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m10 9 5 3-5 3z"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>`
  };

  // ==========================================================================
  // STATE
  // ==========================================================================
  const state = {
    scale: 1,
    activeSystem: "ALL",
    currentNodeId: null,
    currentGroupId: "ALL",
    currentTaskId: null,
    currentMediaTab: "images",
    currentStepIndex: 0,
    isFullscreen: false,
    lightboxImages: [],
    lightboxIndex: 0
  };

  // DOM References
  const el = {
    title: document.getElementById("app-title"),
    subtitle: document.getElementById("app-subtitle"),
    statsText: document.getElementById("stats-text"),
    systemFilters: document.getElementById("system-filters"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    searchResults: document.getElementById("search-results"),
    viewport: document.getElementById("diagram-viewport"),
    stage: document.getElementById("diagram-stage"),
    canvas: document.getElementById("diagram-canvas"),
    zonesLayer: document.getElementById("zones-layer"),
    edgesLayer: document.getElementById("edges-layer"),
    nodesLayer: document.getElementById("nodes-layer"),
    zoomIn: document.getElementById("zoom-in"),
    zoomOut: document.getElementById("zoom-out"),
    zoomFit: document.getElementById("zoom-fit"),
    zoomValue: document.getElementById("zoom-value"),
    // Modal
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalShell: document.getElementById("modal-shell"),
    modalBreadcrumb: document.getElementById("modal-breadcrumb"),
    modalNodeIcon: document.getElementById("modal-node-icon"),
    modalTitle: document.getElementById("modal-title"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalClose: document.getElementById("modal-close"),
    modalFullscreen: document.getElementById("modal-fullscreen"),
    modalFullscreenLabel: document.getElementById("modal-fullscreen-label"),
    viewNodeTasks: document.getElementById("view-node-tasks"),
    nodeOverview: document.getElementById("node-overview"),
    groupTabs: document.getElementById("group-tabs"),
    taskListContainer: document.getElementById("task-list-container"),
    viewTaskDetail: document.getElementById("view-task-detail"),
    btnBackToTasks: document.getElementById("btn-back-to-tasks"),
    detailSummaryCard: document.getElementById("detail-summary-card"),
    detailStepsSection: document.getElementById("detail-steps-section"),
    detailStepsList: document.getElementById("detail-steps-list"),
    mediaTabs: document.getElementById("media-tabs"),
    tabBtnImages: document.getElementById("tab-btn-images"),
    tabBtnVideos: document.getElementById("tab-btn-videos"),
    sectionImages: document.getElementById("section-images"),
    sectionVideos: document.getElementById("section-videos"),
    imagesCountBadge: document.getElementById("images-count-badge"),
    videosCountBadge: document.getElementById("videos-count-badge"),
    imagesContent: document.getElementById("images-content"),
    videosContent: document.getElementById("videos-content"),
    // Lightbox
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next")
  };

  // ==========================================================================
  // HELPERS
  // ==========================================================================
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function renderSystemBadge(sysKey) {
    const info = DATA.systems[sysKey] || { label: sysKey, color: "#475569", bg: "#e2e8f0" };
    return `<span class="sys-badge" style="color:${info.color};background:${info.bg};">${escapeHtml(info.label)}</span>`;
  }

  function getNodeTasks(node) {
    const list = [];
    (node.groups || []).forEach((g) => {
      (g.tasks || []).forEach((t) => {
        list.push({ ...t, _groupId: g.id, _groupTitle: g.title });
      });
    });
    return list;
  }

  function getNodeById(id) {
    return DATA.nodes.find((n) => n.id === id) || null;
  }

  function computeGlobalStats() {
    let totalTasks = 0;
    let tasksWithMedia = 0;
    DATA.nodes.forEach((n) => {
      const tasks = getNodeTasks(n);
      totalTasks += tasks.length;
      tasks.forEach((t) => {
        if ((t.images && t.images.length > 0) || (t.videos && t.videos.length > 0)) {
          tasksWithMedia++;
        }
      });
    });
    return { totalNodes: DATA.nodes.length, totalTasks, tasksWithMedia };
  }

  /**
   * Tự động nhận diện YouTube / Google Drive / Video cục bộ
   */
  function parseVideoEmbed(url) {
    if (!url) return { type: "native", url: "" };
    const trimmed = url.trim();

    // YouTube watch / short / embed
    const ytMatch = trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    if (ytMatch) {
      return {
        type: "iframe",
        url: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`
      };
    }

    // Google Drive file link -> preview iframe
    const gdriveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (gdriveMatch) {
      return {
        type: "iframe",
        url: `https://drive.google.com/file/d/${gdriveMatch[1]}/preview`
      };
    }

    return { type: "native", url: trimmed };
  }

  // ==========================================================================
  // RENDER HEADER & FILTERS
  // ==========================================================================
  function initHeader() {
    el.title.textContent = DATA.meta.title;
    el.subtitle.textContent = DATA.meta.subtitle;

    const stats = computeGlobalStats();
    el.statsText.textContent = `${stats.totalNodes} node • ${stats.totalTasks} công việc (${stats.tasksWithMedia} có media)`;

    // Build System Filter Pills
    const keys = Object.keys(DATA.systems);
    let html = `<span class="toolbar-label">Lọc theo hệ thống:</span>`;
    html += `<button type="button" class="filter-pill active" data-sys="ALL">Tất cả</button>`;
    keys.forEach((k) => {
      html += `<button type="button" class="filter-pill" data-sys="${escapeHtml(k)}">${escapeHtml(DATA.systems[k].label)}</button>`;
    });
    el.systemFilters.innerHTML = html;

    el.systemFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.activeSystem = btn.dataset.sys;
      el.systemFilters.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      applySystemFilter();
    });
  }

  function applySystemFilter() {
    const sys = state.activeSystem;
    el.nodesLayer.querySelectorAll(".node-card").forEach((card) => {
      const node = getNodeById(card.dataset.nodeId);
      if (!node) return;
      if (sys === "ALL") {
        card.classList.remove("dimmed", "highlighted");
      } else {
        const matches = (node.systems || []).includes(sys);
        card.classList.toggle("dimmed", !matches);
        card.classList.toggle("highlighted", matches);
      }
    });
  }

  // ==========================================================================
  // RENDER DIAGRAM (ZONES, SVG EDGES, INTERACTIVE NODES)
  // ==========================================================================
  function renderDiagram() {
    const W = DATA.meta.canvasWidth || 1320;
    const H = DATA.meta.canvasHeight || 620;

    el.canvas.style.width = `${W}px`;
    el.canvas.style.height = `${H}px`;
    el.edgesLayer.setAttribute("viewBox", `0 0 ${W} ${H}`);
    el.edgesLayer.setAttribute("width", W);
    el.edgesLayer.setAttribute("height", H);

    // 1. Zones
    el.zonesLayer.innerHTML = (DATA.zones || [])
      .map(
        (z) => `
      <div class="phase-zone" style="left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px;background:${z.tint};border-color:${z.border};">
        <div class="phase-zone-label">${escapeHtml(z.label)}</div>
      </div>`
      )
      .join("");

    // 2. Edges (SVG)
    let svgHtml = `
      <defs>
        <marker id="arrow-main" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#334155"/>
        </marker>
        <marker id="arrow-branch" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#475569"/>
        </marker>
        <marker id="arrow-dashed" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#64748b"/>
        </marker>
      </defs>
    `;

    (DATA.edges || []).forEach((edge) => {
      const d = edge.path ? edge.path : `M ${edge.from.x} ${edge.from.y} L ${edge.to.x} ${edge.to.y}`;
      const marker =
        edge.type === "main"
          ? "url(#arrow-main)"
          : edge.type === "dashed"
          ? "url(#arrow-dashed)"
          : "url(#arrow-branch)";

      svgHtml += `<path class="edge-path ${edge.type}" d="${d}" marker-end="${marker}" />`;
      if (edge.animated) {
        svgHtml += `<path class="edge-flow-overlay" d="${d}" />`;
      }

      if (edge.label && edge.labelPos) {
        const approxW = edge.label.length * 6.4 + 14;
        svgHtml += `
          <g>
            <rect class="edge-label-bg" x="${edge.labelPos.x - approxW / 2}" y="${edge.labelPos.y - 10}" width="${approxW}" height="20" rx="6" />
            <text class="edge-label-text" x="${edge.labelPos.x}" y="${edge.labelPos.y + 0.5}">${escapeHtml(edge.label)}</text>
          </g>
        `;
      }
    });

    el.edgesLayer.innerHTML = svgHtml;

    // 3. Interactive Nodes
    el.nodesLayer.innerHTML = DATA.nodes
      .map((node) => {
        const tasks = getNodeTasks(node);
        const iconSvg = ICONS[node.icon] || ICONS.building;

        if (node.kind === "transport") {
          return `
            <button
              type="button"
              class="node-card kind-transport"
              data-node-id="${escapeHtml(node.id)}"
              style="left:${node.pos.x}px;top:${node.pos.y}px;width:${node.pos.w}px;height:${node.pos.h}px;--node-accent:${node.accent};"
              title="Bấm để xem ${tasks.length} tác nghiệp của ${escapeHtml(node.title)}"
            >
              <span class="transport-icon">${iconSvg}</span>
              <span class="transport-info">
                <span class="transport-title">${escapeHtml(node.title)}</span>
                <span class="transport-meta">TMS • ${tasks.length} việc</span>
              </span>
            </button>
          `;
        }

        const badgesHtml = (node.systems || []).map(renderSystemBadge).join("");
        return `
          <button
            type="button"
            class="node-card kind-${escapeHtml(node.kind)}"
            data-node-id="${escapeHtml(node.id)}"
            style="left:${node.pos.x}px;top:${node.pos.y}px;width:${node.pos.w}px;height:${node.pos.h}px;--node-accent:${node.accent};"
            title="Bấm để mở danh sách công việc tại ${escapeHtml(node.title)}"
          >
            <div>
              <div class="node-top">
                <div>
                  <div class="node-step-tag">${escapeHtml(node.stepLabel)}</div>
                  <div class="node-title">${escapeHtml(node.title)}</div>
                </div>
                <div class="node-icon-box">${iconSvg}</div>
              </div>
              <div class="node-subtitle">${escapeHtml(node.subtitle)}</div>
            </div>
            <div class="node-bottom">
              <div class="node-systems">${badgesHtml}</div>
              <div class="node-task-count">${ICONS.list} ${tasks.length} việc</div>
            </div>
          </button>
        `;
      })
      .join("");

    // Bind Node Click
    el.nodesLayer.addEventListener("click", (e) => {
      const card = e.target.closest(".node-card");
      if (!card) return;
      openNodeModal(card.dataset.nodeId);
    });
  }

  // ==========================================================================
  // ZOOM & AUTO-FIT
  // ==========================================================================
  function applyScale(newScale) {
    const W = DATA.meta.canvasWidth || 1320;
    const H = DATA.meta.canvasHeight || 620;
    state.scale = Math.max(0.45, Math.min(1.4, Math.round(newScale * 100) / 100));

    el.canvas.style.transform = `scale(${state.scale})`;
    el.stage.style.width = `${Math.round(W * state.scale) + 24}px`;
    el.stage.style.height = `${Math.round(H * state.scale) + 24}px`;
    el.zoomValue.textContent = `${Math.round(state.scale * 100)}%`;
  }

  function fitDiagramToViewport() {
    const W = DATA.meta.canvasWidth || 1320;
    const H = DATA.meta.canvasHeight || 620;
    const availW = Math.max(320, el.viewport.clientWidth - 72);
    const availH = Math.max(320, el.viewport.clientHeight - 96);
    const scaleX = availW / W;
    const scaleY = availH / H;
    const best = Math.min(1.05, scaleX, scaleY);
    applyScale(best);
  }

  function initZoomControls() {
    el.zoomIn.addEventListener("click", () => applyScale(state.scale + 0.1));
    el.zoomOut.addEventListener("click", () => applyScale(state.scale - 0.1));
    el.zoomFit.addEventListener("click", fitDiagramToViewport);
    window.addEventListener("resize", fitDiagramToViewport);
    fitDiagramToViewport();
  }

  // ==========================================================================
  // SEARCH
  // ==========================================================================
  function initSearch() {
    const allItems = [];
    DATA.nodes.forEach((node) => {
      getNodeTasks(node).forEach((task) => {
        allItems.push({
          nodeId: node.id,
          nodeTitle: node.title,
          groupTitle: task._groupTitle,
          taskId: task.id,
          taskTitle: task.title,
          system: task.system,
          haystack: normalizeText(
            `${node.title} ${node.subtitle} ${task._groupTitle} ${task.title} ${task.summary || ""} ${task.system} ${task.id}`
          )
        });
      });
    });

    function runSearch() {
      const q = el.searchInput.value.trim();
      el.searchClear.classList.toggle("hidden", !q);

      if (!q) {
        el.searchResults.classList.add("hidden");
        return;
      }

      const norm = normalizeText(q);
      const matches = allItems.filter((item) => item.haystack.includes(norm)).slice(0, 12);

      if (matches.length === 0) {
        el.searchResults.innerHTML = `<div class="search-empty">Không tìm thấy tác nghiệp phù hợp với “${escapeHtml(q)}”.</div>`;
      } else {
        el.searchResults.innerHTML = matches
          .map(
            (m) => `
          <button type="button" class="search-item" data-node-id="${escapeHtml(m.nodeId)}" data-task-id="${escapeHtml(m.taskId)}">
            <span class="search-item-title">${escapeHtml(m.taskTitle)}</span>
            <span class="search-item-meta">
              <span>${escapeHtml(m.nodeTitle)}</span>
              <span>•</span>
              <span>${escapeHtml(m.groupTitle)}</span>
              ${renderSystemBadge(m.system)}
            </span>
          </button>`
          )
          .join("");
      }
      el.searchResults.classList.remove("hidden");
    }

    el.searchInput.addEventListener("input", runSearch);
    el.searchInput.addEventListener("focus", () => {
      if (el.searchInput.value.trim()) runSearch();
    });

    el.searchClear.addEventListener("click", () => {
      el.searchInput.value = "";
      el.searchClear.classList.add("hidden");
      el.searchResults.classList.add("hidden");
      el.searchInput.focus();
    });

    el.searchResults.addEventListener("click", (e) => {
      const item = e.target.closest(".search-item");
      if (!item) return;
      el.searchResults.classList.add("hidden");
      openTaskDetail(item.dataset.nodeId, item.dataset.taskId);
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrapper")) {
        el.searchResults.classList.add("hidden");
      }
    });
  }

  // ==========================================================================
  // MODAL — LEVEL 1: NODE TASK LIST
  // ==========================================================================
  function openNodeModal(nodeId, groupId = "ALL") {
    const node = getNodeById(nodeId);
    if (!node) return;

    stopAnyPlayingVideos();
    state.currentNodeId = node.id;
    state.currentGroupId = groupId;
    state.currentTaskId = null;

    // Header
    el.modalBreadcrumb.innerHTML = `
      <button type="button" class="crumb-btn" id="crumb-close-modal">Sơ đồ quy trình</button>
      <span>/</span>
      <span><strong>${escapeHtml(node.title)}</strong></span>
    `;
    el.modalNodeIcon.style.background = node.accent || "#2563eb";
    el.modalNodeIcon.innerHTML = ICONS[node.icon] || ICONS.building;
    el.modalTitle.textContent = node.title;
    el.modalSubtitle.textContent = node.subtitle;

    // Overview
    const allTasks = getNodeTasks(node);
    el.nodeOverview.innerHTML = `
      <div class="node-overview-desc">${escapeHtml(node.description || "")}</div>
      <div class="node-overview-badges">
        ${(node.systems || []).map(renderSystemBadge).join("")}
      </div>
    `;

    // Group Tabs (only show when node has >1 group)
    if (node.groups.length > 1) {
      el.groupTabs.classList.remove("hidden");
      let tabsHtml = `<button type="button" class="group-tab ${groupId === "ALL" ? "active" : ""}" data-group-id="ALL">Tất cả (${allTasks.length})</button>`;
      node.groups.forEach((g) => {
        tabsHtml += `<button type="button" class="group-tab ${groupId === g.id ? "active" : ""}" data-group-id="${escapeHtml(g.id)}">${escapeHtml(g.title)} (${g.tasks.length})</button>`;
      });
      el.groupTabs.innerHTML = tabsHtml;
    } else {
      el.groupTabs.classList.add("hidden");
      el.groupTabs.innerHTML = "";
    }

    renderNodeTaskGroups(node, groupId);

    // Toggle Views
    setModalFullscreen(false);
    el.btnBackToTasks.classList.add("hidden");
    el.modalFullscreen.classList.add("hidden");
    el.mediaTabs.classList.add("hidden");
    el.modalShell.classList.remove("is-detail-view");
    el.viewNodeTasks.classList.remove("hidden");
    el.viewTaskDetail.classList.add("hidden");
    el.viewNodeTasks.scrollTop = 0;

    // Show Modal
    el.modalBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function renderNodeTaskGroups(node, activeGroupId) {
    const groupsToShow =
      activeGroupId === "ALL"
        ? node.groups
        : node.groups.filter((g) => g.id === activeGroupId);

    let globalIdx = 0;
    el.taskListContainer.innerHTML = groupsToShow
      .map((group) => {
        const sysBadges = (group.systems || []).map(renderSystemBadge).join("");
        const cardsHtml = group.tasks
          .map((task) => {
            globalIdx++;
            const imgCount = (task.images || []).length;
            const vidCount = (task.videos || []).length;
            return `
              <button type="button" class="task-card" data-task-id="${escapeHtml(task.id)}">
                <div class="task-card-left">
                  <span class="task-index">${globalIdx}</span>
                  <div>
                    <div class="task-card-title">${escapeHtml(task.title)}</div>
                    ${task.summary ? `<div class="task-card-summary">${escapeHtml(task.summary)}</div>` : ""}
                  </div>
                </div>
                <div class="task-card-right">
                  ${renderSystemBadge(task.system)}
                  <span class="media-pill ${imgCount > 0 ? "has-media" : ""}" title="${imgCount > 0 ? `${imgCount} hình ảnh` : "Chưa có hình ảnh"}">
                    ${ICONS.image} ${imgCount}
                  </span>
                  <span class="media-pill ${vidCount > 0 ? "has-media" : ""}" title="${vidCount > 0 ? `${vidCount} video` : "Chưa có video"}">
                    ${ICONS.video} ${vidCount}
                  </span>
                  <span class="task-arrow">${ICONS.chevronRight}</span>
                </div>
              </button>
            `;
          })
          .join("");

        return `
          <div class="task-group-block">
            <div class="task-group-header">
              <div class="task-group-title">${escapeHtml(group.title)}</div>
              <div class="node-systems">${sysBadges}</div>
            </div>
            <div class="task-cards">${cardsHtml}</div>
          </div>
        `;
      })
      .join("");
  }

  // ==========================================================================
  // MODAL — LEVEL 2: TASK DETAIL GUIDE (IMAGES & VIDEOS)
  // ==========================================================================
  function openTaskDetail(nodeId, taskId) {
    const node = getNodeById(nodeId);
    if (!node) return;
    const allTasks = getNodeTasks(node);
    const taskIdx = allTasks.findIndex((t) => t.id === taskId);
    if (taskIdx === -1) return;
    const task = allTasks[taskIdx];

    stopAnyPlayingVideos();
    state.currentNodeId = node.id;
    state.currentTaskId = task.id;
    state.currentMediaTab = "images";

    // Header
    el.modalBreadcrumb.innerHTML = `
      <button type="button" class="crumb-btn" id="crumb-close-modal">Sơ đồ quy trình</button>
      <span>/</span>
      <button type="button" class="crumb-btn" id="crumb-back-node">${escapeHtml(node.title)}</button>
      <span>/</span>
      <span><strong>Hướng dẫn công việc</strong></span>
    `;
    el.modalNodeIcon.style.background = node.accent || "#2563eb";
    el.modalNodeIcon.innerHTML = ICONS[node.icon] || ICONS.building;
    el.modalTitle.textContent = task.title;
    el.modalSubtitle.textContent = `${node.title}  •  ${task._groupTitle}`;

    // Summary Card
    el.detailSummaryCard.innerHTML = `
      <div class="detail-summary-top">
        ${renderSystemBadge(task.system)}
        <span style="font-size:12px;color:#64748b;font-weight:600;">Nhóm: ${escapeHtml(task._groupTitle)}</span>
      </div>
      <div class="detail-summary-text">${escapeHtml(task.summary || "Thực hiện tác nghiệp theo hướng dẫn hình ảnh và video bên dưới.")}</div>
      ${task.note ? `<div class="detail-note-box"><strong>Lưu ý:</strong> ${escapeHtml(task.note)}</div>` : ""}
    `;

    // Optional Text Steps
    if (task.steps && task.steps.length > 0) {
      el.detailStepsSection.classList.remove("hidden");
      el.detailStepsList.innerHTML = task.steps
        .map((step) => `<li>${escapeHtml(step)}</li>`)
        .join("");
    } else {
      el.detailStepsSection.classList.add("hidden");
      el.detailStepsList.innerHTML = "";
    }

    // Images (Horizontal Step-by-Step Carousel OR Plain Gallery)
    const images = task.images || [];
    state.currentStepIndex = 0;
    el.imagesCountBadge.textContent = images.length;
    if (images.length > 0) {
      const hasAnnotatedSteps = images.some(
        (img) => (img.annotations && img.annotations.length > 0) || img.title
      );

      if (hasAnnotatedSteps) {
        renderHorizontalStepGuide(task);
      } else {
        el.imagesContent.innerHTML = `
          <div class="image-gallery">
            ${images
              .map(
                (img, idx) => `
              <figure class="image-card" data-img-index="${idx}" title="Bấm để phóng to ảnh">
                <div class="image-thumb-wrap">
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption || task.title)}" loading="lazy" />
                </div>
                ${img.caption ? `<figcaption class="image-caption">${escapeHtml(img.caption)}</figcaption>` : ""}
              </figure>
            `
              )
              .join("")}
          </div>
        `;
      }
    } else {
      el.imagesContent.innerHTML = `
        <div class="media-placeholder">
          <div class="placeholder-icon">${ICONS.image}</div>
          <div class="placeholder-title">Chưa có hình ảnh hướng dẫn</div>
          <div class="placeholder-hint">
            Để bổ sung sau: chép ảnh vào thư mục <code>media/images/</code> rồi mở file <code>data.js</code>,
            tìm mã <code>${escapeHtml(task.id)}</code> và thêm đường dẫn vào mảng <code>images: [...]</code>.
          </div>
        </div>
      `;
    }

    // Videos (Separate Tab)
    const videos = task.videos || [];
    el.videosCountBadge.textContent = videos.length;
    if (videos.length > 0) {
      el.videosContent.innerHTML = `
        <div class="video-grid">
          ${videos
            .map((vid) => {
              const parsed = parseVideoEmbed(vid.src);
              const playerHtml =
                parsed.type === "iframe"
                  ? `<iframe src="${escapeHtml(parsed.url)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
                  : `<video controls preload="metadata" ${vid.poster ? `poster="${escapeHtml(vid.poster)}"` : ""}>
                       <source src="${escapeHtml(parsed.url)}" type="video/mp4" />
                       Trình duyệt của bạn không hỗ trợ phát video trực tiếp.
                     </video>`;
              return `
                <div class="video-card">
                  <div class="video-player-wrap">${playerHtml}</div>
                  ${vid.title ? `<div class="video-card-title">${escapeHtml(vid.title)}</div>` : ""}
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    } else {
      el.videosContent.innerHTML = `
        <div class="media-placeholder">
          <div class="placeholder-icon">${ICONS.video}</div>
          <div class="placeholder-title">Chưa có video hướng dẫn</div>
          <div class="placeholder-hint">
            Để bổ sung sau: chép file <code>.mp4</code> vào thư mục <code>media/videos/</code> (hoặc dùng link YouTube / Google Drive),
            sau đó mở <code>data.js</code>, tìm mã <code>${escapeHtml(task.id)}</code> và thêm vào mảng <code>videos: [...]</code>.
          </div>
        </div>
      `;
    }

    // Default to Images tab (Video in separate tab)
    updateMediaTabUI("images");

    // Toggle Views
    el.btnBackToTasks.classList.remove("hidden");
    el.modalFullscreen.classList.remove("hidden");
    el.mediaTabs.classList.remove("hidden");
    el.modalShell.classList.add("is-detail-view");
    el.viewNodeTasks.classList.add("hidden");
    el.viewTaskDetail.classList.remove("hidden");
    el.viewTaskDetail.scrollTop = 0;

    // Show Modal
    el.modalBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function getCurrentTask() {
    if (!state.currentNodeId || !state.currentTaskId) return null;
    const node = getNodeById(state.currentNodeId);
    if (!node) return null;
    return getNodeTasks(node).find((t) => t.id === state.currentTaskId) || null;
  }

  function renderHorizontalStepGuide(task) {
    const images = task.images || [];
    if (images.length === 0) return;

    const total = images.length;
    const idx = Math.max(0, Math.min(state.currentStepIndex, total - 1));
    state.currentStepIndex = idx;
    const img = images[idx];
    const anns = img.annotations || [];

    const compactPills = total > 8;
    const pillsHtml = images
      .map((item, i) => {
        const label = compactPills ? `${i + 1}` : `Bước ${i + 1}`;
        const tip = item.title || item.caption || `Bước ${i + 1}`;
        return `<button type="button" class="step-pill ${i === idx ? "active" : ""}" data-step-idx="${i}" title="Bước ${i + 1}: ${escapeHtml(tip)}">${label}</button>`;
      })
      .join("");

    const annsHtml =
      anns.length > 0
        ? `<div class="guide-annotations">
            ${anns
              .map(
                (a) => `
              <div class="annotation-item">
                <span class="annotation-num">${escapeHtml(a.num)}</span>
                <div class="annotation-text">${escapeHtml(a.text)}</div>
              </div>`
              )
              .join("")}
          </div>`
        : img.caption
        ? `<div class="guide-annotations"><div class="annotation-text">${escapeHtml(img.caption)}</div></div>`
        : "";

    el.imagesContent.innerHTML = `
      <div class="step-carousel">
        ${
          total > 1
            ? `<div class="step-nav-bar" aria-label="Chuyển bước hướng dẫn">
                <button type="button" class="step-arrow-btn" data-step-dir="-1" ${idx === 0 ? "disabled" : ""}>‹ Bước trước</button>
                <div class="step-pills-track" role="tablist">${pillsHtml}</div>
                <button type="button" class="step-arrow-btn" data-step-dir="1" ${idx === total - 1 ? "disabled" : ""}>Bước tiếp ›</button>
              </div>`
            : ""
        }
        <article class="guide-step-card">
          <div class="guide-step-header">
            <div class="guide-step-title">
              <span class="guide-step-badge">Bước ${idx + 1} / ${total}</span>
              <span>${escapeHtml(img.title || img.caption || `Hình minh họa ${idx + 1}`)}</span>
            </div>
            <span class="guide-zoom-hint">Bấm vào ảnh để phóng to</span>
          </div>
          ${annsHtml}
          <div class="guide-image-wrap" data-img-index="${idx}" title="Bấm để phóng to ảnh">
            <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.title || img.caption || task.title)}" />
          </div>
        </article>
      </div>
    `;

    // Keep active step pill centered in horizontal strip
    const activePill = el.imagesContent.querySelector(".step-pill.active");
    if (activePill && activePill.scrollIntoView) {
      activePill.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }

  function goToGuideStep(newIndex) {
    const task = getCurrentTask();
    if (!task || !task.images || task.images.length === 0) return;
    const clamped = Math.max(0, Math.min(newIndex, task.images.length - 1));
    if (clamped === state.currentStepIndex) return;
    state.currentStepIndex = clamped;
    renderHorizontalStepGuide(task);
  }

  function updateMediaTabUI(tab) {
    if (tab !== "videos") {
      stopAnyPlayingVideos();
    }
    state.currentMediaTab = tab;
    el.mediaTabs.querySelectorAll(".media-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.mediaTab === tab);
    });
    el.sectionImages.classList.toggle("hidden", tab !== "images");
    el.sectionVideos.classList.toggle("hidden", tab !== "videos");
  }

  function stopAnyPlayingVideos() {
    el.videosContent.querySelectorAll("video").forEach((v) => {
      try { v.pause(); } catch (_) {}
    });
    el.videosContent.querySelectorAll("iframe").forEach((ifr) => {
      ifr.src = ifr.src;
    });
  }

  function setModalFullscreen(flag) {
    state.isFullscreen = Boolean(flag);
    el.modalBackdrop.classList.toggle("is-fullscreen", state.isFullscreen);
    el.modalShell.classList.toggle("is-fullscreen", state.isFullscreen);
    if (el.modalFullscreenLabel) {
      el.modalFullscreenLabel.textContent = state.isFullscreen ? "Thu gọn" : "Toàn màn hình";
    }
    if (el.modalFullscreen) {
      el.modalFullscreen.title = state.isFullscreen ? "Thu gọn (Phím F)" : "Toàn màn hình (Phím F)";
    }
  }

  function closeModal() {
    stopAnyPlayingVideos();
    setModalFullscreen(false);
    el.modalBackdrop.classList.add("hidden");
    document.body.style.overflow = "";
    state.currentNodeId = null;
    state.currentTaskId = null;
  }

  // ==========================================================================
  // IMAGE LIGHTBOX
  // ==========================================================================
  function openLightbox(images, index) {
    state.lightboxImages = images;
    state.lightboxIndex = index;
    renderLightbox();
    el.lightbox.classList.remove("hidden");
  }

  function renderLightbox() {
    const img = state.lightboxImages[state.lightboxIndex];
    if (!img) return;
    el.lightboxImg.src = img.src;
    el.lightboxImg.alt = img.title || img.caption || "";

    const prefix = `Bước ${state.lightboxIndex + 1}/${state.lightboxImages.length}`;
    if (img.annotations && img.annotations.length > 0) {
      const titleLine = img.title ? `<div class="lightbox-caption-title">${prefix} — ${escapeHtml(img.title)}</div>` : "";
      const rows = img.annotations
        .map(
          (a) => `
          <div class="lightbox-ann-row">
            <span class="lightbox-ann-num">${escapeHtml(a.num)}</span>
            <span>${escapeHtml(a.text)}</span>
          </div>`
        )
        .join("");
      el.lightboxCaption.innerHTML = `${titleLine}<div class="lightbox-annotations">${rows}</div>`;
    } else {
      const text = img.title || img.caption || "";
      el.lightboxCaption.textContent = text ? `${prefix} — ${text}` : prefix;
    }

    const showNav = state.lightboxImages.length > 1;
    el.lightboxPrev.classList.toggle("hidden", !showNav);
    el.lightboxNext.classList.toggle("hidden", !showNav);
  }

  function closeLightbox() {
    el.lightbox.classList.add("hidden");
  }

  // ==========================================================================
  // GLOBAL EVENT BINDINGS
  // ==========================================================================
  function bindEvents() {
    // Modal Close & Fullscreen Toggle
    el.modalClose.addEventListener("click", closeModal);
    el.modalFullscreen.addEventListener("click", () => {
      setModalFullscreen(!state.isFullscreen);
    });
    el.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === el.modalBackdrop) closeModal();
    });

    // Breadcrumb clicks
    el.modalBreadcrumb.addEventListener("click", (e) => {
      if (e.target.id === "crumb-close-modal") {
        closeModal();
      } else if (e.target.id === "crumb-back-node" && state.currentNodeId) {
        openNodeModal(state.currentNodeId, state.currentGroupId);
      }
    });

    // Group tabs in Level 1
    el.groupTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".group-tab");
      if (!btn || !state.currentNodeId) return;
      state.currentGroupId = btn.dataset.groupId;
      el.groupTabs.querySelectorAll(".group-tab").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      const node = getNodeById(state.currentNodeId);
      if (node) renderNodeTaskGroups(node, state.currentGroupId);
    });

    // Clicking a Task Card -> Open Level 2
    el.taskListContainer.addEventListener("click", (e) => {
      const card = e.target.closest(".task-card");
      if (!card || !state.currentNodeId) return;
      openTaskDetail(state.currentNodeId, card.dataset.taskId);
    });

    // Back from Level 2 to Level 1
    el.btnBackToTasks.addEventListener("click", () => {
      if (state.currentNodeId) {
        openNodeModal(state.currentNodeId, state.currentGroupId);
      }
    });

    // Media Tabs in Level 2
    el.mediaTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".media-tab");
      if (!btn) return;
      updateMediaTabUI(btn.dataset.mediaTab);
    });

    // Horizontal step navigation + Image Click -> Open Lightbox
    el.imagesContent.addEventListener("click", (e) => {
      const pill = e.target.closest(".step-pill");
      if (pill) {
        goToGuideStep(Number(pill.dataset.stepIdx) || 0);
        return;
      }

      const arrow = e.target.closest(".step-arrow-btn");
      if (arrow) {
        goToGuideStep(state.currentStepIndex + (Number(arrow.dataset.stepDir) || 0));
        return;
      }

      const fig = e.target.closest(".guide-image-wrap, .image-card");
      if (!fig) return;
      const task = getCurrentTask();
      if (task && task.images && task.images.length > 0) {
        openLightbox(task.images, Number(fig.dataset.imgIndex) || 0);
      }
    });

    // Lightbox controls
    el.lightboxClose.addEventListener("click", closeLightbox);
    el.lightbox.addEventListener("click", (e) => {
      if (e.target === el.lightbox) closeLightbox();
    });
    el.lightboxPrev.addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxImages.length) % state.lightboxImages.length;
      renderLightbox();
    });
    el.lightboxNext.addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxImages.length;
      renderLightbox();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.lightbox.classList.contains("hidden")) {
          closeLightbox();
        } else if (!el.modalBackdrop.classList.contains("hidden")) {
          closeModal();
        }
      } else if (!el.lightbox.classList.contains("hidden")) {
        if (e.key === "ArrowLeft") el.lightboxPrev.click();
        if (e.key === "ArrowRight") el.lightboxNext.click();
      } else if (
        !el.modalBackdrop.classList.contains("hidden") &&
        !el.viewTaskDetail.classList.contains("hidden") &&
        document.activeElement.tagName !== "INPUT"
      ) {
        if (e.key === "f" || e.key === "F") {
          setModalFullscreen(!state.isFullscreen);
        } else if (state.currentMediaTab === "images") {
          if (e.key === "ArrowLeft") goToGuideStep(state.currentStepIndex - 1);
          if (e.key === "ArrowRight") goToGuideStep(state.currentStepIndex + 1);
        }
      }
    });
  }

  // ==========================================================================
  // BOOTSTRAP
  // ==========================================================================
  initHeader();
  renderDiagram();
  initZoomControls();
  initSearch();
  bindEvents();
})();
