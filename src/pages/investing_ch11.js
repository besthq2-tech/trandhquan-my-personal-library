export default {
  number: 11,
  title: 'Giả thuyết thị trường hiệu quả',
  english: 'The Efficient Market Hypothesis',
  question: 'Doanh nghiệp công bố lợi nhuận kỷ lục. Cổ phiếu đi xuống. Tin tốt đã biến thành tin xấu ở đâu?',
  sections: [
    [
      'Thông tin nào đã vào giá?',
      'Hiệu quả dạng yếu xét lịch sử giá và khối lượng. Dạng bán mạnh xét mọi thông tin công khai. Dạng mạnh còn bao gồm thông tin riêng. Giá có thể giảm khi lợi nhuận tăng 20% nếu thị trường kỳ vọng tăng 30% hoặc hướng dẫn tương lai kém. Hiệu quả là phát biểu về việc khai thác thông tin, không đảm bảo giá luôn bằng một giá trị đúng duy nhất.',
    ],
    [
      'Thiết kế nghiên cứu sự kiện',
      'Ghi thời điểm công bố trước khi xem đồ thị, dịch ngày 0 nếu tin ra sau đóng cửa. Ước lượng quan hệ giữa cổ phiếu và thị trường trong cửa sổ trước sự kiện, bỏ một khoảng đệm. Tính lợi suất bất thường AR bằng thực tế trừ mức bình thường dự báo rồi cộng các AR trên cửa sổ ngắn để có CAR.',
    ],
    [
      'Kiểm định đồng thời',
      'Một CAR khác 0 có thể phản ánh tin mới hoặc mô hình lợi suất bình thường thiếu biến ngành. Nhiều công ty công bố cùng ngày làm quan sát phụ thuộc lẫn nhau. Để kiểm định phản ứng chậm cần xem lợi suất sau thời điểm có thể giao dịch, trừ chi phí và phân biệt tin tiếp theo.',
    ],
  ],
  formula: [
    'Phản ứng ngày công bố',
    'AR₀ = rᵢ − (α + βrₘ) · CAR = AR₋₁ + AR₀ + AR₊₁',
    'Mô phỏng đặt α = 0 trong mô hình thị trường ngày. Hai ngày kề có AR lần lượt −0,4% và +0,2%. Đây là tổng số học trên cửa sổ ngắn.',
  ],
  example:
    'Cổ phiếu tăng 2%, chỉ số tăng 3%, beta 1,2. Dự báo bình thường là 3,6% nên AR bằng −1,6%. Tính cả hai ngày kề cho CAR = −1,8%.',
  task: 'Giữ mức tăng của cổ phiếu rồi đổi mức tăng thị trường. Tìm điểm AR đổi dấu và giải thích vì sao tiêu đề tăng giá chưa đủ.',
  quiz: {
    question:
      'Giá nhảy ngay khi tin xuất hiện rồi không còn lợi suất bất thường. Điều này phù hợp nhất với điều gì?',
    answers: [
      'Tin công khai không có giá trị',
      'Thông tin được hấp thụ nhanh',
      'Luôn có thể mua sau tin để hưởng cú nhảy',
    ],
    correct: 1,
    why: 'Một phản ứng tức thì phù hợp với hiệu quả dạng bán mạnh. Người chỉ đặt lệnh sau khi thấy giá mới không mua được ở giá trước tin.',
  },
  exercise: {
    title: 'Tin ra sau giờ đóng cửa',
    question:
      'Công ty báo lãi tối thứ Sáu. AR thứ Sáu là +1%, thứ Hai +4%, thứ Ba −0,5%. Với hai phiên sau khi tin có thể giao dịch, CAR bằng bao nhiêu?',
    solution:
      'Ngày 0 là thứ Hai. CAR hai phiên bằng 4 − 0,5 = 3,5%. Nếu nhầm thứ Sáu là ngày 0, ta cộng ra 5% và đưa chuyển động trước tin vào kết quả.',
    takeaway:
      'Ngay cả con số 3,5% vẫn có thể bao gồm cú nhảy từ đóng cửa sang mở cửa. Muốn đánh giá chiến lược mua sau tin cần dùng giá có thể khớp.',
  },
}
