export default {
  number: 19,
  title: 'Phân tích báo cáo tài chính',
  english: 'Financial Statement Analysis',
  question: 'ROE tăng từ 12% lên 18%. Doanh nghiệp bán hàng tốt hơn hay chỉ còn ít vốn chủ hơn?',
  sections: [
    [
      'Nối ba báo cáo',
      'Bán chịu có thể tạo doanh thu và lợi nhuận ngay khi đủ điều kiện ghi nhận, đồng thời tăng phải thu. Tiền chưa về nên khi lập lưu chuyển tiền gián tiếp, phần tăng phải thu làm giảm dòng tiền kinh doanh. Theo dõi số ngày thu tiền cùng chính sách tín dụng để phân biệt tăng trưởng với việc đẩy hàng cuối kỳ.',
    ],
    [
      'Ba động cơ của ROE',
      'Biên lợi nhuận ròng đo lượng lãi giữ lại trên mỗi đồng bán hàng. Vòng quay tài sản cho biết mỗi đồng tài sản tạo bao nhiêu doanh thu. Hệ số nhân vốn chủ cho biết quy mô tài sản so với phần tài trợ của cổ đông. Dùng số dư bình quân cho các đại lượng bảng cân đối khi so với dòng cả năm.',
    ],
    [
      'Kiểm tra chất lượng lợi nhuận',
      'Loại lãi bán đất bất thường khi ước tính khả năng sinh lời lặp lại. Khấu hao là chi phí phi tiền mặt kỳ này nhưng máy móc vẫn cần thay. Đọc thuyết minh về vốn hóa chi phí và tuổi thọ hữu ích. ROE có thể mất ý nghĩa khi vốn chủ âm hoặc rất nhỏ sau mua lại cổ phiếu.',
    ],
  ],
  formula: [
    'Phân rã DuPont',
    'ROE = (Lãi ròng / Doanh thu) × (Doanh thu / Tài sản) × (Tài sản / Vốn chủ)',
    'Các mẫu số triệt tiêu cho lãi ròng trên vốn chủ. Hai tỷ số đầu nhân nhau cho ROA theo lãi ròng. Mô phỏng giữ biên cố định khi đổi đòn bẩy nên chưa phản ánh lãi vay tăng.',
  ],
  example:
    'Lãi 12, doanh thu 150, tài sản 100 và vốn chủ 60. Biên bằng 8%, vòng quay 1,5 lần, hệ số nhân 1,667. ROE = 20% nhưng ROA chỉ 12%.',
  task: 'Tạo hai cấu hình cùng ROE bằng cách tăng biên ở cấu hình thứ nhất và tăng đòn bẩy ở cấu hình thứ hai. So mức hấp thụ lỗ của vốn chủ.',
  quiz: {
    question: 'Nếu phải thu tăng 15 tỷ và mọi điều chỉnh khác bằng 0, CFO so với lãi ròng ra sao?',
    answers: ['Thấp hơn 15 tỷ', 'Cao hơn 15 tỷ', 'Không đổi'],
    correct: 0,
    why: 'Dòng tiền từ kinh doanh theo phương pháp gián tiếp trừ phần tăng phải thu vì doanh thu đó chưa chuyển thành tiền.',
  },
  exercise: {
    title: 'Từ lợi nhuận đến tiền tự do',
    question:
      'Lãi ròng 40 tỷ, khấu hao 12, phải thu tăng 15, tồn kho tăng 8 và phải trả nhà cung cấp tăng 6. Chi máy móc 25. Còn bao nhiêu tiền sau đầu tư?',
    solution:
      'CFO giản lược bằng 40 + 12 − 15 − 8 + 6 = 35 tỷ. Trừ chi đầu tư còn 10 tỷ. Nếu nhà cung cấp đòi trả ngay phần tăng, số còn lại chỉ là 4 tỷ.',
    takeaway:
      'Đây là CFO trừ chi đầu tư theo số liệu cho sẵn. Trước khi dùng làm FCFF cần xét phân loại lãi vay và ảnh hưởng thuế.',
  },
}
