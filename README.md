# TOEIC Part 5 · Lý thuyết (React)

Trang học lý thuyết TOEIC Part 5 theo phương pháp Feynman, viết bằng React + Vite.

## Chạy

```bash
npm install
npm run dev      # mở http://localhost:5173
npm run build    # xuất bản tĩnh vào dist/ (mở được trên GitHub Pages, Netlify…)
```

## Cấu trúc

- `src/content/*.jsx` — nội dung từng bài (sửa chữ trực tiếp ở đây)
- `src/data/pages.js` — danh sách bài, tiêu đề, màu nhấn, đáp án quiz
- `src/data/notes.js` — câu hỏi tự kiểm tra của trang Ghi chú
- `src/components/` — khung trang (thanh bên, chế độ sáng/tối, cỡ chữ) và các khối tương tác (quiz, công cụ dò chỗ trống, checklist)
- `src/styles/` — giao diện: `base.css` (bảng màu), `layout.css`, `content.css`
- `legacy/` — bản HTML cũ, giữ lại để đối chiếu

Khi thêm câu quiz mới vào một bài, nhớ cập nhật chuỗi `answers` của bài đó trong `src/data/pages.js`.
