export default {
  number: 5,
  title: 'Rủi ro và lợi suất',
  english: 'Risk, Return, and Historical Record',
  question: 'Lãi 50% rồi lỗ 50% cho trung bình bằng 0. Tại sao tài khoản lại mất một phần tư?',
  sections: [
    [
      'Lợi suất của ai?',
      'Với một kỳ, cộng thay đổi giá và tiền phân phối rồi chia vốn đầu kỳ. Khi có nộp rút giữa kỳ, hãy chia tại mỗi dòng tiền ngoài và nối các hệ số tăng trưởng để đo hiệu suất quản lý. Lợi suất theo tiền lại là IRR của chính dòng nộp rút, nên khoản nộp lớn trước một đợt giảm có thể kéo trải nghiệm cá nhân xuống rất xa.',
    ],
    [
      'Trung bình nào phù hợp?',
      'Trung bình cộng ước lượng kỳ vọng một kỳ nếu mẫu đại diện. Trung bình nhân là tốc độ đều tái tạo đúng tài sản cuối kỳ. Các cú giảm tác động bất đối xứng vì cơ sở vốn bị thu nhỏ. Sau khi mất 40%, cần tăng 40 / 60 ≈ 66,7% để trở về mốc cũ.',
    ],
    [
      'Đọc thận trọng dữ liệu lịch sử',
      'Độ lệch chuẩn mẫu dùng tổng bình phương sai lệch chia n − 1 trước khi lấy căn. Nó tính cả biến động thuận lợi. Hãy xem thêm sụt giảm từ đỉnh và thời gian hồi phục. Loại quỹ đã giải thể khỏi mẫu thường làm kết quả đẹp hơn. Lợi suất thực bằng (1 + danh nghĩa) / (1 + lạm phát) − 1.',
    ],
  ],
  formula: [
    'Tốc độ tăng trưởng kép',
    'CAGR = √[(1 + r₁)(1 + r₂)] − 1',
    'Hai kỳ dài một năm, không thêm vốn. Căn bậc hai biến hệ số tăng trưởng toàn kỳ thành hệ số cho một năm tương đương.',
  ],
  example:
    '100 triệu tăng lên 150 rồi giảm còn 75. Tốc độ kép là √0,75 − 1 ≈ −13,40% mỗi năm. Đổi thứ tự hai năm không đổi đích cuối nếu không có nộp rút.',
  task: 'Chọn hai tỷ suất đối nhau rồi tăng biên độ. Quan sát khoảng cách giữa hai loại trung bình.',
  quiz: {
    question: 'Sau khi giảm 20%, cần tăng bao nhiêu để hòa vốn?',
    answers: ['20%', '25%', '40%'],
    correct: 1,
    why: '80 nhân 1,25 bằng 100. Cơ sở tính khoản tăng chỉ còn 80.',
  },
  exercise: {
    title: 'Tiền vào sai thời điểm',
    question:
      'Đầu năm một nộp 100. Cuối năm tài khoản lên 120 rồi nộp thêm 100. Năm hai giảm 10%. Nhà đầu tư và người quản lý nhìn thấy hai kết quả nào?',
    solution:
      'Cuối kỳ có 220 × 0,9 = 198, thấp hơn 2 so với 200 đã nộp. Lợi suất liên kết theo thời gian lại bằng 1,2 × 0,9 − 1 = 8% toàn kỳ. IRR năm giải 100(1+r)² + 100(1+r) = 198, gần −0,67%.',
    takeaway:
      'Vốn nhiều hơn vào năm thua lỗ. Hai kết quả khác dấu mà vẫn đúng vì chúng trả lời hai câu hỏi khác nhau.',
  },
}
