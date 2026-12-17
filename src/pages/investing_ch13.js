export default {
  number: 13,
  title: 'Bằng chứng thực nghiệm',
  english: 'Empirical Evidence on Security Returns',
  question:
    'Một hệ số alpha 0,4% mỗi tháng nghe rất lớn. Bạn cần bao nhiêu dữ liệu trước khi tin vào con số ấy?',
  sections: [
    [
      'Từ dữ liệu đến kết luận',
      'Để kiểm định CAPM, bước đầu ước lượng beta từ chuỗi thời gian đã có. Bước sau, mỗi kỳ hồi quy chéo lợi suất các tài sản lên beta đã ước lượng. Lấy trung bình chuỗi hệ số dốc để ước lượng giá rủi ro theo cách Fama–MacBeth. Sai số đo beta có thể làm hệ số bị kéo về 0.',
    ],
    [
      'Thử một chuẩn khó hơn',
      'Danh mục thiên về công ty nhỏ và cổ phiếu giá trị có thể có alpha dương so với chỉ số vốn hóa. Thêm nhân tố quy mô và giá trị vào hồi quy chuỗi thời gian rồi kiểm tra hệ số chặn còn bao nhiêu. Nếu alpha giảm, mô hình mới giải thích thêm lợi suất nhưng chưa xác định nguyên nhân là rủi ro hay sai lệch định giá.',
    ],
    [
      'Bao nhiêu phép thử đã thất bại?',
      'Thử 100 tín hiệu vô dụng ở ngưỡng 5% có thể cho trung bình khoảng 5 phát hiện giả nếu từng kiểm định đúng cỡ. Công bố cả số chiến lược đã thử, giai đoạn đóng băng mô hình và hiệu quả ròng. Với lợi suất tự tương quan, sai số chuẩn đơn giản có thể quá nhỏ. Cân nhắc sai số chuẩn HAC.',
    ],
  ],
  formula: [
    'Độ chính xác của trung bình',
    'SE = s / √n · t = trung bình / SE',
    'Mô phỏng dùng chuỗi lợi suất bất thường tháng độc lập, cùng phân phối, kiểm định trung bình bằng 0. Đây là kiểm định một mẫu, không thay thế sai số chuẩn của hệ số chặn hồi quy có biến giải thích.',
  ],
  example:
    'Trung bình 0,4% tháng, độ lệch chuẩn 2%, 36 tháng cho SE khoảng 0,333 điểm và t = 1,2. Với 144 tháng và cùng thống kê, t = 2,4. Ý nghĩa kinh tế sau phí vẫn là câu hỏi khác.',
  task: 'Thay số tháng để đạt t gần 2 rồi tăng gấp đôi nhiễu. Mốc 2 chỉ là quy tắc gần đúng cho mẫu lớn và một kiểm định hai phía.',
  quiz: {
    question: 'Muốn giảm một nửa SE khi s ổn định và dữ liệu độc lập, cần số quan sát bằng bao nhiêu?',
    answers: ['Gấp bốn', 'Gấp đôi', 'Giảm một nửa'],
    correct: 0,
    why: 'SE giảm theo căn bậc hai của n. Bốn lần số quan sát mới cho hai lần độ chính xác.',
  },
  exercise: {
    title: 'Chọn mô hình trong 20 lần thử',
    question:
      'Nếu 20 kiểm định độc lập đều kiểm tra tín hiệu thật sự vô dụng ở ngưỡng 5%, xác suất có ít nhất một tín hiệu trông có ý nghĩa là bao nhiêu?',
    solution:
      'Xác suất không thử nghiệm nào báo nhầm là 0,95²⁰ ≈ 35,85%. Lấy phần bù được 64,15%. Ngưỡng Bonferroni đơn giản để khống chế xác suất sai toàn nhóm ở 5% là 0,05/20 = 0,0025.',
    takeaway:
      'Các chiến lược giống nhau làm giả định độc lập khó đúng. Điều chỉnh Bonferroni vẫn cho một giới hạn bảo thủ ngay khi có phụ thuộc.',
  },
}
