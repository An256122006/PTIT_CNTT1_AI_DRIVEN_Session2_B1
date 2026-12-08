'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    const maxId = parsed.reduce((m, item) => Math.max(m, item.id || 0), 0);
    return { nextId: maxId + 1, items: parsed };
  }
  return {
    nextId: Number.isInteger(parsed.nextId) ? parsed.nextId : 1,
    items: Array.isArray(parsed.items) ? parsed.items : [],
  };
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseId(raw) {
  if (!raw || !/^\d+$/.test(raw)) return null;
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function isValidDateString(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    return false;
  }
  const [year, month, day] = str.split('-').map(Number);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  );
}

function handleAdd(args) {
  const title = args[0];
  if (typeof title !== 'string' || title.trim() === '') {
    fail('Tên việc không được rỗng.');
  }
  let due = null;
  if (args.length > 1) {
    if (args[1] !== '--due' || args.length !== 3) {
      fail('Cú pháp hợp lệ: add "<tên>" [--due YYYY-MM-DD].');
    }
    if (!isValidDateString(args[2])) {
      fail('Ngày hạn phải có thật và đúng dạng YYYY-MM-DD.');
    }
    due = args[2];
  }
  const data = loadData();
  const id = data.nextId;
  data.nextId += 1;
  const item = { id, title, done: false };
  if (due !== null) {
    item.due = due;
  }
  data.items.push(item);
  saveData(data);
  console.log(`Đã thêm #${id}: ${title}`);
}

function handleList() {
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.items].sort((a, b) => a.id - b.id);
  for (const item of sorted) {
    const box = item.done ? '[x]' : '[ ]';
    const dueSuffix = item.due ? ` (hạn ${item.due})` : '';
    console.log(`#${item.id} ${box} ${item.title}${dueSuffix}`);
  }
}

function handleDone(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.title}`);
}

function handleRename(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const newTitle = args[1];
  if (typeof newTitle !== 'string' || newTitle.trim() === '') {
    fail('Tên việc mới không được rỗng.');
  }
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.title}`);
}

function handleDelete(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const data = loadData();
  const idx = data.items.findIndex((t) => t.id === id);
  if (idx === -1) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.items.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
}

function main() {
  const [command, ...args] = process.argv.slice(2);
  if (command === 'add') {
    handleAdd(args);
  } else if (command === 'list') {
    handleList();
  } else if (command === 'done') {
    handleDone(args);
  } else if (command === 'rename') {
    handleRename(args);
  } else if (command === 'delete') {
    handleDelete(args);
  } else {
    fail('Lệnh không hợp lệ. Dùng: add, list, done, rename, delete.');
  }
}

main();
