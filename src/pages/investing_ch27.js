export default {
  number: 27,
  title: 'Quản lý danh mục chủ động',
  english: 'Active Portfolio Management',
  question:
    'Một tín hiệu dự báo yếu có thể tạo giá trị khi áp dụng trên hàng trăm mã không? Điều gì xảy ra nếu tất cả cùng đặt cược vào một nhân tố?',
  sections: [
    [
      'Tách kỹ năng khỏi mức cược',
      'Hệ số thông tin IC đo tương quan giữa dự báo và lợi suất chủ động thực hiện sau đó. Với dự báo thứ hạng có thể dùng tương quan hạng. Đo theo từng kỳ rồi xem độ ổn định qua các chế độ thị trường. Tín hiệu chỉ xuất hiện ở cổ phiếu rất kém thanh khoản có thể biến mất sau chi phí.',
    ],
    [
      'Từ quan điểm đến vị thế',
      'Trong mô hình Treynor–Black đơn giản với phần dư không tương quan, trọng số chủ động thô tỷ lệ với alpha chia phương sai riêng. Một mã có alpha lớn gấp đôi nhưng biến động riêng gấp đôi chỉ nhận một nửa trọng số thô. Khi phần dư có liên hệ, cần xét cả hiệp phương sai và độ nhạy thị trường của danh mục tổng.',
    ],
    [
      'Độ rộng thực sự',
      'Một trăm mã ngân hàng cùng chịu cú sốc lãi suất không tạo một trăm quyết định độc lập. Ràng buộc không bán khống và trần ngành làm vị thế thực khác danh mục dự báo lý tưởng. Hệ số chuyển hóa TC mô tả mức độ chuyển tín hiệu thành vị thế. Quay vòng cao làm tăng chi phí và giảm công suất chiến lược.',
    ],
  ],
  formula: [
    'Định luật cơ bản gần đúng',
    'IR ≈ IC × √BR × TC',
    'BR là số cược độc lập hiệu dụng trong một năm. IR là lợi suất chủ động kỳ vọng trên tracking error. Xấp xỉ dựa trên kỹ năng ổn định, cơ hội tương đồng và chưa khấu trừ chi phí.',
  ],
  example:
    'IC bằng 0,05, BR bằng 100 và TC bằng 0,8 cho IR khoảng 0,4. Nếu ngân sách tracking error là 5%, lợi suất chủ động kỳ vọng khoảng 2 điểm. Chi phí 1,2 điểm chỉ để lại 0,8 điểm.',
  task: 'Hạ BR từ 100 xuống 25 để phản ánh tương quan. So kết quả với tình huống tăng gấp đôi kỹ năng nhưng giữ BR thấp.',
  quiz: {
    question: 'Giữ IC và TC, muốn IR kỳ vọng gấp đôi cần độ rộng thế nào?',
    answers: ['Gấp đôi', 'Gấp tám', 'Gấp bốn'],
    correct: 2,
    why: 'IR tỷ lệ căn bậc hai của BR. Tăng số tên mà không tăng số quyết định độc lập không giúp đạt mục tiêu.',
  },
  exercise: {
    title: 'Khi nào nghiên cứu không đủ bù phí?',
    question:
      'Tracking error dự kiến 4%, IC = 0,04, TC = 0,75 và tổng chi phí chủ động 1,2% năm. Cần ít nhất bao nhiêu cược độc lập để đạt điểm hòa vốn kỳ vọng?',
    solution:
      'IR tối thiểu là 1,2 / 4 = 0,3. Tích IC × TC = 0,03 nên √BR phải đạt 10. Kết quả là 100 cơ hội độc lập để vừa bù phí.',
    takeaway:
      'Trong thực tế tăng số giao dịch có thể làm phí tăng theo. Nếu chi phí tăng lên 1,8%, số cơ hội cần thiết theo cùng giả định tăng lên 225.',
  },
}
