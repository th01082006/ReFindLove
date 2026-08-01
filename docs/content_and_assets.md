# Nội dung và tài nguyên tĩnh

## Bản đồ nội dung

| Nội dung | Vị trí chỉnh sửa |
|---|---|
| Chuỗi câu chào Intro | Mảng `introMessages` trong `src/components/IntroScreen.tsx`. |
| Câu hỏi, đáp án, lời nhắn đúng | `src/data/questions.ts`. |
| Nội dung bức thư | JSX trong `src/components/FinalScreen.tsx`. |
| Danh sách ảnh và chú thích | Hằng `memories` trong `src/components/FinalScreen.tsx`. |
| Ảnh kỷ niệm | `public/images/`. |
| Nhạc nền | `public/music/love-song.mp3`. |
| Tiêu đề và metadata trang | `index.html`. |

## Thay ảnh kỷ niệm

Ba ảnh kỷ niệm hiện là `bencanhnhau.jpg`, `bencanhthatlau.jpg` và `landaugapmat.jpg`.

Hiệu ứng **Gửi một cái ôm** dùng danh sách `floatingImageSources` trong `FinalScreen.tsx`. Danh sách hiện gồm toàn bộ `anh1.jpg`–`anh15.jpg` và ba ảnh kỷ niệm trên. Trình duyệt không thể tự liệt kê thư mục `public/images/` ở runtime, vì vậy khi thêm hoặc xóa ảnh dùng cho hiệu ứng bay phải cập nhật danh sách này.

1. Đặt file mới trong `public/images/`.
2. Cập nhật `src`, `caption` và class xoay trong mảng `memories`.
3. Dùng đường dẫn bắt đầu bằng `/images/`.
4. Giữ `caption` có ý nghĩa vì nó được dùng làm `alt` và `figcaption`.
5. Nén ảnh trước khi commit; ưu tiên WebP/AVIF nếu không cần giữ định dạng gốc.

## Thay nhạc nền

1. Đặt file tại `public/music/love-song.mp3`, hoặc cập nhật đồng thời `src` của `<audio>` nếu đổi tên.
2. Kiểm tra file có thể phát trên Chrome, Safari và trình duyệt mobile mục tiêu.
3. Giữ nút bật/tắt nhạc; không loại bỏ fallback khi autoplay bị chặn.
4. Xác nhận quyền sử dụng file âm thanh trước khi phát hành.
5. Theo dõi kích thước file vì toàn bộ asset được deploy cùng frontend.

## Thay câu hỏi

Không sửa câu hỏi trực tiếp trong `QuizScreen`. Chỉ cập nhật `src/data/questions.ts` và tuân thủ schema trong [quiz_logic.md](quiz_logic.md).

## Thay nội dung thư

Giữ từng đoạn trong một `RevealBlock` để hiệu ứng cuộn tiếp tục hoạt động. Nội dung có cấu trúc đặc biệt dùng các class hiện có:

- `quote-block`: đoạn trích nổi bật.
- `memory-section`: nhóm ảnh Polaroid.
- `letter-signature`: phần ký tên.
- `hug-section`: CTA cuối thư.

Sau khi thay nội dung dài, kiểm tra chiều rộng mobile, khoảng cách giữa đoạn và vị trí CTA.

## Build và đường dẫn asset

Vite sao chép nội dung `public/` vào gốc `dist/`. Ứng dụng được deploy dưới base `/ReFindLove/`, vì vậy code ghép URL public với `import.meta.env.BASE_URL` thay vì viết cứng đường dẫn bắt đầu bằng `/`. Ví dụ:

```text
public/images/memory-1.svg  → dist/images/memory-1.svg
public/music/love-song.mp3  → dist/music/love-song.mp3
```

Không import asset trong `public/` bằng đường dẫn filesystem. Dùng URL như `` `${import.meta.env.BASE_URL}images/example.jpg` `` để hoạt động đúng ở cả dev server và GitHub Pages.
