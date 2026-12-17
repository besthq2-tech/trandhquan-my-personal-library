export default {
  number: 20,
  title: 'Thị trường quyền chọn',
  english: 'Options Markets: Introduction',
  question: 'Bạn đoán đúng hướng tăng của cổ phiếu mà vẫn lỗ trên quyền mua. Khoản tiền nào bị bỏ quên?',
  sections: [
    [
      'Quyền của người mua, nghĩa vụ của người bán',
      'Call cho người mua quyền mua tại giá thực hiện K, put cho quyền bán. Người bán nhận phí và phải thực hiện nghĩa vụ khi bị phân bổ. Quyền kiểu châu Âu chỉ thực hiện lúc đáo hạn, kiểu Mỹ cho phép sớm hơn. Cần xem cả hệ số nhân và phương thức thanh toán để biết quy mô thực.',
    ],
    [
      'Giá trị thực hiện và lãi ròng',
      'Ở đáo hạn, call chỉ có giá trị khi giá cơ sở vượt K. Người mua vẫn cần bù phí ban đầu mới hòa vốn. Lỗ tối đa của người mua là phí nếu không tính tài trợ. Người bán call không có tài sản bảo đảm đối ứng chịu tổn thất lý thuyết không giới hạn khi giá tăng.',
    ],
    [
      'Dùng quyền để thay hình dạng rủi ro',
      'Mua cổ phiếu kèm put cùng số lượng tạo sàn giá trị cuối kỳ tại K trước phí. Bán call có bảo chứng đổi phần tăng vượt K lấy phí hôm nay, vẫn chịu phần lớn rủi ro giảm của cổ phiếu. Chênh lệch dọc mua call K thấp và bán call K cao cùng kỳ hạn giảm phí ròng nhưng chặn mức lãi tối đa.',
    ],
  ],
  formula: [
    'Mua quyền mua',
    'Lãi ròng = max(Sₜ − K, 0) − c',
    'Sₜ là giá lúc đáo hạn, c là phí trả trước trên một đơn vị. Bỏ qua lãi trên phí, thuế và chi phí giao dịch. Trước đáo hạn còn giá trị thời gian.',
  ],
  example:
    'K bằng 100, phí 6 và giá cuối kỳ 104. Giá trị thực hiện là 4, lỗ ròng 2. Điểm hòa vốn 106. Với hệ số nhân 100, lỗ tiền trên một hợp đồng là 200.',
  task: 'Kéo giá cuối kỳ từ dưới K qua K rồi qua giá hòa vốn. Nhận diện hai điểm khác nhau trên đường lãi lỗ.',
  quiz: {
    question: 'Tại Sₜ bằng 100, K bằng 100, phí 6, lỗ của người mua call là bao nhiêu?',
    answers: ['0', '6', '100'],
    correct: 1,
    why: 'Quyền không tạo khoản thu tại đáo hạn. Khoản phí 6 đã trả là chi phí chìm.',
  },
  exercise: {
    title: 'Giới hạn chi phí mua quyền',
    question:
      'Mua call K = 100 phí 8 và bán call K = 115 phí 3 trên cùng tài sản và ngày đáo hạn. Xác định lỗ tối đa, hòa vốn và lãi tối đa.',
    solution:
      'Chi phí ròng 5. Khi S ≤ 100, hai quyền không có giá trị thực hiện và lỗ 5. Từ 100 đến 115, lãi bằng S − 105, hòa vốn ở 105. Trên 115, chênh lệch khoản trả cố định 15 nên lãi tối đa 10.',
    takeaway:
      'Bán quyền phía trên tài trợ một phần phí nhưng từ bỏ mọi phần tăng thêm sau 115. Tính theo từng đơn vị và bỏ qua lãi tài trợ.',
  },
}
