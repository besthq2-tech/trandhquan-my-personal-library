export default {
  number: 24,
  title: 'Đánh giá hiệu suất danh mục',
  english: 'Portfolio Performance Evaluation',
  question:
    'Quỹ A sinh lời 14%, quỹ B chỉ đạt 11%. Khi nào B mới là quỹ có hiệu suất điều chỉnh rủi ro cao hơn?',
  sections: [
    [
      'Đặt đúng chuẩn so sánh',
      'Chọn chỉ số có thể đầu tư, cùng đồng tiền, cùng phạm vi tài sản và gồm tái đầu tư phân phối. Lợi suất theo thời gian nối các kỳ giữa hai dòng tiền ngoài để hạn chế ảnh hưởng của quyết định nộp rút. So lợi suất sau phí của quỹ với chi phí thực tế của lựa chọn thay thế.',
    ],
    [
      'Rủi ro nào đi vào mẫu số?',
      'Sharpe chia phần vượt lãi an toàn cho độ lệch chuẩn lợi suất vượt trội. Treynor chia cho beta, phù hợp hơn khi rủi ro riêng đã được phân tán. Information ratio chia lợi suất chủ động bình quân cho tracking error. Alpha Jensen đo phần vượt mô hình CAPM bằng điểm lợi suất. Mỗi chỉ tiêu trả lời một câu hỏi riêng.',
    ],
    [
      'Tìm nguồn đóng góp',
      'Phân rã theo ngành tách quyết định phân bổ khỏi chọn chứng khoán. Với một ngành, hiệu ứng phân bổ kiểu Brinson–Fachler bằng chênh tỷ trọng nhân lợi suất ngành chuẩn vượt toàn chuẩn. Phần chọn mã dùng tỷ trọng chuẩn nhân chênh hiệu suất nội ngành. Cộng thêm tích hai chênh lệch để khớp toàn bộ lợi suất chủ động một kỳ.',
    ],
  ],
  formula: [
    'Chuẩn hóa về cùng rủi ro',
    'Sharpe = (rₚ − r𝒻) / σₚ · M² chênh lệch = r𝒻 + Sharpe × σₘ − rₘ',
    'Mô phỏng lãi an toàn cố định 3%, thị trường trung bình 10% với σ bằng 15%. Các số là thống kê năm cùng giai đoạn. Giả định có thể vay hoặc cho vay cùng lãi.',
  ],
  example:
    'A đạt 14% với σ = 25% nên Sharpe 0,44. B đạt 11% với σ = 12% nên Sharpe 0,67. Đưa A về mức rủi ro 15% chỉ cho 9,6%, kém chuẩn 0,4 điểm.',
  task: 'Tìm mức biến động lớn nhất A có thể chịu trước khi M² chênh lệch chuyển âm. Kiểm tra lại bằng Sharpe của thị trường.',
  quiz: {
    question: 'Danh mục vượt chuẩn 2% mỗi năm với tracking error 4%. Information ratio là bao nhiêu?',
    answers: ['2', '0,08', '0,5'],
    correct: 2,
    why: '2 / 4 = 0,5. Dùng tổng biến động danh mục ở đây sẽ thay đổi câu hỏi.',
  },
  exercise: {
    title: 'Chọn ngành hay chọn cổ phiếu?',
    question:
      'Một ngành có tỷ trọng quỹ 30%, chuẩn 20%. Ngành trong quỹ sinh lời 12%, chỉ số ngành 10%, toàn chuẩn 8%. Ngành đóng góp bao nhiêu vào phần vượt chuẩn theo Brinson–Fachler?',
    solution:
      'Phân bổ đóng góp (0,3−0,2) × (10−8) = 0,2 điểm. Chọn mã đóng góp 0,2 × (12−10) = 0,4 điểm. Tương tác thêm 0,1 × 2 = 0,2 điểm. Tổng ngành này là 0,8 điểm.',
    takeaway:
      'Phải cộng mọi ngành để khớp lợi suất chủ động tổng. Một ngành dương chưa đảm bảo quỹ vượt chuẩn.',
  },
}
