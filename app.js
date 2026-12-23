// ---------- W03-P1: โหลดข้อมูลจากไฟล์ JSON ----------
let equipments = [];
function showMessage(text, isError = false) {
const message = document.createElement("p");
message.className = isError ? "message error" : "message";
message.textContent = text;
grid.replaceChildren(message);
}
async function loadEquipments() {
showMessage("กำลังโหลด...");
try {
const response = await fetch("data/equipment.json");
if (!response.ok) {
throw new Error(`โหลดข้อมูลไม่สำเร็จ (HTTP ${response.status})`);
}
equipments = await response.json();
return true;
} catch (error) {
showMessage(error.message, true);
return false;
}
}
// ---------- P2: สร้างการ์ดจากข้อมูล ----------
const grid = document.querySelector("#card-grid");
function createCard(item) {
const card = document.createElement("article");
card.className = "card";
const title = document.createElement("h2");
title.textContent = item.name;
const category = document.createElement("p");
category.className = "category";
category.textContent = "หมวด: " + item.category;
const status = document.createElement("span");
status.className = "status " + item.status;
status.textContent = item.status === "available" ? "ว่าง" : "ถูกยืม";
const button = document.createElement("button");
button.className = "btn";
button.textContent = item.status === "available" ? "ยืม" : "คืน";
button.addEventListener("click", () => toggleStatus(item.id));
card.append(title, category, status, button);
return card;
}
function render(list) {
const cards = list.map(createCard);
grid.replaceChildren(...cards);
}
// ---------- P3: ค้นหา ----------
const searchInput = document.querySelector("#search");
function applyFilters() {
const keyword = searchInput.value.trim().toLowerCase();
const selected = categorySelect.value;
const result = equipments.filter((item) => {
const matchName = item.name.toLowerCase().includes(keyword);
const matchCategory = selected === "" || item.category === selected;
return matchName && matchCategory;
});
render(result);
updateSummary(result);
}
// ---------- P4: กรองตามหมวด และนับจำ นวน ----------
const categorySelect = document.querySelector("#category");
const summary = document.querySelector("#summary");
function fillCategories() {
const categories = [...new Set(equipments.map((item) =>
item.category))];
categories.forEach((name) => {
const option = document.createElement("option");
option.value = name;
option.textContent = name;
categorySelect.append(option);
});
}
function updateSummary(list) {
const available = list.reduce((count, item) => (item.status ===
"available" ? count + 1 : count), 0);
summary.textContent = `ว่าง ${available} / ทั้งหมด ${list.length}`;
}
categorySelect.addEventListener("change", applyFilters);
// ---------- P5: ยืม/คืน และ localStorage ----------
const STORAGE_KEY = "equipment-status";
function toggleStatus(id) {
const item = equipments.find((e) => e.id === id);
item.status = item.status === "available" ? "borrowed" : "available";
saveStatus();
applyFilters();
}
function saveStatus() {
const data = {};
equipments.forEach((item) => {
data[item.id] = item.status;
});
localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function loadStatus() {
const saved = localStorage.getItem(STORAGE_KEY);
if (saved === null) return;
const data = JSON.parse(saved);
equipments.forEach((item) => {
if (data[item.id]) item.status = data[item.id];
});
}
// ---------- เริ่มทำ งาน (ส่วนนี้อยู่ท้ายไฟล์เสมอ) ----------
async function start() {
const ok = await loadEquipments();
if (!ok) return;
loadStatus();
fillCategories();
applyFilters();
}
start();