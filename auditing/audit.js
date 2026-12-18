export const groups = ['Nền tảng', 'Rủi ro và lấy mẫu', 'Kiểm toán chu trình', 'Kết luận và mở rộng']
export const pad = (n) => String(n).padStart(2, '0')
export const fmt = (n) => Number(n.toFixed(2)).toLocaleString('vi-VN')
export function parse(files) {
  return files
    .flatMap((file, group) =>
      file
        .trim()
        .split(/\r?\n\r?\n/)
        .map((raw) => {
          const [heading, scene, a, b, c, decision, ...content] = raw.split(/\r?\n/)
          const [title, en, standard] = heading.split('|')
          const [best, x, y, answer, why] = decision.split('|')
          return {
            title,
            en,
            standard,
            group,
            raw,
            scene,
            docs: [a, b, c].map((d) => d.split('|')),
            best: +best,
            options: [x, y],
            answer: +answer,
            why,
            sections: content.map((s) => s.split('|')),
          }
        }),
    )
    .map((lesson, i) => ({ ...lesson, n: i + 1 }))
}
export const opinions = ['Chấp nhận toàn phần', 'Ngoại trừ', 'Trái ngược', 'Từ chối đưa ý kiến']
export function opinion(unknown, material, pervasive) {
  return !material ? 0 : !pervasive ? 1 : unknown ? 3 : 2
}
export const upper = (size, confidence) => 100 * (1 - (1 - confidence / 100) ** (1 / size))
export const minimum = (tolerance, confidence) =>
  Math.ceil(Math.log1p(-confidence / 100) / Math.log1p(-tolerance / 100))
export const invoices = [30, 90, 60, 15, 115, 20, 50, 120]
export function mus(start, interval) {
  const selected = []
  let balance = 0
  invoices.forEach((amount, index) => {
    for (let j = start; j <= balance + amount; j += interval)
      if (j > balance) selected.push({ index, point: j })
    balance += amount
  })
  return selected
}
export const findings = [
  [
    'BH–29',
    'Bán hàng sai kỳ',
    19,
    'Sổ ngày 29/12 ghi doanh thu bán chịu 280, đồng thời xuất giá vốn 180.',
    'Khách ký nhận ngày 03/01. Theo hợp đồng, quyền kiểm soát chỉ chuyển khi ký nhận.',
    'Giảm 280 doanh thu và phải thu. Khôi phục 180 hàng đi đường, giảm giá vốn tương ứng. Lợi nhuận giảm 280 − 180 = 100.',
    100,
  ],
  [
    'DV–08',
    'Dịch vụ thuê ngoài',
    21,
    'Ngày 08/01 chi 95 cho một dịch vụ. Chi phí được hạch toán hoàn toàn vào tháng 1.',
    'Biên bản nghiệm thu ngày 27/12 xác nhận đã hoàn thành. Cuối năm chưa ghi nợ.',
    'Ghi Nợ Chi phí dịch vụ và Có Phải trả 95 trong tháng 12. Khi thanh toán chỉ tất toán nợ.',
    95,
  ],
  [
    'KK–17',
    'Hàng gửi giữ hộ',
    22,
    'Sổ tồn cuối kỳ có 15 kiện, giá gốc 4 mỗi kiện. Kế toán tăng tồn và giảm giá vốn khi đếm thừa.',
    'Chủ hàng xác nhận cả 15 kiện thuộc đơn vị khác. Mộc chỉ cung cấp chỗ giữ.',
    'Đảo điều chỉnh kiểm kê bằng cách giảm tồn và tăng giá vốn 15 × 4 = 60. Không ghi thêm nợ mua hàng.',
    60,
  ],
  [
    'TS–04',
    'Chi phí đào tạo',
    25,
    'Dự án máy mới ghi tăng tài sản 120 vào ngày 31/12, chưa có khấu hao.',
    'Bảng nghiệm thu tách 90 lắp đặt và 30 đào tạo sau khi máy sẵn sàng. Áp dụng IAS 16.',
    'Chi phí đào tạo không đủ điều kiện vốn hóa. Giảm tài sản 30 và ghi chi phí 30, không điều chỉnh tiền lần nữa.',
    30,
  ],
  [
    'PL–12',
    'Tranh chấp hợp đồng',
    28,
    'Thuyết minh có nhắc vụ kiện nhưng chưa có dự phòng.',
    'Luật sư xác nhận nghĩa vụ hiện tại, khả năng chi trả cao. Ước tính tốt nhất 75, đủ độ tin cậy theo giả định IAS 37.',
    'Ghi chi phí và dự phòng 75. Chỉ thuyết minh chưa phản ánh đủ nghĩa vụ hiện tại.',
    75,
  ],
  [
    'NH–31',
    'Xác nhận ngân hàng',
    8,
    'Tiền gửi cuối kỳ 600, kế toán đã trình bày riêng đúng 400 tiền bị hạn chế sử dụng.',
    'Ngân hàng xác nhận 600 gồm 400 phong tỏa. Thời hạn và thuyết minh khớp hợp đồng.',
    'Không đề nghị điều chỉnh. Nếu 400 bị phân loại sai vẫn cần đánh giá riêng phần trình bày, dù lợi nhuận không đổi.',
    0,
  ],
]
export const profit = 2000
export function reconciliation(corrected) {
  const sum = findings.reduce((s, row) => s + row[6], 0)
  const adjustments = findings.map((row, i) => (corrected[i] ? row[6] : 0)).reduce((s, x) => s + x, 0)
  return {
    sum,
    adjustments,
    reported: profit - adjustments,
    correct: profit - sum,
    remaining: sum - adjustments,
  }
}
