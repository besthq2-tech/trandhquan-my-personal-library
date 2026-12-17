export default {
  number: 17,
  title: 'Phân tích vĩ mô và ngành',
  english: 'Macroeconomic and Industry Analysis',
  question: 'Doanh thu chỉ giảm 10%. Vì sao lợi nhuận của một nhà máy có thể giảm đến một nửa?',
  sections: [
    [
      'Từ cú sốc đến mô hình kinh doanh',
      'Tách doanh thu thành sản lượng nhân giá bán. Khi lãi vay tăng, khách hàng có thể hoãn mua hàng lâu bền. Khi đồng nội tệ yếu, doanh nghiệp xuất khẩu có thể hưởng lợi nhưng chi phí nguyên liệu nhập khẩu tăng. Xác định đồng tiền hợp đồng và thời điểm được điều chỉnh giá trước khi kết luận.',
    ],
    [
      'Cạnh tranh quyết định phần giữ lại',
      'Cùng chịu giá đầu vào tăng nhưng doanh nghiệp có khách hàng khó chuyển đổi có thể chuyển một phần chi phí sang giá bán. Kiểm tra quyền lực nhà cung cấp, sản phẩm thay thế, đối thủ mới và công suất dư. Ngành tăng trưởng cao vẫn có thể phá hủy vốn nếu các công ty đua mở nhà máy và giảm giá.',
    ],
    [
      'Đòn bẩy ở hai tầng',
      'Số dư đảm phí bằng doanh thu trừ biến phí. Chia cho EBIT được độ bẩy hoạt động tại mức doanh thu hiện tại. Khi EBIT gần 0, tỷ lệ này trở nên cực đoan. Lãi vay cố định tiếp tục khuếch đại thay đổi của lợi nhuận trước thuế. Nhà phân tích cần tách tác động vận hành khỏi cấu trúc tài trợ.',
    ],
  ],
  formula: [
    'Điểm hòa vốn hoạt động',
    'EBIT = S × (1 − v) − F · S* = F / (1 − v)',
    'S là doanh thu, biến phí bằng v phần doanh thu và F là định phí, cùng đơn vị tỷ đồng. Giả định giá, cơ cấu sản phẩm và công suất không đổi trong khoảng xét.',
  ],
  example:
    'Doanh thu 100, biến phí 60%, định phí 32 cho EBIT bằng 8. Doanh thu giảm còn 90 cho EBIT bằng 4. Hệ số đòn bẩy ban đầu bằng 40 / 8 = 5.',
  task: 'Kéo doanh thu qua điểm hòa vốn. Sau đó tăng biến phí thêm 5 điểm để mô phỏng doanh nghiệp không chuyển được giá nguyên liệu.',
  quiz: {
    question: 'Doanh thu hòa vốn khi v bằng 60% và F bằng 32 tỷ là bao nhiêu?',
    answers: ['53,33 tỷ', '80 tỷ', '100 tỷ'],
    correct: 1,
    why: 'Mỗi đồng doanh thu đóng góp 0,4 đồng cho định phí. Phải đạt 32 / 0,4 = 80 tỷ.',
  },
  exercise: {
    title: 'Tự sản xuất hay thuê ngoài?',
    question:
      'Phương án A có định phí 30 tỷ và biến phí 50% doanh thu. B có định phí 10 tỷ và biến phí 70%. Mốc nào khiến A có EBIT cao hơn?',
    solution:
      'Giải 0,5S − 30 = 0,3S − 10 cho S = 100 tỷ. Tại 80 tỷ, A có EBIT 10 và B có 14. Tại 120 tỷ, A đạt 30 còn B đạt 26.',
    takeaway:
      'Một dự báo doanh thu đơn lẻ dễ che giấu điểm đảo thứ tự. Hãy so mức công suất đã ký hợp đồng với mốc 100 tỷ.',
  },
}
