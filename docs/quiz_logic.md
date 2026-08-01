# Mô hình dữ liệu và logic quiz

## Schema câu hỏi

`Question` là discriminated union dựa trên trường `type`:

```ts
type ChoiceQuestion = {
  id: number
  type: 'choice'
  question: string
  options: string[]
  correctAnswer: number
  sweetNote: string
}

type TextQuestion = {
  id: number
  type: 'text'
  question: string
  correctAnswer: string[]
  sweetNote: string
}

type Question = ChoiceQuestion | TextQuestion
```

| Trường | Ràng buộc |
|---|---|
| `id` | Duy nhất trong toàn bộ mảng. ID `14` và `15` dành cho hai câu text cuối. |
| `type` | Chỉ nhận `'choice'` hoặc `'text'`. |
| `question` | Chuỗi không rỗng. |
| `options` | Chỉ tồn tại ở câu choice; UI gắn nhãn từ A theo vị trí sau shuffle. |
| `correctAnswer` | Choice dùng chỉ số zero-based; text dùng danh sách chuỗi được chấp nhận. |
| `sweetNote` | Nội dung modal sau khi trả lời đúng. |

Dữ liệu nguồn nằm tại `src/data/questions.ts`. Tổng số câu luôn lấy từ `questions.length`.

## Thứ tự và xáo trộn

`createQuiz()` chia dữ liệu theo loại:

1. Lấy 13 câu choice, xáo trộn thứ tự bằng Fisher–Yates.
2. Xáo trộn options của từng câu choice và tính lại `correctAnswer` theo `originalIndex`.
3. Nối các câu text theo thứ tự dữ liệu nguồn vào cuối mảng.

Kết quả: câu ID `14` luôn ở vị trí 14 và câu ID `15` luôn ở vị trí 15. Không shuffle toàn bộ `questions`, vì thao tác đó sẽ phá ràng buộc vị trí hai câu text.

`useMemo(createQuiz, [])` chỉ tạo thứ tự một lần cho mỗi lần mount `QuizScreen`.

## Kiểm tra đáp án

### Câu choice

- Khóa các lựa chọn ngay sau một click để tránh tạo nhiều timer.
- Đúng: giữ trạng thái chọn `260 ms`, sau đó mở modal và chạy confetti.
- Sai: hiển thị feedback, rung card và mở lại lựa chọn sau `520 ms`.

### Câu text

Input được chuẩn hóa trước khi so sánh:

1. Unicode NFC.
2. Bỏ khoảng trắng đầu/cuối.
3. Gộp nhiều khoảng trắng liên tiếp thành một.
4. Chuyển về chữ thường theo locale `vi-VN`.

Vì vậy `Có`, `có` và các biến thể khác nhau về hoa/thường được xem là giống nhau. Tên `Trần Quang Huy` cũng được so sánh không phân biệt hoa/thường. Dấu tiếng Việt vẫn phải đúng.

## Hệ thống lượt sai

- Mỗi phiên quiz bắt đầu với `MAX_LIVES = 5`; số lượt này dùng chung cho toàn bộ câu hỏi.
- Mỗi lựa chọn choice sai hoặc mỗi lần submit câu text không khớp làm mất đúng 1 lượt, kích hoạt hiệu ứng tim vỡ và rung card.
- Submit text rỗng chỉ hiển thị nhắc nhở, không được tính là một câu trả lời sai và không mất lượt.
- Sau một lựa chọn choice sai, các lựa chọn bị khóa trong `520 ms` rồi mới cho thử lại, tránh click lặp làm mất nhiều lượt trong cùng một lần chọn.
- Khi số lượt về 0, modal game over khóa quiz. **Chơi lại từ đầu** tạo lại thứ tự quiz, đưa tiến độ về câu 1 và khôi phục đủ 5 lượt.
- Reset quiz chỉ thay state trong `QuizScreen`, không remount `App` và không tác động tới audio đang phát.

## Tiến độ và hoàn tất

```text
progressPercent = ((currentIndex + 1) / quiz.length) × 100
```

Chỉ đáp án đúng mới mở modal và cho phép sang câu tiếp theo. Câu text ID `15` là câu cuối; nút trong modal thành công gọi `onComplete` để mở thư.

## Cách sửa dữ liệu

1. Sửa duy nhất `src/data/questions.ts`.
2. Dùng `id` chưa tồn tại và đúng nhánh schema theo `type`.
3. Với choice, đặt `correctAnswer` theo vị trí option nguồn, bắt đầu từ `0`.
4. Với text, khai báo ít nhất một chuỗi hợp lệ trong `correctAnswer`.
5. Nếu thêm hoặc bớt câu, cập nhật `createQuiz()` nếu ràng buộc vị trí cuối thay đổi.
6. Chạy `npm run lint` và `npm run build`.

## Checklist kiểm tra

- Không hiển thị đáp án hoặc ghi chú đáp án trong UI.
- Dữ liệu nguồn không bị mutate.
- Mỗi câu choice vẫn ánh xạ đúng đáp án sau khi shuffle options.
- Câu ID `14` và `15` luôn ở đúng hai vị trí cuối.
- Input rỗng hoặc sai không tăng tiến độ.
- Câu cuối chỉ gọi `onComplete` sau đáp án đúng.
