// Expand the current scenario into a worked example alongside the sensitivity plot.
const fmt = (x) => Number(x.toFixed(2)).toLocaleString('vi-VN')
export function explain(n, [a, b], result) {
  const [x, y, z] = result.map(fmt)
  const A = fmt(a),
    B = fmt(b)
  const boxes = (total, used) =>
    '<div class="boxes">' +
    Array.from(
      { length: total },
      (_, i) => '<span class="' + (i < used ? 'used' : '') + '">' + (i < 10 ? '2' : A) + '</span>',
    ).join('') +
    '</div>'
  const line = [
    () =>
      `Tiền ${x} = vốn ${A} + vay ${B} + ứng trước 10. Nếu giao đủ hàng ngay bây giờ, nợ giảm 10 và doanh thu tăng 10. Tiền đứng yên.`,
    () =>
      `Lợi nhuận giữ lại thay đổi ${A} − ${B} = ${fmt(a - b)}. Cộng vốn đầu 80 được ${z}. Đối chiếu tài sản ${x} = 30 + ${z}.`,
    () =>
      `Bên Có tích lũy 10 + ${A} = ${x}. Cấn trừ bên Nợ ${B} còn dư Có ${z}. ${b === a + 10 ? 'Khoản nợ đã tất toán.' : 'Chưa thể xóa công nợ nhà cung cấp.'}`,
    () =>
      `Mỗi tháng hoàn thành ${A} / 12 = ${fmt(a / 12)}. Sau ${B} tháng, chuyển ${y} từ nợ sang doanh thu. Còn ${12 - b} tháng dịch vụ trị giá ${z}.`,
    () =>
      `Khóa doanh thu ${A} và chi phí ${B}. Phần chuyển sang lợi nhuận giữ lại là ${y}. Từ số dư đầu 20, số dư cuối là ${z}. ${20 + a - b < 0 ? 'Số âm biểu thị lỗ lũy kế.' : ''}`,
    () =>
      `Doanh thu thuần 90 − ${A} = ${x}. Giá vốn 70 − ${B} = ${y}. Mỗi đồng tăng ở tồn cuối làm lãi gộp tăng một đồng khi tổng giá gốc cố định.`,
    () =>
      `Chi tiết ${A} + ${B} = ${y}. ${a + b === 100 ? 'Tổng khớp. Vẫn phải kiểm tra có ghi nhầm khách hay không.' : a + b < 100 ? 'Sổ cái lớn hơn. Tìm lần ghi thiếu bên chi tiết hoặc ghi trùng bên tổng hợp.' : 'Chi tiết lớn hơn. Rà nghiệp vụ chưa chuyển lên sổ cái và dòng chi tiết trùng.'}`,
    () =>
      `Phía sao kê 90 − 8 + ${A} = ${x}. Phía sổ 98 − ${B} = ${y}. ${b ? 'Ghi Nợ chi phí và Có tiền ' + B + ' cho phí.' : ''} Không ghi lần hai khoản đang chuyển.`,
    () =>
      `Nhóm đúng hạn ${100 - a} × 2% cộng nhóm quá hạn ${A} × ${B}% cho dự phòng ${x}. Sau khi trừ số có sẵn 3, ${result[1] < 0 ? 'hoàn nhập ' + fmt(-result[1]) : 'trích thêm ' + y}.`,
    () =>
      `FIFO xuất ${Math.min(10, b)} × 2 + ${Math.max(0, b - 10)} × ${A} = ${x}. Bình quân mỗi món là ${fmt((2 + a) / 2)}. Ô gạch ngang là hàng đã xuất theo FIFO.${boxes(20, b)}`,
    () =>
      `Khấu hao mỗi năm (100 − 10) / 5 = 18. Sau ${A} năm máy còn ${y}. Thu ${B} khi bán nên ${result[2] === 0 ? 'hòa vốn' : result[2] > 0 ? 'lãi ' + z : 'lỗ ' + fmt(-result[2])}.`,
    () =>
      `Khấu trừ ${fmt(0.6 * a)} từ lương. Doanh nghiệp đóng thêm ${fmt(0.6 * b)}. Tổng chi phí ${z} bằng thực nhận ${x} cộng các khoản nộp ${y}.`,
    () =>
      `Lãi kế toán 95 × ${A}% = ${x}. Sau coupon ${B}, nợ cuối là ${fmt(95 + result[2])}. ${result[2] > 0 ? 'Phần lãi chưa trả bằng tiền làm tăng giá trị nợ.' : 'Tiền coupon đủ bù chi phí lãi.'}`,
    () =>
      `Cổ tức ${A} giảm lợi nhuận giữ lại. Chi mua lại ${B} tăng khoản giảm trừ vốn. Vốn còn 150 + 30 − ${A} − ${B} = ${z}. Lãi vẫn là 30.`,
    () =>
      `Sau ưu tiên còn ${A} − 40 = ${x}. A nhận 24 cộng ${B}% phần dư, B nhận 16 cộng ${100 - b}% phần dư. Tổng ${y} + ${z} = ${A}.`,
    () =>
      `CFO = 32 + ${A} + 6 − 12 − ${B} = ${y}. Số chưa thu là ${20 - a}, số còn phải trả là ${30 - b}. Tiền cuối bằng CFO trừ 36 rồi cộng 140.`,
    () =>
      `Giữ ca đóng góp 48 − ${A} − ${B} = ${y}. Đóng ca vẫn phải trả tiền thuê nên lãi toàn cửa hàng thay đổi ${z}. ${result[2] > 0 ? 'Đóng có lợi' : result[2] < 0 ? 'Giữ có lợi' : 'Hai phương án ngang nhau'} nếu các yếu tố khác giữ nguyên.`,
    () =>
      `Dở dang nhận thêm 40 + 25 + ${A} = ${x}. Cộng 12 đầu kỳ rồi trừ ${B} chưa xong, còn ${z} chuyển sang thành phẩm.`,
    () =>
      `Mỗi món đóng góp ${B} − 3 = ${b - 3}. ${b > 3 ? 'Cần bán ít nhất ' + Math.ceil(60 / (b - 3)) + ' món nguyên để không lỗ.' : 'Không thể bù định phí bằng tăng sản lượng.'} Ở sản lượng ${A}, lãi là ${z}.`,
    () =>
      `Suất phí 120 / 600 = 0,2 mỗi giờ. Phân bổ ${A} × 0,2 = ${x}. Chia tổng ${y} cho ${B} món được ${z} mỗi món.`,
    () =>
      `Dở dang tương đương 200 × ${B}% = ${2 * b} đơn vị. Trong ${a + 2 * b} đơn vị tương đương, dở dang nhận 90 × ${2 * b} / ${a + 2 * b} ≈ ${y}.`,
    () =>
      `Còn ${100 - a} món, mỗi món giữ ${fmt(b / 100)} định phí. Giá thành toàn bộ hoãn ${z} chi phí, nên lãi cao hơn cách biến phí đúng khoản đó.`,
    () =>
      `Thu ${fmt(80 * (1 - a / 100))} từ tháng trước và ${fmt((120 * a) / 100)} từ tháng này. Sau chi còn 15 + ${x} − ${B} = ${y}. Vay ${z} để số dư đạt ít nhất 10.`,
    () =>
      `Do giá ${A} × (${B} − 4) = ${x}. Do lượng 4 × (${A} − 100) = ${y}. Tổng bằng ${A} × ${B} − 400 = ${z}.`,
    () =>
      `ROI mới = (100 + ${A}) / 600 ≈ ${fmt((100 + a) / 6)}%. Vốn mới chịu phí 100 × ${B}% = ${y}. RI thay đổi ${z}.`,
    () =>
      `Giá sàn cả đơn 30 + 4 + ${B} = ${y}. Chênh với giá chào là ${z}. ${result[2] > 0 ? 'Nhận đơn làm tăng lợi nhuận.' : result[2] < 0 ? 'Cần tăng giá hoặc giảm chi phí để bù cơ hội mất đi.' : 'Hai lựa chọn ngang nhau về tài chính.'}`,
    () =>
      `Chiết khấu từng dòng ${A} về hôm nay ở ${B}% được ${[1, 2, 3].map((i) => fmt(a / (1 + b / 100) ** i)).join(' + ')} ≈ ${y}. Trừ vốn 100, NPV ≈ ${z}.`,
    () =>
      `Chu kỳ 6 + 1 + ${A} + ${B} = ${z} giờ. MCE = 6 / ${z} ≈ ${fmt(600 / result[2])}%. Kiểm tra vẫn có thể cần thiết để tránh lỗi lọt tới khách.`,
    () =>
      `Dùng ${fmt(a * b)} kWh × 0,5 kg rồi chia 1.000 = ${y} tấn. So với năm gốc, lượng phát thải thay đổi ${fmt(result[2] * 20)}%.`,
    () =>
      `Từ nhập tới thu tiền mất ${A} + ${B} = ${x} ngày. ${result[2] < 0 ? 'Thu trước hạn trả nhà cung cấp ' + fmt(-result[2]) + ' ngày.' : 'Tự tài trợ ' + z + ' ngày sau khi trả nhà cung cấp.'}`,
    () => `Đầu ra ${B} × 10% trừ đầu vào ${A} × 10% = ${z}. Thuế được khấu trừ tách khỏi giá gốc mua vào.`,
    () =>
      `Thu hồi giá trị sổ 100 nhưng chỉ còn ${A} được trừ khi tính thuế. Phần chịu thuế ${y} × ${B}% tạo nợ hoãn lại ${z}.`,
    () =>
      `Chiết khấu ba lần trả ${A} về ngày đầu được ${x}. Tiền trả đầu gồm lãi ${y} và gốc ${fmt(a - result[1])}. Dư nợ còn ${z}.`,
    () =>
      `Ghi thêm 30% × ${A} = ${x} phần lãi. Giảm khoản đầu tư 30% × ${B} = ${y} khi nhận cổ tức. Số cuối 60 + ${x} − ${y} = ${z}.`,
    () =>
      `Nợ thay đổi ${A} × (${B} − 24) = ${z}. ${b > 24 ? 'Cần nhiều đồng hơn để mua cùng lượng USD.' : b < 24 ? 'Nghĩa vụ quy ra đồng giảm nên phát sinh lãi.' : 'Không có chênh lệch.'}`,
    () =>
      `Còn ${B}% × (${A} − 60) = ${y} lãi chưa thực hiện. Sau khi loại, tồn bằng ${B}% giá gốc 60, độc lập với giá chuyển nội bộ.`,
  ][n - 1]
  return line()
}
