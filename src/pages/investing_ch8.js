export default {
  number: 8,
  title: 'Mô hình chỉ số',
  english: 'Index Models',
  question:
    'Hai công ty ở hai ngành khác nhau vẫn thường giảm cùng ngày. Có bao nhiêu biến động đến từ cùng một nguồn?',
  sections: [
    [
      'Tách phần chung và riêng',
      'Hồi quy lợi suất vượt lãi an toàn của cổ phiếu lên lợi suất vượt trội của chỉ số. Hệ số góc beta bằng hiệp phương sai với thị trường chia phương sai thị trường. Hệ số chặn alpha là phần trung bình còn lại sau khi xét độ nhạy. Phần dư từng kỳ phản ánh bất ngờ ngoài đường hồi quy.',
    ],
    [
      'Từ cổ phiếu đến danh mục',
      'Mô hình một chỉ số giả định các phần dư chéo không tương quan. Khi ấy hiệp phương sai giữa hai cổ phiếu bằng tích hai beta nhân phương sai thị trường. Số ước lượng cần thiết giảm mạnh. Nhưng hai ngân hàng có thể cùng chịu cú sốc tín dụng ngoài chỉ số, khiến mô hình đánh giá thiếu rủi ro.',
    ],
    [
      'Giới hạn của đa dạng hóa',
      'Chia đều n cổ phiếu có cùng phương sai riêng và phần dư độc lập làm phương sai riêng giảm theo 1/n. Độ lệch chuẩn riêng giảm chậm hơn, theo 1/√n. Beta danh mục là trung bình có trọng số và không tự về 0. R² cao cho biết tỷ lệ biến động được mô hình giải thích, không chứng minh alpha bền vững.',
    ],
  ],
  formula: [
    'Phân rã phương sai',
    'σ²ₚ = β²σ²ₘ + σ²ε / n',
    'Giả định danh mục đều, cùng beta, biến động thị trường 15% và phần dư từng mã 30%. Chuỗi lợi suất cùng tần suất, hệ số ổn định và phần dư độc lập với thị trường.',
  ],
  example:
    'Beta bằng 1 và 25 mã cho độ lệch chuẩn riêng 6%. Tổng biến động là √(15² + 6²) ≈ 16,16%, không phải 21%. Dù tăng lên vô hạn vẫn còn sàn 15%.',
  task: 'Tăng số mã từ 1 đến 100 rồi thay beta. Tìm nguồn rủi ro cần giảm nếu số mã đã rất lớn.',
  quiz: {
    question: 'Tăng số mã từ 4 lên 16 làm độ lệch chuẩn riêng thay đổi ra sao?',
    answers: ['Còn một phần tư', 'Còn một nửa', 'Không đổi'],
    correct: 1,
    why: 'Căn bậc hai của số mã tăng từ 2 lên 4, nên 30% / 2 giảm thành 30% / 4.',
  },
  exercise: {
    title: 'Một nhóm cổ phiếu cùng ngành',
    question:
      '25 mã đều có độ lệch chuẩn phần dư 30%. Nếu tương quan giữa mọi cặp phần dư bằng 0,2 thay vì 0 thì rủi ro riêng của danh mục chia đều là bao nhiêu?',
    solution:
      'Cộng 25 hạng phương sai và 25 × 24 hạng hiệp phương sai rồi chia 25². Độ lệch chuẩn bằng 30% × √[1/25 + 0,2 × 24/25] ≈ 14,45%. Giả định độc lập chỉ cho 6%.',
    takeaway:
      'Ngay cả khi số mã tăng vô hạn, phần này tiến về 30% × √0,2 ≈ 13,42%. Một nhân tố ngành còn thiếu có thể giải thích phần chung.',
  },
}
