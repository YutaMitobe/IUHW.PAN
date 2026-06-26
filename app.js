const STORAGE_KEY = "manabi-no-kiseki-history-v1";
const API_KEY = "manabi-no-kiseki-api-url";
const DRAFT_KEY = "manabi-no-kiseki-entry-draft-v1";
const RATINGS = { "◎": 100, "○": 55, "－": 0, "-": 0, "ー": 0, "―": 0 };
const SECTIONS = ["術前", "麻酔準備", "導入", "麻酔看視", "覚醒と抜管・退室", "術後"];
const EVALUATION_TEMPLATE = [
  ["術前","術前重症度評価","ASA重症度分類を説明できる"],
  ["術前","術式・体位","麻酔薬・手術に対する麻酔計画を理解できる"],
  ["術前","術式・体位","神経圧迫・褥瘡の防止処置を説明できる"],
  ["術前","運動耐容能","術前運動耐容能を評価できる"],
  ["術前","嗜好品","喫煙のリスクを説明できる"],
  ["術前","病歴","精神・神経・心血管・呼吸器疾患患者の術前評価ができる"],
  ["術前","病歴","気道評価を行い、挿管困難・マスク換気困難を予測できる"],
  ["術前","病歴","肝機能・腎機能障害患者の術前評価ができる"],
  ["術前","病歴","消化器、内分泌・筋骨格系疾患患者の術前評価ができる"],
  ["術前","病歴","出血傾向のある患者の術前評価ができる"],
  ["術前","手術・麻酔歴","過去の手術歴・麻酔方法と問題点を確認できる"],
  ["術前","身体所見","BMIを計算し、関連するリスクを説明できる"],
  ["術前","使用薬物","術前使用薬とサプリメントを評価し、問題点を報告できる"],
  ["術前","使用薬物","抗凝固・抗血小板薬の服薬状況と周術期管理方針を説明できる"],
  ["術前","術前検査","患者の状態や術式に応じた術前検査を列挙できる"],
  ["術前","術前検査","検査値の異常について説明できる"],
  ["術前","患者支援","麻酔計画・看護計画を策定できる"],
  ["術前","患者支援","麻酔方法に伴う一般的なリスクを説明できる"],
  ["術前","患者支援","患者情報を多職種で共有し、治療支援を説明できる"],
  ["術前","術後悪心嘔吐","PONVのリスク因子と予防法を説明できる"],
  ["術前","術前禁飲食","術前禁飲食の必要性を説明できる"],
  ["麻酔準備","麻酔器","麻酔器の始業前点検を正しく行える"],
  ["麻酔準備","麻酔器","リーク箇所を発見し、パイプラインを正しく接続できる"],
  ["麻酔準備","麻酔器","補助ボンベ残量を確認できる"],
  ["麻酔準備","麻酔器","酸素圧低下時の安全装置を説明できる"],
  ["麻酔準備","麻酔器","流量計を操作できる"],
  ["麻酔準備","麻酔器","気化器・麻酔回路・人工呼吸器等の基本構造を説明できる"],
  ["麻酔準備","モニタリング","基本的モニタリング機器を準備できる"],
  ["麻酔準備","薬品","各種麻酔方法を理解し、説明できる"],
  ["麻酔準備","薬品","吸入・静脈麻酔薬、鎮痛薬、筋弛緩薬等を取り扱える"],
  ["麻酔準備","気管挿管","気管挿管に必要な物品を準備し、説明できる"],
  ["導入","安全・導入法","手術室の安全対策と麻酔導入法を説明できる"],
  ["導入","静脈麻酔薬","オピオイドとプロポフォールの相互作用を説明できる"],
  ["導入","薬物投与","薬物の投与濃度・速度を計算できる"],
  ["導入","麻酔導入","血中濃度・効果部位濃度を用いて説明できる"],
  ["導入","シリンジポンプ","シリンジポンプをセットアップできる"],
  ["導入","シリンジポンプ","サイフォニング現象とTCIの概念を説明できる"],
  ["導入","気道解剖","鼻腔・口腔・咽頭・喉頭の構造と機能を説明できる"],
  ["導入","気道評価","上気道閉塞の原因と合併症を説明できる"],
  ["導入","気道評価","気道確保に影響する病態とMallampati分類を説明できる"],
  ["導入","マスク換気","適切なマスク・エアウェイを選び、両手法換気を説明できる"],
  ["導入","気道管理","声門上器具の適応・禁忌・使用方法を説明できる"],
  ["導入","気管挿管","喉頭鏡と経口・経鼻挿管の方法・合併症を説明できる"],
  ["導入","気道管理","気道管理アルゴリズムと合併症への対処を説明できる"],
  ["導入","動脈ライン","橈骨動脈ラインの適応・禁忌を説明できる"],
  ["導入","動脈ライン","アレンテストを実施し、意義を説明できる"],
  ["導入","動脈ライン","動脈穿刺・ライン確保の合併症を説明できる"],
  ["麻酔看視","管理目標","医師と共同で設定した麻酔管理目標を説明できる"],
  ["麻酔看視","管理目標","管理目標を逸脱した場合の対応を説明できる"],
  ["麻酔看視","鎮静","鎮静に必要なモニターを理解できる"],
  ["麻酔看視","鎮静","麻酔時の鎮静薬の必要量を説明できる"],
  ["麻酔看視","鎮痛","鎮痛に関わる自律神経反応を説明できる"],
  ["麻酔看視","鎮痛","フェンタニル・レミフェンタニルの必要量を説明できる"],
  ["麻酔看視","筋弛緩","筋弛緩モニターの原理・測定法を説明できる"],
  ["麻酔看視","筋弛緩","筋弛緩薬の種類・投与法・投与量を説明できる"],
  ["麻酔看視","輸液","輸液の種類と手術侵襲に応じた管理を説明できる"],
  ["麻酔看視","輸液","出血に対する輸液療法を説明できる"],
  ["麻酔看視","気道","麻酔中の気道トラブルと兆候・対処を説明できる"],
  ["麻酔看視","循環","低血圧・不整脈・出血量・尿量を評価できる"],
  ["麻酔看視","麻酔深度","適切な麻酔深度と術中覚醒のリスクを説明できる"],
  ["麻酔看視","体温","適切な体温管理ができる"],
  ["覚醒と抜管・退室","麻酔覚醒","術後悪心・嘔吐の危険因子と予防法を説明できる"],
  ["覚醒と抜管・退室","抜管","抜管に必要な器具を準備できる"],
  ["覚醒と抜管・退室","抜管","抜管の手順を説明できる"],
  ["覚醒と抜管・退室","抜管","再挿管・緊急気管切開の方法を説明できる"],
  ["覚醒と抜管・退室","麻酔覚醒","回復時の薬物血中濃度を説明できる"],
  ["覚醒と抜管・退室","呼吸監視","抜管後上気道閉塞の原因と対策を説明できる"],
  ["覚醒と抜管・退室","呼吸監視","舌根沈下を診断し、呼吸回数を測定できる"],
  ["覚醒と抜管・退室","呼吸監視","抜管後の呼吸モニターを説明できる"],
  ["覚醒と抜管・退室","覚醒評価","覚醒遅延・覚醒時興奮を説明できる"],
  ["覚醒と抜管・退室","覚醒評価","Ramsayスコアを説明できる"],
  ["覚醒と抜管・退室","酸素療法","酸素療法器具を適切に使用できる"],
  ["覚醒と抜管・退室","退室・搬送","退室基準を説明し、安全に患者を搬送できる"],
  ["術後","術後合併症","PONVの危険因子・予防法を説明できる"],
  ["術後","術後合併症","気道閉塞・低酸素血症・低換気を説明できる"],
  ["術後","術後合併症","術後の循環器合併症を説明できる"],
  ["術後","術後合併症","術後出血を評価できる"],
  ["術後","術後合併症","適切な術後鎮痛療法を説明できる"],
  ["術後","術後合併症","低体温・シバリングの有害作用を説明できる"],
  ["術後","術後合併症","皮膚・神経障害を観察できる"],
  ["術後","硬膜外血腫","硬膜外血腫を疑う症状と重症度を説明できる"],
  ["術後","硬膜外麻酔","硬膜外麻酔レベルを確認できる"],
  ["術後","術後疼痛","術後痛の病態生理と生体への影響を説明できる"],
  ["術後","術後疼痛","予防鎮痛とマルチモーダル鎮痛を説明できる"],
  ["術後","術後疼痛","術後痛の評価法と鎮痛法を説明できる"],
  ["術後","疼痛管理チーム","Acute Pain Serviceの役割を説明できる"],
  ["術後","硬膜外鎮痛","硬膜外麻酔の機序・副作用と適切な投与量を評価できる"],
];

const els = Object.fromEntries([
  "sheetUrl", "loadButton", "fileInput", "demoButton", "importStatus", "emptyState", "dashboard",
  "studentName", "evaluationMeta", "currentSnapshot", "overallScore", "scoreDelta", "scoreRing",
  "independentCount", "guidedCount", "unexperiencedCount", "radarChart", "trendChart", "trendEmpty",
  "searchInput", "ratingFilter", "sectionList", "settingsButton", "settingsDialog", "apiUrl", "saveSettings",
  "closeSettings", "cancelSettings", "apiUrlError", "manualEntryButton", "entryDialog", "entryForm",
  "closeEntry", "cancelEntry", "saveDraft", "saveEvaluation", "entryStudentName", "entryDate",
  "entryTitle", "entryProgressText", "entryProgressBar", "entrySectionNav", "entryItems",
].map((id) => [id, document.getElementById(id)]));

let history = loadHistory();
let activeId = history.at(-1)?.id || null;
let entrySection = SECTIONS[0];
let entryValues = {};

function loadHistory() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveHistory() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-20)));
}

function normalizeRating(value) {
  const text = String(value ?? "").trim().replace("◯", "○");
  if (text === "ー" || text === "―" || text === "-") return "－";
  return text === "◎" || text === "○" ? text : "";
}

function dateLabel(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? value : new Intl.DateTimeFormat("ja-JP", {
    year: "numeric", month: "long", day: "numeric",
  }).format(date);
}

function extractSheetId(url) {
  return String(url).match(/\/d\/([a-zA-Z0-9-_]+)/)?.[1] || "";
}

function setStatus(message, error = false) {
  els.importStatus.textContent = message;
  els.importStatus.classList.toggle("error", error);
}

function ratingOptions(itemIndex, key, value) {
  return `<div class="rating-select" data-rating-group>
    ${["◎", "○", "－"].map((rating) => {
      const id = `rating-${itemIndex}-${key}-${rating}`;
      return `<input id="${id}" type="radio" name="${itemIndex}-${key}" value="${rating}" data-item-index="${itemIndex}" data-rating-key="${key}" ${value === rating ? "checked" : ""}>
        <label for="${id}" title="${rating === "◎" ? "自立してできる" : rating === "○" ? "指導の下できる" : "未経験"}">${rating}</label>`;
    }).join("")}
  </div>`;
}

function renderEntryNav() {
  els.entrySectionNav.innerHTML = SECTIONS.map((section) => {
    const sectionItems = EVALUATION_TEMPLATE.map((item, index) => ({ item, index })).filter(({ item }) => item[0] === section);
    const completed = sectionItems.filter(({ index }) => Object.values(entryValues[index] || {}).some(Boolean)).length;
    return `<button type="button" data-entry-section="${escapeHtml(section)}" class="${section === entrySection ? "active" : ""}">
      ${escapeHtml(section)} <small>${completed}/${sectionItems.length}</small>
    </button>`;
  }).join("");
}

function renderEntryItems() {
  const items = EVALUATION_TEMPLATE.map((item, index) => ({ item, index })).filter(({ item }) => item[0] === entrySection);
  els.entryItems.innerHTML = `<div>
    <div class="entry-table-head">
      <span>${escapeHtml(entrySection)}の評価項目</span>
      <span>自己・知識</span><span>自己・手技</span><span>他者・知識</span><span>他者・手技</span>
    </div>
    ${items.map(({ item, index }) => {
      const values = entryValues[index] || {};
      return `<div class="entry-item">
        <div class="entry-goal"><small>${escapeHtml(item[1])}</small>${escapeHtml(item[2])}</div>
        ${ratingOptions(index, "selfKnowledge", values.selfKnowledge)}
        ${ratingOptions(index, "selfSkill", values.selfSkill)}
        ${ratingOptions(index, "otherKnowledge", values.otherKnowledge)}
        ${ratingOptions(index, "otherSkill", values.otherSkill)}
      </div>`;
    }).join("")}
  </div>`;
  updateEntryProgress();
}

function updateEntryProgress() {
  const completed = EVALUATION_TEMPLATE.filter((_, index) => Object.values(entryValues[index] || {}).some(Boolean)).length;
  const percent = Math.round(completed / EVALUATION_TEMPLATE.length * 100);
  els.entryProgressText.textContent = `${completed} / ${EVALUATION_TEMPLATE.length} 項目入力`;
  els.entryProgressBar.style.width = `${percent}%`;
  renderEntryNav();
}

function openEntry() {
  entrySection = SECTIONS[0];
  entryValues = {};
  els.entryStudentName.value = "";
  els.entryDate.value = new Date().toISOString().slice(0, 10);
  els.entryTitle.value = "";
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
    if (draft?.values) {
      entryValues = draft.values;
      els.entryStudentName.value = draft.studentName || "";
      els.entryDate.value = draft.date || els.entryDate.value;
      els.entryTitle.value = draft.title || "";
      entrySection = draft.section || SECTIONS[0];
      setStatus("保存済みの下書きを開きました。");
    }
  } catch {
    localStorage.removeItem(DRAFT_KEY);
  }
  renderEntryItems();
  els.entryDialog.showModal();
}

function closeEntry() {
  els.entryDialog.close();
}

function saveEntryDraft() {
  localStorage.setItem(DRAFT_KEY, JSON.stringify({
    studentName: els.entryStudentName.value.trim(),
    date: els.entryDate.value,
    title: els.entryTitle.value.trim(),
    section: entrySection,
    values: entryValues,
  }));
  setStatus("入力内容をこの端末に下書き保存しました。");
}

function createSnapshotFromEntry() {
  const studentName = els.entryStudentName.value.trim();
  const date = els.entryDate.value;
  if (!studentName || !date) {
    const target = !studentName ? els.entryStudentName : els.entryDate;
    target.focus();
    throw new Error("氏名と評価日を入力してください。");
  }
  const items = EVALUATION_TEMPLATE.map(([section, middle, goal], index) => ({
    section,
    middle,
    small: "",
    goal,
    selfKnowledge: entryValues[index]?.selfKnowledge || "",
    selfSkill: entryValues[index]?.selfSkill || "",
    otherKnowledge: entryValues[index]?.otherKnowledge || "",
    otherSkill: entryValues[index]?.otherSkill || "",
  })).filter((item) => [item.selfKnowledge, item.selfSkill, item.otherKnowledge, item.otherSkill].some(Boolean));
  if (!items.length) throw new Error("少なくとも1項目を評価してください。");
  return {
    id: crypto.randomUUID(),
    sourceId: "",
    sourceName: els.entryTitle.value.trim() || "Web入力による評価",
    studentName,
    date: new Date(`${date}T12:00:00`).toISOString(),
    items,
  };
}

function pickName(rows, fallback = "大学院生") {
  for (const row of rows.slice(0, 8)) {
    for (let i = 0; i < row.length; i += 1) {
      const value = String(row[i] ?? "").trim();
      if (/氏名/.test(value)) {
        const same = value.replace(/^.*氏名[：:\s]*/, "").trim();
        if (same) return same;
        const next = String(row[i + 1] ?? "").trim();
        if (next && !/自己評価|他者評価/.test(next)) return next;
      }
    }
  }
  return fallback;
}

function parseRows(rows, source = {}) {
  let section = "その他";
  let lastMiddle = "";
  let lastSmall = "";
  const items = [];

  rows.forEach((row) => {
    const cells = Array.from({ length: 13 }, (_, index) => row[index] ?? "");
    const joined = cells.map(String).join(" ");
    const heading = joined.match(/教育ガイドライン\s*[ー\-―]\s*(術前|麻酔準備|導入|麻酔看視|覚醒と抜管・退室|術後)\s*[ー\-―]?/);
    if (heading) {
      section = heading[1];
      return;
    }
    if (/行\s*動\s*目\s*標/.test(joined) || /自立してできる/.test(joined)) return;

    const goal = String(cells[7] ?? "").trim();
    if (!goal || goal.length < 4) return;

    const ratings = [cells[8], cells[9], cells[10], cells[11]].map(normalizeRating);
    if (!ratings.some(Boolean)) return;

    const middle = String(cells[5] ?? "").trim() || lastMiddle;
    const small = String(cells[6] ?? "").trim() || lastSmall;
    if (String(cells[5] ?? "").trim()) lastMiddle = String(cells[5]).trim();
    if (String(cells[6] ?? "").trim()) lastSmall = String(cells[6]).trim();

    items.push({
      section,
      middle,
      small,
      goal,
      selfKnowledge: ratings[0],
      selfSkill: ratings[1],
      otherKnowledge: ratings[2],
      otherSkill: ratings[3],
    });
  });

  if (!items.length) {
    throw new Error("評価値（◎・○・－）が入力された項目を見つけられませんでした。");
  }

  return {
    id: crypto.randomUUID(),
    sourceId: source.sourceId || "",
    sourceName: source.sourceName || "評価票",
    studentName: pickName(rows, source.studentName),
    date: source.date || new Date().toISOString(),
    items,
  };
}

function parseWorkbook(workbook, source = {}) {
  const candidates = workbook.SheetNames.map((name) => ({
    name,
    rows: XLSX.utils.sheet_to_json(workbook.Sheets[name], { header: 1, defval: "", raw: false }),
  }));
  let lastError;
  for (const candidate of candidates.sort((a, b) => b.rows.length - a.rows.length)) {
    try {
      return parseRows(candidate.rows, { ...source, sourceName: source.sourceName || candidate.name });
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("評価データを読み取れませんでした。");
}

async function loadFromUrl() {
  const url = els.sheetUrl.value.trim();
  if (!extractSheetId(url)) {
    setStatus("Google Driveの評価票URLを入力してください。", true);
    return;
  }
  const apiUrl = localStorage.getItem(API_KEY);
  if (!apiUrl) {
    setStatus("評価票URLは入力できています。URLから読み込むには管理者によるGoogle Drive接続設定が必要です。すぐ確認する場合は「Excelファイルを選ぶ」を利用してください。", true);
    return;
  }

  try {
    setBusy(true, "評価票を読み込んでいます…");
    const endpoint = `${apiUrl}${apiUrl.includes("?") ? "&" : "?"}url=${encodeURIComponent(url)}`;
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error(`接続エラー (${response.status})`);
    const payload = await response.json();
    if (!payload.ok) throw new Error(payload.error || "評価票を読み取れませんでした。");
    const rows = payload.rows || payload.sheets?.flatMap((sheet) => sheet.rows) || [];
    const snapshot = parseRows(rows, {
      sourceId: extractSheetId(url),
      sourceName: payload.fileName,
      studentName: payload.studentName,
      date: payload.modifiedTime || new Date().toISOString(),
    });
    addSnapshot(snapshot);
    setStatus(`${snapshot.studentName}さんの評価結果を読み込みました。`);
  } catch (error) {
    setStatus(`${error.message} Excelファイルを直接選択する方法も利用できます。`, true);
  } finally {
    setBusy(false);
  }
}

async function loadFile(file) {
  try {
    setBusy(true, "Excelファイルを解析しています…");
    if (!window.XLSX) throw new Error("Excel読込ライブラリを読み込めませんでした。");
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data, { type: "array" });
    const snapshot = parseWorkbook(workbook, { sourceName: file.name, date: new Date(file.lastModified).toISOString() });
    addSnapshot(snapshot);
    setStatus(`${snapshot.studentName}さんの評価結果を読み込みました。`);
  } catch (error) {
    setStatus(error.message, true);
  } finally {
    setBusy(false);
    els.fileInput.value = "";
  }
}

function addSnapshot(snapshot) {
  const duplicateIndex = history.findIndex((item) =>
    item.sourceId && item.sourceId === snapshot.sourceId && item.date === snapshot.date
  );
  if (duplicateIndex >= 0) history.splice(duplicateIndex, 1);
  history.push(snapshot);
  activeId = snapshot.id;
  saveHistory();
  render();
}

function setBusy(busy, label) {
  els.loadButton.disabled = busy;
  els.loadButton.textContent = busy ? "読込中…" : "結果を見る";
  if (label) setStatus(label);
}

function demoSnapshot(offset = 0) {
  const goals = [
    ["術前", "術前重症度評価", "ASA重症度分類を説明できる"],
    ["術前", "病歴", "気道評価を行い、挿管困難を予測できる"],
    ["術前", "術前検査", "患者の状態に応じた術前検査を列挙できる"],
    ["麻酔準備", "麻酔器", "麻酔器の始業点検を正しく行える"],
    ["麻酔準備", "モニタリング", "基本的モニタリング機器の準備ができる"],
    ["麻酔準備", "薬品", "周術期に使用する麻酔薬を説明できる"],
    ["導入", "麻酔導入", "薬物の投与濃度と投与速度を計算できる"],
    ["導入", "気道管理", "両手法マスク換気について説明できる"],
    ["導入", "気管挿管", "気管挿管の適応と合併症を説明できる"],
    ["麻酔看視", "鎮静", "鎮静に必要なモニターを理解できる"],
    ["麻酔看視", "鎮痛", "麻酔時に必要な鎮痛薬の量を説明できる"],
    ["麻酔看視", "輸液", "手術侵襲に応じた輸液管理を説明できる"],
    ["覚醒と抜管・退室", "抜管", "抜管の手順を説明できる"],
    ["覚醒と抜管・退室", "呼吸監視", "抜管後の呼吸状態を評価できる"],
    ["覚醒と抜管・退室", "退室", "退室基準について説明できる"],
    ["術後", "術後合併症", "術後悪心・嘔吐の危険因子を説明できる"],
    ["術後", "術後痛", "術後痛の評価法を説明できる"],
    ["術後", "硬膜外麻酔", "硬膜外麻酔レベルを確認できる"],
  ];
  const choices = offset ? ["◎", "○", "○", "－", "○", "－"] : ["◎", "◎", "○", "◎", "○", "－"];
  return {
    id: crypto.randomUUID(),
    sourceId: `demo-${offset}`,
    sourceName: "周麻酔期看護学 評価票（サンプル）",
    studentName: "山田 花子",
    date: new Date(2026, 5 - offset * 2, 14).toISOString(),
    items: goals.map(([section, middle, goal], index) => ({
      section, middle, small: "", goal,
      selfKnowledge: choices[(index + offset) % choices.length],
      selfSkill: choices[(index + 2 + offset) % choices.length],
      otherKnowledge: choices[(index + 1) % choices.length],
      otherSkill: choices[(index + 3) % choices.length],
    })),
  };
}

function metric(snapshot, scope = "all") {
  const values = [];
  snapshot.items.forEach((item) => {
    const keys = scope === "self"
      ? ["selfKnowledge", "selfSkill"]
      : scope === "other"
        ? ["otherKnowledge", "otherSkill"]
        : ["selfKnowledge", "selfSkill", "otherKnowledge", "otherSkill"];
    keys.forEach((key) => {
      if (item[key]) values.push(item[key]);
    });
  });
  const score = values.length ? Math.round(values.reduce((sum, value) => sum + RATINGS[value], 0) / values.length) : 0;
  return {
    score,
    independent: values.filter((value) => value === "◎").length,
    guided: values.filter((value) => value === "○").length,
    none: values.filter((value) => value === "－").length,
    total: values.length,
  };
}

function sectionMetrics(snapshot) {
  return SECTIONS.map((name) => {
    const scoped = { ...snapshot, items: snapshot.items.filter((item) => item.section === name) };
    return { name, self: metric(scoped, "self").score, other: metric(scoped, "other").score, count: scoped.items.length };
  }).filter((section) => section.count);
}

function getActive() {
  return history.find((item) => item.id === activeId) || history.at(-1);
}

function previousFor(snapshot) {
  return [...history]
    .filter((item) => item.id !== snapshot.id && item.studentName === snapshot.studentName && new Date(item.date) < new Date(snapshot.date))
    .sort((a, b) => new Date(b.date) - new Date(a.date))[0];
}

function render() {
  const snapshot = getActive();
  els.emptyState.hidden = Boolean(snapshot);
  els.dashboard.hidden = !snapshot;
  if (!snapshot) return;

  const result = metric(snapshot);
  const previous = previousFor(snapshot);
  const delta = previous ? result.score - metric(previous).score : null;
  els.studentName.textContent = `${snapshot.studentName}さんの評価結果`;
  els.evaluationMeta.textContent = `${dateLabel(snapshot.date)} ・ ${snapshot.sourceName}`;
  els.overallScore.textContent = `${result.score}%`;
  els.scoreRing.style.setProperty("--score", result.score);
  els.scoreDelta.textContent = delta === null ? "初回評価" : `${delta >= 0 ? "+" : ""}${delta}pt 前回比`;
  els.independentCount.textContent = result.independent;
  els.guidedCount.textContent = result.guided;
  els.unexperiencedCount.textContent = result.none;

  els.currentSnapshot.innerHTML = [...history]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((item) => `<option value="${item.id}" ${item.id === snapshot.id ? "selected" : ""}>${escapeHtml(item.studentName)}・${escapeHtml(dateLabel(item.date))}</option>`)
    .join("");

  drawRadar(els.radarChart, sectionMetrics(snapshot));
  drawTrend(els.trendChart, history.filter((item) => item.studentName === snapshot.studentName));
  renderSections(snapshot);
}

function renderSections(snapshot) {
  const query = els.searchInput.value.trim().toLowerCase();
  const filter = els.ratingFilter.value;
  const groups = sectionMetrics(snapshot).map((section) => {
    const items = snapshot.items.filter((item) => {
      if (item.section !== section.name) return false;
      if (query && !`${item.middle} ${item.small} ${item.goal}`.toLowerCase().includes(query)) return false;
      const values = [item.selfKnowledge, item.selfSkill, item.otherKnowledge, item.otherSkill];
      if (filter === "-" && !values.includes("－")) return false;
      if (filter === "◎" && !values.includes("◎")) return false;
      if (filter === "gap" && item.selfKnowledge === item.otherKnowledge && item.selfSkill === item.otherSkill) return false;
      return true;
    });
    return { ...section, items };
  }).filter((section) => section.items.length);

  els.sectionList.innerHTML = groups.length ? groups.map((section, index) => `
    <section class="section-group ${query || filter || index === 0 ? "open" : ""}">
      <button class="section-summary" type="button">
        <span class="section-title"><strong>${escapeHtml(section.name)}</strong><small>${section.items.length}項目</small></span>
        <span class="section-score"><strong>${section.self}%</strong><small>自己評価</small></span>
        <span class="bar"><span style="width:${section.self}%"></span></span>
        <span class="chevron">⌄</span>
      </button>
      <div class="item-list">${section.items.map(itemRow).join("")}</div>
    </section>
  `).join("") : `<div class="no-results">条件に合う評価項目はありません。</div>`;
}

function itemRow(item) {
  return `
    <div class="item-row">
      <div class="item-goal"><small>${escapeHtml([item.middle, item.small].filter(Boolean).join(" / "))}</small>${escapeHtml(item.goal)}</div>
      ${ratingCell("自己・知識", item.selfKnowledge)}
      ${ratingCell("自己・手技", item.selfSkill)}
      ${ratingCell("他者・知識", item.otherKnowledge)}
      ${ratingCell("他者・手技", item.otherSkill)}
    </div>
  `;
}

function ratingCell(label, value) {
  const className = value === "◎" ? "great" : value === "○" ? "guided" : value === "－" ? "none" : "";
  return `<div class="rating"><small>${label}</small><span class="badge ${className}">${escapeHtml(value || "・")}</span></div>`;
}

function prepareCanvas(canvas, height) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 600;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function drawRadar(canvas, data) {
  const { ctx, width, height } = prepareCanvas(canvas, 340);
  const cx = width / 2;
  const cy = height / 2 + 8;
  const radius = Math.min(width * .28, 115);
  const count = data.length;
  if (!count) return;
  ctx.font = "11px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let level = 1; level <= 4; level += 1) {
    ctx.beginPath();
    data.forEach((_, index) => {
      const angle = -Math.PI / 2 + index * Math.PI * 2 / count;
      const r = radius * level / 4;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      index ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = "#dfe5df";
    ctx.stroke();
  }

  data.forEach((section, index) => {
    const angle = -Math.PI / 2 + index * Math.PI * 2 / count;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.strokeStyle = "#e8ece8";
    ctx.stroke();
    const labelRadius = radius + 28;
    ctx.fillStyle = "#52625f";
    const label = section.name.replace("・", "／");
    ctx.fillText(label, cx + Math.cos(angle) * labelRadius, cy + Math.sin(angle) * labelRadius);
  });

  drawRadarArea(ctx, data.map((item) => item.other), cx, cy, radius, "#c99b51", "rgba(201,155,81,.13)");
  drawRadarArea(ctx, data.map((item) => item.self), cx, cy, radius, "#316b5b", "rgba(49,107,91,.18)");
}

function drawRadarArea(ctx, values, cx, cy, radius, stroke, fill) {
  ctx.beginPath();
  values.forEach((value, index) => {
    const angle = -Math.PI / 2 + index * Math.PI * 2 / values.length;
    const r = radius * value / 100;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    index ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawTrend(canvas, snapshots) {
  const data = [...snapshots].sort((a, b) => new Date(a.date) - new Date(b.date));
  els.trendEmpty.hidden = data.length > 1;
  canvas.hidden = data.length < 2;
  if (data.length < 2) return;
  const { ctx, width, height } = prepareCanvas(canvas, 280);
  const pad = { left: 38, right: 18, top: 22, bottom: 42 };
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;

  ctx.font = "10px sans-serif";
  ctx.textAlign = "right";
  ctx.fillStyle = "#7a8785";
  [0, 25, 50, 75, 100].forEach((value) => {
    const y = pad.top + plotHeight - plotHeight * value / 100;
    ctx.fillText(`${value}`, pad.left - 8, y);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.strokeStyle = "#e7ebe7";
    ctx.stroke();
  });

  const points = data.map((item, index) => ({
    x: pad.left + plotWidth * index / (data.length - 1),
    y: pad.top + plotHeight - plotHeight * metric(item).score / 100,
    score: metric(item).score,
    label: new Intl.DateTimeFormat("ja-JP", { year: "2-digit", month: "short" }).format(new Date(item.date)),
  }));
  ctx.beginPath();
  points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
  ctx.strokeStyle = "#316b5b";
  ctx.lineWidth = 3;
  ctx.stroke();

  points.forEach((point) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#316b5b";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#1c2c2b";
    ctx.fillText(`${point.score}%`, point.x, point.y - 15);
    ctx.fillStyle = "#7a8785";
    ctx.fillText(point.label, point.x, height - 18);
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

els.loadButton.addEventListener("click", loadFromUrl);
els.sheetUrl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") loadFromUrl();
});
els.fileInput.addEventListener("change", () => {
  if (els.fileInput.files[0]) loadFile(els.fileInput.files[0]);
});
els.manualEntryButton.addEventListener("click", openEntry);
els.closeEntry.addEventListener("click", closeEntry);
els.cancelEntry.addEventListener("click", closeEntry);
els.entryDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeEntry();
});
els.entrySectionNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-entry-section]");
  if (!button) return;
  entrySection = button.dataset.entrySection;
  renderEntryItems();
});
els.entryItems.addEventListener("change", (event) => {
  const input = event.target.closest("[data-item-index][data-rating-key]");
  if (!input) return;
  const index = Number(input.dataset.itemIndex);
  entryValues[index] ||= {};
  entryValues[index][input.dataset.ratingKey] = input.value;
  updateEntryProgress();
});
els.saveDraft.addEventListener("click", saveEntryDraft);
els.entryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const snapshot = createSnapshotFromEntry();
    addSnapshot(snapshot);
    localStorage.removeItem(DRAFT_KEY);
    closeEntry();
    setStatus(`${snapshot.studentName}さんの評価を保存しました。`);
    document.querySelector("#dashboard").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    setStatus(error.message, true);
  }
});
els.demoButton.addEventListener("click", () => {
  history = history.filter((item) => !String(item.sourceId).startsWith("demo-"));
  history.push(demoSnapshot(1), demoSnapshot(0));
  activeId = history.at(-1).id;
  saveHistory();
  render();
  setStatus("サンプル評価を表示しています。");
});
els.currentSnapshot.addEventListener("change", () => {
  activeId = els.currentSnapshot.value;
  render();
});
els.searchInput.addEventListener("input", () => renderSections(getActive()));
els.ratingFilter.addEventListener("change", () => renderSections(getActive()));
els.sectionList.addEventListener("click", (event) => {
  const button = event.target.closest(".section-summary");
  if (button) button.closest(".section-group").classList.toggle("open");
});
els.settingsButton.addEventListener("click", () => {
  els.apiUrl.value = localStorage.getItem(API_KEY) || "";
  els.apiUrlError.hidden = true;
  els.settingsDialog.showModal();
});

function closeSettings() {
  els.apiUrl.setCustomValidity("");
  els.apiUrlError.hidden = true;
  els.settingsDialog.close();
}

els.closeSettings.addEventListener("click", closeSettings);
els.cancelSettings.addEventListener("click", closeSettings);
els.settingsDialog.addEventListener("click", (event) => {
  if (event.target === els.settingsDialog) closeSettings();
});
els.settingsDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeSettings();
});
els.saveSettings.addEventListener("click", () => {
  const value = els.apiUrl.value.trim();
  if (!value) {
    localStorage.removeItem(API_KEY);
    closeSettings();
    setStatus("Google Drive接続設定を解除しました。Excelファイルの直接読み込みは引き続き利用できます。");
    return;
  }
  if (!/^https:\/\/script\.google\.com\/(?:a\/macros\/[^/]+\/)?macros\/s\/.+\/exec(?:\?.*)?$/.test(value)) {
    els.apiUrlError.textContent = "評価票のURLではありません。管理者から案内された script.google.com の /exec URLを入力してください。";
    els.apiUrlError.hidden = false;
    return;
  }
  els.apiUrlError.hidden = true;
  localStorage.setItem(API_KEY, value);
  closeSettings();
  setStatus("Google Drive接続設定を保存しました。");
});

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (getActive()) render();
  }, 120);
});

render();
