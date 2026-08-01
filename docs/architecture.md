# Kiến trúc ứng dụng

## Phạm vi

ReFindLove là Vite SPA được render hoàn toàn ở trình duyệt. Dự án không có router, API, backend, database hoặc cơ chế đồng bộ trạng thái.

## Điểm vào và cây component

```text
index.html
└── src/main.tsx
    └── App
        ├── AmbientBackground
        ├── MusicControl
        └── màn hình đang hoạt động
            ├── IntroScreen
            ├── QuizScreen
            └── FinalScreen
                └── RevealBlock → useInView
```

`src/main.tsx` mount React vào `#root`. `src/App.tsx` giữ màn hình hiện tại và chỉ render một trong ba màn hình. Không dùng React Router vì luồng là tuyến tính và không có deep link.

## Trách nhiệm theo module

| Module | Trách nhiệm |
|---|---|
| `src/App.tsx` | Điều phối màn hình, hiệu ứng chuyển cảnh và audio toàn cục. |
| `src/components/IntroScreen.tsx` | Chuỗi câu chào dạng carousel và nút bắt đầu hành trình. |
| `src/components/QuizScreen.tsx` | Render câu choice/text, xáo trộn phần choice, kiểm tra đáp án, tiến độ, feedback và confetti. |
| `src/components/FinalScreen.tsx` | Mở phong thư, nội dung thư, ảnh Polaroid, mưa tim và ảnh kỷ niệm bay khi gửi ôm. |
| `src/components/AmbientBackground.tsx` | Nền sao và tim dùng chung cho toàn ứng dụng. |
| `src/components/MusicControl.tsx` | Hiển thị trạng thái và gửi sự kiện bật/tắt nhạc. |
| `src/hooks/useInView.ts` | Đánh dấu nội dung thư khi đi vào viewport. |
| `src/data/questions.ts` | Type `Question` và dữ liệu quiz. |
| `src/index.css` | Tailwind layers, design tokens, component CSS, animation và responsive. |

## Luồng runtime

1. `App` khởi tạo `screen = 'intro'`; `<audio autoPlay>` và effect cùng yêu cầu phát nhạc ngay khi trang được mở.
2. `IntroScreen` lần lượt hiện và ẩn bốn câu chào; câu cuối được giữ lại rồi mới cho phép nhấn **Xác minh**.
3. Nếu trình duyệt chặn autoplay có âm thanh, tương tác đầu tiên ngay trên màn intro sẽ thử phát lại; `App.startJourney()` vẫn là fallback cuối trước khi chuyển sang `quiz`.
4. `QuizScreen` xáo trộn 13 câu choice và options, sau đó ghim hai câu text ở vị trí 14–15; người chơi có 5 lượt trả lời sai dùng chung cho toàn bài.
5. Đáp án đúng hiển thị modal. Khi hết lượt, modal chơi lại reset về câu 1, tạo lại thứ tự quiz và khôi phục 5 lượt mà không remount `App`.
6. Câu cuối dùng nút **Mở bức thư** gọi `onComplete`; `App` chuyển sang `letter` và `FinalScreen` tự chạy hiệu ứng phong thư cùng nội dung cuộn.
7. `<audio>` là phần tử con trực tiếp, ổn định của `App`, nằm ngoài màn hình đang hoạt động. Vì vậy chuyển màn hoặc reset quiz không tải lại và không đổi vị trí phát nhạc.
8. Reload tạo lại toàn bộ React tree, vì vậy luồng trở về `intro`.

## Ranh giới phụ thuộc

- React quản lý view và local state.
- `canvas-confetti` chỉ được gọi trong hiệu ứng chúc mừng của quiz.
- Tailwind cung cấp utilities/config; phần lớn visual component hiện nằm trong CSS class tùy chỉnh.
- Google Fonts được tải qua `<link>` trong `index.html`; khi offline, trình duyệt dùng font fallback.
- Tệp trong `public/` được Vite phục vụ từ đường dẫn gốc và sao chép nguyên trạng vào `dist/`.

## Khi thêm tính năng

1. Xác định state thuộc component nào; giữ state ở owner thấp nhất có thể.
2. Chỉ nâng state lên `App` nếu nhiều màn hình thật sự cùng sử dụng.
3. Không thêm router hoặc store toàn cục nếu luồng vẫn tuyến tính và state không cần chia sẻ.
4. Cập nhật tài liệu tương ứng khi thay đổi flow, schema câu hỏi, asset path hoặc timing.
