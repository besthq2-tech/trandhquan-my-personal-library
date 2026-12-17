export default {
  number: 26,
  title: 'Quỹ phòng hộ',
  english: 'Hedge Funds',
  question:
    'Một quỹ công bố phơi nhiễm ròng bằng 0. Điều gì vẫn có thể khiến quỹ mất thanh khoản chỉ sau vài phiên?',
  sections: [
    [
      'Đọc cả vị thế mua và bán',
      'Mua 150 và bán khống 150 trên 100 vốn cho phơi nhiễm ròng 0% nhưng tổng phơi nhiễm 300%. Nếu phía mua giảm 5% và phía bán tăng 5%, quỹ mất 15% vốn. Trung hòa số tiền chưa trung hòa beta, ngành hoặc thanh khoản. Phía bán có thể bị đòi lại chứng khoán khi giá tăng mạnh.',
    ],
    [
      'Những khoản lãi nhỏ đều đặn',
      'Chiến lược chênh lệch sáp nhập mua công ty mục tiêu dưới giá chào mua, thường nhận chênh lệch nhỏ nếu hoàn tất nhưng có thể lỗ lớn khi thương vụ hủy. Tài sản khó định giá có thể làm chuỗi NAV trông ít biến động do cập nhật chậm. Xem điều khoản khóa vốn, giới hạn rút và khả năng đáp ứng ký quỹ trong kịch bản xấu.',
    ],
    [
      'Ưu đãi và bất cân xứng',
      'Phí thành tích giống quyền chọn trên phần tăng vượt ngưỡng. High-water mark hạn chế việc thu phí lần nữa khi chỉ hồi phục khoản lỗ. Ngưỡng cứng chỉ thu phí phần vượt, còn ngưỡng mềm có thể tính trên toàn bộ lãi khi đủ điều kiện. Đọc kỹ cơ sở tính phí và kỳ chốt trong hợp đồng.',
    ],
  ],
  formula: [
    'Thác phí một năm',
    'NAV cuối = V − p × max(V − H, 0)',
    'NAV đầu là 100. V là giá trị sau phí quản lý 2 tính trên vốn đầu năm. H là mốc đỉnh cũ sau phí, p là tỷ lệ phí thành tích. Không có nộp rút hoặc ngưỡng khác.',
  ],
  example:
    'Quỹ lãi gộp 20%, V = 118. Mốc cũ 110 và p = 20% cho phí thành tích 1,6. Nhà đầu tư còn 116,4, lãi ròng 16,4%. Nếu đỉnh cũ là 120, chưa phát sinh phí thành tích.',
  task: 'Nâng mốc cũ qua NAV trước phí thành tích. Kiểm tra khi nào quỹ vẫn thu phí quản lý dù nhà đầu tư đang lỗ.',
  quiz: {
    question: 'Mua 120 và bán khống 80 trên 100 vốn. Tổng và ròng lần lượt là gì?',
    answers: ['40% và 200%', '200% và 40%', '120% và 80%'],
    correct: 1,
    why: 'Tổng cộng trị tuyệt đối hai phía, ròng lấy mua trừ bán. Hai số đo không nói hết độ nhạy nhân tố.',
  },
  exercise: {
    title: 'Phí sau một năm lỗ',
    question:
      'Quỹ bắt đầu ở 100 rồi lỗ 20%. Năm sau tăng 30% trước phí thành tích. Không có phí quản lý và phí thành tích bằng 20% phần vượt đỉnh. Nhà đầu tư còn lại bao nhiêu?',
    solution:
      'Sau năm đầu còn 80. Năm hai tăng lên 104. Phần vượt đỉnh là 4 nên phí 0,8, NAV còn 103,2. Nếu thu trên toàn bộ 24 lãi năm hai, phí sẽ là 4,8.',
    takeaway:
      'Mốc đỉnh tạo chênh lệch 4 đơn vị tiền trong ví dụ này. Xem thêm cách điều chỉnh mốc khi có nộp rút và thời điểm chốt phí.',
  },
}
