export default {
  number: 2,
  title: 'Các lớp tài sản',
  english: 'Asset Classes & Financial Instruments',
  question: 'Một tín phiếu ghi lãi suất chiết khấu 6% có thực sự trả 6% trên số tiền nhà đầu tư bỏ ra?',
  sections: [
    [
      'Đọc quyền lợi trước khi đọc lãi suất',
      'Tín phiếu thường phát hành thấp hơn mệnh giá, trả một lần khi đáo hạn. Chứng chỉ tiền gửi là nghĩa vụ của ngân hàng. Thương phiếu thường không có tài sản bảo đảm. Repo là khoản vay có chứng khoán thế chấp về bản chất kinh tế. Chênh lệch lợi suất có thể bù cho rủi ro tín dụng và khả năng huy động tiền mặt khác nhau.',
    ],
    [
      'Quy ước làm đổi mẫu số',
      'Lợi suất chiết khấu ngân hàng dùng mệnh giá và năm 360 ngày. Lợi suất nắm giữ dùng giá mua. Muốn so với tiền gửi, hãy đổi về cùng số ngày và cùng cách ghép lãi. Lãi suất hiệu dụng năm giả định có thể tái đầu tư suốt năm với cùng điều kiện, một giả định mạnh khi lãi suất đổi nhanh.',
    ],
    [
      'Đi xa hơn thị trường tiền tệ',
      'Trái phiếu dài hạn chịu biến động giá khi mức chiết khấu thay đổi. Cổ phần ưu đãi có thể trả mức cố định nhưng đứng sau nợ. Cổ phiếu phổ thông nhận phần dư và thường có quyền biểu quyết. Hợp đồng phái sinh chuyển rủi ro theo tài sản cơ sở, nên số tiền đặt cọc ít không đồng nghĩa mức phơi nhiễm nhỏ.',
    ],
  ],
  formula: [
    'Quy đổi tín phiếu',
    'P = 100 × (1 − d × n / 360) · EAR = (100 / P)^(365/n) − 1',
    'd là tỷ lệ chiết khấu năm theo quy ước ngân hàng, n là số ngày. Giả định không vỡ nợ, không thuế và giữ đến ngày thanh toán đủ 100.',
  ],
  example:
    'Với 90 ngày và d bằng 6%, giá là 98,50. Lãi nắm giữ 1,50 / 98,50 ≈ 1,523%. Ghép lãi trên 365 ngày cho lợi suất hiệu dụng khoảng 6,32%.',
  task: 'Giữ d cố định, kéo dài kỳ hạn và so khoảng cách giữa giá mua và mệnh giá. Phân biệt số tiền lãi với tỷ suất năm.',
  quiz: {
    question: 'Mua tín phiếu giá 96, nhận 100. Tỷ suất trong kỳ là bao nhiêu?',
    answers: ['4%', '4,17%', '96%'],
    correct: 1,
    why: 'Lãi 4 chia cho 96. Dùng 100 làm mẫu số sẽ đo tỷ lệ giảm giá so với mệnh giá.',
  },
  exercise: {
    title: 'Tái đầu tư qua hai kỳ',
    question:
      'So khoản gửi 180 ngày trả 3% với hai tín phiếu 90 ngày nối tiếp. Tín phiếu đầu trả 1,6% trong kỳ. Tín phiếu sau phải trả bao nhiêu để hòa?',
    solution:
      'Đặt hai hệ số tích lũy bằng nhau. Từ 1,016 × (1 + r) = 1,03 suy ra r ≈ 1,378%. Nếu kỳ sau chỉ kiếm được 1%, tổng lãi là 2,616%.',
    takeaway:
      'Kỳ đầu hấp dẫn chưa khóa được kết quả sáu tháng. Chênh lệch còn phụ thuộc rủi ro tái đầu tư, khả năng rút sớm và mức tín nhiệm của nơi gửi.',
  },
}
