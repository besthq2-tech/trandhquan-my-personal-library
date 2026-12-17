export default {
  number: 23,
  title: 'Phòng hộ và hoán đổi',
  english: 'Futures, Swaps, and Risk Management',
  question:
    'Một doanh nghiệp mua nhiên liệu có thể khóa giá gần đúng bằng hợp đồng của mặt hàng khác. Cần bao nhiêu hợp đồng và rủi ro nào còn lại?',
  sections: [
    [
      'Chọn đúng hướng',
      'Doanh nghiệp sẽ mua hàng lo giá tăng nên mua tương lai. Nhà sản xuất sắp bán hàng lo giá giảm nên bán tương lai. Với phòng hộ mua một đổi một, giá hiệu dụng bằng giá giao ngay cuối kỳ trừ lãi tương lai, tức F₀ + (Sₜ − Fₜ). Phần trong ngoặc là cơ sở tại ngày đóng vị thế.',
    ],
    [
      'Khi hàng hóa không trùng khớp',
      'Tối thiểu hóa phương sai của ΔS − hΔF bằng cách chọn h là hệ số hồi quy thay đổi giá giao ngay lên thay đổi giá tương lai. Dùng chuỗi thay đổi cùng khoảng thời gian và cùng đơn vị. Khác phẩm cấp, nơi giao hoặc tháng đáo hạn khiến tương quan không hoàn hảo. Tỷ lệ lịch sử còn có thể gãy lúc khủng hoảng.',
    ],
    [
      'Đổi cấu trúc dòng lãi',
      'Một công ty trả nợ lãi thả nổi cộng 2% có thể ký swap trả cố định 4% và nhận đúng lãi thả nổi. Nếu cùng chỉ số, lịch và danh nghĩa, chi phí ròng xấp xỉ 6%. Nợ gốc thường không trao đổi trong swap lãi suất một đồng tiền. Rủi ro đối tác, tài sản bảo đảm và lệch kỳ điều chỉnh vẫn tồn tại.',
    ],
  ],
  formula: [
    'Phòng hộ phương sai tối thiểu',
    'h* = ρ × σΔS / σΔF · N* = h* × Q / Qᶠ',
    'Mô hình người mua cần 10.000 đơn vị, mỗi hợp đồng 500. Độ lệch chuẩn thay đổi giá tương lai bằng 4 đơn vị tiền. Hợp đồng thực phải làm tròn.',
  ],
  example:
    'Với ρ = 0,8 và σΔS = 5, h = 1 nên mua 20 hợp đồng. Phương sai còn lại lý thuyết là 1 − ρ² = 36% của mức ban đầu. Tỷ lệ một đổi một không bảo đảm phòng hộ hoàn toàn.',
  task: 'Giữ tương quan, tăng biến động giao ngay. Kiểm tra số hợp đồng thay đổi thế nào trong khi tỷ lệ phương sai được loại bỏ không đổi.',
  quiz: {
    question: 'Khi tương quan thay đổi giá bằng 0, tỷ lệ phòng hộ tối thiểu phương sai là gì?',
    answers: ['1', '0', '0,5'],
    correct: 1,
    why: 'Không có hiệp phương sai để bù trừ. Thêm hợp đồng chỉ tạo thêm phương sai trong mô hình này.',
  },
  exercise: {
    title: 'Phòng hộ chỉ một phần khoản vay',
    question:
      'Nợ 50 tỷ trả lãi tham chiếu cộng 2%. Swap danh nghĩa 30 tỷ nhận tham chiếu, trả cố định 4%. Lãi tham chiếu tăng từ 3% lên 6%. Chi phí năm thay đổi bao nhiêu?',
    solution:
      '30 tỷ đã khóa ở 6%, tốn 1,8 tỷ. Phần 20 tỷ còn lại từ 5% lên 8%, chi phí từ 1 lên 1,6 tỷ. Tổng từ 2,8 lên 3,4 tỷ, tăng 0,6 tỷ.',
    takeaway:
      'Nếu không có swap, mức tăng là 1,5 tỷ. Kết quả giả định cùng chỉ số, ngày chốt và không có chênh lệch cơ sở.',
  },
}
