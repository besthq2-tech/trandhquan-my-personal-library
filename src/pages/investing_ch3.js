export default {
  number: 3,
  title: 'Cơ chế giao dịch',
  english: 'How Securities Are Traded',
  question:
    'Một mã vừa khớp ở 50. Vì sao lệnh mua của bạn có thể mất tiền ngay cả khi giá giữa sổ lệnh đứng yên?',
  sections: [
    [
      'Giá có thể thực hiện',
      'Người mua đặt giá bid, người bán chào giá ask. Lệnh mua thị trường lấy thanh khoản ở ask thấp nhất rồi đi lên nếu khối lượng vượt độ sâu. Sổ có 100 cổ phiếu tại 50 và 200 tại 50,30. Mua 250 cổ phiếu tốn bình quân 50,18 trước phí. Con số giao dịch gần nhất không đảm bảo giá cho cả lệnh.',
    ],
    [
      'Chi phí của việc chờ',
      'Lệnh giới hạn mua 50 có thể chỉ khớp 100 cổ phiếu. Phần chưa khớp chịu chi phí cơ hội nếu giá chạy lên. Ngược lại, lệnh chờ có thể được khớp ngay trước tin xấu khi người khác biết nhiều hơn. So hiệu quả thực thi với giá tại lúc quyết định và tính cả phần bỏ lỡ.',
    ],
    [
      'Khi vay để mua',
      'Khoản vay không giảm theo giá cổ phiếu. Tỷ lệ vốn tự có bằng giá trị thị trường trừ nợ rồi chia giá trị thị trường. Bên cho vay có thể yêu cầu bổ sung tài sản hoặc bán vị thế. Với bán khống, nhà đầu tư vay cổ phiếu để bán, chịu phí vay và nghĩa vụ bù cổ tức. Giá mua lại không có trần lý thuyết.',
    ],
  ],
  formula: [
    'Ngưỡng ký quỹ',
    'P* = L / [N × (1 − m)]',
    'L là nợ, N là số cổ phiếu và m là tỷ lệ duy trì. Giải phương trình (NP − L) / NP = m. Thí nghiệm dùng một cổ phiếu mua giá 100 và bỏ qua lãi, phí, thay đổi quy định.',
  ],
  example:
    'Vay 50 mua tài sản 100 với m bằng 30%. Ngưỡng là 71,43. Nếu giá chạm 70, vốn ròng còn 20, tức 28,57% tài sản và lỗ 60% trên 50 vốn ban đầu.',
  task: 'Thay mức vay rồi tăng tỷ lệ duy trì. Nếu ngưỡng vượt 100 thì vị thế đã thiếu ký quỹ ngay tại giá mở.',
  quiz: {
    question: 'Giá tài sản giảm 10% khi vay một nửa giá mua. Tỷ suất vốn tự có trước lãi là gì?',
    answers: ['−5%', '−10%', '−20%'],
    correct: 2,
    why: 'Mất 10 trên vốn tự có 50. Đòn bẩy khuếch đại cả hai chiều và có thể buộc đóng vị thế trước khi giá hồi phục.',
  },
  exercise: {
    title: 'Chi phí thực thi lệnh',
    question:
      'Quyết định mua 1.000 cổ phiếu ở mức tham chiếu 40. Khớp 600 tại 40,10 và 200 tại 40,30. Cuối ngày giá 41, còn 200 chưa mua và đã trả 20 phí. Tổng thiếu hụt là bao nhiêu?',
    solution:
      'Phần khớp đắt hơn dự kiến 600 × 0,10 + 200 × 0,30 = 120. Cơ hội bỏ lỡ là 200 × (41 − 40) = 200. Cộng phí cho tổng 340 trên 40.000 vốn dự định, tương đương 85 điểm cơ bản.',
    takeaway:
      'Nếu giá cuối ngày là 39, phần chưa khớp lại có lợi 200. Cần ấn định trước mốc đánh giá, tránh chọn mốc khiến quyết định trông tốt hơn.',
  },
}
