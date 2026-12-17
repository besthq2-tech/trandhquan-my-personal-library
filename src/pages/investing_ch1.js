export default {
  number: 1,
  title: 'Môi trường đầu tư',
  english: 'The Investment Environment',
  question:
    'Một xưởng có thể tăng lợi nhuận nhưng vẫn khiến cổ đông mất tiền. Giá nào khiến một dự án tốt trở thành khoản đầu tư tồi?',
  sections: [
    [
      'Tài sản tạo ra của cải',
      'Máy móc, bằng sáng chế và kỹ năng tổ chức giúp xưởng sản xuất thêm hàng. Trái phiếu và cổ phiếu chia dòng tiền ấy thành những quyền đòi khác nhau. Khi hợp nhất bảng cân đối của các bên trong nền kinh tế đóng, khoản phải thu của người này đối ứng với nghĩa vụ của bên kia. Đếm cả nhà máy lẫn toàn bộ giấy tờ tài trợ nó sẽ đếm trùng.',
    ],
    [
      'Ai nhận đồng tiền cuối cùng?',
      'Giả sử sau một năm xưởng được thanh lý với giá 120 tỷ và phải trả nợ 90 tỷ. Chủ nợ nhận 90, cổ đông nhận 30. Nếu chỉ bán được 80, chủ nợ chịu thiếu hụt 10, cổ đông trách nhiệm hữu hạn nhận 0. Trật tự ưu tiên khiến cùng một cú sốc kinh doanh có tác động rất khác lên hai chứng khoán.',
    ],
    [
      'Từ dự án đến thị trường',
      'Phát hành mới chuyển tiền vào xưởng. Giao dịch thứ cấp cho phép người mua cũ thoát vị thế. Khả năng bán lại thuận lợi có thể làm giảm mức sinh lời mà người cấp vốn đòi hỏi. Giá thị trường cũng phản ánh thông tin phân tán, nhưng người quản lý vẫn có thể mở rộng quy mô để tăng quyền lực dù dự án làm giảm giá trị.',
    ],
  ],
  formula: [
    'NPV một kỳ',
    'NPV = CF₁ / (1 + k) − I₀',
    'I₀ là vốn bỏ ra hôm nay, CF₁ là tiền kỳ vọng cuối năm gồm cả giá thanh lý. k phải cùng đồng tiền và mức rủi ro. Dùng dòng tiền cho toàn doanh nghiệp thì chiết khấu bằng chi phí vốn tương ứng, không trừ lãi vay lần nữa.',
  ],
  example:
    'Trả 100 tỷ để nhận kỳ vọng 112 tỷ ở mức yêu cầu 10% tạo 1,82 tỷ giá trị hiện tại ròng. Nếu k tăng lên 15%, kết quả là −2,61 tỷ dù xưởng không bán ít hàng hơn.',
  task: 'Tìm mức k làm NPV bằng 0. Sau đó hạ dòng tiền cuối kỳ 10% và xem biên an toàn còn bao nhiêu.',
  quiz: {
    question:
      'Nếu người mua trả 105 tỷ và kỳ vọng nhận 112 tỷ sau một năm, mức sinh lời kỳ vọng xấp xỉ bao nhiêu?',
    answers: ['6,67%', '12%', '7%'],
    correct: 0,
    why: 'Lãi dự kiến 7 tỷ chia cho số tiền thực bỏ ra là 105 tỷ. Mức 12% thuộc về người mua với giá 100 tỷ.',
  },
  exercise: {
    title: 'Đấu giá một xưởng máy',
    question:
      'Xưởng tạo 12 tỷ cuối năm thứ nhất và 112 tỷ cuối năm thứ hai, đã gồm tiền thanh lý. Nhà đầu tư đòi 12% mỗi năm. Mua với giá 103 tỷ có hợp lý?',
    solution:
      'Quy 112 tỷ ở năm hai về năm một được 100 tỷ. Cộng 12 tỷ thu tại năm một rồi chiết khấu tiếp về hôm nay được đúng 100 tỷ. Trả 103 tỷ làm NPV âm 3 tỷ.',
    takeaway:
      'Nếu 112 tỷ đã bao gồm giá bán máy, cộng giá bán lần nữa sẽ tạo ra lợi nhuận trên giấy. Hãy xác định mốc thời gian từng dòng trước khi mở bảng tính.',
  },
}
