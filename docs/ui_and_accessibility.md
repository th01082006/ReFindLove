# Giao diện và accessibility

## Hệ thống giao diện

Theme dùng nền galaxy tối, màu nhấn hồng/tím, glassmorphism cho quiz/modal và nền giấy sáng cho thư. Tailwind được cấu hình tại `tailwind.config.js`; phần lớn component styling và animation hiện được định nghĩa trong `src/index.css`.

Font chính:

- `Be Vietnam Pro`: giao diện và nội dung quiz.
- `Dancing Script`: bức thư và chú thích Polaroid.

Cả hai được tải từ Google Fonts trong `index.html`. Font fallback vẫn phải giữ để trang đọc được khi request font thất bại.

## Responsive

Breakpoint tùy chỉnh chính nằm tại `max-width: 650px` trong `src/index.css`:

- Quiz đổi từ lưới hai cột sang một cột.
- Nhãn chữ của music control được ẩn.
- Polaroid đổi từ ba cột sang một cột.
- Padding và cỡ chữ thư giảm cho màn hình nhỏ.

Khi thêm component, kiểm tra tối thiểu ở chiều rộng `320 px`, `650 px` và desktop. Không dùng kích thước cố định khiến nội dung tiếng Việt bị cắt.

## Chuyển động

`@media (prefers-reduced-motion: reduce)` rút ngắn animation/transition và hiển thị trực tiếp các block cuộn. Hiệu ứng mới phải có trạng thái giảm chuyển động tương đương và không được chặn người dùng hoàn thành flow.

Các chuyển động liên quan JavaScript được liệt kê tại [date_logic.md](date_logic.md). Animation thuần CSS nằm cuối `src/index.css`.

## Accessibility hiện có

- Nút dùng phần tử `<button>` và có focus ring qua `:focus-visible`.
- Progress bar khai báo `role="progressbar"` cùng `aria-valuemin`, `aria-valuemax`, `aria-valuenow`.
- Modal đúng khai báo `role="dialog"`, `aria-modal="true"` và tự focus nút tiếp theo.
- `sweetNote` hiện dần theo từng ký tự; screen reader vẫn nhận cả câu qua nhãn đầy đủ và chế độ giảm chuyển động bỏ qua thời gian chờ.
- Feedback sai nằm trong vùng `aria-live="polite"`.
- Cụm 5 tim có nhãn tổng hợp thông báo số lượt còn lại; từng biểu tượng trang trí được ẩn khỏi screen reader.
- Modal hết lượt dùng `role="dialog"`, `aria-modal`, liên kết tiêu đề/mô tả và tự focus nút chơi lại.
- Câu text dùng `<form>`, label liên kết trực tiếp với input và hỗ trợ submit bằng phím Enter.
- Music control có `aria-label` thay đổi theo trạng thái.
- Hiệu ứng trang trí dùng `aria-hidden="true"`.
- Ảnh bay và mưa tim không nhận pointer event; khi giảm chuyển động, hai hiệu ứng được bỏ qua nhưng thông báo gửi ôm vẫn xuất hiện.
- Bức thư dùng `<article>` và ảnh dùng caption làm alt text.

## Checklist khi sửa UI

1. Dùng bàn phím đi hết các nút theo thứ tự hợp lý.
2. Xác nhận focus nhìn thấy được trên nền tối và nền sáng.
3. Kiểm tra modal không cho thao tác với câu hỏi phía sau.
4. Kiểm tra nội dung với font fallback và khi Google Fonts không tải được.
5. Bật reduced motion và xác nhận không có nội dung bị giữ ở `opacity: 0`.
6. Kiểm tra độ tương phản của text phụ, error và trạng thái disabled.
7. Chạy `npm run lint` và `npm run build` trước khi bàn giao.
