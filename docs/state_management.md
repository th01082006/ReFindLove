# Quản lý trạng thái

## Chiến lược hiện tại

Dự án chỉ dùng React local state, `useRef`, `useMemo` và `useEffect`. Không có Context, reducer, external store hoặc persistence. Mỗi lần reload là một phiên mới.

## State ownership

| Owner | State/ref | Ý nghĩa |
|---|---|---|
| `App` | `screen` | Màn hiện tại: `intro`, `quiz` hoặc `letter`. |
| `App` | `isTransitioning` | Thêm class fade-out trước khi đổi màn. |
| `App` | `isMusicPlaying` | Trạng thái phát nhạc được phản ánh trên UI. |
| `App` | `musicError` | Khóa thao tác phát khi asset audio lỗi. |
| `App` | `audioRef` | Tham chiếu trực tiếp đến `<audio>`. |
| `IntroScreen` | `messageIndex` | Vị trí câu đang hiển thị trong chuỗi lời chào. |
| `IntroScreen` | `messagePhase` | Pha chuyển động của câu: ẩn, đi vào, giữ hoặc đi ra. |
| `IntroScreen` | `isComplete` | Cho phép hiển thị và focus nút xác minh sau khi câu cuối vào hoàn tất. |
| `QuizScreen` | `quiz` | Bản sao câu hỏi và đáp án đã xáo trộn cho phiên hiện tại. |
| `QuizScreen` | `currentIndex` | Vị trí câu hỏi hiện tại, bắt đầu từ `0`. |
| `QuizScreen` | `selectedOption` | Lựa chọn gần nhất hoặc `null`. |
| `QuizScreen` | `textAnswer` | Giá trị đang nhập cho câu hỏi dạng text. |
| `QuizScreen` | `isAnswerPending` | Khóa submit trong lúc chờ mở modal của đáp án đúng. |
| `QuizScreen` | `isCorrect` | Điều khiển modal thành công và khóa lựa chọn. |
| `QuizScreen` | `errorMessage` | Feedback khi chọn sai. |
| `QuizScreen` | `shakeCount` | Đổi `key` để kích hoạt lại animation rung. |
| `QuizScreen` | `answerTimerRef` | Timer duy nhất cho trạng thái đúng/sai; được clear khi unmount. |
| `FinalScreen` | `isEnvelopeOpen` | Kích hoạt chuỗi CSS mở thư. |
| `FinalScreen` | `heartDrops` | Danh sách hạt tim tạm thời. |
| `FinalScreen` | `showHugMessage` | Điều khiển toast gửi ôm. |
| `useInView` | `isVisible` | Chỉ chuyển `false → true` một lần cho mỗi block. |

## Chuyển trạng thái quan trọng

### Chuyển màn hình

Chỉ `App.changeScreen(nextScreen)` được đổi màn. Hàm bật `isTransitioning`, đợi animation fade-out, cập nhật `screen`, cuộn lên đầu trang rồi bỏ trạng thái chuyển cảnh.

Không gọi `setScreen` trực tiếp từ component con. Component con chỉ phát callback `onVerify` hoặc `onComplete`.

### Trả lời quiz

```text
idle
├── choice sai → feedback + shake → đợi 520 ms → cho phép chọn lại
├── text sai/rỗng → feedback + shake → giữ input để sửa
└── đáp án đúng → khóa đáp án → đợi 260 ms → modal
    ├── còn câu → tăng currentIndex và reset state câu
    └── câu cuối → gọi onComplete
```

### Audio

`isMusicPlaying` phải phản ánh kết quả thật của `audio.play()`/`audio.pause()`. Không đặt `true` trước khi promise từ `play()` resolve. Lỗi autoplay ban đầu là bình thường; lỗi tải file được xử lý qua `onError`.

## Quy tắc khi mở rộng state

- State chỉ dùng trong một component phải ở lại component đó.
- Dữ liệu có thể suy ra như `progress` và `isLastQuestion` không được lưu thành state riêng.
- Không mutate `questions`; luôn tạo bản sao trước khi xáo trộn.
- Không thêm persistence nếu chưa thay đổi yêu cầu reload-reset.
- Nếu thêm timer hoặc subscription trong `useEffect`, luôn trả về cleanup.
- Chỉ cân nhắc reducer khi một component có nhiều transition phụ thuộc nhau và local state riêng lẻ gây ra trạng thái không hợp lệ.
