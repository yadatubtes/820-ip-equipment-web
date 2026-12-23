// ---------- P1: ข้อมูลอุปกรณ์ ----------
const equipments = [
{ id: 1, name: "กล้อง Canon EOS R50", category: "กล้อง", status:
"available" },
{ id: 2, name: "ขาตั้งกล้อง", category: "กล้อง", status: "borrowed" },
{ id: 3, name: "โปรเจกเตอร์ Epson", category: "นำเสนอ", status:
"available" },
{ id: 4, name: "ไมโครโฟนไร้สาย", category: "เสียง", status: "available" },
{ id: 5, name: "Arduino Uno Kit", category: "อิเล็กทรอนิกส์", status:
"borrowed" },
{ id: 6, name: "โน้ตบุ๊ก", category: "คอมพิวเตอร์", status: "available" },
];
console.table(equipments);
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
card.append(title, category, status);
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
const result = equipments.filter((item) =>
item.name.toLowerCase().includes(keyword));
render(result);
}
searchInput.addEventListener("input", applyFilters);
// ---------- เริ่มทำ งาน (ส่วนนี้อยู่ท้ายไฟล์เสมอ) ----------
applyFilters();