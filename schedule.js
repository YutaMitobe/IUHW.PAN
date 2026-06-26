const STORAGE_KEY = "graduate-practicum-scheduler-v3";
const LIMITED_HOSPITAL_CAPACITY = 2;
const LIMITED_HOSPITAL_NAMES = new Set(["三田病院", "成田病院", "高木病院"]);

const initialState = {
  students: [
    { id: crypto.randomUUID(), name: "山田 花子", memo: "M1" },
    { id: crypto.randomUUID(), name: "佐藤 太郎", memo: "M1" },
  ],
  hospitals: [
    { id: crypto.randomUUID(), name: "三田病院", memo: "受入上限2名" },
    { id: crypto.randomUUID(), name: "成田病院", memo: "受入上限2名" },
    { id: crypto.randomUUID(), name: "高木病院", memo: "受入上限2名" },
  ],
  schedules: [],
  excludeWeekends: true,
};

initialState.schedules = [
  {
    id: crypto.randomUUID(),
    studentId: initialState.students[0].id,
    hospitalId: initialState.hospitals[0].id,
    course: "1",
    title: "周麻酔期看護学実習Ⅰ",
    startDate: "2027-04-05",
    endDate: "2027-04-16",
    status: "予定",
    note: "",
  },
  {
    id: crypto.randomUUID(),
    studentId: initialState.students[1].id,
    hospitalId: initialState.hospitals[1].id,
    course: "1",
    title: "周麻酔期看護学実習Ⅱ",
    startDate: "2027-05-10",
    endDate: "2027-05-21",
    status: "予定",
    note: "",
  },
];

let state = loadState();
let calendarCursor = getInitialCalendarCursor();

const els = {
  studentForm: document.querySelector("#studentForm"),
  hospitalForm: document.querySelector("#hospitalForm"),
  scheduleForm: document.querySelector("#scheduleForm"),
  studentName: document.querySelector("#studentName"),
  studentMemo: document.querySelector("#studentMemo"),
  editingStudentId: document.querySelector("#editingStudentId"),
  studentSubmit: document.querySelector("#studentSubmit"),
  cancelStudentEdit: document.querySelector("#cancelStudentEdit"),
  studentList: document.querySelector("#studentList"),
  hospitalName: document.querySelector("#hospitalName"),
  hospitalMemo: document.querySelector("#hospitalMemo"),
  editingHospitalId: document.querySelector("#editingHospitalId"),
  hospitalSubmit: document.querySelector("#hospitalSubmit"),
  cancelHospitalEdit: document.querySelector("#cancelHospitalEdit"),
  hospitalList: document.querySelector("#hospitalList"),
  scheduleStudent: document.querySelector("#scheduleStudent"),
  scheduleHospital: document.querySelector("#scheduleHospital"),
  scheduleCourse: document.querySelector("#scheduleCourse"),
  scheduleTitle: document.querySelector("#scheduleTitle"),
  startDate: document.querySelector("#startDate"),
  endDate: document.querySelector("#endDate"),
  scheduleStatus: document.querySelector("#scheduleStatus"),
  scheduleNote: document.querySelector("#scheduleNote"),
  editingScheduleId: document.querySelector("#editingScheduleId"),
  cancelScheduleEdit: document.querySelector("#cancelScheduleEdit"),
  excludeWeekends: document.querySelector("#excludeWeekends"),
  timeline: document.querySelector("#timeline"),
  calendarTitle: document.querySelector("#calendarTitle"),
  calendarSubTitle: document.querySelector("#calendarSubTitle"),
  scheduleRows: document.querySelector("#scheduleRows"),
  searchInput: document.querySelector("#searchInput"),
  studentCount: document.querySelector("#studentCount"),
  hospitalCount: document.querySelector("#hospitalCount"),
  scheduleCount: document.querySelector("#scheduleCount"),
  totalDays: document.querySelector("#totalDays"),
};

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(initialState);
  try {
    return { ...structuredClone(initialState), ...JSON.parse(saved) };
  } catch {
    return structuredClone(initialState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function toDateInputValue(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatDate(value) {
  return value ? value.replaceAll("-", "/") : "";
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getStudent(id) {
  return state.students.find((student) => student.id === id);
}

function getHospital(id) {
  return state.hospitals.find((hospital) => hospital.id === id);
}

function escapeHtml(value) {
  return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function courseLabel(course) {
  return `第${course || 1}クール`;
}

function nthMonday(year, monthIndex, nth) {
  const first = new Date(year, monthIndex, 1);
  return 1 + ((8 - first.getDay()) % 7) + (nth - 1) * 7;
}

function vernalEquinoxDay(year) {
  return Math.floor(20.8431 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
}

function autumnEquinoxDay(year) {
  return Math.floor(23.2488 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
}

function getJapaneseHolidays(year) {
  const holidays = new Map();
  const add = (month, day, name) => holidays.set(toDateInputValue(new Date(year, month - 1, day)), name);
  add(1, 1, "元日");
  add(1, nthMonday(year, 0, 2), "成人の日");
  add(2, 11, "建国記念の日");
  add(2, 23, "天皇誕生日");
  add(3, vernalEquinoxDay(year), "春分の日");
  add(4, 29, "昭和の日");
  add(5, 3, "憲法記念日");
  add(5, 4, "みどりの日");
  add(5, 5, "こどもの日");
  add(7, nthMonday(year, 6, 3), "海の日");
  add(8, 11, "山の日");
  add(9, nthMonday(year, 8, 3), "敬老の日");
  add(9, autumnEquinoxDay(year), "秋分の日");
  add(10, nthMonday(year, 9, 2), "スポーツの日");
  add(11, 3, "文化の日");
  add(11, 23, "勤労感謝の日");
  for (let month = 0; month < 12; month += 1) {
    for (let day = 1; day <= getDaysInMonth(year, month); day += 1) {
      const date = new Date(year, month, day);
      const value = toDateInputValue(date);
      if (holidays.has(value) || date.getDay() !== 2) continue;
      if (holidays.has(toDateInputValue(addDays(date, -1))) && holidays.has(toDateInputValue(addDays(date, 1)))) holidays.set(value, "国民の休日");
    }
  }
  for (const value of [...holidays.keys()]) {
    const date = parseDate(value);
    if (date.getDay() !== 0) continue;
    let substitute = addDays(date, 1);
    while (holidays.has(toDateInputValue(substitute))) substitute = addDays(substitute, 1);
    holidays.set(toDateInputValue(substitute), "振替休日");
  }
  return holidays;
}

function getHolidayName(date) {
  return getJapaneseHolidays(date.getFullYear()).get(toDateInputValue(date)) || "";
}

function isCountedPracticumDate(date) {
  const day = date.getDay();
  return !(day === 0 || day === 6 || getHolidayName(date));
}

function countPracticumDays(startValue, endValue) {
  if (!startValue || !endValue) return 0;
  let total = 0;
  for (let day = parseDate(startValue); day <= parseDate(endValue); day = addDays(day, 1)) {
    if (!state.excludeWeekends || isCountedPracticumDate(day)) total += 1;
  }
  return total;
}

function getInitialCalendarCursor() {
  const first = [...state.schedules].sort((a, b) => a.startDate.localeCompare(b.startDate))[0];
  if (!first) return new Date(2027, 3, 1);
  const date = parseDate(first.startDate);
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function nextCourseForStudent(studentId) {
  const used = new Set(state.schedules.filter((schedule) => schedule.studentId === studentId).map((schedule) => schedule.course));
  for (let course = 1; course <= 5; course += 1) if (!used.has(String(course))) return String(course);
  return "5";
}

function isLimitedCapacityHospital(hospital) {
  return LIMITED_HOSPITAL_NAMES.has(String(hospital?.name || "").replace(/\s+/g, ""));
}

function findCapacityConflict(candidate) {
  const hospital = getHospital(candidate.hospitalId);
  if (!isLimitedCapacityHospital(hospital)) return null;
  for (let day = parseDate(candidate.startDate); day <= parseDate(candidate.endDate); day = addDays(day, 1)) {
    if (!isCountedPracticumDate(day)) continue;
    const value = toDateInputValue(day);
    const overlaps = state.schedules.filter((schedule) => (
      schedule.id !== candidate.id &&
      schedule.hospitalId === candidate.hospitalId &&
      schedule.startDate <= value &&
      schedule.endDate >= value
    ));
    if (overlaps.length + 1 > LIMITED_HOSPITAL_CAPACITY) {
      return { date: value, hospitalName: hospital.name, count: overlaps.length + 1, students: overlaps.map((schedule) => getStudent(schedule.studentId)?.name || "院生未登録") };
    }
  }
  return null;
}

function renderOptions() {
  els.scheduleStudent.innerHTML = state.students.map((student) => `<option value="${student.id}">${escapeHtml(student.name)}</option>`).join("");
  els.scheduleHospital.innerHTML = state.hospitals.map((hospital) => `<option value="${hospital.id}">${escapeHtml(hospital.name)}</option>`).join("");
  if (!els.editingScheduleId.value && els.scheduleStudent.value) els.scheduleCourse.value = nextCourseForStudent(els.scheduleStudent.value);
}

function renderEntities() {
  els.studentList.innerHTML = state.students.map((student) => {
    const schedules = state.schedules.filter((schedule) => schedule.studentId === student.id);
    return `<div class="entity-item"><div><strong>${escapeHtml(student.name)}</strong><span>${escapeHtml(student.memo || "メモなし")} / 予定 ${schedules.length}件</span></div><div class="entity-actions"><button data-action="edit-student" data-id="${student.id}" type="button">編集</button><button data-action="delete-student" data-id="${student.id}" type="button">削除</button></div></div>`;
  }).join("") || `<p class="empty">院生が登録されていません。</p>`;
  els.hospitalList.innerHTML = state.hospitals.map((hospital) => {
    const count = state.schedules.filter((schedule) => schedule.hospitalId === hospital.id).length;
    return `<div class="entity-item"><div><strong>${escapeHtml(hospital.name)}</strong><span>${escapeHtml(hospital.memo || "メモなし")} / 予定 ${count}件</span></div><div class="entity-actions"><button data-action="edit-hospital" data-id="${hospital.id}" type="button">編集</button><button data-action="delete-hospital" data-id="${hospital.id}" type="button">削除</button></div></div>`;
  }).join("") || `<p class="empty">施設が登録されていません。</p>`;
}

function statusClass(status) {
  if (status === "完了") return "status-done";
  if (status === "実習中") return "status-active";
  if (status === "延期" || status === "調整中") return "status-warn";
  return "status-planned";
}

function renderTimeline() {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const monthStart = toDateInputValue(new Date(year, month, 1));
  const monthEnd = toDateInputValue(new Date(year, month, daysInMonth));
  const labels = ["日", "月", "火", "水", "木", "金", "土"];
  els.calendarTitle.textContent = `${year}年${month + 1}月 月間スケジュール`;
  els.calendarSubTitle.textContent = `${monthStart.replaceAll("-", "/")} - ${monthEnd.replaceAll("-", "/")}`;
  const header = Array.from({ length: daysInMonth }, (_, index) => {
    const date = new Date(year, month, index + 1);
    const day = date.getDay();
    const holiday = getHolidayName(date);
    const dayClass = day === 0 ? "sunday" : day === 6 ? "saturday" : "";
    return `<div class="timeline-day ${dayClass} ${holiday ? "holiday" : ""}" title="${escapeHtml(holiday)}"><strong>${index + 1}</strong><span>${labels[day]}</span></div>`;
  }).join("");
  const students = state.students.length ? state.students : [{ id: "__empty", name: "院生未登録", memo: "" }];
  const rows = students.map((student) => {
    const schedules = state.schedules.filter((schedule) => schedule.studentId === student.id && schedule.startDate <= monthEnd && schedule.endDate >= monthStart).sort((a, b) => a.course.localeCompare(b.course) || a.startDate.localeCompare(b.startDate));
    const lanes = Math.max(1, schedules.length);
    const totalDays = schedules.reduce((sum, schedule) => sum + countPracticumDays(schedule.startDate > monthStart ? schedule.startDate : monthStart, schedule.endDate < monthEnd ? schedule.endDate : monthEnd), 0);
    const cells = Array.from({ length: daysInMonth }, (_, index) => {
      const date = new Date(year, month, index + 1);
      const day = date.getDay();
      const holiday = getHolidayName(date);
      const dayClass = day === 0 ? "sunday" : day === 6 ? "saturday" : "";
      return `<div class="timeline-cell ${dayClass} ${holiday ? "holiday" : ""}" title="${escapeHtml(holiday)}"></div>`;
    }).join("");
    const bars = schedules.map((schedule, lane) => {
      const startDay = parseDate(schedule.startDate > monthStart ? schedule.startDate : monthStart).getDate();
      const endDay = parseDate(schedule.endDate < monthEnd ? schedule.endDate : monthEnd).getDate();
      return `<button class="timeline-event ${statusClass(schedule.status)}" style="grid-column: ${startDay} / ${endDay + 1}; --lane: ${lane};" data-id="${schedule.id}" type="button">${escapeHtml(`${courseLabel(schedule.course)} ${schedule.title}`)}</button>`;
    }).join("");
    return `<div class="timeline-row" style="--lanes: ${lanes};"><div class="timeline-name"><strong>${escapeHtml(student.name)}</strong><span>${totalDays}日 / ${schedules.length}件</span></div><div class="timeline-track">${cells}${bars}</div></div>`;
  }).join("");
  els.timeline.innerHTML = `<div class="timeline" style="--days:${daysInMonth};"><div class="timeline-header"><div class="timeline-corner">院生</div>${header}</div>${rows}</div>`;
}

function renderSchedules() {
  const query = els.searchInput.value.trim().toLowerCase();
  const schedules = [...state.schedules].sort((a, b) => a.startDate.localeCompare(b.startDate)).filter((schedule) => {
    const text = `${getStudent(schedule.studentId)?.name || ""} ${getHospital(schedule.hospitalId)?.name || ""} ${schedule.title}`.toLowerCase();
    return !query || text.includes(query);
  });
  els.scheduleRows.innerHTML = schedules.map((schedule) => {
    const student = getStudent(schedule.studentId)?.name || "院生未登録";
    const hospital = getHospital(schedule.hospitalId)?.name || "施設未登録";
    return `<tr><td>${escapeHtml(student)}</td><td><span class="course-chip">${escapeHtml(courseLabel(schedule.course))}</span></td><td>${escapeHtml(schedule.title)}</td><td>${escapeHtml(hospital)}</td><td>${formatDate(schedule.startDate)} - ${formatDate(schedule.endDate)}</td><td>${countPracticumDays(schedule.startDate, schedule.endDate)}</td><td><span class="badge">${escapeHtml(schedule.status)}</span></td><td class="actions"><button data-action="edit" data-id="${schedule.id}" type="button">編集</button> <button data-action="delete" data-id="${schedule.id}" type="button">削除</button></td></tr>`;
  }).join("") || `<tr><td colspan="8" class="empty">予定がありません。</td></tr>`;
}

function renderSummary() {
  els.studentCount.textContent = state.students.length;
  els.hospitalCount.textContent = state.hospitals.length;
  els.scheduleCount.textContent = state.schedules.length;
  els.totalDays.textContent = state.schedules.reduce((sum, schedule) => sum + countPracticumDays(schedule.startDate, schedule.endDate), 0);
}

function render() {
  els.excludeWeekends.checked = state.excludeWeekends;
  renderOptions();
  renderEntities();
  renderTimeline();
  renderSchedules();
  renderSummary();
  saveState();
}

function resetStudentForm() {
  els.studentForm.reset();
  els.editingStudentId.value = "";
  els.studentSubmit.textContent = "院生を追加";
  els.cancelStudentEdit.hidden = true;
}

function resetHospitalForm() {
  els.hospitalForm.reset();
  els.editingHospitalId.value = "";
  els.hospitalSubmit.textContent = "施設を追加";
  els.cancelHospitalEdit.hidden = true;
}

function resetScheduleForm() {
  els.scheduleForm.reset();
  els.editingScheduleId.value = "";
  els.cancelScheduleEdit.hidden = true;
  els.scheduleForm.querySelector(".primary").textContent = "予定を保存";
  if (els.scheduleStudent.value) els.scheduleCourse.value = nextCourseForStudent(els.scheduleStudent.value);
}

function editSchedule(schedule) {
  els.editingScheduleId.value = schedule.id;
  els.scheduleStudent.value = schedule.studentId;
  els.scheduleHospital.value = schedule.hospitalId;
  els.scheduleCourse.value = schedule.course;
  els.scheduleTitle.value = schedule.title;
  els.startDate.value = schedule.startDate;
  els.endDate.value = schedule.endDate;
  els.scheduleStatus.value = schedule.status;
  els.scheduleNote.value = schedule.note;
  els.cancelScheduleEdit.hidden = false;
  els.scheduleForm.querySelector(".primary").textContent = "変更を保存";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function downloadFile(filename, mimeType, content) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

els.studentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const student = { id: els.editingStudentId.value || crypto.randomUUID(), name: els.studentName.value.trim(), memo: els.studentMemo.value.trim() };
  const index = state.students.findIndex((item) => item.id === student.id);
  if (index >= 0) state.students[index] = student;
  else state.students.push(student);
  resetStudentForm();
  render();
});

els.studentList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const student = getStudent(button.dataset.id);
  if (!student) return;
  if (button.dataset.action === "edit-student") {
    els.editingStudentId.value = student.id;
    els.studentName.value = student.name;
    els.studentMemo.value = student.memo || "";
    els.studentSubmit.textContent = "変更を保存";
    els.cancelStudentEdit.hidden = false;
    return;
  }
  const linked = state.schedules.filter((schedule) => schedule.studentId === student.id).length;
  if (linked && !confirm(`${student.name}さんの実習予定${linked}件も削除します。よろしいですか？`)) return;
  state.students = state.students.filter((item) => item.id !== student.id);
  state.schedules = state.schedules.filter((schedule) => schedule.studentId !== student.id);
  render();
});

els.hospitalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const hospital = { id: els.editingHospitalId.value || crypto.randomUUID(), name: els.hospitalName.value.trim(), memo: els.hospitalMemo.value.trim() };
  const index = state.hospitals.findIndex((item) => item.id === hospital.id);
  if (index >= 0) state.hospitals[index] = hospital;
  else state.hospitals.push(hospital);
  resetHospitalForm();
  render();
});

els.hospitalList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const hospital = getHospital(button.dataset.id);
  if (!hospital) return;
  if (button.dataset.action === "edit-hospital") {
    els.editingHospitalId.value = hospital.id;
    els.hospitalName.value = hospital.name;
    els.hospitalMemo.value = hospital.memo || "";
    els.hospitalSubmit.textContent = "変更を保存";
    els.cancelHospitalEdit.hidden = false;
    return;
  }
  if (state.schedules.some((schedule) => schedule.hospitalId === hospital.id)) {
    alert("この施設は実習予定で使用中です。先に予定を変更してください。");
    return;
  }
  state.hospitals = state.hospitals.filter((item) => item.id !== hospital.id);
  render();
});

els.scheduleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (parseDate(els.endDate.value) < parseDate(els.startDate.value)) {
    alert("終了日は開始日以降にしてください。");
    return;
  }
  const schedule = {
    id: els.editingScheduleId.value || crypto.randomUUID(),
    studentId: els.scheduleStudent.value,
    hospitalId: els.scheduleHospital.value,
    course: els.scheduleCourse.value,
    title: els.scheduleTitle.value,
    startDate: els.startDate.value,
    endDate: els.endDate.value,
    status: els.scheduleStatus.value,
    note: els.scheduleNote.value.trim(),
  };
  const conflict = findCapacityConflict(schedule);
  if (conflict) {
    alert(`${conflict.hospitalName}は受け入れ上限が${LIMITED_HOSPITAL_CAPACITY}名です。\n${formatDate(conflict.date)}に${conflict.count}名の実習が重なります。\n既存登録: ${conflict.students.join("、")}`);
    return;
  }
  const index = state.schedules.findIndex((item) => item.id === schedule.id);
  if (index >= 0) state.schedules[index] = schedule;
  else state.schedules.push(schedule);
  resetScheduleForm();
  render();
});

els.scheduleRows.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const schedule = state.schedules.find((item) => item.id === button.dataset.id);
  if (!schedule) return;
  if (button.dataset.action === "delete") {
    state.schedules = state.schedules.filter((item) => item.id !== schedule.id);
    render();
    return;
  }
  editSchedule(schedule);
});

els.timeline.addEventListener("click", (event) => {
  const button = event.target.closest(".timeline-event");
  if (!button) return;
  const schedule = state.schedules.find((item) => item.id === button.dataset.id);
  if (schedule) editSchedule(schedule);
});

els.excludeWeekends.addEventListener("change", () => {
  state.excludeWeekends = els.excludeWeekends.checked;
  render();
});
els.scheduleStudent.addEventListener("change", () => {
  if (!els.editingScheduleId.value) els.scheduleCourse.value = nextCourseForStudent(els.scheduleStudent.value);
});
els.searchInput.addEventListener("input", renderSchedules);
els.cancelStudentEdit.addEventListener("click", resetStudentForm);
els.cancelHospitalEdit.addEventListener("click", resetHospitalForm);
els.cancelScheduleEdit.addEventListener("click", resetScheduleForm);
document.querySelector("#prevMonth").addEventListener("click", () => {
  calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
  renderTimeline();
});
document.querySelector("#nextMonth").addEventListener("click", () => {
  calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
  renderTimeline();
});
document.querySelector("#exportExcel").addEventListener("click", () => {
  const header = ["院生", "クール", "実習名", "実習施設", "開始日", "終了日", "実習日数", "状態", "備考"];
  const rows = state.schedules.map((schedule) => [getStudent(schedule.studentId)?.name || "", courseLabel(schedule.course), schedule.title, getHospital(schedule.hospitalId)?.name || "", schedule.startDate, schedule.endDate, countPracticumDays(schedule.startDate, schedule.endDate), schedule.status, schedule.note]);
  const html = `<html><head><meta charset="utf-8"></head><body><table>${[header, ...rows].map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</table></body></html>`;
  downloadFile("実習スケジュール.xls", "application/vnd.ms-excel;charset=utf-8", html);
});

render();
