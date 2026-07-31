type BaseQuestion = {
  id: number
  question: string
  sweetNote: string
}

export type ChoiceQuestion = BaseQuestion & {
  type: 'choice'
  options: string[]
  correctAnswer: number
}

export type TextQuestion = BaseQuestion & {
  type: 'text'
  correctAnswer: string[]
}

export type Question = ChoiceQuestion | TextQuestion

export const questions: Question[] = [
  {
    id: 1,
    type: 'choice',
    question: 'Loài Hoa Em Thích Là ?',
    options: ['Hoa Mai', 'Hoa Hướng Dương', 'Hoa Anh Đào', 'Nụ Cười Của Anh'],
    correctAnswer: 1,
    sweetNote:
      "Trước đây anh nhớ có một lần em hỏi anh là 'cậu biết loài hoa cỏ đại diện cho tớ là gì không', và lúc đó anh khù khờ chả biết dù em có để ảnh đại diện hoa hướng dương và cỏ bốn lá trên facebook. Anh vô ý quá, nhưng giờ anh nhớ rõ rồi, không quên được nữa đâu.",
  },
  {
    id: 2,
    type: 'choice',
    question: 'Bộ Phim mà em yêu thích nhất ?',
    options: [
      'Vườn Sao Băng',
      'Mai',
      'Khi Cuộc Đời Cho Bạn Quả Quýt',
      'Câu chuyện Tình Yêu Của Hai Đứa Mình',
    ],
    correctAnswer: 0,
    sweetNote:
      'Mỗi năm đều coi một lần sao không nhớ được, mỗi lần karaoke thì chắc chắn cũng phải hát bài Stand By Me mới được mà.',
  },
  {
    id: 3,
    type: 'choice',
    question: "Để được đi ngủ sớm liệu bạn có sẵn sàng hát bài 'Go' không ?",
    options: ['Chắc chắn là không rồi', 'Phân vân một chút', 'Ai dont care', 'Hát luôn sợ gì'],
    correctAnswer: 3,
    sweetNote:
      'Ấn tượng đầu tiên của anh khi chơi chung fifai với em mà, quá ư là buồn cười lun kkk, nhưng mà dễ thương lắm vậy tui mới biết bồ tui ngố mức độ nào, có lẽ cũng vì vậy mà anh yêu em.',
  },
  {
    id: 4,
    type: 'choice',
    question: 'Món ăn đầu tiên em nấu cho anh là gì ?',
    options: ['Mì Tôm', 'Cơm Sườn', 'Cháo Thịt Băm', 'Cơm Trộn'],
    correctAnswer: 3,
    sweetNote:
      'Nhớ mãi hương vị ngày hôm đó, em chuẩn bị cơm trước cho tui có trứng băm, xúc xích, dưa leo cắt nhỏ ra rồi còn đựng 1 chén kim chi để riêng, tui ăn mà không dám để lại 1 hạt cơm nào, mặc dù cơm nguội rồi nhưng cảm giác mang lại rất hạnh phúc.',
  },
  {
    id: 5,
    type: 'choice',
    question: 'Quán ăn lần đầu tiên em dẫn tôi đi ăn là quán gì ?',
    options: ['Quán Mì Cay', 'Quán Ăn Vặt', 'Quán Nướng', 'Quán Lẩu'],
    correctAnswer: 1,
    sweetNote:
      'Bồ tui ghim ấn tượng đầu xỉa răng không che miệng mà, nhắc hoài sao khum nhớ cho được.',
  },
  {
    id: 6,
    type: 'choice',
    question: 'Sau này tiền đưa ai giữ ?',
    options: [
      'Tất nhiên là Anh rồi',
      'Đưa bố mẹ giữ cho an toàn',
      'Thử không đưa bà giữ coi',
      'Chỉ có thể là em thôi',
    ],
    correctAnswer: 3,
    sweetNote:
      'Nhớ bữa anh zô được tổ chức sinh nhật ở nhà em, mọi người mừng anh tổng được 2tr, anh không cho em giữ mà ai đó khóc bù lu bù loa luôn mà. Sau đó là sợ rùi, chỉ có thể là cục cưng tui giữ tìn thui.',
  },
  {
    id: 7,
    type: 'choice',
    question: 'Lần khiến em ngại với anh nhất là khi nào ?',
    options: [
      'Lần đầu tiên em ôm anh',
      'Khi em mới gặp anh',
      'Lần đầu gặp mà em chạy xe hư rồi cả hai phải dắc bộ',
      'Lần đầu tiên chúng ta nói chuyện',
    ],
    correctAnswer: 2,
    sweetNote:
      'Lúc đó anh thấy may mắn lắm, nhờ vậy mà anh được gần em hơn, nhờ vậy mà anh được chở em. Vì anh chạy thì xe hết hư mà, chắc ông bà phải độ dữ lắm.',
  },
  {
    id: 8,
    type: 'choice',
    question: 'Món gì em có thể ăn hoài không ngán ?',
    options: ['Mì cay chợ mới', 'Tôm càng xanh', 'Măng cụt', 'Cua gạch'],
    correctAnswer: 1,
    sweetNote:
      'Giờ chắc cái nào ăn cũng không ngán rùi he. Để anh kiếm tiền dẫn em đi ăn cho đỡ thèm nhaaa.',
  },
  {
    id: 9,
    type: 'choice',
    question: 'Anh thích món ăn nào mà em nấu nhất ?',
    options: ['Thịt bằm xào cà rốt và bắp', 'Canh khổ qua với cá dai dai', 'Cơm trộn', 'Nấm Xào Giả Ốc'],
    correctAnswer: 0,
    sweetNote:
      'Món nào đối với anh cũng là mĩ vị nhân gian hết, mà vẫn thèm thịt băm xào cà rốt và bắp quá, chả hiểu sao lại bị ghiền món này. Chắc giống lý do mà anh yêu em là cũng chả biết nữa.',
  },
  {
    id: 10,
    type: 'choice',
    question: 'Thứ gì khiến em không thể nhịn được ?',
    options: ['Mắc ỉa', 'Mắc đái', 'Mắc ói', 'Nhìn anh bên người khác'],
    correctAnswer: 2,
    sweetNote:
      'Mắc ỉa có thể nhịn chứ mắc ói là mắc đâu ói đó. Cục cưng tui là zị đó, đi tới bên cạnh nhà vệ sinh rồi, nhưng mắc quá nên ói ngay trước cửa cho tui dọn chơi chơi vị đó. Lần đó em bệnh anh thương em quá, đừng bệnh nữa nhá, giữ gìn sức khỏe vô, anh lo.',
  },
  {
    id: 11,
    type: 'choice',
    question: 'Lần đầu tiên chúng ta đi du lịch cùng nhau là ở đâu ?',
    options: ['Cửa Lò', 'Quảng Bình', 'Vũng Tàu', 'Hòn Sơn'],
    correctAnswer: 3,
    sweetNote:
      'Chắc sau cũng phải làm một chuyên nữa quá, nhớ lại thì lúc đó thật sự anh rất vui và hạnh phúc khi được ở bên em. Chỉ cần có em, nơi đâu anh cũng thấy hạnh phúc.',
  },
  {
    id: 12,
    type: 'choice',
    question: 'Nhờ vào tựa game nào mà anh có thể bắt chuyện được với em ?',
    options: ['FreeFire', 'Liên Quân', 'Play Together', 'Roblox'],
    correctAnswer: 2,
    sweetNote:
      'Từ khoảnh khắc đó là bước ngoặt lớn đối với anh, chưa bao giờ anh nghĩ em sẽ tò mò muốn tìm hiểu anh cả, anh nhớ cảm giác tối hôm đó phê ơi là phê.',
  },
  {
    id: 13,
    type: 'choice',
    question: 'Điều mà anh thích nhất ở em ?',
    options: ['Hiếu Thảo', 'Dễ Thương', 'Ngơ ngơ', 'Tất cả mọi thứ'],
    correctAnswer: 3,
    sweetNote:
      'Anh yêu con người biết quan tâm, giúp đỡ người khác, luôn suy nghĩ cho mọi người. anh yêu con người dễ thương ngây ngô đó, anh yêu cả lúc khi em nóng giận mỗi khi anh sai. Anh thương đứa trẻ suy nghĩ nhiều, bướng hay quậy nhưng sau tất cả anh biết em rất yêu anh, dường như đứa trẻ đó sống không thể thiếu anh nữa rồi vì vậy anh chỉ có thể ở bên cạnh đến suốt đời thôi.',
  },
  {
    id: 14,
    type: 'text',
    question: 'Em có muốn ở bên cạnh anh đến suốt cuộc đời không ?',
    correctAnswer: ['Có', 'có'],
    sweetNote:
      'Anh không dám hứa chỉ dám nói rằng mình sẽ không bỏ cuộc để em mãi bên đời anh.',
  },
  {
    id: 15,
    type: 'text',
    question: 'Người mà em yêu nhất là ai ?',
    correctAnswer: ['Trần Quang Huy', 'trần quang huy', 'Trần quang huy'],
    sweetNote:
      'Người mà anh thương yêu nhất là em, đứa trẻ mãi không chịu lớn Bùi Ngọc Như Quỳnh.',
  },
]
