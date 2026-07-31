export type Question = {
  id: number
  question: string
  options: string[]
  answer: number
  sweetNote: string
}

// THAY NỘI DUNG TẠI ĐÂY:
// answer là vị trí đáp án đúng, bắt đầu từ 0 (0 = A, 1 = B, 2 = C, 3 = D).
export const questions: Question[] = [
  {
    id: 1,
    question: 'Điều gì làm một ngày bình thường bỗng trở nên thật đặc biệt?',
    options: ['Một tách cà phê', 'Một tin nhắn từ em', 'Trời không mưa', 'Được ngủ nướng'],
    answer: 1,
    sweetNote: 'Chỉ một dòng tin nhắn của em cũng đủ làm cả ngày của anh dịu dàng hơn.',
  },
  {
    id: 2,
    question: 'Nếu tình yêu của chúng mình là một hành tinh, nó sẽ có màu gì?',
    options: ['Hồng hoàng hôn', 'Xám khói', 'Xanh lá', 'Trắng tinh'],
    answer: 0,
    sweetNote: 'Màu hồng của những chiều mình ở cạnh nhau, bình yên và thật ấm áp.',
  },
  {
    id: 3,
    question: 'Món quà tuyệt nhất trong một buổi hẹn là gì?',
    options: ['Hoa thật lớn', 'Quà đắt tiền', 'Thời gian trọn vẹn bên nhau', 'Một bữa tối sang trọng'],
    answer: 2,
    sweetNote: 'Vì khi ở bên em, mọi khoảnh khắc đều đã là một món quà.',
  },
  {
    id: 4,
    question: 'Anh muốn cùng em đi đến đâu nhất?',
    options: ['Một thành phố thật xa', 'Bất cứ đâu, miễn là cùng nhau', 'Một bãi biển', 'Một ngọn núi'],
    answer: 1,
    sweetNote: 'Địa điểm không quan trọng, người đồng hành mới là điều làm hành trình đáng nhớ.',
  },
  {
    id: 5,
    question: 'Khi em buồn, anh muốn làm gì đầu tiên?',
    options: ['Kể chuyện cười', 'Đưa em đồ ăn', 'Lặng lẽ ôm em', 'Rủ em đi chơi'],
    answer: 2,
    sweetNote: 'Có những lúc chẳng cần lời nào cả, một cái ôm sẽ nói thay tất cả.',
  },
  {
    id: 6,
    question: 'Âm thanh nào dễ thương nhất?',
    options: ['Tiếng mưa', 'Tiếng sóng biển', 'Tiếng em cười', 'Tiếng chuông gió'],
    answer: 2,
    sweetNote: 'Nụ cười của em luôn là giai điệu anh muốn nghe thêm thật nhiều lần.',
  },
  {
    id: 7,
    question: 'Điều nhỏ bé nào anh luôn nhớ?',
    options: ['Cách em gọi tên anh', 'Màu áo hôm qua', 'Món ăn buổi sáng', 'Con đường về nhà'],
    answer: 0,
    sweetNote: 'Tên anh qua giọng em nghe lúc nào cũng thật khác — thật thân thương.',
  },
  {
    id: 8,
    question: 'Nếu được giữ lại một khoảnh khắc mãi mãi, đó sẽ là gì?',
    options: ['Một chuyến du lịch', 'Lần đầu mình gặp nhau', 'Một ngày sinh nhật', 'Một buổi xem phim'],
    answer: 1,
    sweetNote: 'Khoảnh khắc ấy đã mở đầu cho câu chuyện mà anh luôn muốn viết tiếp.',
  },
  {
    id: 9,
    question: 'Trong mắt anh, em giống điều gì nhất?',
    options: ['Một vì sao nhỏ', 'Một cơn mưa', 'Một quyển sách', 'Một bản đồ'],
    answer: 0,
    sweetNote: 'Một vì sao nhỏ nhưng đủ sức soi sáng cả vũ trụ của anh.',
  },
  {
    id: 10,
    question: 'Công thức của một buổi tối hoàn hảo là gì?',
    options: ['Phim hay và đồ ăn ngon', 'Một nơi thật đông vui', 'Hai đứa, vài câu chuyện và thật nhiều bình yên', 'Ngủ thật sớm'],
    answer: 2,
    sweetNote: 'Chẳng cần kế hoạch cầu kỳ, có em là mọi thứ đã vừa vặn.',
  },
  {
    id: 11,
    question: 'Ai là người đáng yêu nhất trong vũ trụ này?',
    options: ['Chú mèo hàng xóm', 'Người đang đọc câu hỏi này', 'Một nhân vật hoạt hình', 'Chưa xác định'],
    answer: 1,
    sweetNote: 'Đáp án này không cần suy nghĩ đâu nha — luôn luôn là em.',
  },
  {
    id: 12,
    question: 'Anh thích mùa nào nhất khi có em bên cạnh?',
    options: ['Mùa xuân', 'Mùa hè', 'Mùa thu', 'Mùa nào cũng được'],
    answer: 3,
    sweetNote: 'Có em rồi, mùa nào cũng có lý do để trở nên đáng mong chờ.',
  },
  {
    id: 13,
    question: 'Khoảng cách lý tưởng giữa hai đứa là bao nhiêu?',
    options: ['Một thành phố', 'Một cánh tay', 'Một kilomet', 'Không có khoảng cách'],
    answer: 3,
    sweetNote: 'Gần thêm một chút nữa nhé, vì anh vẫn còn một cái ôm dành cho em.',
  },
  {
    id: 14,
    question: 'Nếu em là một bài hát, anh sẽ làm gì?',
    options: ['Nghe một lần', 'Thêm vào playlist', 'Để chế độ lặp vô hạn', 'Gửi cho bạn bè'],
    answer: 2,
    sweetNote: 'Một giai điệu yêu thích thì tất nhiên phải nghe cả đời rồi.',
  },
  {
    id: 15,
    question: 'Kế hoạch dài hạn dễ thương nhất là gì?',
    options: ['Nuôi một bé mèo', 'Đi thật nhiều nơi', 'Cùng nhau già đi', 'Trang trí một căn phòng'],
    answer: 2,
    sweetNote: 'Anh mong sau thật nhiều năm, người ngồi cạnh anh vẫn là em.',
  },
  {
    id: 16,
    question: 'Khi mình giận nhau, điều quan trọng nhất là gì?',
    options: ['Ai đúng ai sai', 'Im lặng thật lâu', 'Vẫn chọn lắng nghe và yêu thương', 'Ăn một món ngon'],
    answer: 2,
    sweetNote: 'Mình có thể khác nhau, nhưng đừng bao giờ quên rằng mình cùng một đội.',
  },
  {
    id: 17,
    question: 'Tin nhắn anh muốn gửi em mỗi sáng là gì?',
    options: ['Dậy chưa?', 'Ăn sáng nhé', 'Chúc em một ngày dịu dàng', 'Cả ba câu trên'],
    answer: 3,
    sweetNote: 'Và thêm một câu nữa: hôm nay anh vẫn yêu em rất nhiều.',
  },
  {
    id: 18,
    question: 'Nếu có một điều ước dành cho chúng mình, anh sẽ ước gì?',
    options: ['Luôn đủ kiên nhẫn để hiểu nhau', 'Luôn gặp may', 'Có thật nhiều quà', 'Không bao giờ trời mưa'],
    answer: 0,
    sweetNote: 'Tình yêu đẹp nhất không cần hoàn hảo, chỉ cần hai người luôn muốn hiểu nhau.',
  },
  {
    id: 19,
    question: 'Điều gì khiến anh thấy mình may mắn?',
    options: ['Trúng một món quà', 'Gặp được em giữa rất nhiều người', 'Có một ngày nghỉ', 'Tìm được món ngon'],
    answer: 1,
    sweetNote: 'Giữa hàng tỷ người, chúng mình đã tìm thấy nhau. Thật kỳ diệu, phải không?',
  },
  {
    id: 20,
    question: 'Câu cuối cùng: em có biết mình được yêu nhiều đến mức nào không?',
    options: ['Một chút', 'Khá nhiều', 'Nhiều như những vì sao', 'Không thể nào đong đếm'],
    answer: 3,
    sweetNote: 'Đúng rồi! Vì chẳng có con số nào đủ lớn để đo hết tình yêu anh dành cho em.',
  },
]
