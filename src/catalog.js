export const COURSES = [
  {
    id: 'business',
    index: '01',
    title: 'Business Administration',
    viTitle: 'Quản trị kinh doanh',
    href: '/business/',
    accent: '#a83c22',
    badge: '48 bài · 3 tầng trực quan',
    stats: '48 bài · 144 mô hình SVG · Mộc 6T',
    summary:
      'Chiến lược, con người, tiếp thị, vận hành và tài chính doanh nghiệp qua 144 cảnh động, 48 phòng thử nghiệm công thức và mô phỏng 6 tháng điều hành.',
    keywords: ['quan tri kinh doanh', 'npv', 'irr', 'wacc', 'toc', 'ab test', 'moc'],
    totalItems: 48,
    storeType: 'json',
    storeKey: 'library-business-v1',
  },
  {
    id: 'investing',
    index: '02',
    title: 'Investments',
    viTitle: 'Đầu tư tài chính',
    href: '/investing/',
    accent: '#9a4b22',
    badge: '28 chương · Bodie, Kane & Marcus',
    stats: '28 chương · 28 mô phỏng',
    summary:
      'Lý thuyết danh mục, CAPM, định giá trái phiếu, phân tích chứng khoán, quyền chọn và quản lý danh mục chủ động qua đồ thị tương tác.',
    keywords: ['dau tu tai chinh', 'capm', 'bond', 'options', 'portfolio', 'bodie'],
    totalItems: 28,
    storeType: 'prefix',
    storeKey: 'invest.',
  },
  {
    id: 'accounting',
    index: '03',
    title: 'Principles of Accounting',
    viTitle: 'Nguyên lý kế toán',
    href: '/accounting/',
    accent: '#086554',
    badge: '36 bài · Sổ cái kép',
    stats: '36 bài · Xưởng 16 bút toán',
    summary:
      'Kế toán tài chính, kế toán quản trị, CVP, ngân sách và chuẩn mực IFRS với mô hình nhạy hai biến cùng xưởng ghi sổ kép trọn kỳ.',
    keywords: ['ke toan', 'bctc', 'cash flow', 'cvp', 'ifrs', 'double entry'],
    totalItems: 36,
    storeType: 'json',
    storeKey: 'library-accounting-v1',
  },
  {
    id: 'auditing',
    index: '04',
    title: 'Principles of Auditing',
    viTitle: 'Nguyên lý kiểm toán',
    href: '/auditing/',
    accent: '#2948aa',
    badge: '40 hồ sơ · ISA & ACCA AA',
    stats: '40 bài · 11 mô phỏng · Hồ sơ Mộc',
    summary:
      'Trọng yếu, đánh giá rủi ro, lấy mẫu MUS, kiểm soát nội bộ, chu trình nghiệp vụ và đưa ý kiến kiểm toán dựa trên bằng chứng.',
    keywords: ['kiem toan', 'mus', 'audit', 'risk', 'isa', 'materiality'],
    totalItems: 40,
    storeType: 'json',
    storeKey: 'library-auditing-v1',
  },
  {
    id: 'cognitive',
    index: '05',
    title: 'Attention & Consciousness',
    viTitle: 'Chú ý & Ý thức',
    href: '/cognitive/',
    accent: '#286850',
    badge: '4 thí nghiệm tâm lý trực tiếp',
    stats: '5 bài · 4 thí nghiệm tương tác',
    summary:
      'Tự thử hiệu ứng Stroop, tìm kiếm thị giác, phát hiện tín hiệu SDT và mù thay đổi ngay trên trình duyệt với phản hồi mili-giây.',
    keywords: ['stroop', 'attention', 'visual search', 'signal detection', 'tam ly nhan thuc'],
    totalItems: 5,
    storeType: 'keys',
    storeKey: 'attention.',
    itemKeys: ['stroop', 'search', 'signal', 'change', 'review'],
  },
  {
    id: 'storytelling',
    index: '06',
    title: 'Storytelling Workshop',
    viTitle: 'Nghệ thuật kể chuyện',
    href: '/storytelling/',
    accent: '#364776',
    badge: '6 kỹ thuật · Xưởng viết',
    stats: '6 bài · 6 phòng tập · Bản thảo',
    summary:
      'Sáu kỹ thuật dẫn dắt người đọc — câu mở, khát vọng, cấu trúc, điểm nhìn, nhịp độ và cái kết — qua truyện ngắn Ca trực cuối.',
    keywords: ['ke chuyen', 'storytelling', 'viet lach', 'creative writing'],
    totalItems: 6,
    storeType: 'keys',
    storeKey: 'story.',
    itemKeys: ['hook', 'desire', 'plot', 'voice', 'pace', 'ending'],
  },
]

export const ARCHIVES = [
  {
    id: 'buffett',
    group: 'minds',
    title: 'Warren Buffett',
    subtitle: '11 thương vụ & cuộc độc thoại đầu tư (1964–2022)',
    href: '#/minds/buffett',
    count: 11,
    accent: '#a83c22',
    tags: ['value-investing', 'float', 'moat'],
  },
  {
    id: 'dcds',
    group: 'minds',
    title: 'DCDS (Dragon Capital)',
    subtitle: '15 báo cáo thường niên & lịch sử TTCK Việt Nam (2004–2026)',
    href: '#/minds/dcds',
    count: 15,
    accent: '#086554',
    tags: ['vietnam', 'frontier-market', 'cycles'],
  },
  {
    id: 'vesaf',
    group: 'minds',
    title: 'VESAF (VinaCapital)',
    subtitle: '10 năm săn ngách SMID-Cap & cú xoay trục chiến lược (2017–2026)',
    href: '#/minds/vesaf',
    count: 10,
    accent: '#b45309',
    tags: ['smid-cap', 'alpha', 'fol'],
  },
  {
    id: 'psychology',
    group: 'psychology',
    title: 'Developmental Psychology',
    subtitle: '15 chương tâm lý học phát triển từ sơ sinh đến cuối đời',
    href: '#/psychology',
    count: 15,
    accent: '#286850',
    tags: ['lifespan', 'attachment', 'cognition'],
  },
  {
    id: 'cognitive-notes',
    group: 'psychology',
    title: 'Cognitive Psychology',
    subtitle: '12 chương trí nhớ, ngôn ngữ, giải quyết vấn đề & ra quyết định',
    href: '#/cognitive',
    count: 12,
    accent: '#2948aa',
    tags: ['memory', 'heuristics', 'reasoning'],
  },
  {
    id: 'investing-notes',
    group: 'psychology',
    title: 'Investments · Original Notes',
    subtitle: '4 ghi chú lưu trữ gốc song hành cùng bản tương tác 28 chương',
    href: '#/investing/notes1',
    count: 4,
    accent: '#9a4b22',
    tags: ['archive', 'notes', 'capm'],
  },
]

export const EXTERNAL_PROJECTS = [
  {
    title: 'VLSI Design Notebook',
    tag: 'VLSI',
    accent: '#a83c22',
    href: 'https://trandhquan-my-personal-vlsi-design-notebook.vercel.app/',
    description:
      'High-speed SerDes intuition, transient simulations, equalizers, oscillators, and CDR circuit architecture.',
  },
  {
    title: 'Personal Finance Research',
    tag: 'Finance',
    accent: '#0e7490',
    href: 'https://github.com/besthq2-tech/Quan-Tran-public-finance-research',
    description:
      'Public ETF fund analyses, long-term asset allocation models, and personal wealth tracking notebooks.',
  },
  {
    title: 'Public Financial Data',
    tag: 'Data',
    accent: '#15803d',
    href: 'https://github.com/besthq2-tech/Qu-n-Tr-n-public-financial-data',
    description:
      'Structured financial datasets, historical Vietnamese fund benchmarks, and reproducible valuation tables.',
  },
]

export const SEARCH_ITEMS = [
  // Core entry routes
  {
    id: 'home',
    category: 'courses',
    catLabel: 'Thư viện',
    title: 'Preface · Home Desk',
    subtitle: 'Trang tổng quan, tiến độ học tập & toàn bộ kệ sách',
    href: '/#/home',
    accent: '#a83c22',
    keywords: 'home preface library index',
  },
  // 6 Interactive Courses
  ...COURSES.map((c) => ({
    id: 'course-' + c.id,
    category: 'courses',
    catLabel: 'Khóa học',
    title: `${c.viTitle} · ${c.title}`,
    subtitle: c.stats,
    href: c.href,
    accent: c.accent,
    keywords: c.keywords.join(' ') + ' ' + c.summary,
  })),
  // Flagship Simulations & Interactive Highlights
  {
    id: 'sim-moc',
    category: 'simulations',
    catLabel: 'Mô phỏng',
    title: 'Điều hành quán Mộc · 6 tháng',
    subtitle: 'Business Administration · Cân bằng tiền mặt, uy tín & điểm nghẽn',
    href: '/business/#moc',
    accent: '#a83c22',
    keywords: 'quan moc cafe simulation working capital 6 months',
  },
  {
    id: 'sim-accounting-workshop',
    category: 'simulations',
    catLabel: 'Mô phỏng',
    title: 'Xưởng ghi sổ kép · 16 bút toán',
    subtitle: 'Accounting · Tự định khoản lên BCTC chuẩn mực',
    href: '/accounting/#workshop',
    accent: '#086554',
    keywords: 'double entry workshop ledger trial balance',
  },
  {
    id: 'sim-auditing-case',
    category: 'simulations',
    catLabel: 'Mô phỏng',
    title: 'Hồ sơ kiểm toán · Công ty Mộc',
    subtitle: 'Auditing · Đối chiếu 6 giấy làm việc & chọn ý kiến kiểm toán',
    href: '/auditing/#case',
    accent: '#2948aa',
    keywords: 'audit case workpapers opinion',
  },
  {
    id: 'sim-story-studio',
    category: 'simulations',
    catLabel: 'Mô phỏng',
    title: 'Xưởng viết · Ca trực cuối',
    subtitle: 'Storytelling · Thực hành viết bản thảo & xuất tệp',
    href: '/storytelling/#studio',
    accent: '#364776',
    keywords: 'writing studio draft story',
  },
  // Key flagship lessons in Business & Investing
  {
    id: 'biz-ch3',
    category: 'courses',
    catLabel: 'Quản trị KD',
    title: 'Bài 03 · Doanh nghiệp trong nền kinh tế (MR = MC & Fisher)',
    subtitle: '4 cấu trúc thị trường, điểm đóng cửa & truyền dẫn vĩ mô',
    href: '/business/#ch3',
    accent: '#a83c22',
    keywords: 'micro macro mr mc elasticity fisher shutdown',
  },
  {
    id: 'biz-ch25',
    category: 'courses',
    catLabel: 'Quản trị KD',
    title: 'Bài 25 · Nghiên cứu thị trường & A/B Testing (Z-test)',
    subtitle: 'Kiểm định hai tỷ lệ, p-value, CI 95% & thiên lệch peeking',
    href: '/business/#ch25',
    accent: '#a83c22',
    keywords: 'statistics ab test z test p-value confidence interval',
  },
  {
    id: 'biz-ch33',
    category: 'courses',
    catLabel: 'Quản trị KD',
    title: 'Bài 33 · Quy trình, công suất & Điểm nghẽn (Goldratt TOC)',
    subtitle: 'Takt time, OEE & cơ cấu sản phẩm theo phút nghẽn',
    href: '/business/#ch33',
    accent: '#a83c22',
    keywords: 'bottleneck theory of constraints wip oee takt',
  },
  {
    id: 'biz-ch40',
    category: 'courses',
    catLabel: 'Quản trị KD',
    title: 'Bài 40 · Hệ thống thông tin & Hồi quy bội',
    subtitle: 'ERP/DW, biến bỏ sót gây nhiễu & kiểm định Overfitting',
    href: '/business/#ch40',
    accent: '#a83c22',
    keywords: 'regression mis analytics omitted variable bias',
  },
  {
    id: 'biz-ch41',
    category: 'courses',
    catLabel: 'Quản trị KD',
    title: 'Bài 41 · Liên kết 3 Báo cáo tài chính (KQKD ↔ LCTT ↔ CĐKT)',
    subtitle: 'Đối soát dòng tiền gián tiếp & vốn lưu động',
    href: '/business/#ch41',
    accent: '#a83c22',
    keywords: 'financial statements cfo balance sheet income statement',
  },
  {
    id: 'biz-ch46',
    category: 'courses',
    catLabel: 'Quản trị KD',
    title: 'Bài 46 · Thẩm định đầu tư (TVM, NPV, IRR & Lá chắn thuế)',
    subtitle: 'Thác dòng tiền Minh Phát & bẫy quy mô An Gia',
    href: '/business/#ch46',
    accent: '#a83c22',
    keywords: 'npv irr wacc tvm tax shield payback minh phat an gia',
  },
  {
    id: 'inv-ch9',
    category: 'courses',
    catLabel: 'Đầu tư',
    title: 'Chương 09 · Mô hình CAPM & Đường SML',
    subtitle: 'Đầu tư tài chính · Beta, phần bù rủi ro & định giá tài sản vốn',
    href: '/investing/#ch9',
    accent: '#9a4b22',
    keywords: 'capm beta sml alpha investments',
  },
  {
    id: 'inv-ch21',
    category: 'courses',
    catLabel: 'Đầu tư',
    title: 'Chương 21 · Định giá quyền chọn (Black-Scholes & Cây nhị phân)',
    subtitle: 'Đầu tư tài chính · Delta hedging & độ biến động ngụ ý',
    href: '/investing/#ch21',
    accent: '#9a4b22',
    keywords: 'options black scholes binomial delta',
  },
  {
    id: 'cog-stroop',
    category: 'simulations',
    catLabel: 'Thí nghiệm',
    title: 'Thí nghiệm Stroop · Chú ý chọn lọc',
    subtitle: 'Cognitive Lab · Đo xung đột đọc tự động vs màu mực',
    href: '/cognitive/#stroop',
    accent: '#286850',
    keywords: 'stroop selective attention lab reaction time',
  },
  // Inner Monologues Indices & Chapters
  {
    id: 'minds-index',
    category: 'minds',
    catLabel: 'Độc thoại',
    title: "What's in their minds · Tổng quan",
    subtitle: 'Mô phỏng tư duy chiến lược của Warren Buffett, DCDS & VESAF',
    href: '/#/minds',
    accent: '#a83c22',
    keywords: 'inner monologues buffett dcds vesaf',
  },
  ...[
    ['buffett', 'Warren Buffett · Index (11 thương vụ)', '1964–2022 · From Cigar-Butts to Apple', '/#/minds/buffett'],
    ['buffett-berkshire', '01 · Berkshire Hathaway (1964)', 'The 12.5 Cents Betrayal', '/#/minds/buffett-berkshire'],
    ['buffett-aftermath', '02 · The Textile Trap (1965–1985)', 'The Aftermath & institutional imperative', '/#/minds/buffett-aftermath'],
    ['buffett-sees-candies', '03 · See’s Candies (1972)', 'Pricing power & economic goodwill', '/#/minds/buffett-sees-candies'],
    ['buffett-nfm', '04 · Nebraska Furniture Mart (1983)', 'Rose Blumkin & low-cost moat', '/#/minds/buffett-nfm'],
    ['buffett-geico', '05 · GEICO (1996)', 'Float compounding & 45-year patience', '/#/minds/buffett-geico'],
    ['buffett-gen-re', '06 · General Re (1998)', 'Super-catastrophe reinsurance fortress', '/#/minds/buffett-gen-re'],
    ['buffett-midamerican', '07 · MidAmerican Energy (1999)', 'Capital-intensive utilities monopoly', '/#/minds/buffett-midamerican'],
    ['buffett-bnsf', '08 · BNSF Railway (2010)', 'All-in wager on US infrastructure', '/#/minds/buffett-bnsf'],
    ['buffett-pcc', '09 · Precision Castparts (2016)', 'Aerospace manufacturing moat', '/#/minds/buffett-pcc'],
    ['buffett-alleghany', '10 · Alleghany Corp (2022)', 'The echoes of 60-year patience', '/#/minds/buffett-alleghany'],
    ['buffett-apple', '11 · Apple Inc. (2016)', 'The digital See’s Candies consumer monopoly', '/#/minds/buffett-apple'],
  ].map(([id, title, subtitle, href]) => ({
    id,
    category: 'minds',
    catLabel: 'Buffett',
    title,
    subtitle,
    href,
    accent: '#a83c22',
    keywords: 'warren buffett berkshire ' + title + ' ' + subtitle,
  })),
  ...[
    ['dcds', 'DCDS (Dragon Capital) · Index (15 báo cáo)', '2004–2026 · Lịch sử TTCK Việt Nam', '/#/minds/dcds'],
    ['dcds-2004', 'DCDS 2004 · The Genesis of a Market', 'VF1 ra đời tại TP.HCM', '/#/minds/dcds-2004'],
    ['dcds-2005', 'DCDS 2005–2007 · The Mega Bubble', 'Cơn sốt sàn OTC & VN-Index', '/#/minds/dcds-2005'],
    ['dcds-2008', 'DCDS 2008 · The Abyss', 'Khủng hoảng kép & sụt giảm 80%', '/#/minds/dcds-2008'],
    ['dcds-2009', 'DCDS 2009–2010 · The False Dawn', 'Gói kích cầu & nợ xấu Vinashin', '/#/minds/dcds-2009'],
    ['dcds-2011', 'DCDS 2011–2013 · The Great Surgery', 'Chuyển đổi quỹ đóng sang quỹ mở', '/#/minds/dcds-2011'],
    ['dcds-2014', 'DCDS 2014 · The Sound of Cannons', 'Kỷ luật ngược dòng trước biến động địa chính trị', '/#/minds/dcds-2014'],
    ['dcds-2015', 'DCDS 2015–2017 · The Golden Age', 'Thoái vốn nhà nước & vượt mốc 1.200', '/#/minds/dcds-2015'],
    ['dcds-2018', 'DCDS 2018–2019 · Trade War & Sideways', 'Chiến tranh thương mại Mỹ–Trung', '/#/minds/dcds-2018'],
    ['dcds-2020', 'DCDS 2020 · The Black Swan', 'Đại dịch COVID-19 & thanh khoản ngân hàng TW', '/#/minds/dcds-2020'],
    ['dcds-2021', 'DCDS 2021 · Era of F0 & Easy Money', 'Lãi suất 0% & đỉnh 1.500 điểm', '/#/minds/dcds-2021'],
    ['dcds-2022', 'DCDS 2022 · The Perfect Storm', 'Fed tăng lãi suất & khủng hoảng trái phiếu', '/#/minds/dcds-2022'],
    ['dcds-2023', 'DCDS 2023 · The Great Pivot', 'NHNN đảo chiều hạ lãi suất', '/#/minds/dcds-2023'],
    ['dcds-2024', 'DCDS 2024 · AI Boom & FDI Shift', 'Sóng bán dẫn FPT & China + 1', '/#/minds/dcds-2024'],
    ['dcds-2025', 'DCDS 2025 · Emerging Market Upgrade', 'Cột mốc nâng hạng thị trường', '/#/minds/dcds-2025'],
    ['dcds-2026', 'DCDS 2026 · The New Frontier', 'ESG & giao dịch thuật toán sau 22 năm', '/#/minds/dcds-2026'],
  ].map(([id, title, subtitle, href]) => ({
    id,
    category: 'minds',
    catLabel: 'DCDS',
    title,
    subtitle,
    href,
    accent: '#086554',
    keywords: 'dcds dragon capital vf1 vietnam ' + title + ' ' + subtitle,
  })),
  ...[
    ['vesaf', 'VESAF (VinaCapital) · Index (10 báo cáo)', '2017–2026 · SMID-Cap & Tái định vị', '/#/minds/vesaf'],
    ['vesaf-2017', 'VESAF 2017 · Khởi đầu từ những ngách hẹp', '+23,5% săn SMID-Cap kín room ngoại', '/#/minds/vesaf-2017'],
    ['vesaf-2018', 'VESAF 2018 · Thử lửa thị trường gấu', 'Phòng thủ −7,6% giữa bão thương chiến', '/#/minds/vesaf-2018'],
    ['vesaf-2019', 'VESAF 2019 · Thiên đường Stock Picker', '+9,2% với MWG và FPT', '/#/minds/vesaf-2019'],
    ['vesaf-2020', 'VESAF 2020 · Đảo chiều đại dịch', '+25,6% gom DGC sau cú sập tháng 3', '/#/minds/vesaf-2020'],
    ['vesaf-2021', 'VESAF 2021 · Đỉnh cao danh vọng', '+67,0% siêu chu kỳ DGC & HAH', '/#/minds/vesaf-2021'],
    ['vesaf-2022', 'VESAF 2022 · Cú sập hầm lịch sử', '−24,4% trong rủi ro hệ thống trái phiếu', '/#/minds/vesaf-2022'],
    ['vesaf-2023', 'VESAF 2023 · Vươn lên từ tro tàn', '+30,9% xoay trục Chứng khoán & KCN', '/#/minds/vesaf-2023'],
    ['vesaf-2024', 'VESAF 2024 · Nương tựa Hào kinh tế', '+22,1% cùng FPT & GMD đón sóng AI/FDI', '/#/minds/vesaf-2024'],
    ['vesaf-2025', 'VESAF 2025 · Nỗi đau lỡ nhịp', '+6,3% khi dòng tiền dồn trụ lớn', '/#/minds/vesaf-2025'],
    ['vesaf-2026', 'VESAF 2026 · Tái định vị sinh tử', 'Đổi tên thành Quỹ Tăng Trưởng Chiến Lược', '/#/minds/vesaf-2026'],
  ].map(([id, title, subtitle, href]) => ({
    id,
    category: 'minds',
    catLabel: 'VESAF',
    title,
    subtitle,
    href,
    accent: '#b45309',
    keywords: 'vesaf vinacapital smid cap fol ' + title + ' ' + subtitle,
  })),
  // Psychology Chapters
  ...[
    ['psych-idx', 'Developmental Psychology · Index (15 chương)', 'Tâm lý học phát triển trọn vòng đời', '/#/psychology'],
    ['psych-1', 'Dev Psych Ch 01 · Human Development', 'The foundation of how we grow and change', '/#/psychology/ch1'],
    ['psych-3', 'Dev Psych Ch 03 · Physical, Perceptual, Motor', 'Sensory & motor milestones in infancy', '/#/psychology/ch3'],
    ['psych-4', 'Dev Psych Ch 04 · Cognitive: Early Childhood', 'Piaget, Vygotsky & the preschool mind', '/#/psychology/ch4'],
    ['psych-5', 'Dev Psych Ch 05 · Socioemotional: Infancy', 'Attachment styles & temperament', '/#/psychology/ch5'],
    ['psych-6', 'Dev Psych Ch 06 · Cognitive & Physical Childhood', 'School-age concrete operational thinking', '/#/psychology/ch6'],
    ['psych-7', 'Dev Psych Ch 07 · Socioemotional Childhood', 'Self-esteem, peers & moral development', '/#/psychology/ch7'],
    ['psych-8', 'Dev Psych Ch 08 · Cognitive Adolescence', 'Abstract thought & the teenage brain', '/#/psychology/ch8'],
    ['psych-9', 'Dev Psych Ch 09 · Socioemotional Adolescence', 'Identity vs role confusion', '/#/psychology/ch9'],
    ['psych-10', 'Dev Psych Ch 10 · Cognitive: Young Adulthood', 'Postformal thought & peak performance', '/#/psychology/ch10'],
    ['psych-11', 'Dev Psych Ch 11 · Middle Adulthood', 'Generativity vs stagnation', '/#/psychology/ch11'],
    ['psych-12', 'Dev Psych Ch 12 · Work, Leisure & Retirement', 'Career trajectories & identity transitions', '/#/psychology/ch12'],
    ['psych-13', 'Dev Psych Ch 13 · Biopsychosocial Middle Adulthood', 'Biology, psychology & social clocks', '/#/psychology/ch13'],
    ['psych-14', 'Dev Psych Ch 14 · Cognitive Later in Life', 'Fluid vs crystallized intelligence & wisdom', '/#/psychology/ch14'],
    ['psych-15', 'Dev Psych Ch 15 · Social Aspects of Later Life', 'Integrity, family & social support', '/#/psychology/ch15'],
    ['psych-16', 'Dev Psych Ch 16 · Dying and Bereavement', 'Final lifespan stage & grief models', '/#/psychology/ch16'],
  ].map(([id, title, subtitle, href]) => ({
    id,
    category: 'psychology',
    catLabel: 'Dev Psych',
    title,
    subtitle,
    href,
    accent: '#286850',
    keywords: 'developmental psychology lifespan ' + title + ' ' + subtitle,
  })),
  ...[
    ['cog-idx', 'Cognitive Psychology · Index (12 chương)', 'Tâm lý học nhận thức & khoa học thần kinh', '/#/cognitive'],
    ['cog-1', 'Cog Psych Ch 01 · Intro to Cognitive Psych', 'Foundations & information processing', '/#/cognitive/ch1'],
    ['cog-2', 'Cog Psych Ch 02 · Cognitive Neuroscience', 'Neurons, lobes & neuroimaging', '/#/cognitive/ch2'],
    ['cog-3', 'Cog Psych Ch 03 · Visual Perception', 'Bottom-up vs top-down perception', '/#/cognitive/ch3'],
    ['cog-4', 'Cog Psych Ch 04 · Attention & Consciousness', 'Broadbent, Treisman & controlled processes', '/#/cognitive/ch4'],
    ['cog-5', 'Cog Psych Ch 05 · Memory Models & Methods', 'Working memory & Baddeley model', '/#/cognitive/ch5'],
    ['cog-6', 'Cog Psych Ch 06 · Memory Processes', 'Encoding, consolidation & retrieval cues', '/#/cognitive/ch6'],
    ['cog-7', 'Cog Psych Ch 07 · Landscape of Memory', 'Mental imagery, schemas & propositions', '/#/cognitive/ch7'],
    ['cog-8', 'Cog Psych Ch 08 · Organization of Knowledge', 'Semantic networks & categorization', '/#/cognitive/ch8'],
    ['cog-9', 'Cog Psych Ch 09 · Language', 'Comprehension, syntax & lexical access', '/#/cognitive/ch9'],
    ['cog-10', 'Cog Psych Ch 10 · Language in Context', 'Pragmatics, bilingualism & Sapir–Whorf', '/#/cognitive/ch10'],
    ['cog-11', 'Cog Psych Ch 11 · Problem Solving & Creativity', 'Heuristics, insight & functional fixedness', '/#/cognitive/ch11'],
    ['cog-12', 'Cog Psych Ch 12 · Decision Making & Reasoning', 'Biases, prospect theory & deduction', '/#/cognitive/ch12'],
  ].map(([id, title, subtitle, href]) => ({
    id,
    category: 'psychology',
    catLabel: 'Cog Psych',
    title,
    subtitle,
    href,
    accent: '#2948aa',
    keywords: 'cognitive psychology memory reasoning ' + title + ' ' + subtitle,
  })),
  // External Projects
  ...EXTERNAL_PROJECTS.map((p, i) => ({
    id: 'ext-' + i,
    category: 'external',
    catLabel: p.tag,
    title: p.title,
    subtitle: p.description,
    href: p.href,
    external: true,
    accent: p.accent,
    keywords: p.tag + ' ' + p.title + ' ' + p.description,
  })),
]

export function normalizeQuery(str) {
  return String(str ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
    .trim()
}

export function searchCatalog(query, category = 'all') {
  const q = normalizeQuery(query)
  const tokens = q ? q.split(/\s+/) : []
  return SEARCH_ITEMS.filter((item) => {
    if (category !== 'all' && item.category !== category) return false
    if (!tokens.length) return true
    const hay = normalizeQuery(`${item.title} ${item.subtitle} ${item.catLabel} ${item.keywords || ''}`)
    return tokens.every((tok) => hay.includes(tok))
  })
}

export function readLibraryProgress() {
  const fallback = {
    courses: Object.fromEntries(COURSES.map((c) => [c.id, { done: 0, total: c.totalItems, last: null }])),
    totalDone: 0,
    totalItems: COURSES.reduce((sum, c) => sum + c.totalItems, 0),
    resume: null,
  }
  let storage
  try {
    storage = globalThis.localStorage
    if (!storage) return fallback
  } catch {
    return fallback
  }

  let totalDone = 0
  let resume = null

  for (const c of COURSES) {
    let done = 0
    let last = null
    try {
      if (c.storeType === 'json') {
        const raw = storage.getItem(c.storeKey)
        if (raw) {
          const data = JSON.parse(raw)
          done = Object.keys(data).filter((k) => /^done\d+$/.test(k) && data[k]).length
          if (Number.isInteger(data.last) && data.last >= 1) last = data.last
        }
      } else if (c.storeType === 'prefix') {
        for (let i = 1; i <= c.totalItems; i++) {
          if (storage.getItem(c.storeKey + 'done' + i) === '1') done++
        }
        const lastRaw = Number(storage.getItem(c.storeKey + 'last'))
        if (Number.isInteger(lastRaw) && lastRaw >= 1) last = lastRaw
      } else if (c.storeType === 'keys') {
        for (const k of c.itemKeys) {
          if (storage.getItem(c.storeKey + k) === 'yes') done++
        }
      }
    } catch {
      done = 0
      last = null
    }
    done = Math.min(c.totalItems, done)
    fallback.courses[c.id] = { done, total: c.totalItems, last }
    totalDone += done
    if (!resume && last) {
      resume = {
        courseId: c.id,
        title: c.viTitle,
        label: `Bài ${String(last).padStart(2, '0')}`,
        href: `${c.href}#ch${last}`,
      }
    }
  }

  fallback.totalDone = totalDone
  fallback.resume = resume
  return fallback
}
