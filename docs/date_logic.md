# Logic thời gian và ngày tháng

## Phạm vi hiện tại

Dự án không có logic ngày lịch, múi giờ, đếm ngày yêu, thời hạn hoặc định dạng ngày. Không có giá trị thời gian nào được lưu hoặc gửi ra ngoài trình duyệt.

`Date.now()` trong `FinalScreen.sendHug()` chỉ tạo phần số nền cho `key` của hạt tim:

```ts
id: Date.now() + index
```

Giá trị này không phải dữ liệu nghiệp vụ và không được hiển thị. Nếu sau này ID phải tồn tại qua phiên hoặc được đồng bộ, thay bằng ID ổn định; không tái sử dụng timestamp này như một ngày nghiệp vụ.

## Timing tương tác hiện tại

| Vị trí | Thời lượng | Mục đích |
|---|---:|---|
| `IntroScreen` | `700 ms` | Thời gian fade/slide-in hoặc fade/slide-out của mỗi câu. |
| `IntroScreen` | `2 s`, `2 s`, `2.6 s` | Thời gian giữ ba câu đầu sau khi hiện hoàn tất. |
| `IntroScreen` | `180 ms` | Khoảng nghỉ giữa lúc câu cũ biến mất và câu mới xuất hiện. |
| `IntroScreen` | Sau `700 ms` vào câu 4 | Hiện nút **Xác minh** khi câu cuối đã xuất hiện hoàn tất. |
| `App.changeScreen` | `420 ms` | Đợi fade-out trước khi đổi màn. |
| `App.changeScreen` | `80 ms` | Bỏ class transition sau khi màn mới render. |
| `QuizScreen` | `260 ms` | Giữ trạng thái chọn đúng trước khi mở modal. |
| `QuizScreen` | `520 ms` | Giữ trạng thái chọn sai của câu choice trước khi reset option. |
| `QuizScreen` | `28 ms/ký tự + 420 ms` | Hiện dần từng ký tự `sweetNote`; chỉ hiện nút tiếp tục sau khi ký tự cuối hoàn tất. |
| `FinalScreen` | `550 ms` | Bắt đầu hiệu ứng mở phong thư sau khi mount. |
| `FinalScreen.sendHug` | `4.2 s` | Thời gian hiển thị toast. |
| `FinalScreen.sendHug` | `6.5 s` | Thời gian giữ danh sách hạt tim. |
| `FinalScreen.sendHug` | `4–7 s/ảnh` | Thời gian mỗi ảnh kỷ niệm bay từ đáy qua mép trên; ảnh được rải trễ nối tiếp nhau. |

Các animation chi tiết khác được khai báo trong `src/index.css`. Khi thay timing JavaScript liên quan đến CSS transition, cập nhật cả hai phía để tránh nội dung đổi trước khi fade-out hoàn tất.

## Quy tắc triển khai logic ngày trong tương lai

Nếu bổ sung ngày kỷ niệm hoặc bộ đếm:

1. Xác định rõ input là ngày theo lịch địa phương hay timestamp tuyệt đối.
2. Lưu ngày lịch dưới dạng `YYYY-MM-DD`; không parse ngầm bằng chuỗi hiển thị theo locale.
3. Xác định múi giờ sản phẩm trước khi tính chênh lệch ngày.
4. Tách hàm tính toán thuần khỏi component và bổ sung test cho giao ngày, cuối tháng, năm nhuận và DST nếu áp dụng.
5. Không dùng `Date.now()` làm ID bền vững hoặc nguồn duy nhất cho ngày đã cấu hình.

## Quản lý timer

- Timer được tạo trong `useEffect` phải được clear trong cleanup.
- Timer từ event handler phải được xem xét khi component có thể unmount trước khi callback chạy.
- Không thêm timer dài để điều khiển dữ liệu nghiệp vụ; animation nên ưu tiên CSS khi phù hợp.
- Tôn trọng `prefers-reduced-motion` khi timing chỉ phục vụ hiệu ứng thị giác.
