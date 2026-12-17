export default {
  number: 4,
  title: 'Quỹ và chi phí đầu tư',
  english: 'Mutual Funds & Investment Companies',
  question:
    'Hai quỹ cùng bám một chỉ số và cùng đạt lợi suất gộp 8%. Khoản phí chênh một điểm phần trăm mỗi năm lấy đi bao nhiêu sau ba thập kỷ?',
  sections: [
    [
      'Một đơn vị quỹ đại diện cho gì?',
      'Giá trị tài sản ròng mỗi đơn vị bằng giá trị thị trường tài sản trừ nghĩa vụ rồi chia số đơn vị lưu hành. Quỹ có 105 tỷ tài sản, nợ 5 tỷ và 10 triệu đơn vị thì NAV là 10.000 đồng. Khi chia tiền mặt, NAV giảm tương ứng. So quỹ bằng tổng lợi suất có tái đầu tư khoản phân phối.',
    ],
    [
      'Quỹ mở, quỹ đóng và ETF',
      'Quỹ mở thông thường nhận lệnh theo NAV xác định sau thời điểm nhận lệnh hợp lệ. Quỹ đóng có số đơn vị tương đối ổn định và có thể giao dịch xa NAV. Với ETF, thành viên được phép có thể đổi rổ chứng khoán lấy lô đơn vị hoặc làm ngược lại. Chi phí tạo và mua lại, giờ mở cửa lệch nhau và thị trường căng thẳng đều có thể khiến chênh lệch tồn tại.',
    ],
    [
      'Đo chi phí thực sự',
      'Phí quản lý nằm trong chi phí vận hành. Mua bán còn phát sinh chênh lệch giá, phí môi giới và thuế tùy thị trường. Tracking difference là chênh lệch lợi suất so với chỉ số, tracking error là độ lệch chuẩn của chuỗi chênh lệch. Một quỹ có thể hụt đều 1% mỗi năm mà tracking error gần bằng 0.',
    ],
  ],
  formula: [
    'Phí và lãi kép',
    'Vₙ = 100 × (1 + r − f)ⁿ',
    'Ví dụ quy ước chi phí làm giảm lợi suất năm đúng f điểm tỷ lệ. Thực tế quỹ có thể trích phí hằng ngày. Nếu chuỗi NAV đã trừ phí, đừng trừ lại.',
  ],
  example:
    '100 triệu, lợi suất gộp 8%, phí 1,5% trong 30 năm cho khoảng 661 triệu. Không có phí thì gần 1.006 triệu. Phần hụt bao gồm cả lợi nhuận lẽ ra sinh từ số phí đã mất.',
  task: 'Đổi phí từ 1,5% về 0,5%. So khoản chênh ở 5 năm với 30 năm trước khi kết luận quỹ nào đáng tiền.',
  quiz: {
    question: 'Một ETF có NAV 100, giá mua trên sàn 102. Bạn đang trả mức nào?',
    answers: ['Thặng dư 2%', 'Chiết khấu 2%', 'Phí quản lý 2%'],
    correct: 0,
    why: 'Chênh 2 chia cho NAV 100. Khoản này phụ thuộc thị giá và khác phí vận hành trích từ tài sản quỹ.',
  },
  exercise: {
    title: 'Phí đầu vào hay phí hằng năm?',
    question:
      'Quỹ A thu 2% lúc mua và còn lãi ròng 7% mỗi năm. Quỹ B miễn phí mua, lãi ròng 6,5%. Cùng bỏ 100 triệu, năm tròn nào A lần đầu vượt B?',
    solution:
      'Hai đường tài sản là 98 × 1,07ⁿ và 100 × 1,065ⁿ. Chia hai vế rồi lấy log cho n > ln(100/98) / ln(1,07/1,065) ≈ 4,31. A vượt B vào cuối năm thứ năm.',
    takeaway:
      'Bài toán cố định tỷ suất ròng và bỏ qua phí thoát. Một kỳ nắm giữ ngắn có thể đảo thứ tự ưu tiên giữa hai cấu trúc phí.',
  },
}
