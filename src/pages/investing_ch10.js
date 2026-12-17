export default {
  number: 10,
  title: 'Định giá đa nhân tố và APT',
  english: 'Arbitrage Pricing Theory',
  question:
    'Nếu hai danh mục phản ứng giống nhau trước các cú sốc kinh tế nhưng có lợi suất kỳ vọng khác nhau, nhà đầu tư có thể khai thác gì?',
  sections: [
    [
      'Bất ngờ và phần bù',
      'Nhân tố có thể là thay đổi lãi suất ngoài dự kiến hoặc lợi suất của danh mục mô phỏng một phong cách. Độ nhạy đo phản ứng của tài sản với một đơn vị nhân tố. Giá rủi ro là phần bù kỳ vọng cho một đơn vị độ nhạy. Cú sốc thực tế trong tháng và giá rủi ro dài hạn là hai đại lượng khác nhau.',
    ],
    [
      'Dựng danh mục đối ứng',
      'Giả sử có hai danh mục mô phỏng với độ nhạy lần lượt (1; 0) và (0; 1). Để sao chép mức (0,8; 0,5), giữ 80% danh mục thứ nhất, 50% thứ hai và vay 30% ở lãi an toàn. Bán khống danh mục sao chép và mua tài sản mục tiêu làm hai độ nhạy ròng bằng 0.',
    ],
    [
      'Còn gì sau trung hòa?',
      'Lập luận APT áp dụng mạnh nhất khi phần dư đã được đa dạng hóa. Một cổ phiếu đơn lẻ có thể còn rủi ro sự kiện lớn. Sai số beta, yếu tố bị bỏ sót, phí vay và giới hạn bán khống có thể xóa lợi thế. Khác CAPM, điều kiện không chênh lệch giá không tự chỉ định tên các nhân tố đúng.',
    ],
  ],
  formula: [
    'Hai nguồn phần bù',
    'k = 3% + b₁ × 5% + b₂ × 2%',
    'Ví dụ giả định hai phần bù đã ước lượng độc lập với dữ liệu đang đánh giá. Chênh lệch hiển thị so với dự báo 10% cho tài sản mục tiêu.',
  ],
  example:
    'Với b₁ = 0,8 và b₂ = 0,5, mức yêu cầu là 8%. Chênh dự báo 2 điểm có thể chỉ là thù lao cho rủi ro thanh khoản chưa đưa vào mô hình.',
  task: 'Đổi dấu b₂ và tìm tổ hợp cho chênh dự báo bằng 0. Tự dựng các tỷ trọng đối ứng và kiểm tra tổng vốn.',
  quiz: {
    question: 'Nếu b₁ tăng 0,2 còn b₂ giữ nguyên, k thay đổi bao nhiêu?',
    answers: ['Tăng 1 điểm phần trăm', 'Tăng 5 điểm', 'Giảm 1 điểm'],
    correct: 0,
    why: 'Mỗi đơn vị b₁ có giá 5 điểm phần trăm. Tăng 0,2 đơn vị làm k tăng 0,2 × 5 = 1 điểm.',
  },
  exercise: {
    title: 'Trung hòa hai nhân tố',
    question:
      'Nắm 100 triệu ở danh mục nhạy 1,2 với thị trường và −0,3 với nhân tố lãi suất. Hai công cụ mô phỏng có độ nhạy đơn vị riêng biệt. Cần thêm vị thế nào để hai độ nhạy về 0 và tổng vốn ròng cũng bằng 0?',
    solution:
      'Bán 120 triệu công cụ thị trường, mua 30 triệu công cụ lãi suất. Các độ nhạy lần lượt là 120 − 120 và −30 + 30. Vốn ròng 100 − 120 + 30 = 10 triệu nên cần vay thêm 10 triệu.',
    takeaway:
      'Cân bằng vốn và cân bằng nhân tố là hai điều kiện khác nhau. Vẫn cần kiểm tra phần dư, phí vay và giới hạn ký quỹ.',
  },
}
