export default {
  number: 28,
  title: 'Chính sách đầu tư',
  english: 'Investment Policy (CFA Framework)',
  question:
    'Một gia đình muốn chi 1 tỷ đồng theo sức mua hôm nay sau mười năm. Làm sao biến mong muốn đó thành chính sách có thể thi hành?',
  sections: [
    [
      'Xác định nghĩa vụ trước danh mục',
      'Ghi rõ số tiền, đồng tiền chi tiêu, thời hạn và mức ưu tiên từng mục tiêu. Tách quỹ dự phòng khỏi vốn dài hạn. Nhu cầu lợi suất xuất phát từ khoảng cách tài trợ. Khả năng chịu rủi ro phụ thuộc nguồn thu và hậu quả nếu thiếu tiền, còn mức sẵn lòng chịu rủi ro là phản ứng tâm lý. Nếu hai yếu tố mâu thuẫn, cần thảo luận trước khi mua.',
    ],
    [
      'Viết bản chính sách IPS',
      'Ghi mục tiêu lợi suất sau phí, giới hạn thanh khoản, thời hạn nhiều giai đoạn, thuế, quy định và hoàn cảnh riêng. Chỉ định danh mục chuẩn, tỷ trọng mục tiêu và biên cho phép. Ví dụ tỷ trọng cổ phiếu mục tiêu 50%, biên 45–55%. Quy định ai kiểm tra, khi nào dùng dòng tiền mới để tái cân bằng và ai phê duyệt ngoại lệ.',
    ],
    [
      'Thử sức chịu đựng',
      'Nếu vốn giảm 25% vào năm sát ngày chi, còn đủ trả nghĩa vụ không? Giảm rủi ro dần cho phần sắp rút và kiểm tra kịch bản lạm phát cao. Nếu tỷ suất cần đạt quá cao, thử tăng tiết kiệm, lùi thời hạn hoặc thay quy mô mục tiêu. Nâng rủi ro không biến lợi suất yêu cầu thành cam kết.',
    ],
  ],
  formula: [
    'Tỷ suất cần đạt',
    'r = (M / V₀)^(1/n) × (1 + i) − 1',
    'M là mục tiêu 1.000 triệu theo sức mua hiện tại, V₀ là vốn triệu đồng, i là lạm phát năm và n là thời gian. Bỏ qua nộp rút, r là lợi suất danh nghĩa cần giữ lại sau thuế và phí.',
  ],
  example:
    'Hiện có 600 triệu, lạm phát 3%, n bằng 10. Mục tiêu danh nghĩa xấp xỉ 1.344 triệu. Lợi suất thực cần khoảng 5,24%, danh nghĩa khoảng 8,40%. Đây là ngưỡng lập kế hoạch, không phải dự báo thành tích.',
  task: 'Giảm vốn ban đầu 25% để mô phỏng cú sốc ngay hôm nay. Kéo dài thời gian rồi so mức yêu cầu trước và sau điều chỉnh.',
  quiz: {
    question:
      'Nếu mục tiêu danh nghĩa cố định và vốn hiện tại thấp hơn mục tiêu, lùi ngày chi khi không nộp thêm sẽ làm gì?',
    answers: ['Giảm tỷ suất năm cần đạt', 'Tăng tỷ suất năm cần đạt', 'Không ảnh hưởng'],
    correct: 0,
    why: 'Cùng một hệ số tích lũy được trải qua nhiều kỳ hơn. Nếu mục tiêu tính theo sức mua, phải bổ sung giả định lạm phát trước khi so sánh.',
  },
  exercise: {
    title: 'Bù thiếu hụt bằng tiết kiệm',
    question:
      'Có 600 triệu, cần 1 tỷ theo sức mua hiện tại sau 10 năm, lạm phát 3%. Nếu chỉ lập kế hoạch với lợi suất ròng 6% năm, phải nộp thêm bao nhiêu cuối mỗi năm?',
    solution:
      'Đích danh nghĩa là 1.343,92 triệu. Vốn đầu tăng thành 600 × 1,06¹⁰ ≈ 1.074,51 triệu. Chia phần thiếu cho hệ số niên kim (1,06¹⁰ − 1)/0,06 ≈ 13,18 cho khoản nộp khoảng 20,44 triệu mỗi năm.',
    takeaway:
      'Khoản nộp cố định theo danh nghĩa và bắt đầu cuối năm một. Đây là kịch bản lợi suất đều. Khi dòng lợi suất thực biến động, cần cập nhật mức thiếu hụt định kỳ.',
  },
}
