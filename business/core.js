export const groups = ['Nền tảng', 'Chiến lược', 'Con người', 'Thị trường', 'Vận hành', 'Tài chính']
export const pad = (n) => String(n).padStart(2, '0')
export const fmt = (v) => Number(v.toFixed(2)).toLocaleString('vi-VN')
function collectSearchText(lesson) {
  const chunks = [
    lesson.title,
    lesson.en,
    lesson.question,
    ...(lesson.metrics || []),
    lesson.why,
    lesson.intuition,
    ...(lesson.options || []).flatMap((o) => [o.label, o.reason]),
    ...(lesson.mechanisms || []).flatMap((m) => [m.heading, m.body, ...(m.points || [])]),
    ...(lesson.formulas || []).flatMap((f) => [f.name, f.vars, f.rule]),
    lesson.workedExample?.company,
    lesson.workedExample?.industry,
    lesson.workedExample?.setup,
    ...(lesson.workedExample?.steps || []).flatMap((s) => [s.label, s.detail]),
    lesson.workedExample?.conclusion,
    ...(lesson.traps || []).flatMap((t) => [t.title, t.detail]),
    lesson.miniCase?.company,
    lesson.miniCase?.industry,
    lesson.miniCase?.scenario,
    lesson.miniCase?.question,
    ...(lesson.miniCase?.options || []),
    lesson.miniCase?.universityExtension,
  ]
  return chunks.filter(Boolean).join(' ')
}

export function buildCourse(modules) {
  let n = 0
  return modules.flatMap((lessons, group) =>
    lessons.map((lesson) => {
      n += 1
      return {
        ...lesson,
        group,
        n,
        searchText: collectSearchText(lesson),
      }
    }),
  )
}
// Monetary values are thousands of VND. Ingredients use a constant unit cost.
export const periods = [
  [
    'Khai trương',
    'Khách đang thử quán mới. Kiểm tra giá và khả năng phục vụ trước khi tăng chi quảng cáo.',
    1,
    0,
  ],
  ['Mùa mưa', 'Ít khách vãng lai. Nguyên liệu dư từ tháng trước vẫn dùng được.', 0.82, 0],
  [
    'Tuần lễ văn phòng',
    'Khu văn phòng tổ chức sự kiện. Đơn tăng nhưng 25% doanh thu vẫn thu vào tháng kế tiếp.',
    1.22,
    0,
  ],
  [
    'Bảo trì thiết bị',
    'Quán chịu thêm 9 triệu bảo trì. Lượng khách trở lại gần mức thông thường.',
    0.97,
    9000,
  ],
  ['Đối thủ mới', 'Một quán mới mở gần đó. Đánh giá xem có cần hạ giá hoặc tăng ngân sách tiếp cận.', 0.9, 0],
  [
    'Mùa lễ hội',
    'Tháng cao điểm. Cân nhắc giữa tăng sản lượng, giữ khách và tránh để lại quá nhiều hàng.',
    1.35,
    0,
  ],
]
export const opening = {
  month: 0,
  cash: 100000,
  receivable: 0,
  stock: 400,
  reputation: 90,
  skill: 0,
  total: 0,
  lowest: 100000,
}
export const controls = [
  ['price', 'Giá mỗi ly', 'nghìn', 30, 65, 1, 45],
  ['staff', 'Nhân sự', 'người', 2, 7, 1, 4],
  ['ad', 'Quảng cáo', 'triệu', 0, 30, 1, 8],
  ['buy', 'Nhập nguyên liệu', 'ly', 0, 7500, 100, 4000],
  ['train', 'Đào tạo', 'triệu', 0, 6, 2, 2],
]
export const defaults = Object.fromEntries(controls.map(([k, , , , , , v]) => [k, v]))
export function month(state, plan) {
  const { price, staff, ad, buy, train } = plan
  const [, , season, maintenance] = periods[state.month]
  const demand = Math.round(
    (3500 * (45 / price) ** 1.9 + 205 * Math.sqrt(ad)) * season * (state.reputation / 90),
  )
  const capacity = staff * (950 + state.skill)
  const supply = state.stock + buy
  const sold = Math.min(capacity, demand, supply)
  const wasted = Math.round((supply - sold) * 0.15)
  const stock = supply - sold - wasted
  const revenue = sold * price
  const receivable = revenue * 0.25
  const receipts = revenue - receivable + state.receivable
  const overhead = 36000 + staff * 9000 + ad * 1000 + train * 1000 + maintenance
  const profit = revenue - 15 * (sold + wasted) - overhead
  const cash = state.cash + receipts - buy * 15 - overhead
  const service = sold / demand
  const reputation = Math.max(50, Math.min(100, Math.round(0.6 * state.reputation + 0.4 * service * 100)))
  const next = {
    month: state.month + 1,
    cash,
    stock,
    receivable,
    skill: Math.min(200, state.skill + train * 10),
    reputation,
    total: state.total + profit,
    lowest: Math.min(state.lowest, cash),
  }
  const constraint =
    sold === demand
      ? 'Nhu cầu'
      : sold === capacity && sold === supply
        ? 'Nhân sự và nguyên liệu'
        : sold === capacity
          ? 'Nhân sự'
          : 'Nguyên liệu'
  return {
    plan: { ...plan },
    demand,
    capacity,
    supply,
    sold,
    wasted,
    revenue,
    receipts,
    overhead,
    profit,
    service,
    next,
    constraint,
  }
}
export function replay(plans) {
  const history = []
  for (const p of plans.slice(0, 6)) {
    const prev = history.at(-1)?.next || opening
    if (
      prev.cash < 0 ||
      !controls.every(
        ([k, , , min, max, step]) =>
          Number.isInteger(p[k]) && p[k] >= min && p[k] <= max && (p[k] - min) % step === 0,
      )
    )
      break
    history.push(month(prev, p))
  }
  return history
}
export const passed = (s) => s.month === 6 && s.lowest >= 30000 && s.total >= 240000 && s.reputation >= 90
