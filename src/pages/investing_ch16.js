export default {
  number: 16,
  title: 'Quản trị danh mục trái phiếu',
  english: 'Managing Bond Portfolios',
  question:
    'Quỹ phải trả một khoản lớn sau năm năm. Ghép đúng ngày đáo hạn có loại được rủi ro lãi suất không?',
  sections: [
    [
      'Thời gian thu hồi có trọng số',
      'Duration Macaulay là bình quân thời điểm nhận tiền, với trọng số bằng giá trị hiện tại từng dòng chia giá trái phiếu. Trái phiếu zero có duration bằng kỳ hạn. Trái phiếu coupon trả tiền sớm hơn nên duration thấp hơn kỳ hạn. Với ghép lãi năm, duration điều chỉnh bằng Macaulay chia cho 1 + y.',
    ],
    [
      'Hai hiệu ứng đối nghịch',
      'Lãi tăng làm giá trái phiếu giảm nhưng cho phép tái đầu tư coupon ở mức tốt hơn. Miễn nhiễm cho một nghĩa vụ đơn giản bắt đầu bằng khớp giá trị hiện tại và duration tài sản với nghĩa vụ. Nếu giá trị hiện tại khác nhau, cần so độ nhạy bằng tiền. Thời gian trôi và lợi suất đổi khiến danh mục phải được cân lại.',
    ],
    [
      'Đường cong giá có độ cong',
      'Duration là tiếp tuyến tại lợi suất ban đầu. Độ lồi bổ sung hiệu chỉnh bậc hai. Trái phiếu thông thường có độ lồi dương nên giá thường tăng nhiều hơn mức giảm với cú sốc đối xứng. Quyền mua lại có thể đảo dấu độ lồi. Khi đường cong xoắn, kiểm tra độ nhạy theo từng nút kỳ hạn.',
    ],
  ],
  formula: [
    'Xấp xỉ thay đổi giá',
    'ΔP/P ≈ −Dₘ × Δy + ½ × C × (Δy)²',
    'Dₘ là duration điều chỉnh và C là độ lồi chuẩn hóa. Một điểm cơ bản bằng 0,0001. Mô hình giữ các hệ số cố định tại điểm ban đầu và giả định dịch chuyển song song.',
  ],
  example:
    'Dₘ = 6, C = 50 và lãi tăng 100 điểm cơ bản. Hạng tuyến tính là −6%, hiệu chỉnh +0,25%, tổng −5,75%. Nếu lãi giảm cùng mức, ước tính tăng 6,25%.',
  task: 'Thử hai cú sốc ±200 điểm cơ bản. Xem độ lồi làm thay đổi độ đối xứng rồi thử C âm.',
  quiz: {
    question:
      'Danh mục 10 tỷ có duration điều chỉnh 5. Lãi tăng 1 điểm cơ bản, ước tính bậc nhất mất bao nhiêu?',
    answers: ['5 triệu', '50 triệu', '500 triệu'],
    correct: 0,
    why: '10 tỷ × 5 × 0,0001 = 5 triệu. Đây là độ lớn DV01, không phải thay đổi do một điểm phần trăm.',
  },
  exercise: {
    title: 'Khớp thời lượng nghĩa vụ',
    question:
      'Nghĩa vụ có hiện giá 10 tỷ và duration điều chỉnh 5. Hai quỹ trái phiếu có duration 2 và 8. Làm sao khớp cả vốn lẫn độ nhạy tiền?',
    solution:
      'Gọi w là tỷ trọng quỹ ngắn. Giải 2w + 8(1−w) = 5 được w = 0,5. Đầu tư mỗi quỹ 5 tỷ cho tổng DV01 bằng 5 triệu, khớp nghĩa vụ.',
    takeaway:
      'Nếu chỉ có 8 tỷ vốn, tỷ trọng đều tạo DV01 là 4 triệu. Khớp duration đơn thuần không xử lý được phần thiếu vốn.',
  },
}
