export default {
  number: 15,
  title: 'Cấu trúc kỳ hạn lãi suất',
  english: 'The Term Structure of Interest Rates',
  question:
    'Lãi suất một năm là 4%, hai năm là 5%. Mức lãi cho riêng năm thứ hai được ngầm định là bao nhiêu?',
  sections: [
    [
      'Mỗi kỳ hạn có một giá',
      'Lãi suất giao ngay n năm định giá một khoản duy nhất ở năm n. Hệ số chiết khấu Dₙ = 1/(1+sₙ)ⁿ. Lãi suất ngang giá là coupon khiến trái phiếu có giá bằng mệnh giá, nên nó tổng hợp nhiều kỳ hạn. Dùng lãi suất ngang giá hai năm để chiết khấu mọi khoản tiền có thể dẫn tới sai số.',
    ],
    [
      'Bóc tách đường cong',
      'Biết D₁ từ tín phiếu một năm. Với trái phiếu hai năm coupon 5 và giá 100, phương trình 100 = 5D₁ + 105D₂ cho D₂ = (100 − 5D₁)/105. Lặp lại từ ngắn đến dài để tách hệ số chiết khấu của kỳ mới. Cần các công cụ tương đồng về rủi ro tín dụng, thuế và thanh khoản.',
    ],
    [
      'Kỳ hạn không phải lời tiên tri',
      'Đầu tư hai năm trực tiếp phải khớp chiến lược đầu tư một năm rồi khóa trước năm kế tiếp trong thị trường không ma sát. Lãi kỳ hạn là mức hòa vốn giữa hai cách. Nếu nhà đầu tư yêu cầu phần bù kỳ hạn, mức này có thể cao hơn lãi ngắn hạn tương lai kỳ vọng. Đường cong đảo ngược cũng không cho ngày suy thoái chính xác.',
    ],
  ],
  formula: [
    'Lãi suất kỳ hạn một năm',
    '1 + f₁,₂ = (1 + s₂)² / (1 + s₁)',
    'Hai lãi suất giao ngay ghép lãi năm. Công thức xuất phát từ việc cân bằng tài sản cuối năm thứ hai trên cùng vốn ban đầu.',
  ],
  example:
    'Với s₁ = 4% và s₂ = 5%, đầu tư 100 cho 110,25 sau hai năm. Cuối năm đầu nhận 104 nên kỳ thứ hai phải tạo 110,25 / 104 − 1 ≈ 6,01%.',
  task: 'Tăng s₁ trong khi giữ s₂ cố định. Tìm trường hợp cả hai lãi giao ngay dương nhưng lãi kỳ hạn âm.',
  quiz: {
    question: 'Đường cong giao ngay phẳng ở 5% cho lãi kỳ hạn năm thứ hai là bao nhiêu?',
    answers: ['10,25%', '0%', '5%'],
    correct: 2,
    why: 'Tích lũy hai năm chia hệ số một năm vẫn còn 1,05. Mức 10,25% là lãi cộng dồn cả hai năm.',
  },
  exercise: {
    title: 'Bóc tách lãi hai năm',
    question:
      'Tín phiếu một năm trả 100 đang có giá 95. Trái phiếu hai năm coupon 6, giá 101, mệnh giá 100. Tìm lãi giao ngay hai năm.',
    solution:
      'D₁ = 0,95. Coupon năm đầu có hiện giá 5,70 nên hiện giá của 106 cuối kỳ là 95,30. D₂ = 95,30 / 106 ≈ 0,89906. Do đó s₂ = 1/√D₂ − 1 ≈ 5,46%.',
    takeaway:
      'Thử dùng D₁ và D₂ để định giá một trái phiếu khác cùng rủi ro. Một bộ hệ số chiết khấu nhất quán phải khớp mọi dòng tiền tương đương.',
  },
}
