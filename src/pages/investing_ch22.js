export default {
  number: 22,
  title: 'Hợp đồng tương lai',
  english: 'Futures Markets',
  question: 'Vì sao người nắm một hợp đồng cuối cùng có lãi vẫn có thể bị buộc đóng vị thế giữa đường?',
  sections: [
    [
      'Vốn ký quỹ và giá trị danh nghĩa',
      'Mua hợp đồng tương lai tạo nghĩa vụ theo giá đã thỏa thuận. Ký quỹ là bảo đảm thực hiện, không phải giá mua toàn bộ tài sản. Một hợp đồng hệ số 50 tại mức 2.000 tạo phơi nhiễm 100.000. Giá giảm 2% gây lỗ 2.000, tức 20% nếu tài khoản chỉ có 10.000.',
    ],
    [
      'Thanh toán hằng ngày',
      'Sở thanh toán bù trừ ghi có hoặc ghi nợ theo chênh lệch giá thanh toán. Nếu số dư xuống dưới mức duy trì, người tham gia có thể phải nạp lại đến ký quỹ ban đầu. Một hợp đồng kỳ hạn song phương thường thanh toán cuối kỳ theo điều khoản riêng. Dòng tiền trung gian làm chi phí tài trợ và rủi ro thanh khoản khác nhau.',
    ],
    [
      'Mua ngay hay khóa giá?',
      'Với tài sản có thể mua và lưu giữ, giá kỳ hạn phản ánh giá giao ngay cộng chi phí tài trợ, lưu kho và trừ thu nhập. Nếu giá quá cao, có thể vay mua tài sản rồi bán kỳ hạn. Hàng hóa vật chất còn có lợi ích giữ hàng sẵn dùng và hạn chế bán khống. Giá kỳ hạn vì thế không nhất thiết là dự báo giá giao ngay.',
    ],
  ],
  formula: [
    'Chi phí nắm giữ',
    'F₀ = S₀ × e^[(r − q)T]',
    'Với chỉ số cổ phiếu, r là lãi suất ghép liên tục, q là tỷ suất cổ tức liên tục và T tính bằng năm. Giả định lãi suất xác định, không phí, nên giá tương lai và kỳ hạn bằng nhau.',
  ],
  example:
    'Chỉ số 1.000, lãi 5%, cổ tức 2%, kỳ hạn 6 tháng cho F ≈ 1.015,11. Nếu thị trường niêm yết 1.020, chênh lý thuyết 4,89 điểm trước chi phí mô phỏng rổ.',
  task: 'Cho q vượt r rồi rút ngắn kỳ hạn về 0. Kiểm tra vì sao giá phải hội tụ vào ngày thanh toán.',
  quiz: {
    question: 'Vị thế mua 2 hợp đồng, hệ số 50, giá thanh toán giảm 12 điểm. Dòng tiền ngày là bao nhiêu?',
    answers: ['−1.200', '−600', '+1.200'],
    correct: 0,
    why: 'Vị thế mua chịu lỗ khi giá giảm. Hai hợp đồng nhân 50 nhân −12 cho −1.200.',
  },
  exercise: {
    title: 'Lãi cuối kỳ vẫn thiếu tiền giữa kỳ',
    question:
      'Mua một hợp đồng ở 100, hệ số 100, ký quỹ đầu 1.000 và duy trì 700. Hai giá thanh toán liên tiếp là 96 và 103. Tài khoản biến động ra sao?',
    solution:
      'Ngày một lỗ 400, số dư 600 thấp hơn ngưỡng. Nộp 400 về mức 1.000. Ngày hai lãi 700 nên còn 1.700. Trừ toàn bộ 1.400 đã nộp thì lãi 300.',
    takeaway:
      'Kết quả này giả định có sẵn tiền bổ sung. Nếu vị thế bị đóng ngày một, giá 103 ngày hai không cứu được khoản lỗ.',
  },
}
