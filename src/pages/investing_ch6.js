export default {
  number: 6,
  title: 'Phân bổ vốn giữa an toàn và rủi ro',
  english: 'Capital Allocation to Risky Assets',
  question:
    'Nếu hai nhà đầu tư cùng tin vào một danh mục, tại sao họ vẫn có thể chọn tỷ lệ cổ phiếu khác nhau?',
  sections: [
    [
      'Đường phân bổ vốn',
      'Giữ y phần vốn trong danh mục rủi ro P và phần còn lại ở tài sản phi rủi ro. Lợi suất kỳ vọng bằng rₑ = r𝒻 + y[E(rₚ) − r𝒻]. Với y không âm, độ lệch chuẩn bằng yσₚ. Mỗi điểm trên đường thẳng thể hiện một phối hợp khác nhau của cùng hai tài sản.',
    ],
    [
      'Cái giá của biến động',
      'Hàm hữu dụng trung bình – phương sai U = E(r) − Aσ²/2 đặt chi phí lên phương sai. A lớn làm chi phí biên tăng nhanh. Lấy đạo hàm theo y, lợi ích thêm là phần bù P, chi phí thêm là Ayσₚ². Nghiệm cân bằng phụ thuộc bình phương biến động nên sai số ước lượng σ rất đáng kể.',
    ],
    [
      'Khi đường thẳng bị gãy',
      'Vay với lãi cao hơn lãi gửi khiến độ dốc giảm sau y = 1. Nếu không được vay hoặc bán khống, ép nghiệm về đoạn 0 đến 1. Tài sản được coi an toàn còn phải khớp đồng tiền và kỳ hạn chi tiêu. Tiền gửi ngắn hạn không khóa được sức mua cho học phí sau mười năm.',
    ],
  ],
  formula: [
    'Tỷ trọng tối ưu',
    'y* = [E(rₚ) − r𝒻] / (A × σₚ²)',
    'Tỷ suất nhập dưới dạng thập phân khi tính toán. Mô hình một kỳ giả định phần bù và độ biến động biết trước, bỏ qua rủi ro đuôi và chi phí giao dịch.',
  ],
  example:
    'P kỳ vọng 11%, lãi an toàn 3%, σ bằng 20%, A bằng 4. Nghiệm 0,08 / (4 × 0,04) = 50%. Danh mục kết hợp có kỳ vọng 7% và độ lệch chuẩn 10%.',
  task: 'Tăng gấp đôi độ biến động rồi so tỷ trọng lý thuyết với tỷ trọng sau giới hạn không vay.',
  quiz: {
    question: 'Giữ phần bù và A cố định, σ tăng gấp đôi thì nghiệm chưa bị chặn thay đổi thế nào?',
    answers: ['Giảm một nửa', 'Tăng gấp đôi', 'Còn một phần tư'],
    correct: 2,
    why: 'Mẫu số chứa phương sai. Độ lệch chuẩn gấp đôi làm phương sai gấp bốn.',
  },
  exercise: {
    title: 'Khi phải vay đắt hơn',
    question:
      'P có kỳ vọng 12%, biến động 15%. Gửi được 3% nhưng vay ở 8%. Với A = 3, mức 100% P có tốt hơn cả gửi bớt lẫn vay thêm không?',
    solution:
      'Phía gửi cho nghiệm 0,09 / (3 × 0,15²) = 1,33, nằm ngoài miền y ≤ 1. Phía vay cho 0,04 / (3 × 0,15²) ≈ 0,59, ngoài miền y ≥ 1. Hai đoạn cùng đạt tốt nhất tại chỗ gãy y = 1.',
    takeaway: 'Dùng cùng lãi 3% cho cả hai phía sẽ gợi ý vay thêm 33% vốn, bỏ qua bước nhảy chi phí tài trợ.',
  },
}
