export default {
  number: 7,
  title: 'Danh mục rủi ro tối ưu',
  english: 'Optimal Risky Portfolios',
  question: 'Có thể thêm một tài sản biến động mạnh mà tổng danh mục lại ít rủi ro hơn không?',
  sections: [
    [
      'Phần đóng góp của hiệp phương sai',
      'Lợi suất danh mục là tổng có trọng số. Phương sai còn có hạng tử chéo do hai tài sản cùng tăng giảm. Hiệp phương sai bằng tương quan nhân hai độ lệch chuẩn. Khi tương quan nhỏ hơn 1, biến động tổng hợp có thể thấp hơn trung bình có trọng số của hai biến động riêng.',
    ],
    [
      'Biên hiệu quả',
      'Thay tỷ trọng liên tục để vẽ các phối hợp khả thi. Điểm trái nhất trên mặt phẳng độ lệch chuẩn và lợi suất là danh mục phương sai nhỏ nhất. Nếu hai điểm có cùng rủi ro, điểm có kỳ vọng thấp hơn bị lấn át. Khi thêm tài sản an toàn, tiếp điểm của đường có Sharpe cao nhất với biên hiệu quả giải một bài toán khác.',
    ],
    [
      'Vì sao tối ưu dễ thất bại?',
      'Lợi suất kỳ vọng khó ước lượng hơn biến động. Hai tài sản gần như trùng nhau khiến ma trận hiệp phương sai khó đảo ổn định. Một thay đổi nhỏ của dữ liệu có thể làm tỷ trọng đảo chiều mạnh. Giới hạn tỷ trọng, co ước lượng về mốc chung và kiểm tra ngoài mẫu giúp nhận ra nghiệm quá nhạy.',
    ],
  ],
  formula: [
    'Rủi ro hai tài sản',
    'σ² = w²a² + (1−w)²b² + 2w(1−w)ρab',
    'a và b là độ lệch chuẩn của A và B. Nghiệm phương sai nhỏ nhất có trọng số A bằng (b² − ρab)/(a² + b² − 2ρab). Ở đây a = 20% và b = 10%.',
  ],
  example:
    'Chia đều và ρ = 0, phương sai bằng 0,0125, nên σ ≈ 11,18%. Nghiệm ít biến động nhất chỉ có 20% A và cho σ ≈ 8,94%, thấp hơn cả B.',
  task: 'Đặt tương quan bằng −1 rồi tìm tỷ trọng triệt tiêu biến động. Sau đó chuyển sang +1 để kiểm tra giả định này mong manh ra sao.',
  quiz: {
    question: 'Giữ 50% mỗi tài sản và ρ = 1. Độ lệch chuẩn là bao nhiêu?',
    answers: ['15%', '11,18%', '5%'],
    correct: 0,
    why: 'Khi hai chuỗi đồng biến hoàn hảo, độ lệch chuẩn của tổ hợp mua cả hai là tổng có trọng số 10% + 5%.',
  },
  exercise: {
    title: 'Tương quan đổi chế độ',
    question:
      'Quỹ chia đều hai tài sản cùng biến động 20%. Trong tháng bình thường tương quan 0,1, khi khủng hoảng lên 0,9. Rủi ro mới tăng bao nhiêu nếu biến động riêng giữ nguyên?',
    solution:
      'Với trọng số đều và biến động bằng nhau, σₚ = 20% × √[(1+ρ)/2]. Thay hai tương quan được 14,83% và 19,49%. Chênh 4,66 điểm, tương đương tăng khoảng 31%.',
    takeaway:
      'Giữ nguyên biến động riêng là cách cô lập hiệu ứng tương quan. Nếu cả biến động cũng tăng, tổn thất đa dạng hóa có thể lớn hơn.',
  },
}
