# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Đinh Trọng An
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (`USAGE`) | Giữ | Thêm `delete <số>` và `clear` vào chuỗi hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ thêm mô tả lệnh vào chuỗi; `node todo.js abc` in `Cách dùng: ... \| delete <số> \| clear` |
| `todo.js` dòng 11–12 (`commands.delete`, `commands.clear`) | Giữ | Nối hai lệnh mới `delete` và `clear` tới `tasks.removeTask` và `tasks.clearDone`, đúng phạm vi | `git show HEAD -- todo.js`: chỉ thêm 2 dòng vào `commands`; `node ../chay_test.js` sau sửa chạy được cả `delete` và `clear` (# pass 28) |
| `src/store.js` dòng 4–5 (`DATA_FILE = 'todos.json'`) | Loại bỏ | Agent tự ý đổi đường dẫn tuyệt đối thành tương đối ngoài yêu cầu, làm hỏng khi chạy từ thư mục khác (vi phạm `HOP_DONG.md`) | `node ../chay_test.js` trước sửa: `not ok 8 - 0.8`; khôi phục bằng `git restore --source=HEAD~1 src/store.js` thì test 0.8 qua |
| `src/tasks.js` dòng 55–61 (`removeTask`) | Sửa | Dùng `Number(idText)` và không kiểm tra `index === -1` nên `splice(-1, 1)` xóa nhầm việc cuối khi id không tồn tại hoặc sai dạng | `node ../chay_test.js` trước sửa: `not ok 21, 22, 23` (`delete 9` in `Đã xóa #3`); sửa dùng `parseId` và kiểm tra `index === -1` thì 3 test đều qua |
| `src/tasks.js` dòng 1 và dòng 67 (`fs.writeJsonSync` trong `clearDone`) | Sửa | Agent bịa hàm `fs.writeJsonSync` không tồn tại trong `node:fs` của Node 22; cần bỏ `require('node:fs')` và dùng `store.save` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` trước sửa báo `TypeError: fs.writeJsonSync is not a function` ở test `4.1, 4.2, 4.3`, sửa sang `store.save` thì qua 28/28 |
| `src/tasks.js` dòng 71 (`module.exports`) | Giữ | Xuất thêm `removeTask` và `clearDone` cùng các hàm cũ, giữ nguyên chữ ký đã duyệt | `git show HEAD -- src/tasks.js`: chỉ thêm 2 tên hàm vào `module.exports`; `node ../chay_test.js`: 28/28 qua |
