import type { Equipment, EquipmentStatus } from "./models.js";
// ---------- Service: ดึงข้อมูลอุปกรณ์ ----------
class EquipmentService {
private url: string;
constructor(url: string) {
this.url = url;
}
async getAll(): Promise<Equipment[]> {
const response = await fetch(this.url);
if (!response.ok) {
throw new Error(`โหลดข้อมูลไม่สำเร็จ (HTTP ${response.status})`);
}
return response.json();
}
}
// ---------- ข้อมูลและ element ----------
const service = new EquipmentService("data/equipment.json");
let equipments: Equipment[] = [];
const grid = document.querySelector("#card-grid") as HTMLElement;
const searchInput = document.querySelector("#search") as
HTMLInputElement;
const categorySelect = document.querySelector("#category") as
HTMLSelectElement;
const summary = document.querySelector("#summary") as HTMLElement;
// ---------- โหลดข้อมูล ----------
function showMessage(text: string, isError = false): void {
const message = document.createElement("p");
message.className = isError ? "message error" : "message";
message.textContent = text;
grid.replaceChildren(message);
}
async function loadEquipments(): Promise<boolean> {
showMessage("กำลังโหลด...");
try {
equipments = await service.getAll();
return true;
} catch (error) {
const text = error instanceof Error ? error.message : String(error);
showMessage(text, true);
return false;
}
}
// ---------- สร้างการ์ด ----------
function createCard(item: Equipment): HTMLElement {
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
function render(list: Equipment[]): void {
const cards = list.map(createCard);
grid.replaceChildren(...cards);
}
// ---------- ค้นหา กรอง และสรุป ----------
function fillCategories(): void {
const categories = [...new Set(equipments.map((item) =>
item.category))];
categories.forEach((name) => {
const option = document.createElement("option");
option.value = name;
option.textContent = name;
categorySelect.append(option);
});
}
function updateSummary(list: Equipment[]): void {
const available = list.reduce((count, item) => (item.status ===
"available" ? count + 1 : count), 0);
summary.textContent = `ว่าง ${available} / ทั้งหมด ${list.length}`;
}
function applyFilters(): void {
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
searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
// ---------- เริ่มทำงาน (ส่วนนี้อยู่ท้ายไฟล์เสมอ) ----------
async function start(): Promise<void> {
const ok = await loadEquipments();
if (!ok) return;
loadStatus();
fillCategories();
applyFilters();
}
// ---------- P5: ยืม/คืน และ localStorage ----------
const STORAGE_KEY = "equipment-status";
function toggleStatus(id: number): void {
const item = equipments.find((e) => e.id === id);
if (!item) return;
item.status = item.status === "available" ? "borrowed" : "available";
saveStatus();
applyFilters();
}
function saveStatus(): void {
const data: Record<number, EquipmentStatus> = {};
equipments.forEach((item) => {
data[item.id] = item.status;
});
localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function loadStatus(): void {
const saved = localStorage.getItem(STORAGE_KEY);
if (saved === null) return;
const data: Record<number, EquipmentStatus> = JSON.parse(saved);
equipments.forEach((item) => {
if (data[item.id]) item.status = data[item.id];
});
}
start();
