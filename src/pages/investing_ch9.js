export default {
  number: 9,
  title: 'Mô hình CAPM',
  english: 'The Capital Asset Pricing Model',
  question:
    'Vì sao một cổ phiếu biến động dữ dội có thể có mức lợi suất yêu cầu thấp hơn một cổ phiếu khá ổn định?',
  sections: [
    [
      'Từ cá nhân đến cân bằng',
      'Nếu mọi người có cùng dự báo, tối ưu theo trung bình và phương sai, có thể vay và cho vay ở cùng lãi suất, họ chọn cùng một danh mục tiếp tuyến. Tổng các khoản nắm giữ phải bằng lượng tài sản đang lưu hành. Vì thế danh mục chung ấy là danh mục thị trường theo giá trị.',
    ],
    [
      'Rủi ro nào được trả công?',
      'Phần đóng góp biên vào rủi ro thị trường phụ thuộc hiệp phương sai với thị trường. Sự cố riêng của nhà máy có thể phân tán qua nhiều doanh nghiệp. Một khoản lỗ trùng lúc toàn thị trường khan vốn khó phân tán hơn. Beta đo độ nhạy tuyến tính này, không đo toàn bộ độ bất định của một cổ phiếu riêng lẻ.',
    ],
    [
      'Hai đường thường nhầm',
      'Đường thị trường vốn CML dùng độ lệch chuẩn cho danh mục hiệu quả kết hợp thị trường và tài sản an toàn. Đường thị trường chứng khoán SML dùng beta và áp dụng cả cho từng chứng khoán. Một dự báo cao hơn đường SML cho alpha dự kiến dương, nhưng có thể do beta hoặc dự báo sai.',
    ],
  ],
  formula: [
    'Lợi suất yêu cầu',
    'k = r𝒻 + β × [E(rₘ) − r𝒻]',
    'Chọn lợi suất và lãi an toàn cùng kỳ. Phần trong ngoặc là phần bù thị trường. Không dùng tổng lợi suất thị trường ở vị trí phần bù.',
  ],
  example:
    'Lãi an toàn 3%, phần bù 6%, beta 1,2 cho k = 10,2%. Nếu dự báo 12%, alpha kỳ vọng là 1,8 điểm phần trăm. Chỉ số đại diện không bao gồm mọi tài sản nên kiểm định cũng phụ thuộc lựa chọn chỉ số.',
  task: 'Giảm beta xuống 0 rồi chuyển sang âm. Giải thích vì sao một tài sản có ích trong suy thoái có thể có mức sinh lời yêu cầu thấp.',
  quiz: {
    question: 'Beta bằng 0 có đồng nghĩa chắc chắn nhận lãi an toàn không?',
    answers: ['Có, vì phương sai bằng 0', 'Có, vì không thể lỗ', 'Không, vẫn có rủi ro riêng'],
    correct: 2,
    why: 'CAPM đặt kỳ vọng bằng lãi an toàn khi beta bằng 0. Lợi suất thực hiện vẫn có thể phân tán rộng.',
  },
  exercise: {
    title: 'Beta của một dự án mới',
    question:
      'Doanh nghiệp có beta 0,7, dự án mới giống nhóm công ty có beta 1,4 sau khi đã điều chỉnh về cùng đòn bẩy. Lãi phi rủi ro 4%, phần bù 5%, vốn hoàn toàn là vốn chủ. IRR dự án 9% có vượt ngưỡng không?',
    solution:
      'Dùng beta doanh nghiệp cho chi phí 7,5%. Dùng beta theo hoạt động dự án cho 11%. Với dòng tiền thông thường, IRR 9% thấp hơn mức đúng theo rủi ro dự án nên NPV âm.',
    takeaway:
      'Dùng một tỷ lệ cho mọi dự án dễ ưu tiên dự án rủi ro cao và loại nhầm dự án ít rủi ro hơn hoạt động hiện có.',
  },
}
