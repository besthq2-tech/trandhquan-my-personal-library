export default {
  number: 21,
  title: 'Định giá quyền chọn',
  english: 'Option Valuation',
  question:
    'Có thể tính giá quyền chọn mà không cần dự đoán xác suất cổ phiếu tăng trong thế giới thực không?',
  sections: [
    [
      'Tái tạo dòng tiền',
      'Giả sử một kỳ chỉ có hai giá cuối. Chọn số cổ phiếu Δ sao cho chênh lệch giá trị danh mục giữa hai trạng thái bằng chênh lệch tiền quyền chọn trả. Dùng khoản vay hoặc tiền gửi phi rủi ro để khớp mức tuyệt đối. Hai danh mục trả giống nhau ở cả hai trạng thái phải có cùng giá nếu giao dịch không ma sát.',
    ],
    [
      'Xác suất trung hòa rủi ro',
      'Trọng số q được chọn để lợi suất kỳ vọng của cổ phiếu dưới trọng số này bằng lãi an toàn. Chiết khấu kỳ vọng khoản trả theo q cho cùng giá với danh mục tái tạo. q là công cụ định giá. Dùng xác suất chủ quan rồi chiết khấu bằng lãi phi rủi ro bỏ qua giá rủi ro.',
    ],
    [
      'Từ một bước đến liên tục',
      'Cây nhiều bước tính ngược từ các nút cuối. Với quyền kiểu Mỹ, tại mỗi nút so giá trị thực hiện ngay với giá trị tiếp tục. Mô hình Black–Scholes giả định giao dịch liên tục và biến động cố định trong dạng cơ bản. Giá thị trường suy ra các mức biến động hàm ý khác nhau theo kỳ hạn và giá thực hiện, gợi ý giới hạn của giả định này.',
    ],
  ],
  formula: [
    'Call châu Âu một bước',
    'q = (1 + r − d)/(u − d) · C₀ = [qCᵤ + (1−q)C𝒹]/(1+r)',
    'Giá đầu 100, cuối kỳ lên 100u hoặc xuống 100d với d = 0,8. Không cổ tức. Điều kiện d < 1 + r < u giữ q giữa 0 và 1.',
  ],
  example:
    'Với u = 1,2, r = 5%, K = 100, call trả 20 hoặc 0. q = 0,625 và C₀ ≈ 11,90. Danh mục tương đương mua 0,5 cổ phiếu và vay 40/1,05 hôm nay.',
  task: 'Hạ K xuống dưới cả hai giá cuối. Quan sát delta tiến về 1 và giải thích vì sao call lúc này giống cổ phiếu mua bằng vốn vay.',
  quiz: {
    question:
      'Nếu quyền trả 30 ở trạng thái tăng và 10 ở trạng thái giảm, hai giá cổ phiếu là 120 và 80, delta bằng mấy?',
    answers: ['0,25', '0,75', '0,5'],
    correct: 2,
    why: 'Chênh khoản trả 20 chia chênh giá 40. Nửa cổ phiếu tạo ra biến thiên giống hệt.',
  },
  exercise: {
    title: 'Kiểm tra ngang giá put–call',
    question:
      'Cổ phiếu không cổ tức giá 100, K = 105 sau một năm, lãi 5%, call châu Âu giá 9. Put tương ứng phải có giá nào?',
    solution:
      'Call cộng trái phiếu trả K cho giá trị cuối kỳ max(S, K), giống cổ phiếu cộng put. Vì vậy P = C + K/(1+r) − S₀ = 9 + 100 − 100 = 9.',
    takeaway:
      'Nếu put giao dịch ở 12, danh mục cổ phiếu cộng put đắt hơn 3. Khả năng khai thác còn phụ thuộc phí, chênh giá và điều kiện bán khống.',
  },
}
