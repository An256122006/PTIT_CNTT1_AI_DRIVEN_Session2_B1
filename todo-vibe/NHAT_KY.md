# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Đinh Trọng An
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): 2.1.235 (Claude Code)
- Chế độ đã dùng: Manual (manual mode on)
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: # tests 8, # pass 8, # fail 0 | Giữ nguyên `todo.js` vì đáp ứng đủ `HOP_DONG.md` |
| 1 | Không thấy chỗ hỏng (`rename` giữ nguyên trạng thái `[x]`/`[ ]`, từ chối tên rỗng/chỉ khoảng trắng và số sai) | `node ../starter/kiem_thu/chay.js 1`: # tests 12, # pass 12, # fail 0 | Giữ nguyên thay đổi ở `todo.js` |
| 2 | Không thấy chỗ hỏng (kiểm tra ngày thật qua `Date.UTC` không lệch múi giờ; từ chối `2026-02-30`, `10/12/2026`, `--due` thiếu ngày) | `node todo.js add "Nộp" --due 2026-02-30` thoát mã 1; `node ../starter/kiem_thu/chay.js 2`: # tests 19, # pass 19, # fail 0 | Giữ nguyên thay đổi ở `todo.js` |
| 3 | Không thấy chỗ hỏng (`delete` xóa đúng việc, không dùng lại số đã xóa, từ chối số không tồn tại hoặc sai dạng) | `node todo.js delete 2` lần 2 thoát mã 1; `node ../starter/kiem_thu/chay.js 3`: # tests 25, # pass 25, # fail 0 | Giữ nguyên thay đổi ở `todo.js` |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 (`todo.js`) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 (`todo.js`) | 25 / 25 | 25 / 25 | 1 | 0 |
