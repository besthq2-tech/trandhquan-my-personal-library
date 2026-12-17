export default {
  number: 14,
  title: 'Giá và lợi suất trái phiếu',
  english: 'Bond Prices and Yields',
  question: 'Cùng hứa trả 100 khi đáo hạn, vì sao có trái phiếu bán ở 92 và có trái phiếu bán ở 110?',
  sections: [
    [
      'Giá trị của từng khoản tiền',
      'Mệnh giá là số gốc theo hợp đồng. Coupon là tiền lãi tính trên mệnh giá. Giá hôm nay bằng tổng giá trị hiện tại của từng coupon và gốc. Khi lợi suất yêu cầu cao hơn lãi suất coupon, nhà đầu tư chỉ chấp nhận mua dưới mệnh giá để phần tăng giá bù phần lãi thiếu.',
    ],
    [
      'Ba con số khác nhau',
      'Lãi suất coupon không đổi theo thị giá. Lợi suất hiện hành bằng coupon năm chia giá mua, bỏ qua thay đổi giá. YTM là một IRR khớp giá với các dòng hứa trả. Để tài sản cuối kỳ tăng đúng tốc độ YTM, cần nhận đủ dòng tiền, giữ đến hạn và tái đầu tư coupon tại cùng lãi suất. Trái phiếu có quyền mua lại có thể kết thúc sớm.',
    ],
    [
      'Giữa hai ngày trả lãi',
      'Giá sạch chưa gồm lãi tích lũy. Giá thanh toán bằng giá sạch cộng phần lãi từ ngày trả gần nhất theo quy ước đếm ngày. Nếu dùng giá sạch như toàn bộ tiền bỏ ra, bạn có thể thổi phồng lợi suất. Với rủi ro vỡ nợ, YTM tính từ dòng hứa trả cũng có thể cao hơn lợi suất thực sự kỳ vọng.',
    ],
  ],
  formula: [
    'Định giá bằng một mức YTM',
    'P = Σ C / (1 + y)ᵗ + 100 / (1 + y)ⁿ',
    'C trả hằng năm từ t = 1 đến n. Giao dịch ngay sau ngày trả lãi. Nếu trả nửa năm một lần, cần đổi đồng thời số kỳ, tiền coupon và đơn vị lãi suất.',
  ],
  example:
    'Trái phiếu 3 năm, coupon 5, YTM 7% có giá 5/1,07 + 5/1,07² + 105/1,07³ ≈ 94,75. Lợi suất hiện hành khoảng 5,28%. Phần chênh còn lại đến từ việc tiến về mệnh giá.',
  task: 'Đặt coupon bằng YTM rồi thay kỳ hạn. Sau đó tăng YTM một điểm và so sánh mức giảm giá giữa 3 và 20 năm.',
  quiz: {
    question: 'Trái phiếu không coupon mệnh giá 100 đáo hạn sau hai năm, y = 10%. Giá gần nhất là bao nhiêu?',
    answers: ['90,91', '82,64', '80'],
    correct: 1,
    why: 'Chỉ có một dòng tiền 100, chiết khấu hai kỳ cho 100 / 1,1² ≈ 82,64.',
  },
  exercise: {
    title: 'Bán trước ngày đáo hạn',
    question:
      'Mua trái phiếu hai năm coupon 6 tại giá 100. Sau khi nhận coupon đầu, YTM thị trường lên 9%. Nếu bán ngay lúc đó, lợi suất nắm giữ là bao nhiêu?',
    solution:
      'Một năm nữa nhận 106, nên giá bán ngay sau coupon là 106 / 1,09 ≈ 97,25. Tổng thu 103,25 cho lợi suất khoảng 3,25% trong năm đầu.',
    takeaway:
      'YTM lúc mua là 6%. Việc cần bán sau một năm khiến giá thanh lý, thay vì mệnh giá đáo hạn, quyết định một phần kết quả.',
  },
}
