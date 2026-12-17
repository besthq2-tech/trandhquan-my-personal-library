export default {
  number: 18,
  title: 'Định giá cổ phiếu',
  english: 'Equity Valuation Models',
  question:
    'Một doanh nghiệp tốt có thể quá đắt. Những kỳ vọng nào phải thành sự thật để biện minh cho mức giá hôm nay?',
  sections: [
    [
      'Chọn đúng dòng tiền',
      'Cổ tức và dòng tiền tự do cho cổ đông được chiết khấu theo chi phí vốn chủ. FCFF thuộc cả chủ nợ và cổ đông nên dùng WACC. Từ giá trị hoạt động, cộng tài sản ngoài hoạt động và trừ nợ cùng các quyền lợi ưu tiên để suy ra giá trị cổ phần. Tránh cộng tiền mặt nếu dòng thu từ nó đã được định giá.',
    ],
    [
      'Tăng trưởng có chi phí',
      'Trong trạng thái ổn định, g xấp xỉ tỷ lệ giữ lại nhân ROE trên phần vốn tái đầu tư, với đòn bẩy không đổi. Giữ lại lợi nhuận làm cổ tức gần hạn giảm. Nếu lợi suất dự án mới thấp hơn chi phí vốn chủ, tăng trưởng lợi nhuận có thể đi kèm giảm giá trị cổ đông. P/E cao cần được giải thích bằng tăng trưởng, rủi ro và tỷ lệ phân phối.',
    ],
    [
      'Định giá ngược',
      'Dự báo từng năm cho giai đoạn tăng trưởng nhanh, tính giá trị cuối kỳ từ dòng tiền năm kế tiếp khi doanh nghiệp ổn định rồi chiết khấu về hôm nay. Với giá quan sát P và cổ tức D₁ đã cho, tăng trưởng ngầm định trong mô hình một giai đoạn là k − D₁/P. Hãy kiểm tra tính khả thi của giả định đó thay vì chỉ công bố giá mục tiêu.',
    ],
  ],
  formula: [
    'Gordon tăng trưởng đều',
    'P₀ = D₁ / (k − g), với k > g',
    'D₁ là cổ tức năm tới tính bằng nghìn đồng. k và g danh nghĩa cùng đồng tiền, duy trì vô hạn. Khi k không lớn hơn g, tổng hiện giá không hội tụ.',
  ],
  example:
    'D₁ bằng 3, k = 10%, g = 4% cho giá 50 nghìn đồng. Nâng g lên 5% khi giữ D₁ cố định cho giá 60, tăng 20%. Đây là độ nhạy toán học, chưa tính vốn cần để nuôi tăng trưởng.',
  task: 'Thu hẹp chênh lệch k và g rồi thử cho chúng bằng nhau. Xem vì sao không thể dùng tốc độ của startup làm g vĩnh viễn.',
  quiz: {
    question: 'Cổ tức vừa trả là 2, g bằng 5% và k bằng 10%. Giá theo Gordon là bao nhiêu?',
    answers: ['40', '20', '42'],
    correct: 2,
    why: 'D₁ bằng 2 × 1,05 = 2,1. Chia cho 0,05 cho giá 42. Dùng ngay số vừa trả sẽ thiếu một năm tăng trưởng.',
  },
  exercise: {
    title: 'Hai giai đoạn tăng trưởng',
    question:
      'Cổ tức năm một và hai lần lượt là 2 và 3. Sau năm hai tăng đều 4%, chi phí vốn 10%. Tìm giá hôm nay và tỷ trọng của phần sau năm hai.',
    solution:
      'D₃ là 3,12. Giá ở cuối năm hai bằng 3,12 / 0,06 = 52. Giá hôm nay bằng 2/1,1 + (3+52)/1,1² ≈ 47,27. Hiện giá phần cuối là 42,98, xấp xỉ 91% tổng giá trị.',
    takeaway:
      'Hơn chín phần mười giá phụ thuộc phần xa. Kiểm tra g dài hạn và khả năng tái đầu tư quan trọng hơn việc tinh chỉnh vài phần trăm cổ tức năm đầu.',
  },
}
