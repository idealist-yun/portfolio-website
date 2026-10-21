const form = document.querySelector("#portfolio-form");
const pathInput = document.querySelector("#portfolio-path");
const viewTabs = document.querySelector("#view-tabs");
const viewPanels = [...document.querySelectorAll("[data-view-panel]")];
const globalUpdated = document.querySelector("#global-updated");
const holdingsList = document.querySelector("#holdings-list");
const candidatesList = document.querySelector("#candidates-list");
const researchSecurityList = document.querySelector("#research-security-list");
const floorQueue = document.querySelector("#floor-queue");
const queueCount = document.querySelector("#queue-count");
const queueToggle = document.querySelector("#queue-toggle");
const replayFloor = document.querySelector("#replay-floor");
const agentFloor = document.querySelector("#agent-floor");
const floorTitle = document.querySelector("#floor-title");
const floorMarket = document.querySelector("#floor-market");
const floorSecurity = document.querySelector("#floor-security");
const floorSignal = document.querySelector("#floor-signal");
const floorSource = document.querySelector("#floor-source");
const floorMarketState = document.querySelector("#floor-market-state");
const floorProgress = document.querySelector("#floor-progress");
const floorFeed = document.querySelector("#floor-feed");
const inspectorKicker = document.querySelector("#inspector-kicker");
const inspectorTitle = document.querySelector("#inspector-title");
const inspectorSummary = document.querySelector("#inspector-summary");
const inspectorMetrics = document.querySelector("#inspector-metrics");
const inspectorList = document.querySelector("#inspector-list");
const metricCount = document.querySelector("#metric-count");
const metricReview = document.querySelector("#metric-review");
const metricBuy = document.querySelector("#metric-buy");
const metricLoaded = document.querySelector("#metric-loaded");
const filterTabs = document.querySelector("#filter-tabs");
const detailTabs = document.querySelector("#detail-tabs");
const selectedTitle = document.querySelector("#selected-title");
const selectedAction = document.querySelector("#selected-action");
const researchChartTitle = document.querySelector("#research-chart-title");
const workflow = document.querySelector("#workflow");
const bullList = document.querySelector("#bull-list");
const bearList = document.querySelector("#bear-list");
const briefOutput = document.querySelector("#brief-output");
const tasksOutput = document.querySelector("#tasks-output");
const detailOutput = document.querySelector("#detail-output");

const simulationStages = [
  { label: "DATA", roles: ["terminal"] },
  { label: "ANALYST", roles: ["chart", "ledger", "pulse"] },
  { label: "DEBATE", roles: ["bull", "bear"] },
  { label: "TRADER", roles: ["trade"] },
  { label: "RISK", roles: ["shield"] },
  { label: "CHIEF", roles: ["manager"] },
];

const actionLabels = { BUY: "추가매수/진입 검토", HOLD: "관망", SELL: "비중축소 검토" };
const stageLabels = {
  "Analyst Team": "애널리스트",
  "Bull/Bear Debate": "강세·약세 토론",
  Trader: "트레이더",
  "Risk Manager": "리스크",
  "Fund Manager": "최종 승인",
  "Market Data": "시장 데이터",
};
const statusLabels = { complete: "완료", approved: "통과", blocked: "검토 필요", final: "최종", running: "진행 중" };

let results = [];
let selectedKey = null;
let loadedAt = null;
let activeFilter = "all";
let activeDetailView = "brief";
let simulationTimer = null;
let simulationPhase = -1;
let queueRunning = false;
let completedKeys = new Set();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  await loadPortfolio();
});

viewTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-view]");
  if (button) setView(button.dataset.view);
});

filterTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  renderFilterTabs();
  renderPositionLists();
});

detailTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-view]");
  if (!button) return;
  activeDetailView = button.dataset.view;
  renderDetailTabs();
});

floorQueue.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-key]");
  if (!button) return;
  stopQueue();
  const item = itemForKey(button.dataset.key);
  if (item) selectSecurity(item, { replay: true });
});

[holdingsList, candidatesList].forEach((list) => {
  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-key]");
    if (!button) return;
    const item = itemForKey(button.dataset.key);
    if (item) {
      selectSecurity(item, { replay: false });
      setView("research");
    }
  });
});

researchSecurityList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-key]");
  if (!button) return;
  const item = itemForKey(button.dataset.key);
  if (item) selectSecurity(item, { replay: false });
});

agentFloor.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-agent-index]");
  const item = selectedItem();
  if (!button || !item) return;
  showAgentInspector(item, Number(button.dataset.agentIndex));
});

replayFloor.addEventListener("click", () => {
  const item = selectedItem();
  if (!item) return;
  stopQueue();
  startSimulation(item);
});

queueToggle.addEventListener("click", () => {
  if (queueRunning) {
    stopQueue();
    return;
  }
  startQueue();
});

window.addEventListener("resize", debounce(drawSelectedCharts, 120));
window.addEventListener("load", loadPortfolio);

async function loadPortfolio() {
  setLoading(true);
  renderLoadingState();
  const path = encodeURIComponent(pathInput.value.trim() || "portfolio.json");
  try {
    const response = await fetch("portfolio-data.json", { cache: "no-store" });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "포트폴리오 분석에 실패했습니다");
    results = payload.results || [];
    loadedAt = payload.generatedAt || new Date().toISOString();
    selectedKey = results[0] ? keyFor(results[0]) : null;
    completedKeys = new Set();
    renderAll();
    if (results[0]) selectSecurity(results[0], { replay: true });
  } catch (error) {
    renderError(error);
  } finally {
    setLoading(false);
  }
}

function renderAll() {
  metricCount.textContent = String(results.length);
  metricReview.textContent = String(results.filter(isReviewFirst).length);
  metricBuy.textContent = String(results.filter(isAddCandidate).length);
  const stamp = new Date(loadedAt);
  const stampText = Number.isNaN(stamp.getTime()) ? "방금" : stamp.toLocaleString("ko-KR", { dateStyle: "short", timeStyle: "short" });
  metricLoaded.textContent = stampText;
  globalUpdated.textContent = `업데이트 ${stampText}`;
  queueCount.textContent = `${results.length} 종목`;
  renderFilterTabs();
  renderPositionLists();
  renderResearchSecurityList();
  renderFloorQueue();
}

function setView(view) {
  viewTabs.querySelectorAll("button[data-view]").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  viewPanels.forEach((panel) => {
    const active = panel.dataset.viewPanel === view;
    panel.hidden = !active;
    panel.classList.toggle("active", active);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (view === "research") requestAnimationFrame(drawSelectedCharts);
}

function selectSecurity(item, { replay = false } = {}) {
  selectedKey = keyFor(item);
  renderPositionLists();
  renderResearchSecurityList();
  renderFloorQueue();
  renderFloor(item);
  renderResearch(item);
  showSecurityInspector(item);
  if (replay) startSimulation(item);
  else renderSimulationPhase(5);
}

function renderFloor(item) {
  const market = marketSession(item);
  floorTitle.textContent = `${item.name || item.ticker} Agent Floor`;
  floorMarket.textContent = `${item.market} · ${item.ticker}`;
  floorSecurity.textContent = item.name || item.ticker;
  floorSignal.textContent = item.nextAction || actionLabel(item.action);
  floorSource.textContent = item.dataSource || "시장 데이터";
  floorMarketState.textContent = market.label;
  floorMarketState.classList.toggle("closed", !market.open);
  floorFeed.innerHTML = listMarkup(floorFeedLines(item));
  floorProgress.innerHTML = simulationStages.map((stage, index) => `<span class="progress-step" data-phase="${index}">${stage.label}</span>`).join("");
  agentFloor.innerHTML = floorSceneMarkup(item, market);
  requestAnimationFrame(() => drawPriceChart(document.querySelector("#floor-price-chart"), item, { pixel: true }));
}

function renderResearch(item) {
  selectedTitle.textContent = `${item.name || item.ticker} · ${item.ticker}`;
  selectedAction.textContent = item.nextAction || actionLabel(item.action);
  selectedAction.className = `action-pill ${item.action}`;
  researchChartTitle.textContent = `${item.name || item.ticker} · ${number(item.latestClose)}`;
  workflow.innerHTML = (item.workflow || []).map((stage) => stageMarkup(stage.stage, stage.status, stage.detail)).join("");
  bullList.innerHTML = listMarkup(item.bullPoints);
  bearList.innerHTML = listMarkup(item.bearPoints);
  briefOutput.innerHTML = briefMarkup(item);
  tasksOutput.innerHTML = tasksMarkup(item);
  detailOutput.classList.remove("error");
  detailOutput.textContent = item.markdown || "리포트가 없습니다.";
  renderDetailTabs();
  requestAnimationFrame(() => drawPriceChart(document.querySelector("#research-chart"), item));
}

function renderPositionLists() {
  const visible = results.filter(matchesFilter);
  const holdings = visible.filter((item) => item.bucket === "holding");
  const candidates = visible.filter((item) => item.bucket === "candidate");
  holdingsList.innerHTML = holdings.length ? holdings.map(positionRowMarkup).join("") : `<div class="empty-row">조건에 맞는 보유 종목이 없습니다.</div>`;
  candidatesList.innerHTML = candidates.length ? candidates.map(positionRowMarkup).join("") : `<div class="empty-row">등록된 관심 종목이 없습니다.</div>`;
}

function positionRowMarkup(item) {
  const pnl = item.pnlPct === null || item.pnlPct === undefined ? null : item.pnlPct;
  const drop = item.snapshot?.dropFromPeriodHigh;
  return `
    <button class="position-row${keyFor(item) === selectedKey ? " active" : ""}" data-key="${keyFor(item)}">
      <span><strong>${escapeHtml(item.name || item.ticker)}</strong><small>${escapeHtml(item.ticker)} · ${escapeHtml(item.market)} · ${number(item.shares)}주</small></span>
      <span><strong>${number(item.latestClose)}</strong><small>평단 ${number(item.averageCost)}</small></span>
      <span class="position-value ${pnl !== null && pnl >= 0 ? "positive" : "negative"}">${pnl === null ? "없음" : percent(pnl)}</span>
      <span class="position-value ${drop && drop > 0.15 ? "negative" : ""}">${drop === undefined ? "없음" : dropPercent(drop)}</span>
      <span class="position-decision"><strong>${escapeHtml(item.nextAction || actionLabel(item.action))}</strong><small>신호강도 ${Math.round(item.confidence * 100)}%</small></span>
    </button>`;
}

function renderResearchSecurityList() {
  researchSecurityList.innerHTML = results.map((item) => `
    <button class="research-security${keyFor(item) === selectedKey ? " active" : ""}" data-key="${keyFor(item)}">
      <strong>${escapeHtml(item.name || item.ticker)}</strong>
      <span>${escapeHtml(item.ticker)} · ${item.pnlPct === null || item.pnlPct === undefined ? "손익 없음" : percent(item.pnlPct)}</span>
    </button>`).join("");
}

function renderFloorQueue() {
  floorQueue.innerHTML = results.map((item) => {
    const key = keyFor(item);
    return `<button class="queue-item${key === selectedKey ? " active" : ""}${completedKeys.has(key) ? " done" : ""}" data-key="${key}">
      <strong>${escapeHtml(item.name || item.ticker)}</strong><span>${escapeHtml(item.ticker)} · ${escapeHtml(item.market)}</span>
    </button>`;
  }).join("");
}

function floorSceneMarkup(item, market) {
  const agents = item.agentFloor || [];
  const tickerLines = floorActivityLines(item, agents);
  return `
    <div class="pixel-office">
      <div class="office-market-strip">
        <div class="market-bars"></div>
        <div class="world-clock">NYC<strong>${worldClock("America/New_York")}</strong></div>
        <div class="world-clock">LDN<strong>${worldClock("Europe/London")}</strong></div>
        <div class="world-clock">SEL<strong>${worldClock("Asia/Seoul")}</strong></div>
        <div class="session-state${market.open ? "" : " closed"}">${market.label}</div>
        <div class="market-bars wide"></div>
      </div>
      <div class="office-chart">
        <canvas id="floor-price-chart" aria-label="${escapeHtml(item.name || item.ticker)} 가격 차트"></canvas>
        <strong class="chart-price">${escapeHtml(item.ticker)} ${number(item.latestClose)}</strong>
        <div class="chart-meta">
          <span>전고점 ${dropPercent(item.snapshot?.dropFromPeriodHigh || 0)}</span>
          <span>MOM ${item.snapshot?.momentum20 === undefined ? "없음" : percent(item.snapshot.momentum20)}</span>
          <span>평단 ${number(item.averageCost)}</span>
          <span class="chart-legend"><b class="price-key">PRICE</b> · <b class="ma20-key">MA20</b> · <b class="ma60-key">MA60</b></span>
        </div>
      </div>
      <div class="office-map">
        <div class="room analyst-room"><strong>ANALYST BAY</strong></div>
        <div class="room research-room"><strong>RESEARCH ROOM</strong></div>
        <div class="room executive-room"><strong>HEAD TRADER</strong></div>
        <div class="pixel-prop meeting-table"></div>
        <div class="pixel-prop chief-board"></div>
        <div class="pixel-prop plant plant-one"></div>
        <div class="pixel-prop plant plant-two"></div>
        ${agents.map(floorAgentMarkup).join("")}
      </div>
      <div class="office-ticker"><div class="office-ticker-track">${[...tickerLines, ...tickerLines].map((line) => `<span>${escapeHtml(line)}</span>`).join("")}</div></div>
    </div>`;
}

function floorAgentMarkup(agent, index) {
  const position = homePosition(agent.role);
  return `
    <article class="floor-agent ${escapeHtml(agent.role)}" data-role="${escapeHtml(agent.role)}" data-home-x="${position.x}" data-home-y="${position.y}" style="--x:${position.x}%; --y:${position.y}%;">
      <button class="floor-agent-button" data-agent-index="${index}" type="button" aria-label="${escapeHtml(agentPersona(agent.role))} 보고서 열기">
        <span class="agent-task">${escapeHtml(agentTask(agent))}</span>
        <span class="agent-desk"><span class="agent-monitor"></span></span>
        <span class="pixel-person"></span>
        <span class="agent-nameplate"><strong>${escapeHtml(agentPersona(agent.role))}</strong><span>${escapeHtml(agentRoleLabel(agent.role))}</span></span>
      </button>
    </article>`;
}

function startSimulation(item) {
  clearSimulationTimer();
  simulationPhase = -1;
  renderSimulationPhase(-1);
  advanceSimulation(item);
  simulationTimer = window.setInterval(() => advanceSimulation(item), 1250);
}

function advanceSimulation(item) {
  simulationPhase += 1;
  if (simulationPhase >= simulationStages.length) {
    clearSimulationTimer();
    completedKeys.add(keyFor(item));
    renderFloorQueue();
    if (queueRunning) window.setTimeout(runNextQueueItem, 800);
    return;
  }
  renderSimulationPhase(simulationPhase);
  const activeAgent = (item.agentFloor || []).find((agent) => simulationStages[simulationPhase].roles.includes(agent.role));
  if (activeAgent) showAgentInspector(item, (item.agentFloor || []).indexOf(activeAgent), true);
}

function renderSimulationPhase(phase) {
  simulationPhase = phase;
  floorProgress.querySelectorAll(".progress-step").forEach((step, index) => {
    step.classList.toggle("active", index === phase);
    step.classList.toggle("done", phase > index || phase === simulationStages.length - 1 && index === phase);
  });
  agentFloor.querySelectorAll(".floor-agent").forEach((element) => {
    const role = element.dataset.role;
    const rolePhase = simulationStages.findIndex((stage) => stage.roles.includes(role));
    const active = rolePhase === phase;
    element.classList.toggle("is-active", active);
    element.classList.toggle("is-done", phase > rolePhase || phase === 5 && rolePhase === 5);
    const target = active ? workingPosition(role) : { x: Number(element.dataset.homeX), y: Number(element.dataset.homeY) };
    element.style.setProperty("--x", `${target.x}%`);
    element.style.setProperty("--y", `${target.y}%`);
  });
}

function startQueue() {
  if (!results.length) return;
  clearSimulationTimer();
  completedKeys = new Set();
  queueRunning = true;
  queueToggle.textContent = "실행 중지";
  const current = selectedItem() || results[0];
  selectSecurity(current, { replay: true });
}

function stopQueue() {
  queueRunning = false;
  queueToggle.textContent = "전체 종목 실행";
  clearSimulationTimer();
}

function runNextQueueItem() {
  if (!queueRunning) return;
  const next = results.find((item) => !completedKeys.has(keyFor(item)));
  if (!next) {
    stopQueue();
    return;
  }
  selectSecurity(next, { replay: true });
}

function clearSimulationTimer() {
  if (simulationTimer !== null) window.clearInterval(simulationTimer);
  simulationTimer = null;
}

function showSecurityInspector(item) {
  inspectorKicker.textContent = "SECURITY BRIEF";
  inspectorTitle.textContent = item.nextAction || actionLabel(item.action);
  inspectorSummary.textContent = item.summary?.[0] || "분석 요약을 준비 중입니다.";
  inspectorMetrics.innerHTML = metricCells([
    ["현재가", number(item.latestClose)],
    ["평단", number(item.averageCost)],
    ["손익률", item.pnlPct === null || item.pnlPct === undefined ? "없음" : percent(item.pnlPct)],
    ["전고점 대비", dropPercent(item.snapshot?.dropFromPeriodHigh || 0)],
  ]);
  inspectorList.innerHTML = listMarkup((item.summary || []).slice(1, 5));
}

function showAgentInspector(item, index, automatic = false) {
  const agent = (item.agentFloor || [])[index];
  if (!agent) return;
  const points = agentEvidence(item, agent);
  inspectorKicker.textContent = `${agentPersona(agent.role)} · ${automatic ? "LIVE" : "REPORT"}`;
  inspectorTitle.textContent = agentRoleLabel(agent.role);
  inspectorSummary.textContent = agent.detail || agentTask(agent);
  inspectorMetrics.innerHTML = metricCells([
    ["상태", statusLabel(agent.status)],
    ["단계", simulationStages.find((stage) => stage.roles.includes(agent.role))?.label || "AGENT"],
    ["신호강도", `${Math.round(item.confidence * 100)}%`],
    ["데이터", item.dataSource || "시장 데이터"],
  ]);
  inspectorList.innerHTML = listMarkup(points);
}

function agentEvidence(item, agent) {
  if (agent.role === "bull") return item.bullPoints || [];
  if (agent.role === "bear") return item.bearPoints || [];
  if (agent.role === "trade") return workflowDetail(item, "Trader");
  if (agent.role === "shield") return workflowDetail(item, "Risk Manager");
  if (agent.role === "manager") return item.summary || [];
  const roleMatch = {
    terminal: "시장 데이터",
    chart: "기술 분석가",
    ledger: "재무 분석가",
    pulse: "심리 분석가",
  }[agent.role];
  const report = (item.reports || []).find((entry) => entry.agent === roleMatch || String(entry.agent).includes(roleMatch || "__"));
  return report ? [...(report.evidence || []), ...(report.risks || []).map((risk) => `위험: ${risk}`)] : [agent.detail];
}

function workflowDetail(item, stageName) {
  const stage = (item.workflow || []).find((entry) => entry.stage === stageName);
  return stage?.detail ? [stage.detail] : [];
}

function drawSelectedCharts() {
  const item = selectedItem();
  if (!item) return;
  drawPriceChart(document.querySelector("#floor-price-chart"), item, { pixel: true });
  drawPriceChart(document.querySelector("#research-chart"), item);
}

function drawPriceChart(canvas, item, { pixel = false } = {}) {
  if (!canvas || !canvas.isConnected) return;
  const series = (item.priceSeries || []).filter((point) => Number.isFinite(Number(point.close)));
  if (series.length < 2) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 10 || rect.height < 10) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const width = rect.width;
  const height = rect.height;
  const pad = pixel ? { x: 18, top: 12, bottom: 22 } : { x: 36, top: 12, bottom: 25 };
  const closes = series.map((point) => Number(point.close));
  const ma20 = movingAverage(closes, 20);
  const ma60 = movingAverage(closes, 60);
  const values = [...closes, ...ma20.filter(Number.isFinite), ...ma60.filter(Number.isFinite)];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const plotWidth = width - pad.x * 2;
  const plotHeight = height - pad.top - pad.bottom;
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = pixel ? "rgba(112, 230, 171, .12)" : "rgba(129, 163, 153, .18)";
  ctx.lineWidth = 1;
  for (let row = 1; row < 4; row += 1) {
    const y = pad.top + (plotHeight * row) / 4;
    ctx.beginPath(); ctx.moveTo(pad.x, y); ctx.lineTo(width - pad.x, y); ctx.stroke();
  }
  const xFor = (index) => pad.x + (index / (series.length - 1)) * plotWidth;
  const yFor = (value) => pad.top + ((max - value) / span) * plotHeight;
  drawSeries(ctx, closes, xFor, yFor, pixel ? "#70e8bd" : "#65d8aa", pixel ? 2 : 2.2);
  drawSeries(ctx, ma20, xFor, yFor, "#f1d260", 1.6);
  drawSeries(ctx, ma60, xFor, yFor, "#d76bdd", 1.5);
  if (item.averageCost && item.averageCost >= min * 0.85 && item.averageCost <= max * 1.15) {
    const y = yFor(item.averageCost);
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "#ef6a64";
    ctx.beginPath(); ctx.moveTo(pad.x, y); ctx.lineTo(width - pad.x, y); ctx.stroke();
    ctx.setLineDash([]);
  }
  if (!pixel) {
    ctx.fillStyle = "#9fb0aa";
    ctx.font = "10px ui-sans-serif, system-ui";
    ctx.fillText(series[0].date, pad.x, height - 6);
    const lastDate = series[series.length - 1].date;
    const lastWidth = ctx.measureText(lastDate).width;
    ctx.fillText(lastDate, width - pad.x - lastWidth, height - 6);
  }
}

function drawSeries(ctx, values, xFor, yFor, color, lineWidth) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "round";
  ctx.beginPath();
  let started = false;
  values.forEach((value, index) => {
    if (!Number.isFinite(value)) return;
    if (!started) { ctx.moveTo(xFor(index), yFor(value)); started = true; }
    else ctx.lineTo(xFor(index), yFor(value));
  });
  ctx.stroke();
}

function movingAverage(values, period) {
  let sum = 0;
  return values.map((value, index) => {
    sum += value;
    if (index >= period) sum -= values[index - period];
    return index >= period - 1 ? sum / period : null;
  });
}

function stageMarkup(stage, status, detail) {
  return `<div class="stage"><span class="stage-dot"></span><strong>${escapeHtml(stageLabel(stage))} · ${escapeHtml(statusLabel(status))}</strong><span>${escapeHtml(detail || "")}</span></div>`;
}

function briefMarkup(item) {
  const snapshot = item.snapshot || {};
  return `
    <div class="decision-brief">
      ${briefCell("다음 행동", item.nextAction || actionLabel(item.action))}
      ${briefCell("손익률", item.pnlPct === null || item.pnlPct === undefined ? "없음" : percent(item.pnlPct))}
      ${briefCell("20일 모멘텀", snapshot.momentum20 === undefined ? "없음" : percent(snapshot.momentum20))}
      ${briefCell("전고점 대비", snapshot.dropFromPeriodHigh === undefined ? "없음" : dropPercent(snapshot.dropFromPeriodHigh))}
      ${briefCell("전고점", snapshot.periodHigh === undefined ? "없음" : `${number(snapshot.periodHigh)} · ${snapshot.periodHighDate || ""}`)}
      ${briefCell("60일 최대낙폭", snapshot.drawdown60 === undefined ? "없음" : percent(snapshot.drawdown60))}
    </div>
    ${summaryBlock("핵심 요약", item.summary)}
    ${summaryBlock("투자 기준 입력 상태", investmentMemoLines(item))}
    ${summaryBlock("재무 요약", fundamentalLines(item.fundamentals))}
    ${summaryBlock("최근 헤드라인", item.headlines?.slice(0, 4))}
    ${summaryBlock("미국 커뮤니티 참고", communityLines(item.communityPosts, item.communityFeed))}`;
}

function tasksMarkup(item) {
  return `${taskBlock("오늘 할 일", item.checklist)}${taskBlock("재무·밸류에이션 확인", item.financialChecks)}${taskBlock("뉴스·공시 확인", item.newsChecks)}`;
}

function briefCell(label, value) { return `<div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`; }
function summaryBlock(title, items) { return `<section class="summary-block"><h2>${escapeHtml(title)}</h2><ul>${listMarkup(items)}</ul></section>`; }
function taskBlock(title, items) { return `<section class="summary-block"><h2>${escapeHtml(title)}</h2><ul class="task-list">${taskItems(items)}</ul></section>`; }
function taskItems(items) { return (items?.length ? items : ["확인할 항목이 없습니다."]).map((item) => `<li><span class="checkbox"></span>${escapeHtml(item)}</li>`).join(""); }

function investmentMemoLines(item) {
  return [
    item.thesis ? `투자 가설: ${item.thesis}` : "투자 가설 미입력",
    item.targetPrice ? `목표가: ${number(item.targetPrice)}` : "목표가 미입력",
    item.stopLossPrice ? `손절가: ${number(item.stopLossPrice)}` : "손절가 미입력",
    item.holdingPeriod ? `보유 기간: ${item.holdingPeriod}` : "보유 기간 미입력",
    item.concern ? `걱정되는 점: ${item.concern}` : "걱정되는 점 미입력",
  ];
}

function floorFeedLines(item) {
  const lines = [`시장 데이터: ${item.dataSource || "연결 대기"}`];
  if (item.headlines?.length) lines.push(`뉴스: ${item.headlines[0]}`);
  if (item.communityPosts?.length) lines.push(`커뮤니티: ${item.communityPosts[0].community} · ${item.communityPosts[0].title}`);
  else if (item.market === "US" && item.communityFeed) lines.push(`커뮤니티: ${item.communityFeed.reason || "연결 결과 없음"}`);
  return lines.slice(0, 4);
}

function floorActivityLines(item, agents) {
  return [`${item.ticker} 분석 티켓 접수`, item.nextAction || actionLabel(item.action), ...(agents || []).map((agent) => `${agentPersona(agent.role)}: ${agent.detail}`)].slice(0, 9);
}

function communityLines(posts, feed) {
  if (!posts?.length) return [feed?.reason || "미국 종목일 때 Reddit/StockTwits 공개 피드를 표시합니다."];
  return posts.slice(0, 4).map((post) => `${post.community || "Community"} · ${post.title}`);
}

function fundamentalLines(fundamentals) {
  if (!fundamentals?.available) return [fundamentals?.reason || "재무 요약 연결 전입니다."];
  return [
    `PER ${metric(fundamentals.trailingPE)} · Forward PER ${metric(fundamentals.forwardPE)}`,
    `PBR ${metric(fundamentals.priceToBook)} · ROE ${metricPercent(fundamentals.returnOnEquity)}`,
    `매출 성장률 ${metricPercent(fundamentals.revenueGrowth)} · 부채비율 ${metric(fundamentals.debtToEquity)}`,
  ];
}

function marketSession(item) {
  const zone = item.market === "KR" ? "Asia/Seoul" : "America/New_York";
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const value = (type) => parts.find((part) => part.type === type)?.value;
  const weekday = value("weekday");
  const minutes = Number(value("hour")) * 60 + Number(value("minute"));
  const weekdayOpen = !["Sat", "Sun"].includes(weekday);
  const open = item.market === "KR" ? weekdayOpen && minutes >= 540 && minutes < 930 : weekdayOpen && minutes >= 570 && minutes < 960;
  return { open, label: open ? "MARKET OPEN" : "MARKET CLOSED" };
}

function worldClock(zone) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
}

function homePosition(role) {
  return {
    terminal: { x: 11, y: 34 }, chart: { x: 34, y: 34 }, ledger: { x: 11, y: 75 }, pulse: { x: 34, y: 75 },
    bull: { x: 64, y: 36 }, bear: { x: 86, y: 36 }, trade: { x: 62, y: 78 }, shield: { x: 78, y: 78 }, manager: { x: 93, y: 80 },
  }[role] || { x: 50, y: 50 };
}

function workingPosition(role) {
  return {
    terminal: { x: 22, y: 50 }, chart: { x: 24, y: 45 }, ledger: { x: 20, y: 59 }, pulse: { x: 32, y: 59 },
    bull: { x: 67, y: 40 }, bear: { x: 81, y: 40 }, trade: { x: 68, y: 72 }, shield: { x: 79, y: 70 }, manager: { x: 88, y: 75 },
  }[role] || homePosition(role);
}

function agentTask(agent) {
  return {
    terminal: "가격 데이터 배포 중",
    chart: "차트 패턴 분석 중",
    ledger: "재무 지표 검토 중",
    pulse: "뉴스·심리 수집 중",
    bull: "매수 논거 정리 중",
    bear: "반대 논거 검증 중",
    trade: "팀 보고 종합 중",
    shield: "리스크 한도 점검 중",
    manager: "최종 판단 승인 중",
  }[agent.role] || agent.detail || "업무 처리 중";
}

function agentPersona(role) {
  return { terminal: "DATA", chart: "TARO", ledger: "DIANA", pulse: "VIBE", bull: "BULL", bear: "BEAR", trade: "ACE", shield: "SAFE", manager: "CHIEF" }[role] || "AGENT";
}

function agentRoleLabel(role) {
  return { terminal: "시장 데이터", chart: "기술적 분석", ledger: "기본적 분석", pulse: "센티먼트", bull: "매수 논거", bear: "반대 논거", trade: "주식 트레이더", shield: "리스크 관리", manager: "최종 승인" }[role] || "에이전트";
}

function renderLoadingState() {
  clearSimulationTimer();
  globalUpdated.textContent = "최신 데이터를 분석 중";
  floorTitle.textContent = "Agent Floor Loading";
  floorSecurity.textContent = "포트폴리오 분석 중";
  floorSignal.textContent = "가격·뉴스·에이전트 리포트를 불러오고 있습니다";
  floorSource.textContent = "CONNECTING";
  floorMarketState.textContent = "CONNECTING";
  floorProgress.innerHTML = simulationStages.map((stage) => `<span class="progress-step active">${stage.label}</span>`).join("");
  agentFloor.innerHTML = `<div class="pixel-office"><div class="office-market-strip"><div class="market-bars"></div><div class="world-clock">NYC<strong>--:--</strong></div><div class="world-clock">LDN<strong>--:--</strong></div><div class="world-clock">SEL<strong>--:--</strong></div><div class="session-state">CONNECTING</div><div class="market-bars wide"></div></div><div class="office-chart"><strong class="chart-price">PRICE FEED CONNECTING</strong></div><div class="office-map"><div class="room analyst-room"><strong>ANALYST BAY</strong></div><div class="room research-room"><strong>RESEARCH ROOM</strong></div><div class="room executive-room"><strong>HEAD TRADER</strong></div></div><div class="office-ticker"><div class="office-ticker-track"><span>시장 데이터 연결 중</span><span>에이전트 출근 중</span><span>포트폴리오 대기열 생성 중</span></div></div></div>`;
  inspectorTitle.textContent = "분석 시스템 준비 중";
  inspectorSummary.textContent = "종목 수에 따라 첫 분석에 시간이 걸릴 수 있습니다.";
  inspectorMetrics.innerHTML = "";
  inspectorList.innerHTML = "";
}

function renderError(error) {
  floorTitle.textContent = "분석 오류";
  floorSecurity.textContent = "데이터를 불러오지 못했습니다";
  floorSignal.textContent = error.message;
  inspectorTitle.textContent = "오류 상세";
  inspectorSummary.textContent = error.message;
  detailOutput.classList.add("error");
  detailOutput.textContent = error.message;
}

function renderFilterTabs() { filterTabs.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.filter === activeFilter)); }
function renderDetailTabs() {
  detailTabs.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.view === activeDetailView));
  briefOutput.hidden = activeDetailView !== "brief";
  tasksOutput.hidden = activeDetailView !== "tasks";
  detailOutput.hidden = activeDetailView !== "report";
}

function metricCells(cells) { return cells.map(([label, value]) => `<div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join(""); }
function listMarkup(items) { return (items?.length ? items : ["표시할 내용이 없습니다."]).map((item) => `<li>${escapeHtml(item)}</li>`).join(""); }
function selectedItem() { return itemForKey(selectedKey); }
function itemForKey(key) { return results.find((item) => keyFor(item) === key); }
function keyFor(item) { return `${item.bucket}:${item.market}:${item.ticker}`; }
function setLoading(loading) { form.querySelector("button").disabled = loading; }
function actionLabel(action) { return actionLabels[action] || action || "관망"; }
function stageLabel(stage) { return stageLabels[stage] || stage; }
function statusLabel(status) { return statusLabels[status] || status || "완료"; }
function percent(value) { return `${(Number(value) * 100).toFixed(1)}%`; }
function dropPercent(value) { return `-${Math.abs(Number(value) * 100).toFixed(1)}%`; }
function number(value) { return value === null || value === undefined ? "없음" : Number(value).toLocaleString("ko-KR", { maximumFractionDigits: 2 }); }
function metric(value) { return value === null || value === undefined ? "확인 필요" : number(value); }
function metricPercent(value) { return value === null || value === undefined ? "확인 필요" : percent(value); }
function matchesFilter(item) { if (activeFilter === "review") return isReviewFirst(item); if (activeFilter === "buy") return isAddCandidate(item); if (activeFilter === "profit") return (item.nextAction || "").includes("수익 보호"); return true; }
function isReviewFirst(item) { const label = item.nextAction || ""; return label.includes("금지") || label.includes("비중축소") || label.includes("수익 보호") || label.includes("손실"); }
function isAddCandidate(item) { const label = item.nextAction || ""; return label.includes("추가매수") || label.includes("진입 검토"); }
function debounce(fn, wait) { let timer; return (...args) => { window.clearTimeout(timer); timer = window.setTimeout(() => fn(...args), wait); }; }
function escapeHtml(value) { return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;"); }
