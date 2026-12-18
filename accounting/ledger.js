// Amounts in millions of VND. Debit-positive journal lines, including contra assets.
export const accounts = {
  cash: ['Tiền', 'asset'],
  ar: ['Phải thu khách hàng', 'asset'],
  stock: ['Hàng hóa', 'asset'],
  prepaid: ['Chi phí trả trước', 'asset'],
  equipment: ['Thiết bị', 'asset'],
  dep: ['Hao mòn lũy kế', 'asset'],
  ap: ['Phải trả người bán', 'liability'],
  advance: ['Khách trả trước', 'liability'],
  payroll: ['Lương phải trả', 'liability'],
  loan: ['Vay ngân hàng', 'liability'],
  capital: ['Vốn góp', 'equity'],
  retained: ['Lợi nhuận giữ lại', 'equity'],
  revenue: ['Doanh thu', 'income'],
  cost: ['Giá vốn', 'expense'],
  rent: ['Chi phí thuê', 'expense'],
  wage: ['Chi phí lương', 'expense'],
  wear: ['Chi phí khấu hao', 'expense'],
}
export const events = [
  [
    '01/03',
    'Chủ góp vốn',
    'Nhận 100 triệu qua ngân hàng.',
    'Tài sản và vốn chủ cùng tăng. Góp vốn là dòng tiền tài trợ, không phải doanh thu.',
    { cash: 100, capital: -100 },
    'fin',
  ],
  [
    '02/03',
    'Vay ngân hàng',
    'Khoản vay 40 triệu đã về tài khoản.',
    'Tăng tiền kèm nghĩa vụ trả gốc. Lãi vay, nếu có, được tính riêng.',
    { cash: 40, loan: -40 },
    'fin',
  ],
  [
    '03/03',
    'Mua thiết bị',
    'Trả ngay 36 triệu mua thiết bị dùng ba năm.',
    'Đổi một tài sản lấy tài sản khác. Chi đầu tư khác chi phí khấu hao từng kỳ.',
    { equipment: 36, cash: -36 },
    'inv',
  ],
  [
    '04/03',
    'Trả trước tiền thuê',
    'Trả 12 triệu cho ba tháng, bắt đầu từ tháng 3.',
    'Quyền sử dụng dịch vụ chưa tiêu dùng là tài sản. Cuối tháng mới phân bổ phần đã dùng.',
    { prepaid: 12, cash: -12 },
    'op',
  ],
  [
    '06/03',
    'Nhập hàng trả chậm',
    'Nhận đủ hàng trị giá 30 triệu. Hẹn tháng sau thanh toán.',
    'Hàng đã thuộc cửa hàng. Nợ nhà cung cấp tăng khi chưa có tiền ra.',
    { stock: 30, ap: -30 },
  ],
  [
    '09/03',
    'Bán hàng thu tiền',
    'Đã giao hàng và thu 32 triệu. Ghi phần doanh thu trước.',
    'Với kê khai thường xuyên, mỗi lần bán có hai phần. Doanh thu theo giá bán, giá vốn theo giá xuất kho.',
    { cash: 32, revenue: -32 },
    'op',
  ],
  [
    '09/03',
    'Xuất kho đơn thứ nhất',
    'Lô vừa bán có giá gốc 16 triệu.',
    'Giảm hàng, tăng giá vốn. Lợi nhuận gộp của đơn là 32 − 16 = 16 triệu.',
    { cost: 16, stock: -16 },
  ],
  [
    '12/03',
    'Bán chịu',
    'Giao lô thứ hai với giá 20 triệu, chưa thu tiền. Ghi phần doanh thu.',
    'Đã giao hàng nên có doanh thu và quyền thu tiền. Lợi nhuận tăng trước khi tài khoản ngân hàng thay đổi.',
    { ar: 20, revenue: -20 },
  ],
  [
    '12/03',
    'Xuất kho đơn thứ hai',
    'Giá gốc lô vừa bán là 10 triệu.',
    'Sau hai đơn, giá vốn là 26. Kiểm kê phải còn 4 triệu hàng nếu không hao hụt.',
    { cost: 10, stock: -10 },
  ],
  [
    '18/03',
    'Thu nợ khách hàng',
    'Khách chuyển 8 triệu trả một phần hóa đơn ngày 12.',
    'Tiền thay thế phải thu. Ghi Có doanh thu ở đây sẽ đếm trùng lần bán.',
    { cash: 8, ar: -8 },
    'op',
  ],
  [
    '22/03',
    'Nhận tiền đặt trước',
    'Khách đặt 6 triệu cho hàng sẽ giao tháng 4.',
    'Tiền đã vào, nhưng cửa hàng còn nợ khách một lần giao hàng. Khoản này là nợ phải trả.',
    { cash: 6, advance: -6 },
    'op',
  ],
  [
    '25/03',
    'Trả tiền hàng',
    'Trả trước hạn 15 triệu trong số 30 triệu nợ nhà cung cấp.',
    'Tiền và phải trả cùng giảm. Chi phí hàng bán đã được ghi khi xuất kho.',
    { ap: 15, cash: -15 },
    'op',
  ],
  [
    '31/03',
    'Dồn tích tiền lương',
    'Nhân viên đã làm việc tháng 3, lương 7 triệu trả vào tháng 4.',
    'Chi phí phát sinh trong tháng 3 dù tiền vẫn còn ở ngân hàng.',
    { wage: 7, payroll: -7 },
  ],
  [
    '31/03',
    'Phân bổ tiền thuê',
    'Đã dùng một trong ba tháng của khoản trả trước 12 triệu.',
    '12 / 3 = 4 triệu chuyển từ tài sản sang chi phí. Không trả tiền lần hai.',
    { rent: 4, prepaid: -4 },
  ],
  [
    '31/03',
    'Khấu hao thiết bị',
    'Dùng tròn một tháng theo giả định bài tập. Nguyên giá 36, giá trị cuối bằng 0, thời gian 36 tháng.',
    'Khấu hao tháng là 1. Ghi Có hao mòn lũy kế, tài khoản điều chỉnh giảm tài sản, để vẫn thấy nguyên giá.',
    { wear: 1, dep: -1 },
  ],
  [
    '31/03',
    'Khóa sổ',
    'Kết chuyển doanh thu và toàn bộ chi phí vào lợi nhuận giữ lại.',
    'Doanh thu 52 trừ chi phí 38 còn 14. Tài khoản tạm thời về 0. Báo cáo kết quả vẫn dùng hoạt động cả kỳ.',
    { revenue: 52, cost: -26, wage: -7, rent: -4, wear: -1, retained: -14 },
  ],
]
export function snapshot(step) {
  const balances = Object.fromEntries(Object.keys(accounts).map((key) => [key, 0]))
  const flows = { op: 0, inv: 0, fin: 0 }
  let sales = 0,
    expenses = 0
  for (const [, , , , lines, group] of events.slice(0, step)) {
    for (const [key, amount] of Object.entries(lines)) {
      balances[key] += amount
      if (lines.retained === undefined) {
        if (accounts[key][1] === 'income') sales -= amount
        if (accounts[key][1] === 'expense') expenses += amount
      }
    }
    if (group) flows[group] += lines.cash
  }
  const sum = (kind) =>
    Object.keys(accounts).reduce((s, k) => s + (accounts[k][1] === kind ? balances[k] : 0), 0)
  return {
    balances,
    flows,
    sales,
    expenses,
    profit: sales - expenses,
    assets: sum('asset'),
    liabilities: -sum('liability'),
    equity: -sum('equity') - sum('income') - sum('expense'),
  }
}
