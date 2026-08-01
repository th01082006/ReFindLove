# ReFindLove

## 1. Tổng quan dự án (Project Overview)

ReFindLove là single-page application thuần frontend dẫn người dùng qua ba bước: lời chào, bài xác minh trắc nghiệm và bức thư tình. Dữ liệu câu hỏi, nội dung thư, ảnh và nhạc được đóng gói cùng ứng dụng; tải lại trang luôn bắt đầu lại từ màn hình đầu tiên.

## 2. Công nghệ sử dụng (Tech Stack)

- React `18.3.1` và React DOM `18.3.1`
- TypeScript `5.6.3`
- Vite `6.4.3`
- Tailwind CSS `3.4.19`, PostCSS `8.5.25`, Autoprefixer `10.5.4`
- canvas-confetti `1.9.4`
- ESLint `9.39.5` với TypeScript ESLint `8.65.0`

Các phiên bản trên là phiên bản khóa trong `package-lock.json`. Dùng `npm ci` để tái tạo đúng môi trường phụ thuộc.

## 3. Lệnh cho Lập trình viên (Dev Commands)

```bash
# Cài đúng phiên bản từ package-lock.json
npm ci

# Chạy dev server
npm run dev

# Kiểm tra lint
npm run lint

# Type-check và tạo production build trong dist/
npm run build

# Xem production build cục bộ sau khi build
npm run preview

# Build và phát hành thư mục dist/ lên branch gh-pages
npm run deploy
```

## Triển khai GitHub Pages

- Vite dùng base `/ReFindLove/`; các URL ảnh và nhạc ghép với `import.meta.env.BASE_URL` để hoạt động cả ở local lẫn GitHub Pages.
- `npm run deploy` tự chạy production build qua `predeploy`, sau đó đẩy nội dung `dist/` lên branch `gh-pages`.
- GitHub Pages phải được cấu hình nguồn **Deploy from a branch**, branch `gh-pages`, folder `/ (root)`.


## 4. Quy tắc & Ràng buộc Quan trọng (Key Constraints)

- Giữ ứng dụng thuần frontend; không tự thêm backend, tài khoản, lưu trữ hoặc analytics.
- Không lưu tiến độ vào `localStorage`, cookie hoặc URL; reload phải trở về màn `intro`.
- `correctAnswer` của câu choice là chỉ số zero-based; mọi thay đổi shuffle phải bảo toàn ánh xạ đáp án đúng.
- Không hard-code tổng số câu; luôn lấy từ `questions.length`. Giữ câu text ID `14` và `15` ở hai vị trí cuối.
- Không cho phép bỏ qua câu sai hoặc mở thư trước khi tất cả câu hỏi đã được trả lời đúng.
- Giữ nguyên các đường dẫn tài nguyên công khai: `/music/love-song.mp3` và `/images/*`, trừ khi cập nhật đồng bộ code và tài liệu.
- Không giả định autoplay luôn hoạt động; trình duyệt có thể yêu cầu tương tác người dùng trước khi phát âm thanh.
- Mọi hiệu ứng mới phải hỗ trợ mobile và tôn trọng `prefers-reduced-motion`.

## 5. Tài liệu Bổ sung (Additional Documentation)

- [Kiến trúc và luồng ứng dụng](docs/architecture.md)
- [Quản lý trạng thái](docs/state_management.md)
- [Mô hình dữ liệu và logic quiz](docs/quiz_logic.md)
- [Logic thời gian và ngày tháng](docs/date_logic.md)
- [Nội dung và tài nguyên tĩnh](docs/content_and_assets.md)
- [Giao diện và accessibility](docs/ui_and_accessibility.md)
