export default {
  number: 25,
  title: 'Đa dạng hóa quốc tế',
  english: 'International Diversification',
  question:
    'Một cổ phiếu nước ngoài tăng 10% tại thị trường sở tại. Nhà đầu tư quy đổi về đồng tiền chi tiêu vẫn có thể lỗ bao nhiêu?',
  sections: [
    [
      'Đọc đúng chiều tỷ giá',
      'Gọi S là số đơn vị nội tệ mua một đơn vị ngoại tệ. S tăng có nghĩa ngoại tệ lên giá, thuận lợi cho người cầm tài sản ngoại chưa phòng hộ. Nếu bảng niêm yết cho chiều ngược lại, lấy nghịch đảo cả hai mốc trước khi tính thay đổi. Đảo dấu tỷ suất chỉ là xấp xỉ khi biến động nhỏ.',
    ],
    [
      'Tương quan nhìn từ đâu?',
      'Phân bổ quốc tế có thể giảm tập trung vào ngành chiếm tỷ trọng lớn ở quê nhà. Tuy nhiên, một công ty niêm yết nội địa có thể tạo đa số doanh thu ở nước ngoài. Xem nguồn thu, chi phí, nợ và đồng tiền định giá. Khi thị trường cùng bán tháo, tương quan giữa các khu vực có thể tăng đúng lúc cần đa dạng hóa nhất.',
    ],
    [
      'Phòng hộ có giới hạn',
      'Bán kỳ hạn số ngoại tệ bằng vốn đầu kỳ khóa tỷ giá cho phần vốn ấy. Lợi nhuận phát sinh bằng ngoại tệ vẫn chưa biết trước. Chênh lãi suất hai đồng tiền đi vào giá kỳ hạn, nên phòng hộ không đơn giản là xóa số hạng tỷ giá khỏi lợi suất. Cân nhắc nghĩa vụ chi tiêu tương lai bằng chính ngoại tệ đó.',
    ],
  ],
  formula: [
    'Lợi suất quy đổi',
    'rₕ = (1 + rₗ)(1 + rₓ) − 1',
    'rₗ là tổng lợi suất theo ngoại tệ, rₓ là thay đổi của tỷ giá nội tệ trên ngoại tệ. Giả định tái đầu tư tại chỗ đến cuối kỳ, không phí chuyển đổi hay thuế.',
  ],
  example:
    'Từ 100 đơn vị ngoại tệ lên 110, nhưng mỗi đơn vị chỉ đổi được 88% giá trị nội tệ cũ. Tài sản quy đổi còn 96,8% vốn nên lỗ 3,2%, thay vì mức −2% nếu chỉ cộng.',
  task: 'Đặt lợi suất sở tại dương, tìm biến động ngoại tệ vừa đủ triệt tiêu khoản lãi. Sau đó đảo dấu lợi suất sở tại.',
  quiz: {
    question: 'Nếu tài sản tăng 25% và ngoại tệ giảm 20%, kết quả quy đổi là gì?',
    answers: ['Hòa vốn', 'Lãi 5%', 'Lỗ 5%'],
    correct: 0,
    why: '1,25 × 0,8 = 1. Tích chéo âm đúng bằng 5 điểm phần trăm.',
  },
  exercise: {
    title: 'Khóa vốn nhưng còn lãi ngoại tệ',
    question:
      'Mua 100 đơn vị ngoại tệ tại tỷ giá 25, đầu tư sinh lời 10%, bán kỳ hạn 100 tại 24,8. Tỷ giá cuối kỳ là 22. Lợi suất nội tệ là bao nhiêu?',
    solution:
      'Vốn đầu 2.500. Bán 100 theo kỳ hạn nhận 2.480 và 10 tiền lãi theo giá 22 nhận 220. Tổng 2.700, lãi 8%. Không phòng hộ chỉ thu 110 × 22 = 2.420.',
    takeaway:
      'Kết quả vẫn phụ thuộc tỷ giá của 10 đơn vị lãi. Phòng hộ một lượng danh nghĩa cố định không khóa chắc toàn bộ tỷ suất.',
  },
}
