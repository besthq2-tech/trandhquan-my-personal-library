export default {
  number: 12,
  title: 'Hành vi và tín hiệu kỹ thuật',
  english: 'Behavioral Finance & Technical Analysis',
  question:
    'Một chiến lược thắng 70% số lệnh vẫn có thể mất tiền. Vì sao người dùng thường đánh giá nó quá cao?',
  sections: [
    [
      'Mốc tham chiếu thay đổi quyết định',
      'Hiệu ứng định đoạt mô tả xu hướng chốt lãi sớm và giữ khoản lỗ lâu. Giá mua trở thành mốc tâm lý, dù dòng tiền tương lai không phụ thuộc giá vốn riêng của bạn. Ghi trước điều kiện khiến luận điểm sai và thử hỏi nếu hôm nay đang giữ tiền mặt, bạn có mua lại với cùng quy mô không.',
    ],
    [
      'Từ trực giác đến quy tắc',
      'Muốn kiểm tra giao cắt trung bình động, định nghĩa chính xác cửa sổ, giá đã điều chỉnh, thời điểm vào lệnh và điều kiện thoát. Nếu tín hiệu cần giá đóng cửa, giả lập khớp đúng giá ấy có thể nhìn trước tương lai. Đặt lệnh ở thời điểm khả thi tiếp theo và đưa trượt giá vào mỗi lần đảo vị thế.',
    ],
    [
      'Vì sao sai lệch kéo dài?',
      'Nhà giao dịch ngược chiều có thể đúng về giá trị dài hạn nhưng bị gọi ký quỹ khi giá lệch xa hơn. Rủi ro tài trợ và việc khách hàng rút vốn giới hạn khả năng sửa sai. Một thiên kiến hành vi hợp lý về mặt giải thích vẫn cần được kiểm tra trên dữ liệu chưa dùng để chọn quy tắc.',
    ],
  ],
  formula: [
    'Kỳ vọng trên mỗi giao dịch',
    'E = p × G − (1 − p) × L − c',
    'p là xác suất thắng, G là lãi trung bình, L là độ lớn lỗ trung bình và c là toàn bộ chi phí một vòng. Mô hình xét tỷ suất trên cùng vốn, không mô phỏng chuỗi lỗ hay lãi kép.',
  ],
  example:
    'Thắng 70%, lãi mỗi lần 2%, thua 5% và mất phí 0,2% cho kỳ vọng 1,4 − 1,5 − 0,2 = −0,3%. Hòa vốn đòi p = 5,2 / 7 ≈ 74,29%.',
  task: 'Giữ tỷ lệ thắng 70%, hạ lỗ trung bình. Xem tỷ lệ thắng tối thiểu đổi theo, rồi thử tăng chi phí.',
  quiz: {
    question: 'Cách kiểm tra nào hạn chế thiên kiến nhìn trước nhất?',
    answers: [
      'Chọn tham số theo cả chuỗi',
      'Bỏ các mã hủy niêm yết',
      'Khóa quy tắc rồi thử trên giai đoạn sau',
    ],
    correct: 2,
    why: 'Giai đoạn thử phải đứng sau và chưa được dùng để sửa quy tắc. Nếu liên tục tối ưu trên tập thử, nó đã trở thành tập huấn luyện.',
  },
  exercise: {
    title: 'Thắng đều nhưng tăng trưởng âm',
    question:
      'Một quy tắc có xác suất ngang nhau giữa lãi 60% và lỗ 50%. Nếu hai kết quả xuất hiện đúng một lần trong hai kỳ, tài sản biến động thế nào?',
    solution:
      'Kỳ vọng số học một kỳ là +5%. Tuy vậy, 100 nhân 1,6 rồi nhân 0,5 chỉ còn 80. Tốc độ kép theo cặp này bằng √0,8 − 1 ≈ −10,56% mỗi kỳ.',
    takeaway:
      'Nếu chỉ đặt một nửa vốn mỗi kỳ và giữ phần còn lại bằng tiền lãi 0, hệ số sẽ là 1,3 × 0,75 = 0,975. Quy mô đặt cược thay đổi tốc độ tích lũy.',
  },
}
