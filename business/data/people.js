export default [
  // ===========================================================================
  // BÀI 17 · HOẠCH ĐỊNH NHÂN SỰ VÀ TUYỂN DỤNG
  // ===========================================================================
  {
    title: 'Hoạch định nhân sự và tuyển dụng',
    en: 'Workforce planning & selection',
    question:
      'Mộc cần ít nhất 6 người đạt chuẩn sau hai tháng với chi phí tuyển không quá 40 triệu. So hai nguồn tuyển.',
    metrics: ['Ứng viên đạt chuẩn', 'Chi triệu'],
    options: [
      {
        label: 'Giới thiệu nội bộ kèm bài thử có cấu trúc',
        values: [7, 35],
        reason:
          'Mỗi người đạt chuẩn tốn 5 triệu. Cần kiểm tra mạng lưới giới thiệu có vô tình thu hẹp tính đa dạng hay không.',
      },
      {
        label: 'Đăng đại trà và phỏng vấn tự do',
        values: [5, 32],
        reason:
          'Nhận nhiều hồ sơ hơn nhưng chỉ có năm người vượt đánh giá sau thử việc. Chi phí mỗi người đạt chuẩn là 6,4 triệu.',
      },
    ],
    best: 0,
    why: 'So chi phí trên người có thể làm việc độc lập, thay vì chi phí mỗi hồ sơ. Cần giữ thước đo chất lượng giống nhau.',
    intuition:
      'Hoạch định nhân sự bắt đầu từ quy đổi tải việc sang giờ hữu ích sau khi trừ thời gian nghỉ, đào tạo và vắng mặt, rồi làm tròn lên theo ca nguyên nên thanh trượt nhu cầu nhân sự nhảy theo bậc rời rạc. Ở khâu tuyển chọn, kênh chi phí thấp mỗi hồ sơ thường đánh lừa khi tỷ lệ rụng sau thử việc cao; thước đo chuẩn phải là chi phí trên mỗi người đạt chuẩn đầu ra.',
    mechanisms: [
      {
        heading: 'Dự báo nhu cầu nhân lực và hệ số hao hụt khả dụng',
        body: 'Quy đổi tải việc dự báo thành giờ công chuẩn, chia cho quỹ giờ hữu ích sau khi trừ hao hụt khả dụng (shrinkage) và đối chiếu phễu tuyển dụng (Yield Pyramid).',
        points: [
          'Trừ **tỷ lệ hao hụt khả dụng** ($s$: nghỉ phép, đào tạo, họp ca, vắng đột xuất) khỏi giờ danh nghĩa để đủ người trực giờ cao điểm.',
          'Phân biệt cầu **ngắn hạn** (đào tạo chéo, tăng ca hợp lệ, thuê ngoài) với cầu **dài hạn** (tuyển chính thức).',
          'Dùng **phễu tuyển dụng** (Hồ sơ $\\rightarrow$ Sàng lọc $\\rightarrow$ Nhận việc $\\rightarrow$ Vượt thử việc) tính ngược lượng ứng viên đầu vào.',
        ],
      },
      {
        heading: 'Phân tích công việc, KSAOs và Mô tả thực tế (RJP)',
        body: 'Mọi phương án tuyển hay đào tạo lại phải xuất phát từ phân tích nhiệm vụ và điều kiện làm việc thật.',
        points: [
          'Tách **mô tả công việc** (nhiệm vụ, KPI, điều kiện ca) khỏi **tiêu chuẩn KSAOs** (Knowledge, Skills, Abilities, Other characteristics).',
          'Cung cấp **mô tả thực tế (RJP)** về áp lực ca kíp để ứng viên tự sàng lọc sớm, giảm bỏ việc thử việc.',
          'Neo tiêu chí vào năng lực thực thi đo được thay cho thâm niên hình thức.',
        ],
      },
      {
        heading: 'Giá trị dự báo tuyển chọn và Chi phí mỗi người đạt chuẩn',
        body: 'Phân tích tổng hợp của Schmidt và Hunter chứng minh công cụ chuẩn hóa dự báo hiệu suất ($r$) vượt trội phỏng vấn tự do.',
        points: [
          'Ưu tiên **bài thử mẫu công việc** ($r \\approx 0{,}54$), **phỏng vấn hành vi cấu trúc** ($r \\approx 0{,}51$) và **kiểm tra tư duy** ($r \\approx 0{,}51$) thay cho phỏng vấn tự do ($r \\approx 0{,}20$–$0{,}38$).',
          'Chấm độc lập theo thang hành vi trước khi thảo luận để giữ độ tin cậy và bảo mật hồ sơ.',
          'Tối ưu **chi phí mỗi người đạt chuẩn (CPQH)** và kiểm tra đa dạng nguồn giới thiệu nội bộ.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Nhu cầu nhân sự theo tải việc và hao hụt khả dụng',
        math: 'N_{\\text{cần}} = ⌈ \\frac{Q \\times t}{H \\times (1 - s)} ⌉',
        vars: '$Q$ là sản lượng dự báo mỗi ca, $t$ là thời gian chuẩn mỗi đơn vị, $H$ là thời gian danh nghĩa mỗi ca, $s$ là tỷ lệ hao hụt khả dụng.',
        rule: 'Chia cho $(1 - s)$ trước khi làm tròn lên số nguyên để bảo đảm đủ nhân lực tại giờ vận hành thực tế.',
      },
      {
        name: 'Chi phí mỗi nhân sự đạt chuẩn (Cost per Quality Hire)',
        math: '\\text{CPQH} = \\frac{C_{\\text{tuyển}} + C_{\\text{sàng lọc}} + C_{\\text{thử việc}}}{N_{\\text{đạt chuẩn}}}',
        vars: '$C_{\\text{tuyển}}$ là phí đăng tin hoặc giới thiệu, $C_{\\text{sàng lọc}}$ là chi phí bài thử và phỏng vấn, $C_{\\text{thử việc}}$ là phí hội nhập, $N_{\\text{đạt chuẩn}}$ là số người vượt thử việc.',
        rule: 'Chỉ so sánh CPQH giữa các kênh khi giữ nguyên chuẩn đầu ra sau thử việc.',
      },
    ],
    workedExample: {
      company: 'Kho vận Giao Nhanh Miền Nam',
      industry: 'Kho vận & hoàn tất đơn hàng',
      setup:
        'Kho xử lý $Q = 2.400$ kiện/ca, định mức $t = 6$ phút/kiện, ca danh nghĩa $H = 480$ phút, hao hụt $s = 15\\%$. Hiện có 24 người ổn định; cần so Kênh A (đại trà, phỏng vấn tự do) và Kênh B (giới thiệu nội bộ, RJP, bài thử cấu trúc).',
      steps: [
        {
          label: 'Bước 1 — Tính nhu cầu ca và số tuyển ròng',
          detail:
            'Tải việc $2.400 \\times 6 = 14.400$ phút; giờ hữu ích $480 \\times 0{,}85 = 408$ phút. Cần $N_{\\text{cần}} = ⌈ 14.400 / 408 ⌉ = 36$ người, thiếu $36 - 24 = 12$ người đạt chuẩn.',
        },
        {
          label: 'Bước 2 — Đối chiếu phễu hai kênh',
          detail:
            'Kênh A: 120 hồ sơ $\\rightarrow$ 24 nhận việc $\\rightarrow$ 50% vượt thử việc $= 12$ người đạt chuẩn. Kênh B: 40 hồ sơ $\\rightarrow$ 16 nhận việc $\\rightarrow$ 75% vượt thử việc $= 12$ người đạt chuẩn.',
        },
        {
          label: 'Bước 3 — Tính tổng chi và CPQH',
          detail:
            'Kênh A tốn 18 triệu đăng tin, 12 triệu phỏng vấn, $24 \\times 2{,}5 = 60$ triệu hội nhập: tổng 90 triệu ($3{,}75$ triệu/nhận việc; $\\text{CPQH} = 7{,}50$ triệu). Kênh B tốn $12 \\times 2 = 24$ triệu thưởng giới thiệu, 8 triệu bài thử, $16 \\times 2{,}5 = 40$ triệu hội nhập: tổng 72 triệu ($\\text{CPQH} = 6{,}00$ triệu).',
        },
      ],
      table: {
        caption: 'So sánh phễu và CPQH để đạt 12 nhân viên chuẩn',
        headers: ['Chỉ tiêu', 'Kênh A · Đại trà', 'Kênh B · Giới thiệu'],
        rows: [
          ['Hồ sơ · Nhận việc', '120 · 24', '40 · 16'],
          ['Vượt thử việc 60 ngày', '50,0%', '75,0%'],
          ['Đạt chuẩn đầu ra', '12', '12'],
          ['Chi/nhận việc (triệu)', '3,75', '4,50'],
          ['Tổng chi · CPQH (triệu)', '90,0 · 7,50', '72,0 · 6,00'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Dù đơn giá vào việc cao hơn (4,50 so với 3,75 triệu), Kênh B tiết kiệm 18 triệu đồng (20% ngân sách) nhờ giảm rụng thử việc và vẫn cần kiểm tra đa dạng nguồn giới thiệu.',
    },
    links: [
      {
        ch: 33,
        note: 'Nhu cầu nhân lực gắn chặt với công suất trạm nghẽn và thời gian chu kỳ của dây chuyền vận hành.',
      },
      {
        ch: 18,
        note: 'Chuẩn hóa thang chấm bài thử và kiểm tra thiên lệch tiếp cận giữa các nhóm ứng viên từ kênh giới thiệu.',
      },
      {
        ch: 24,
        note: 'Dự phòng hao hụt khả dụng và đào tạo chéo giúp đáp ứng ca cao điểm mà không lạm dụng giờ làm thêm.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch24', label: 'Chi phí chuẩn và phân tích sai lệch' }],
    traps: [
      {
        title: 'Đánh đồng chi phí mỗi người nhận việc với chi phí mỗi người đạt chuẩn',
        detail:
          'Một kênh có thể thu hồ sơ rất rẻ và đưa nhiều người vào thử việc với đơn giá thấp, nhưng tỷ lệ nghỉ sớm cao khiến CPQH đội vọt và làm quá tải người kèm cặp.',
      },
      {
        title: 'Bỏ quên hệ số hao hụt khả dụng khi lập lịch ca',
        detail:
          'Chia thẳng tổng tải việc cho 480 phút danh nghĩa mà bỏ qua thời gian nghỉ, đào tạo và vắng đột xuất sẽ dẫn đến thiếu người ngay tại các khung giờ bình thường.',
      },
      {
        title: 'Phỏng vấn tự do và tin vào "số năm kinh nghiệm"',
        detail:
          'Các nghiên cứu tuyển chọn cho thấy số năm thâm niên hay trò chuyện tự do dự báo hiệu suất kém hơn nhiều so với bài thử công việc và câu hỏi hành vi chuẩn hóa.',
      },
    ],
    miniCase: {
      company: 'Tổng đài Viễn thông Phương Đông',
      industry: 'Dịch vụ khách hàng & viễn thông',
      scenario:
        'Một ca trực tại tổng đài tiếp nhận trung bình 1.800 cuộc gọi, thời lượng xử lý chuẩn 5 phút/cuộc. Ca làm việc danh nghĩa kéo dài 8 giờ (480 phút), tỷ lệ hao hụt khả dụng do nghỉ giải lao, cập nhật kịch bản và vắng đột xuất là 20%. Hiện tổng đài đang có 18 tổng đài viên ổn định. Kênh tuyển dụng mới có tỷ lệ ứng viên chấp nhận thư mời nhận việc là 80% và tỷ lệ vượt qua 60 ngày thử việc là 75%.',
      question:
        'Để bảo đảm đủ tổng đài viên đạt chuẩn cho ca trực trên, bộ phận tuyển dụng cần phát hành tối thiểu bao nhiêu thư mời nhận việc cho các ứng viên đã vượt qua vòng phỏng vấn?',
      options: [
        '8 thư mời nhận việc, vì cần tuyển thêm 6 người và chia cho tỷ lệ vượt thử việc 75%.',
        '10 thư mời nhận việc, vì nhu cầu ca là 24 người (thiếu 6 người đạt chuẩn) và tỷ lệ chuyển đổi từ thư mời sang đạt chuẩn là 60%.',
        '2 thư mời nhận việc, vì theo thời gian danh nghĩa 480 phút chỉ cần 19 người nên chỉ thiếu 1 người đạt chuẩn.',
        '6 thư mời nhận việc, vì chênh lệch giữa số người cần và số nhân sự hiện hữu là đúng 6 người.',
      ],
      correct: 1,
      feedback: [
        'Con số 8 chỉ mới tính đến tỷ lệ vượt thử việc 75% (6 / 0,75 = 8 người nhận việc) mà bỏ qua việc có 20% ứng viên được gửi thư mời sẽ từ chối không nhận việc.',
        'Cách tính chuẩn xác: tổng tải 9.000 phút chia 384 phút hữu ích cần 24 người (làm tròn lên từ 23,44), thiếu 6 người đạt chuẩn; qua hai tầng phễu 80% × 75% = 60% nên cần 6 / 0,60 = 10 thư mời.',
        'Con số này đã bỏ qua tỷ lệ hao hụt khả dụng 20% (9.000 / 480 = 18,75 làm tròn 19), dẫn đến thiếu hụt tới 5 nhân sự trực thực tế ngay khi vào ca.',
        'Lấy trực tiếp số nhân sự thiếu ròng (6 người) làm số thư mời sẽ khiến tổng đài chỉ thu về khoảng 3 đến 4 người đạt chuẩn sau thử việc.',
      ],
      solutionSteps: [
        'Tính tổng tải việc và quỹ giờ hữu ích: $1.800 \\times 5 = 9.000$ phút/ca; thời gian hữu ích mỗi người là $480 \\times (1 - 0{,}20) = 384$ phút/ca.',
        'Xác định số nhân sự cần và số thiếu ròng: $N_{\\text{cần}} = ⌈ 9.000 / 384 ⌉ = ⌈ 23{,}44 ⌉ = 24$ người; cần bổ sung $24 - 18 = 6$ người đạt chuẩn.',
        'Lần ngược phễu hai tầng: để có 6 người vượt thử việc ($75\\%$), cần $6 / 0{,}75 = 8$ người nhận việc; với tỷ lệ nhận thư mời $80\\%$, cần gửi $8 / 0{,}80 = 10$ thư mời nhận việc.',
      ],
      solutionTable: {
        caption: 'Bảng tính ngược phễu tuyển dụng Tổng đài Phương Đông',
        headers: ['Bước trong quy trình', 'Tỷ lệ giữ lại', 'Số lượng yêu cầu'],
        rows: [
          ['Thư mời nhận việc cần phát hành', 'Đầu vào tính phễu', '10'],
          ['Ứng viên ký nhận việc vào thử việc', '80% của 10', '8'],
          ['Nhân sự vượt đánh giá sau 60 ngày', '75% của 8', '6'],
        ],
        hasTotal: true,
        alignText: false,
      },
      universityExtension:
        'Mở rộng bậc đại học: Khi tỷ lệ vượt thử việc biến động ngẫu nhiên giữa các đợt tuyển, mô hình hoạch định nâng cao áp dụng phân phối nhị thức hoặc bộ đệm an toàn (safety headcount buffer) theo xác suất để giữ rủi ro thiếu ca dưới ngưỡng cho phép (ví dụ dưới 5%).',
    },
  },

  // ===========================================================================
  // BÀI 18 · KHÁC BIỆT CÁ NHÂN VÀ HÒA NHẬP
  // ===========================================================================
  {
    title: 'Khác biệt cá nhân và hòa nhập',
    en: 'Personality, perception & inclusion',
    question:
      'Đánh giá 20 trưởng ca. Cần độ thống nhất giữa hai người chấm từ 85% và không bỏ qua năng lực phối hợp.',
    metrics: ['Đồng thuận %', 'Tiêu chí hành vi'],
    options: [
      {
        label: 'Chấm ấn tượng chung sau buổi nói chuyện',
        values: [65, 0],
        reason: 'Sự tự tin khi nói dễ che khuất chất lượng bàn giao ca và hỗ trợ đồng đội.',
      },
      {
        label: 'Quan sát bài bàn giao mô phỏng theo bảng tiêu chí',
        values: [90, 5],
        reason:
          'Có bằng chứng về phân công, xác nhận lỗi và phối hợp. Độ đồng thuận cao vẫn cần kiểm tra tiêu chí có liên quan kết quả thật.',
      },
    ],
    best: 1,
    why: 'Phân biệt đo nhất quán và đo đúng năng lực. Cùng đồng ý về một đặc điểm không liên quan vẫn dẫn tới lựa chọn kém.',
    intuition:
      'Đánh giá cảm tính trộn lẫn sự hoạt ngôn với năng lực điều phối thực tế, khiến hai người chấm dễ bất đồng (65%). Neo nhận xét vào năm hành vi cụ thể trong bài mô phỏng bàn giao ca kéo độ đồng thuận lên 90%; tuy vậy đo nhất quán mới là điều kiện cần, vẫn phải kiểm tra tính liên quan công việc thật và rào cản thiên lệch nhóm.',
    mechanisms: [
      {
        heading: 'Tính cách Big Five và Độ mạnh tình huống',
        body: 'Mô hình Big Five mô tả năm chiều tính cách theo phổ liên tục, nhưng mức độ bộc lộ thành hành vi phụ thuộc độ mạnh tình huống.',
        points: [
          'Năm chiều **Big Five**: Cởi mở, Tận tâm (Conscientiousness — dự báo hiệu suất ổn định nhất), Hướng ngoại, Dễ hợp tác và Ổn định cảm xúc.',
          '**Độ mạnh tình huống**: quy trình chặt chẽ và bảng kiểm rõ chi phối hành vi mạnh hơn tính cách; tình huống mơ hồ mới làm rõ khác biệt cá nhân.',
          'Gắn tiêu chí vào hành vi công việc đo được, tránh đóng khung nhân sự theo nhãn tính cách.',
        ],
      },
      {
        heading: 'Quy kết nhân quả Kelley và các Bẫy nhận thức',
        body: 'Đánh giá sai nguyên nhân và kéo lan ấn tượng đơn lẻ là nguồn gốc chính làm méo quyết định nhân sự.',
        points: [
          'Dùng **mô hình hiệp biến Kelley** xét ba trục: Tính đặc thù (ở việc khác có lỗi không), Tính đồng thuận (đồng nghiệp cùng ca có bị không) và Tính nhất quán.',
          'Tránh **Lỗi quy kết cơ bản**: đổ lỗi thái độ khi tính đồng thuận cao thực chất chỉ ra lỗi hệ thống hoặc thiếu nguồn lực.',
          'Chặn **Hiệu ứng hào quang** (một điểm nổi bật kéo vọt mọi điểm), **Hiệu ứng sừng** (một lỗi nhỏ kéo tụt toàn bộ) và **thiên lệch giống tôi**.',
        ],
      },
      {
        heading: 'Thiết kế hòa nhập và Kiểm toán Quy tắc 4/5',
        body: 'Hòa nhập đòi hỏi thiết kế quy trình chấm ẩn danh, họp bình đẳng và kiểm toán định lượng tỷ lệ qua từng vòng.',
        points: [
          'Chấm ẩn danh bài chuyên môn, bố trí hỗ trợ tiếp cận và mời người ít quyền lực phát biểu trước trong cuộc họp.',
          'Kiểm tra **Quy tắc 4/5 (80%)**: so tỷ lệ chọn $\\text{SR}_g$ từng nhóm với nhóm cao nhất qua tỷ số tác động $\\text{IR}$.',
          'Khi $\\text{IR} < 0{,}80$, cần xét cỡ mẫu, kiểm chứng tính liên quan công việc và rà soát thiên lệch tiêu chí.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tỷ lệ chọn và Tỷ số tác động bất lợi (Quy tắc 4/5)',
        math: '\\text{SR}_g = \\frac{S_g}{A_g}, \\quad \\text{IR} = \\frac{\\text{SR}_{\\text{thấp}}}{\\text{SR}_{\\text{cao nhất}}} \\ge 0{,}80',
        vars: '$S_g$ là số ứng viên nhóm $g$ vượt vòng, $A_g$ là số dự tuyển nhóm $g$, $\\text{SR}_g$ là tỷ lệ chọn và $\\text{IR}$ là tỷ số tác động.',
        rule: 'Khi $\\text{IR} < 0{,}80$, quy trình phát tín hiệu tác động bất lợi và phải kiểm tra tính liên quan công việc cùng cỡ mẫu.',
      },
      {
        name: 'Độ đồng thuận liên người chấm (Inter-rater Agreement)',
        math: 'P_o = \\frac{N_{\\text{đồng thuận}}}{N_{\\text{tổng}}} \\times 100\\%',
        vars: '$N_{\\text{đồng thuận}}$ là số tiêu chí hoặc hồ sơ hai người chấm thống nhất mức điểm độc lập, $N_{\\text{tổng}}$ là tổng lượt đánh giá.',
        rule: 'Đạt $P_o \\ge 85\\%$ chứng tỏ thước đo ổn định, nhưng vẫn cần kiểm tra tương quan với kết quả công việc thực tế.',
      },
    ],
    workedExample: {
      company: 'Điện tử Quang Minh',
      industry: 'Sản xuất linh kiện điện tử',
      setup:
        'Nhà máy kiểm toán vòng chọn Tổ trưởng chuyền SMT gồm 200 ứng viên: 100 nam dưới 35 tuổi, 60 nữ dưới 35 tuổi và 40 người từ 35 tuổi trở lên. Vòng phỏng vấn mở tự do chấm nặng ấn tượng "làm chủ công nghệ nhanh", tạo độ lệch lớn giữa các nhóm.',
      steps: [
        {
          label: 'Bước 1 — Tính tỷ lệ chọn từng nhóm',
          detail:
            'Kết quả ghi nhận: nam dưới 35 tuổi đạt $40/100 = 40{,}0\\%$; nữ dưới 35 tuổi đạt $21/60 = 35{,}0\\%$; nhóm từ 35 tuổi trở lên đạt $10/40 = 25{,}0\\%$.',
        },
        {
          label: 'Bước 2 — Tính Tỷ số tác động (IR) theo Quy tắc 4/5',
          detail:
            'Lấy nhóm cao nhất ($40{,}0\\%$) làm chuẩn: nhóm nữ đạt $\\text{IR} = 35{,}0\\% / 40{,}0\\% = 0{,}875$ (đạt $\\ge 0{,}80$); nhóm từ 35 tuổi trở lên chỉ đạt $\\text{IR} = 25{,}0\\% / 40{,}0\\% = 0{,}625 < 0{,}80$.',
        },
        {
          label: 'Bước 3 — Tái thiết kế bằng mô phỏng hành vi ẩn danh',
          detail:
            'Rà soát cho thấy câu hỏi tự do mang định kiến tuổi tác thay vì đo năng lực xử lý lỗi chuyền thật. Khi thay bằng bài mô phỏng 5 sự cố SMT theo bảng tiêu chí chuẩn, tỷ lệ đạt của nhóm từ 35 tuổi trở lên tăng thành $14/40 = 35{,}0\\%$ ($\\text{IR} = 0{,}875 \\ge 0{,}80$) và độ đồng thuận hai người chấm đạt 92%.',
        },
      ],
      table: {
        caption: 'Kiểm toán Quy tắc 4/5 trước khi tái thiết kế vòng chọn Tổ trưởng SMT',
        headers: ['Nhóm ứng viên', 'Dự tuyển', 'Vượt vòng', 'Tỷ lệ chọn', 'Tỷ số IR', 'Kết luận 4/5'],
        rows: [
          ['Nam dưới 35 tuổi', '100', '40', '40,0%', '1,000', 'Nhóm chuẩn'],
          ['Nữ dưới 35 tuổi', '60', '21', '35,0%', '0,875', 'Đạt (>= 0,80)'],
          ['Từ 35 tuổi trở lên', '40', '10', '25,0%', '0,625', 'Cảnh báo (< 0,80)'],
          ['Tổng toàn đợt', '200', '71', '35,5%', '—', 'Cần rà soát'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Bình quân toàn đợt 35,5% che giấu rào cản với nhóm từ 35 tuổi trở lên ($\\text{IR} = 0{,}625$); bài mô phỏng chuẩn hành vi vừa xóa bỏ độ lệch thiên kiến vừa tăng độ tin cậy tuyển chọn.',
    },
    links: [
      {
        ch: 17,
        note: 'Triển khai thang chấm hành vi chuẩn và kiểm toán tác động bất lợi ngay từ phễu tuyển dụng đầu vào.',
      },
      {
        ch: 23,
        note: 'Áp dụng phiên hiệu chuẩn giữa các quản lý để loại bỏ hiệu ứng hào quang và sai lệch khi đánh giá hiệu suất.',
      },
      {
        ch: 16,
        note: 'Thay đổi nghi thức họp và quy trình phản hồi là bước thiết thực để chuyển tuyên ngôn hòa nhập thành văn hóa.',
      },
    ],
    traps: [
      {
        title: 'Đánh đồng độ đồng thuận cao với tính chính xác',
        detail:
          'Nếu hai người phỏng vấn cùng bị hiệu ứng hào quang trước ngoại hình hoặc khả năng nói lưu loát, họ sẽ đồng ý với nhau tới 95% nhưng vẫn chọn sai năng lực quản lý.',
      },
      {
        title: 'Lỗi quy kết cơ bản khi điều tra sự cố',
        detail:
          'Khi ba nhân viên ở cùng một ca đều mắc lỗi chậm bàn giao, nguyên nhân gần thường là thiết kế hệ thống hoặc thiếu thông tin (tính đồng thuận cao), không phải do thái độ cá nhân.',
      },
      {
        title: 'Kết luận phân biệt đối xử chỉ dựa trên cỡ mẫu quá nhỏ',
        detail:
          'Khi một nhóm chỉ có 3 đến 5 ứng viên, chỉ một người trượt cũng kéo tỷ lệ giảm mạnh; luôn xét đồng thời cỡ mẫu, kiểm định thống kê và tính liên quan công việc.',
      },
    ],
    miniCase: {
      company: 'Ngân hàng TMCP Đại Việt',
      industry: 'Tài chính – Ngân hàng',
      scenario:
        'Ngân hàng rà soát dữ liệu vòng phỏng vấn tuyển Chuyên viên thẩm định tín dụng doanh nghiệp trong quý vừa qua. Có 120 ứng viên đang làm tại hội sở nội thành dự tuyển và 48 người đạt; ở nhóm ứng viên luân chuyển từ các chi nhánh tỉnh, có 50 người dự tuyển và 13 người đạt. Báo cáo chất lượng chấm điểm cho thấy bài kiểm tra phân tích báo cáo tài chính của nhóm chi nhánh tỉnh đạt điểm tương đương nhóm hội sở, nhưng điểm phỏng vấn tự do về "phong thái trình bày" thấp hơn rõ rệt.',
      question:
        'Dựa trên Quy tắc 4/5 và mô hình kiểm soát thiên lệch nhận thức, kết luận và hành động nào là chính xác nhất?',
      options: [
        'Tỷ lệ đạt chung toàn đợt là 35,9% (61/170) nên quy trình đang bình thường; chỉ cần giữ nguyên vòng phỏng vấn và tăng quảng bá ở các chi nhánh tỉnh.',
        'Tỷ số tác động giữa hai nhóm là 1,54, chứng minh ứng viên hội sở có năng lực vượt trội; cần giữ tiêu chí phong thái trình bày làm bộ lọc chính.',
        'Tỷ số tác động chỉ đạt 0,65 (dưới ngưỡng 0,80), cảnh báo nguy cơ tác động bất lợi từ thiên lệch ấn tượng; cần chấm ẩn danh bài thẩm định chuẩn và đánh giá bằng thang hành vi gắn với nghiệp vụ tín dụng.',
        'Hai người phỏng vấn đã đồng thuận 90% về điểm phong thái trình bày của ứng viên, chứng tỏ tiêu chí này phản ánh đúng năng lực thẩm định rủi ro tín dụng.',
      ],
      correct: 2,
      feedback: [
        'Tỷ lệ gộp 35,9% che lấp chênh lệch đáng kể giữa hai phân nhóm; việc tăng thêm ứng viên đầu vào không giải quyết được độ lệch ngay tại khâu chấm phỏng vấn.',
        'Phép chia bị đảo ngược mẫu số tham chiếu: Quy tắc 4/5 luôn lấy tỷ lệ của nhóm thấp chia cho tỷ lệ của nhóm cao nhất (26,0% / 40,0% = 0,65).',
        'Nhóm chi nhánh tỉnh đạt 26,0% so với 40,0% của nhóm nội thành (IR = 0,65 < 0,80); việc tách điểm chuyên môn ẩn danh và bỏ chấm ấn tượng tự do giúp kiểm soát thiên lệch tương đồng và hào quang.',
        'Độ đồng thuận cao chỉ phản ánh hai người chấm cùng dùng chung một ấn tượng về phong thái nói, hoàn toàn không chứng minh mối liên hệ với năng lực phân tích rủi ro.',
      ],
      solutionSteps: [
        'Tính tỷ lệ chọn từng nhóm: $\\text{SR}_{\\text{nội thành}} = 48 / 120 = 40{,}0\\%$; $\\text{SR}_{\\text{tỉnh}} = 13 / 50 = 26{,}0\\%$.',
        'Tính Tỷ số tác động: $\\text{IR} = 26{,}0\\% / 40{,}0\\% = 0{,}65 < 0{,}80$, rơi vào vùng cảnh báo tác động bất lợi theo Quy tắc 4/5.',
        'Áp dụng biện pháp thiết kế hòa nhập: tách bài thẩm định hồ sơ chấm ẩn danh, thay tiêu chí "phong thái" mơ hồ bằng bảng hành vi bảo vệ lập luận tín dụng trước hội đồng chuẩn hóa.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi $\\text{IR} < 0{,}80$ trên cỡ mẫu trung bình, chuyên viên nhân sự thường kết hợp kiểm định chính xác Fisher (Fisher’s Exact Test) hoặc kiểm định $Z$ hai tỷ lệ để xác định độ lệch có ý nghĩa thống kê ($p < 0{,}05$) trước khi kết luận tác động bất lợi thực sự.',
    },
  },

  // ===========================================================================
  // BÀI 19 · ĐỘNG LỰC VÀ THIẾT KẾ CÔNG VIỆC
  // ===========================================================================
  {
    title: 'Động lực và thiết kế công việc',
    en: 'Motivation, expectancy & equity',
    question:
      'Quầy đã tăng thưởng nhưng nhân viên cho rằng hệ thống chấm điểm không ghi nhận đúng công sức. Cần hoàn thành ít nhất 90% mục tiêu mà không tăng ca.',
    metrics: ['Mục tiêu đạt %', 'Giờ tăng ca'],
    options: [
      {
        label: 'Tăng gấp đôi phần thưởng',
        values: [77, 5],
        reason: 'Giá trị thưởng cao hơn nhưng nhóm vẫn không tin thành tích được đo đúng.',
      },
      {
        label: 'Công khai cách tính, sửa lỗi ghi nhận và tập luyện',
        values: [93, 0],
        reason: 'Nhóm thấy mối nối giữa nỗ lực, kỹ năng, kết quả và phần thưởng cụ thể.',
      },
    ],
    best: 1,
    why: 'Khi liên kết giữa thành tích và phần thưởng bị đứt, tăng giá trị thưởng có thể ít tác dụng hơn sửa quy trình ghi nhận.',
    intuition:
      'Động lực vận hành theo phép nhân của ba niềm tin: nỗ lực tạo kết quả ($E$), kết quả dẫn đến thưởng ($I$), và phần thưởng có giá trị ($V$). Khi lỗi đo lường kéo $I$ về gần không, nhân đôi giá trị thưởng vẫn thất bại; chỉ khi minh bạch công thức thưởng, vá lỗi ghi nhận và huấn luyện kỹ năng thì nhóm mới nối lại cả ba mắt xích để đạt 93% mục tiêu mà không tăng ca.',
    mechanisms: [
      {
        heading: 'Nhu cầu nền tảng: Maslow, Herzberg và McClelland',
        body: 'Lương và môi trường làm việc ngăn bất mãn nhưng không tự tạo động lực cống hiến nếu nội dung công việc đơn điệu.',
        points: [
          '**Maslow** phân tầng nhu cầu nhưng thứ tự dịch chuyển linh hoạt theo hoàn cảnh chứ không cứng nhắc.',
          '**Herzberg** tách **yếu tố vệ sinh** (lương cứng, điều kiện làm việc, chính sách — thiếu gây bất mãn) khỏi **động lực** (thành tựu, công nhận, tự chủ, thăng tiến).',
          '**McClelland** nhấn mạnh ba nhu cầu học được: Thành tựu (thích mục tiêu rõ và phản hồi nhanh), Liên kết và Quyền lực có trách nhiệm.',
        ],
      },
      {
        heading: 'Lý thuyết Kỳ vọng Vroom và Công bằng Adams',
        body: 'Nhân viên cân đo cả xác suất chuyển nỗ lực thành thưởng lẫn tỷ lệ công bằng so với đồng nghiệp tham chiếu.',
        points: [
          '**Vroom** ($M = E \\times I \\times V$) có tính nhân: nếu $E$ hoặc $I$ tiến về $0$, tăng giá trị thưởng $V$ gần như vô hiệu.',
          '**Adams** chỉ ra người lao động so tỷ lệ $\\frac{O_A}{I_A}$ với $\\frac{O_B}{I_B}$; cảm giác thua thiệt kéo theo giảm nỗ lực hoặc rời bỏ.',
          'Kết hợp mục tiêu cụ thể, thách thức vừa tầm (Locke & Latham) cùng nguồn lực đủ và phản hồi tức thời.',
        ],
      },
      {
        heading: 'Thiết kế công việc theo Mô hình Đặc điểm Công việc (JCM)',
        body: '**Làm giàu công việc (Job Enrichment)** tác động trực tiếp vào tự chủ và phản hồi, hiệu quả hơn nhiều so với dồn thêm việc lặp lại.',
        points: [
          'Năm trục **Hackman & Oldham**: Đa dạng kỹ năng ($\\text{SV}$), Toàn vẹn đầu-cuối ($\\text{TI}$), Ý nghĩa ($\\text{TS}$), Tự chủ ($\\text{AU}$) và Phản hồi ($\\text{FB}$).',
          'Trong **MPS**, ba trục đầu lấy trung bình cộng còn tự chủ và phản hồi nằm ở vị trí phép nhân quyết định.',
          'Trao quyền xử lý ngoại lệ trong khung chuẩn và phản hồi kết quả ngay tại trạm giúp nhân mạnh động lực nội tại.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Lực động lực theo Lý thuyết Kỳ vọng (Vroom)',
        math: 'M = E \\times I \\times V',
        vars: '$M$ là lực động lực; $0 \\le E \\le 1$ là kỳ vọng nỗ lực tạo thành tích; $0 \\le I \\le 1$ là tính công cụ kết quả dẫn đến thưởng; $V$ là giá trị phần thưởng.',
        rule: 'Luôn giải phóng mắt xích nhỏ nhất trong $E$, $I$ và $V$ trước khi tăng ngân sách thưởng.',
      },
      {
        name: 'Điểm Tiềm năng Tạo Động lực (Hackman–Oldham MPS)',
        math: '\\text{MPS} = \\frac{\\text{SV} + \\text{TI} + \\text{TS}}{3} \\times \\text{AU} \\times \\text{FB}',
        vars: '$\\text{SV}$ (đa dạng kỹ năng), $\\text{TI}$ (toàn vẹn), $\\text{TS}$ (ý nghĩa), $\\text{AU}$ (tự chủ), $\\text{FB}$ (phản hồi), chấm theo thang $1$–$7$ (tối đa $343$).',
        rule: 'Nâng $\\text{AU}$ và $\\text{FB}$ tạo đòn bẩy nhân vượt trội so với gộp thêm tác vụ ngang cấp để tăng $\\text{SV}$.',
      },
      {
        name: 'Cân bằng Công bằng Xã hội (Adams Equity Ratio)',
        math: '\\frac{O_A}{I_A} \\approx \\frac{O_B}{I_B}',
        vars: '$O$ là kết quả nhận được (thu nhập, công nhận, cơ hội); $I$ là đóng góp (giờ công, chuyên môn); $A$ là cá nhân, $B$ là người tham chiếu.',
        rule: 'Khi $\\frac{O_A}{I_A} < \\frac{O_B}{I_B}$ kéo dài, nhân viên giảm đóng góp $I_A$ hoặc nghỉ việc.',
      },
    ],
    workedExample: {
      company: 'Công nghệ Phần mềm Đất Việt',
      industry: 'Công nghệ thông tin (SaaS B2B)',
      setup:
        'Đội 20 kỹ sư hỗ trợ cấp 2 chỉ đạt 74% SLA dù đã tăng thưởng quý. Lỗi gán sai người đóng ticket làm $I = 0{,}25$ (cùng $E = 0{,}70$, $V = 0{,}80$), đồng thời thiếu quyền tự duyệt bản vá ($\\text{AU} = 2{,}0$) và phản hồi trễ ($\\text{FB} = 2{,}5$).',
      steps: [
        {
          label: 'Bước 1 — Đo Vroom và MPS trước can thiệp',
          detail:
            'Ta có $M_{\\text{trước}} = 0{,}70 \\times 0{,}25 \\times 0{,}80 = 0{,}140$. Với $\\text{SV} = 4{,}5$, $\\text{TI} = 2{,}5$, $\\text{TS} = 5{,}0$, $\\text{AU} = 2{,}0$ và $\\text{FB} = 2{,}5$, điểm $\\text{MPS}_{\\text{trước}} = \\frac{4{,}5 + 2{,}5 + 5{,}0}{3} \\times 2{,}0 \\times 2{,}5 = 4{,}0 \\times 5{,}0 = 20{,}0$.',
        },
        {
          label: 'Bước 2 — Vá ghi nhận và làm giàu công việc',
          detail:
            'Sửa log đóng góp theo bước ($I \\rightarrow 0{,}85$), huấn luyện lỗi khó ($E \\rightarrow 0{,}85$, giữ $V = 0{,}80$). Giao sở hữu trọn ticket ($\\text{SV} = 5{,}0; \\text{TI} = 5{,}5; \\text{TS} = 6{,}0$), tự duyệt bản vá chuẩn ($\\text{AU} = 5{,}0$) và bật CSAT tức thì ($\\text{FB} = 5{,}0$).',
        },
        {
          label: 'Bước 3 — Đối chiếu M và MPS mới',
          detail:
            'Lực động lực đạt $M_{\\text{sau}} = 0{,}85 \\times 0{,}85 \\times 0{,}80 = 0{,}578$ (gấp $4{,}13$ lần). Chỉ số $\\text{MPS}_{\\text{sau}} = \\frac{5{,}0 + 5{,}5 + 6{,}0}{3} \\times 5{,}0 \\times 5{,}0 = 5{,}5 \\times 25{,}0 = 137{,}5$ điểm (gấp $6{,}88$ lần).',
        },
      ],
      table: {
        caption: 'So sánh Vroom và JCM trước và sau tái thiết kế',
        headers: ['Chỉ tiêu', 'Trước', 'Sau', 'Cải thiện'],
        rows: [
          ['$E$ · $I$ · $V$', '0,70 · 0,25 · 0,80', '0,85 · 0,85 · 0,80', 'Khôi phục $I, E$'],
          ['Động lực Vroom ($M$)', '0,140', '0,578', 'Gấp 4,13 lần'],
          ['Trung bình ($\\text{SV}, \\text{TI}, \\text{TS}$)', '4,00', '5,50', '+1,50 điểm'],
          ['$\\text{AU} \\times \\text{FB}$', '2,0 × 2,5 = 5,0', '5,0 × 5,0 = 25,0', 'Gấp 5,00 lần'],
          ['Điểm MPS', '20,0', '137,5', 'Gấp 6,88 lần'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Minh bạch hóa ghi nhận và trao quyền sở hữu trọn vòng đời giúp SLA vọt từ 74% lên 94% mà không cần tăng quỹ thưởng.',
    },
    links: [
      {
        ch: 23,
        note: 'Kết hợp thưởng cá nhân với cơ chế đo lường minh bạch để giữ vững tính công cụ $I$ và công bằng Adams.',
      },
      {
        ch: 20,
        note: 'Chỉ tăng tự chủ $\\text{AU}$ khi nhóm đã đủ năng lực và chuẩn mực xử lý ngoại lệ để tránh sai sót.',
      },
      {
        ch: 24,
        note: 'Quyền tự chủ và phản hồi kịp thời là hai nguồn lực quan trọng giúp giảm kiệt sức nghề nghiệp trong mô hình JD-R.',
      },
    ],
    traps: [
      {
        title: 'Dùng tiền thưởng để chữa lỗi ghi nhận thành tích',
        detail:
          'Khi nhân viên thấy $I \\approx 0$ hoặc tỷ lệ công bằng $\\frac{O_A}{I_A}$ bị bóp méo, tăng gấp đôi phần thưởng $V$ chỉ làm tăng chi phí trong khi lực động lực hầu như không nhúc nhích.',
      },
      {
        title: 'Nhầm lẫn làm giàu công việc với gộp thêm đầu việc lặp lại',
        detail:
          'Giao thêm ba đầu việc hành chính cùng cấp chỉ nâng nhẹ $\\text{SV}$ mà giữ nguyên $\\text{AU}$ và $\\text{FB}$ ở mức thấp, khiến điểm $\\text{MPS}$ hầu như không tăng.',
      },
      {
        title: 'Kỳ vọng lương cứng cao tự động tạo động lực sáng tạo',
        detail:
          'Theo Herzberg, lương và điều kiện làm việc là yếu tố vệ sinh giúp ngăn nghỉ việc bất mãn, nhưng không thay thế được cảm giác tự chủ và ý nghĩa công việc.',
      },
    ],
    miniCase: {
      company: 'Thiết bị Công nghiệp Trường An',
      industry: 'Kinh doanh B2B',
      scenario:
        'Đội ngũ 15 kỹ sư bán hàng B2B có phản hồi tích cực về mức hoa hồng ($V = 0{,}90$) và tự tin vào năng lực kỹ thuật ($E = 0{,}80$), nhưng động lực chốt đơn thấp vì hệ thống phân chia doanh số giữa nhóm tìm khách mới và nhóm chăm sóc hợp đồng thường xuyên tranh chấp ($I = 0{,}20$). Khảo sát JCM cũng ghi nhận $\\text{SV} = 6{,}0$, $\\text{TI} = 3{,}0$, $\\text{TS} = 6{,}0$, $\\text{AU} = 1{,}5$ (mọi mức chiết khấu nhỏ đều phải xin ký ba tầng) và $\\text{FB} = 4{,}0$. Ban giám đốc đề xuất tăng tỷ lệ hoa hồng thêm 25% (đẩy $V$ lên $1{,}00$) nhưng giữ nguyên quy trình chia đơn và duyệt giá.',
      question:
        'Theo mô hình Vroom và Hackman–Oldham, đánh giá nào đúng nhất về đề xuất tăng hoa hồng và hai đòn bẩy ưu tiên cần chọn?',
      options: [
        'Tăng $V$ lên $1{,}00$ chỉ nâng $M$ từ $0{,}144$ lên $0{,}160$ vì nút thắt nằm ở $I = 0{,}20$; cần công khai quy tắc phân chia doanh số để kéo $I$ lên và nới khung tự duyệt chiết khấu để nâng $\\text{AU}$ (đang kéo $\\text{MPS} = 30{,}0$ xuống rất thấp).',
        'Tăng $V$ lên $1{,}00$ sẽ bù đắp trực tiếp cho $I = 0{,}20$ theo quan hệ cộng tuyến tính, giúp lực động lực $M$ đạt tối thiểu $0{,}60$ ngay trong tháng đầu.',
        'Điểm nghẽn lớn nhất của thiết kế công việc là tính toàn vẹn ($\\text{TI} = 3{,}0$); cần giao thêm việc nhập liệu giao hàng để tăng $\\text{SV}$ lên $7{,}0$ nhằm nhân đôi $\\text{MPS}$.',
        'Chỉ cần tăng lương cố định theo mô hình Herzberg lên cao hơn đối thủ là doanh số sẽ bứt phá mà không cần sửa cơ chế duyệt chiết khấu hay chia hoa hồng.',
      ],
      correct: 0,
      feedback: [
        'Phép nhân cho thấy $0{,}80 \\times 0{,}20 \\times 1{,}00 = 0{,}160$, hầu như không thay đổi so với $0{,}144$; mở khóa công cụ tính $I$ và hệ số nhân tự chủ $\\text{AU}$ (hiện mới $1{,}5$) mới tạo đòn bẩy thật sự.',
        'Vroom là hàm nhân chứ không phải hàm cộng: một yếu tố $I = 0{,}20$ sẽ ghìm chặt tích số ở mức thấp bất kể $V$ đạt trần $1{,}00$.',
        'Trung bình ba biến đầu hiện đã đạt $(6+3+6)/3 = 5{,}0$; nhồi thêm việc nhập liệu là mở rộng công việc ngang cấp chứ không giải quyết nút nhân $\\text{AU} = 1{,}5$.',
        'Lương cố định giải quyết bất mãn vệ sinh chứ không gỡ bỏ cảm giác bất công công cụ khi chia đơn và tình trạng mất tự chủ đàm phán.',
      ],
      solutionSteps: [
        'Tính động lực Vroom trước và sau khi tăng thưởng: $M_{\\text{hiện tại}} = 0{,}80 \\times 0{,}20 \\times 0{,}90 = 0{,}144$; nếu chỉ nâng $V = 1{,}00$, $M_{\\text{đề xuất}} = 0{,}80 \\times 0{,}20 \\times 1{,}00 = 0{,}160$ (tăng không đáng kể).',
        'Tính điểm MPS hiện tại: $\\text{MPS} = \\frac{6{,}0 + 3{,}0 + 6{,}0}{3} \\times 1{,}5 \\times 4{,}0 = 5{,}0 \\times 6{,}0 = 30{,}0$ trên tối đa $343$.',
        'Chẩn đoán ưu tiên: khắc phục tranh chấp chia đơn để nâng $I$ và trao khung chiết khấu tự quyết có trần để nâng $\\text{AU}$ (ví dụ $\\text{AU}$ tăng từ $1{,}5$ lên $4{,}5$ sẽ nhân ba ngay lập tức điểm MPS lên $90{,}0$).',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi mở rộng tự chủ giá ($\\text{AU}$) cho đội ngũ bán hàng B2B, cần gắn hoa hồng theo **biên lợi nhuận đóng góp** thay vì doanh thu gộp để tránh nhân viên tự giảm giá chạm sàn làm xói mòn lợi nhuận doanh nghiệp.',
    },
  },

  // ===========================================================================
  // BÀI 20 · LÃNH ĐẠO VÀ QUYỀN LỰC
  // ===========================================================================
  {
    title: 'Lãnh đạo và quyền lực',
    en: 'Leadership, power & influence',
    question:
      'Nhóm mới phải mở ca độc lập trong bốn tuần với tối đa hai lỗi mỗi ca. Chọn cách lãnh đạo phù hợp.',
    metrics: ['Tuần tới tự chủ', 'Lỗi mỗi ca'],
    options: [
      {
        label: 'Làm mẫu, luyện tập rồi giảm giám sát',
        values: [4, 1],
        reason: 'Trưởng ca trình diễn thao tác, quan sát, cho phản hồi rồi chuyển dần quyền quyết định.',
      },
      {
        label: 'Giao toàn quyền ngay ngày đầu',
        values: [1, 7],
        reason: 'Nhóm tự xoay xở sớm nhưng thiếu chuẩn chung và chưa biết xử lý ngoại lệ.',
      },
    ],
    best: 0,
    why: 'Tự chủ chỉ bền khi năng lực và quyền quyết định đi cùng nhau. Kiểm tra lại sau khi quản lý vắng mặt.',
    intuition:
      'Giao toàn quyền ngay cho một tập thể chưa vững quy trình và chuẩn ngoại lệ làm số lỗi tăng vọt lên bảy lỗi mỗi ca dù rút ngắn được bước hướng dẫn ban đầu. Lộ trình làm mẫu, luyện tập có phản hồi rồi mới nới dần tự chủ khớp đúng quyền quyết định với năng lực thật, bảo đảm nhóm giữ chuẩn ngay cả khi quản lý vắng mặt.',
    mechanisms: [
      {
        heading: 'Hành vi Ohio State, Đường dẫn–Mục tiêu và Tình huống',
        body: 'Hiệu quả lãnh đạo nằm ở khả năng điều chỉnh cân bằng giữa định hướng nhiệm vụ và quan tâm con người theo độ sẵn sàng của đội ngũ.',
        points: [
          '**Ohio State** tách hai trục hành vi: Định hướng nhiệm vụ (Initiating Structure) và Quan tâm con người (Consideration).',
          '**Hersey–Blanchard** khớp độ sẵn sàng ($R_1 \\rightarrow R_4$) với bốn phong cách: $S_1$ **Chỉ dẫn**, $S_2$ **Huấn luyện**, $S_3$ **Hỗ trợ** và $S_4$ **Ủy quyền**.',
          '**Đường dẫn–Mục tiêu (House)** nhấn mạnh người lãnh đạo cần gỡ rào cản kỹ năng, công cụ hoặc tâm lý cản trở nhóm đạt mục tiêu.',
        ],
      },
      {
        heading: 'Lãnh đạo Giao dịch và Lãnh đạo Chuyển đổi',
        body: 'Tổ chức vận hành tốt luôn xếp tầng cảm hứng đổi mới lên trên nền kỷ luật giao dịch minh bạch.',
        points: [
          '**Lãnh đạo giao dịch** duy trì ổn định qua mục tiêu rõ, thưởng theo kết quả (Contingent Reward) và sửa lệch chuẩn.',
          '**Lãnh đạo chuyển đổi** thúc đẩy vượt chuẩn qua **4 I’s**: Làm gương, Truyền ý nghĩa, Kích thích sáng tạo và Quan tâm cá nhân.',
          'Tầm nhìn chuyển đổi không thay thế được quy trình kiểm soát lỗi và giới hạn đạo đức.',
        ],
      },
      {
        heading: 'Năm nguồn quyền lực French & Raven và Chiến thuật ảnh hưởng',
        body: 'Cách vận dụng quyền lực quyết định nhân viên chỉ tuân thủ tạm thời trước mặt hay cam kết bền vững.',
        points: [
          '**Quyền chính thức** (Vị trí, Thưởng, Chế tài): lạm dụng chế tài chỉ tạo tuân thủ đối phó khi có giám sát.',
          '**Quyền cá nhân** (Chuyên môn và Uy tín cá nhân): tạo ảnh hưởng mạnh ngay cả ngoài sơ đồ tổ chức.',
          'Phối hợp liên phòng cần lập bản đồ người ảnh hưởng và dùng **lý lẽ kết hợp tham vấn** để tạo **cam kết tự giác**.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Ma trận Khớp Phong cách Tình huống (Hersey–Blanchard)',
        math: '(R_1, R_2, R_3, R_4) \\Leftrightarrow (S_1: \\text{Chỉ dẫn}, S_2: \\text{Huấn luyện}, S_3: \\text{Hỗ trợ}, S_4: \\text{Ủy quyền})',
        vars: '$R_1$ thiếu kỹ năng và tự tin; $R_2$ đang học việc có thiện chí; $R_3$ vững kỹ năng nhưng còn e ngại; $R_4$ thuần thục và chủ động.',
        rule: 'Áp $S_4$ cho $R_1$ gây vỡ quy trình; giữ $S_1$ quá lâu cho $R_4$ gây ức chế và mất người giỏi.',
      },
      {
        name: 'Đòn bẩy Quyền lực và Cam kết Liên phòng ban',
        math: '\\text{Chuyên môn} + \\text{Uy tín cá nhân} + \\text{Tham vấn} \\Rightarrow \\text{Cam kết bền}',
        vars: 'Phân biệt nguồn quyền lực cá nhân tạo cam kết tự giác khi vắng mặt so với quyền vị trí và chế tài chỉ tạo tuân thủ tạm thời.',
        rule: 'Khi điều phối ngang cấp không có quyền bổ nhiệm, ưu tiên huy động quyền chuyên môn và thuyết phục bằng bằng chứng.',
      },
    ],
    workedExample: {
      company: 'Bệnh viện Đa khoa An Tâm',
      industry: 'Y tế & chăm sóc sức khỏe',
      setup:
        'Khoa Cấp cứu triển khai phần mềm bệnh án điện tử (EMR) mới cho 12 điều dưỡng mới dưới 6 tháng ($R_1$–$R_2$) và 6 bác sĩ nội trú kỳ cựu ($R_4$ chuyên môn nhưng ngại đổi quy trình). Áp dụng đồng loạt phong cách ủy quyền $S_4$ ở hai tuần đầu gây ra 14 lỗi thiếu cảnh báo dị ứng/tuần và tình trạng chậm ký hồ sơ.',
      steps: [
        {
          label: 'Bước 1 — Phân tầng độ sẵn sàng và chẩn đoán lệch pha',
          detail:
            'Áp $S_4$ cho điều dưỡng mới $R_1$ làm hụt hẳn hướng dẫn thao tác chuẩn, còn dọa trừ điểm thi đua đẩy nhóm bác sĩ vào thế tuân thủ đối phó.',
        },
        {
          label: 'Bước 2 — Chuyển nhóm điều dưỡng sang $S_1 \\rightarrow S_2$',
          detail:
            'Trưởng khoa chuẩn hóa bảng kiểm EMR 5 bước, làm mẫu trực tiếp tại giường bệnh và phản hồi cuối ca suốt 2 tuần trước khi chuyển dần sang $S_3$.',
        },
        {
          label: 'Bước 3 — Kích hoạt Quyền chuyên môn và Tham vấn cho bác sĩ',
          detail:
            'Mời bác sĩ có uy tín cao nhất (Expert + Referent power) đồng thiết kế phím tắt nhập liệu (Intellectual Stimulation), cắt giảm số thao tác từ 11 xuống 6 bước.',
        },
      ],
      table: {
        caption: 'Chuyển đổi phong cách lãnh đạo và kết quả sau 4 tuần tại Khoa Cấp cứu',
        headers: ['Chỉ tiêu', 'Tuần 1–2', 'Tuần 5–6', 'Thay đổi'],
        rows: [
          ['Phong cách với điều dưỡng ($R_1$–$R_2$)', '$S_4$ (Ủy quyền sớm)', '$S_1 \\rightarrow S_2$ (Mẫu + Phản hồi)', 'Khớp readiness'],
          ['Chiến thuật với bác sĩ kỳ cựu', 'Chế tài thi đua', 'Chuyên môn + Tham vấn', 'Tạo cam kết'],
          ['Thời gian bàn giao EMR (phút/ca)', '18,0', '11,0', '-38,9%'],
          ['Lỗi thiếu cảnh báo dị ứng/tuần', '14', '1', '-92,9%'],
          ['Tỷ lệ đạt chuẩn khi vắng trưởng khoa', '64%', '96%', '+32 điểm %'],
        ],
        hasTotal: false,
        alignText: true,
      },
      conclusion:
        'Khớp đúng phong cách $S_1$–$S_2$ với nhóm mới và dùng quyền chuyên môn qua tham vấn với nhóm kỳ cựu giúp giảm 92,9% lỗi và duy trì chuẩn 96% ngay cả khi vắng mặt quản lý.',
    },
    links: [
      {
        ch: 19,
        note: 'Chỉ tăng quyền tự chủ thiết kế công việc khi nhân viên đã đạt ngưỡng năng lực $R_3$–$R_4$.',
      },
      {
        ch: 21,
        note: 'Cách người lãnh đạo sử dụng quyền lực vị trí quyết định mức độ an toàn tâm lý và khả năng phản biện trong nhóm.',
      },
      {
        ch: 14,
        note: 'Phân biệt ủy quyền huấn luyện ở cấp điều hành nhóm với phân cấp thẩm quyền chính thức trong cơ cấu tổ chức.',
      },
    ],
    traps: [
      {
        title: 'Đánh đồng ủy quyền sớm ($S_4$) với tin tưởng nhân viên',
        detail:
          'Trao toàn quyền cho nhân viên $R_1$–$R_2$ khi họ chưa có chuẩn mẫu sẽ khiến họ tự ứng biến sai lệch và mất tự tin vì lỗi lặp lại.',
      },
      {
        title: 'Nhầm lẫn tuân thủ trước mặt với cam kết bền vững',
        detail:
          'Quyền lực vị trí và chế tài giúp số liệu đẹp khi có trưởng bộ phận kiểm tra trực tiếp, nhưng chất lượng thao tác tụt dốc ngay khi vắng mặt.',
      },
      {
        title: 'Lạm dụng khẩu hiệu chuyển đổi mà bỏ bê kỷ luật giao dịch',
        detail:
          'Truyền cảm hứng đổi mới nhưng thiếu bảng tiêu chuẩn rõ ràng, cơ chế thưởng minh bạch và ranh giới đạo đức khiến đội ngũ mất phương hướng thực thi.',
      },
    ],
    miniCase: {
      company: 'May mặc Sông Hồng',
      industry: 'Dệt may xuất khẩu',
      scenario:
        'Một chuyền may hàng mẫu gồm 10 công nhân mới nhận việc được hai tuần (mức $R_1$–$R_2$) liên tục gặp lỗi nhăn đường may khi chuyển sang đơn hàng áo khoác chống nước, đẩy tỷ lệ hàng phải tháo sửa lên tới 18%. Một kỹ thuật viên trưởng giàu kinh nghiệm (nhưng không có quyền bổ nhiệm hay cắt thưởng) phát hiện cách điều chỉnh chân vịt và lực căng chỉ giúp dứt điểm lỗi này. Tuy nhiên, quản đốc chuyền lại không hướng dẫn thao tác chuẩn mà chọn cách quát mắng và dọa cắt thưởng chuyên cần nếu tỷ lệ lỗi không giảm dưới 3% trong ba ngày.',
      question:
        'Theo mô hình Lãnh đạo Tình huống và French & Raven, chẩn đoán và hướng xử lý nào đúng nhất?',
      options: [
        'Quản đốc nên trao toàn quyền tự kiểm tra chéo ($S_4$) ngay lập tức để công nhân mới tự điều chỉnh máy, giảm sự phụ thuộc vào đội kỹ thuật.',
        'Quản đốc đang dùng sai cách tiếp cận ($S_1$ thiếu hướng dẫn kỹ thuật kết hợp quyền chế tài) gây tâm lý sợ hãi và giấu lỗi; cần chuyển sang $S_2$ (làm mẫu + phản hồi) và dùng quyền chuyên môn của kỹ thuật viên trưởng để chuẩn hóa máy.',
        'Quyền chế tài luôn là động lực mạnh nhất trong xưởng may vì đe dọa mất thưởng sẽ buộc công nhân tự tìm hiểu và cải thiện chất lượng ngay.',
        'Vì kỹ thuật viên trưởng không có chức danh quản lý hay quyền thưởng phạt, nhân sự này không nắm giữ nguồn quyền lực nào theo French & Raven để hỗ trợ chuyền.',
      ],
      correct: 1,
      feedback: [
        'Áp dụng phong cách ủy quyền $S_4$ cho công nhân mới $R_1$–$R_2$ khi họ chưa biết kỹ thuật chỉnh lực căng chỉ càng làm tỷ lệ hàng lỗi và phế phẩm tăng mạnh.',
        'Chuyển sang $S_2$ cung cấp hướng dẫn thao tác cụ thể kết hợp động viên, đồng thời huy động quyền chuyên môn (Expert power) của kỹ thuật viên trưởng giải quyết tận gốc nút thắt kỹ thuật.',
        'Lạm dụng quyền chế tài với người chưa có kỹ năng thường đẩy công nhân đến việc che giấu sản phẩm lỗi hoặc xin nghỉ việc hàng loạt.',
        'Kỹ thuật viên trưởng nắm giữ **quyền lực chuyên môn**, một trong hai nguồn quyền lực cá nhân có sức tạo cam kết mạnh nhất ngay cả khi không nằm trên sơ đồ quyền lực chính thức.',
      ],
      solutionSteps: [
        'Chẩn đoán độ sẵn sàng: công nhân mới ở mức $R_1$–$R_2$ thiếu kỹ năng xử lý vải chống nước nên đòi hỏi hành vi chỉ dẫn thao tác mẫu và kèm sát ($S_1$–$S_2$), không phải trừng phạt.',
        'Nhận diện nguồn quyền lực: quản đốc đang dùng Coercive power (tạo sợ hãi), trong khi kỹ thuật viên trưởng sở hữu Expert power giúp giải quyết trực tiếp nguyên nhân lỗi.',
        'Hành động phối hợp: kỹ thuật viên trưởng chuẩn hóa thông số máy và trình diễn thao tác; quản đốc chuyển sang ghi nhận tiến bộ theo từng giờ và gỡ rào cản kỹ thuật theo Lý thuyết Đường dẫn–Mục tiêu.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi tỷ lệ lỗi giảm ổn định xuống dưới 2% và công nhân mới đạt mức $R_3$–$R_4$ sau 4–6 tuần, quản đốc cần chủ động giảm tần suất giám sát chi tiết sang $S_3$ (tham vấn cải tiến) rồi $S_4$ để tránh chi phí vi mô hóa và nuôi dưỡng tự chủ đội ngũ.',
    },
  },

  // ===========================================================================
  // BÀI 21 · NHÓM VÀ PHỐI HỢP LIÊN PHÒNG
  // ===========================================================================
  {
    title: 'Nhóm và phối hợp liên phòng',
    en: 'Teams & intergroup relations',
    question:
      'Khi tung sản phẩm mới, cần quyết định trong 5 ngày và phát hiện ít nhất 4 rủi ro trước thử nghiệm.',
    metrics: ['Ngày ra quyết định', 'Rủi ro tìm thấy'],
    options: [
      {
        label: 'Để trưởng nhóm nêu đáp án trước',
        values: [2, 1],
        reason: 'Nhóm nhanh đồng thuận nhưng bỏ qua rủi ro dị ứng, tồn kho và tải quầy.',
      },
      {
        label: 'Thu đánh giá độc lập rồi họp phản biện',
        values: [4, 5],
        reason:
          'Ý kiến thiểu số xuất hiện trước khi nhóm chọn phương án. Có người chịu trách nhiệm theo dõi từng rủi ro.',
      },
    ],
    best: 1,
    why: 'Bảo vệ tính độc lập khi thu thập ý kiến rồi hợp tác khi quyết định giúp hạn chế tư duy nhóm.',
    intuition:
      'Trưởng nhóm nêu đáp án trước khiến cả nhóm neo theo phương án đầu tiên và chỉ tìm thấy một rủi ro dù chốt trong hai ngày. Thu ý kiến độc lập trước khi họp giải phóng góc nhìn thiểu số để phát hiện năm rủi ro đúng hạn. Trên thanh trượt phối hợp, số cặp liên lạc tăng theo $n(n-1)/2$, nên chia nhóm con kèm đại diện cắt mạnh độ phức tạp kết nối nhưng đòi hỏi chuẩn bàn giao do thông tin phải qua cầu nối.',
    mechanisms: [
      {
        heading: 'Phụ thuộc Thompson, Độ phức tạp kênh và Hiệu ứng Ringelmann',
        body: 'Chọn cấu trúc phối hợp dựa trên mức độ phụ thuộc lẫn nhau để tránh biến giờ làm thành chi phí họp hành.',
        points: [
          'Ba mức **phụ thuộc Thompson**: Gộp chung (làm song song theo chuẩn), Nối tiếp (cần SLA bàn giao) và Hai chiều (tương tác liên tục).',
          'Số kênh toàn phần tăng theo $n(n-1)/2$, giải thích **Định luật Brooks**: thêm người vào dự án trễ làm chậm thêm vì quá tải đồng bộ.',
          'Chặn **Hiệu ứng Ringelmann (ỷ lại nhóm)** bằng cách gán đầu ra quan sát được cho từng cá nhân.',
        ],
      },
      {
        heading: 'Chu kỳ Tuckman và Khế ước nhóm (Team Charter)',
        body: 'Nhóm mới cần quy tắc chơi rõ ràng ngay từ đầu để vượt qua xung đột vai trò sớm và duy trì phong độ.',
        points: [
          'Năm giai đoạn **Tuckman**: Hình thành, Xung đột, Chuẩn hóa, Thực hiện và Kết thúc.',
          'Thay nhân sự chủ chốt hoặc đổi phạm vi có thể kéo nhóm từ Thực hiện quay lại Xung đột.',
          'Viết **Khế ước nhóm**: quy định mục tiêu, ma trận vai trò, cách phản hồi, quy tắc biểu quyết và xử lý bất đồng.',
        ],
      },
      {
        heading: 'Ma trận An toàn Tâm lý × Trách nhiệm và Chống Tư duy Nhóm',
        body: 'Báo lỗi sớm chỉ tạo đột phá khi đi cùng chuẩn hiệu suất cao và quy trình phản biện độc lập.',
        points: [
          'Theo **Edmondson**, an toàn tâm lý cao kết hợp trách nhiệm cao tạo **vùng học hỏi**; thiếu trách nhiệm sẽ rơi vào vùng dễ dãi.',
          '**Tư duy nhóm (Janis)** bùng phát khi nhóm gắn kết cao, cách biệt phản biện ngoài và bị lãnh đạo định hướng sớm.',
          'Phá tư duy nhóm bằng thu đánh giá độc lập trước khi họp, luân phiên **phản biện chỉ định** và mời người ngoài thẩm định.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Số kênh giao tiếp toàn phần (Communication Channels)',
        math: 'C_{\\text{toàn phần}} = \\frac{n(n - 1)}{2}',
        vars: '$n$ là số thành viên kết nối trực tiếp hai chiều với nhau; $C_{\\text{toàn phần}}$ là số cặp trao đổi tiềm năng.',
        rule: 'Khi $n$ tăng gấp đôi, số kênh tăng gần gấp bốn lần; cần tách mô-đun khi chi phí họp vượt lợi ích.',
      },
      {
        name: 'Số kênh giao tiếp mô-đun nhóm con và đại diện',
        math: 'C_{\\text{mô-đun}} = \\sum_{i=1}^{k} \\frac{m_i(m_i - 1)}{2} + \\frac{k(k - 1)}{2}',
        vars: '$n$ người chia vào $k$ nhóm con có kích thước $m_i$ ($\\sum m_i = n$); mỗi nhóm cử $1$ đại diện liên lạc với $(k-1)$ đại diện khác.',
        rule: 'Tách nhóm con giảm mạnh số cặp giao tiếp nhưng tăng độ trễ truyền tin qua đại diện.',
      },
    ],
    workedExample: {
      company: 'Nền tảng Thanh toán ViệtPay',
      industry: 'Công nghệ tài chính (Fintech)',
      setup:
        'Đội dự án cổng thanh toán xuyên biên giới gồm $n = 12$ người (kỹ sư lõi, bảo mật, pháp chế, đối soát). Họp phẳng cả 12 người gây quá tải lịch họp và bỏ sót rủi ro đối soát ngoại tệ do trưởng nhóm chốt hướng sớm. Công ty đánh giá phương án chia $k = 3$ nhóm ($m_i = 4$) hoặc $k = 4$ nhóm ($m_i = 3$) kèm thu phiếu rủi ro ẩn danh.',
      steps: [
        {
          label: 'Bước 1 — Tính số kênh ở cấu trúc phẳng ($k = 1$)',
          detail:
            'Với 12 người kết nối toàn phần, số cặp trao đổi hai chiều là $C_{\\text{toàn phần}} = \\frac{12 \\times 11}{2} = 66$ kênh.',
        },
        {
          label: 'Bước 2 — Đối chiếu phương án $k = 3$ và $k = 4$ nhóm con',
          detail:
            'Với $k = 3$ nhóm (4 người/nhóm): nội bộ $3 \\times \\frac{4 \\times 3}{2} = 18$ kênh cộng $\\frac{3 \\times 2}{2} = 3$ kênh đại diện bằng $21$ kênh (giảm $68{,}2\\%$). Với $k = 4$ nhóm (3 người/nhóm): nội bộ $4 \\times 3 = 12$ kênh cộng $6$ kênh đại diện bằng $18$ kênh (giảm $72{,}7\\%$), nhưng lại chia cắt cặp kỹ thuật–bảo mật vốn phụ thuộc hai chiều.',
        },
        {
          label: 'Bước 3 — Chốt $k = 3$ kèm cơ chế an toàn tâm lý',
          detail:
            'Chọn $k = 3$ theo ba cụm phụ thuộc (Lõi kỹ thuật, Bảo mật–Pháp chế, Vận hành đối soát). Nộp phiếu rủi ro ẩn danh độc lập trước họp giúp phát hiện 6 rủi ro (thay vì 2), và Khế ước nhóm gán đích danh người theo dõi từng rủi ro.',
        },
      ],
      table: {
        caption: 'So sánh cấu trúc phối hợp cho đội dự án 12 thành viên',
        headers: ['Cấu trúc', 'Kênh nội bộ', 'Kênh đại diện', 'Tổng kênh', 'Mức giảm'],
        rows: [
          ['$k = 1$ · Phẳng 12 người', '66', '0', '66', '0,0% (Gốc)'],
          ['$k = 3$ · 3 nhóm × 4 người', '18', '3', '21', '-68,2% (Tối ưu)'],
          ['$k = 4$ · 4 nhóm × 3 người', '12', '6', '18', '-72,7% (Cắt cụm)'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Cấu trúc 3 nhóm con theo cụm phụ thuộc cắt 68,2% kênh giao tiếp từ 66 xuống 21 mà vẫn giữ liền mạch tương tác cốt lõi, đồng thời phiếu ẩn danh ngăn tư duy nhóm.',
    },
    links: [
      {
        ch: 22,
        note: 'Chọn kênh truyền thông đủ giàu cho các đầu việc phụ thuộc hai chiều giữa những đại diện nhóm con.',
      },
      {
        ch: 14,
        note: 'Thiết kế ranh giới phòng ban và nhóm tự chủ nhằm giảm chi phí phối hợp ở quy mô tổ chức lớn.',
      },
      {
        ch: 39,
        note: 'Áp dụng biểu đồ đường găng để kiểm soát độ trễ bàn giao nối tiếp giữa các nhóm con.',
      },
    ],
    traps: [
      {
        title: 'Ngộ nhận thêm người sẽ tăng tốc dự án tuyến tính (Định luật Brooks)',
        detail:
          'Nâng nhóm từ 8 lên 12 người chỉ tăng nhân lực 50% nhưng làm số kênh giao tiếp vọt từ 28 lên 66 (+135,7%), khiến tiến độ thường chậm lại vì họp hành và lệch phiên bản.',
      },
      {
        title: 'Nhầm An toàn tâm lý với sự dễ dãi không có chuẩn',
        detail:
          'Thoải mái phát biểu nhưng thiếu tiêu chuẩn đầu ra và cơ chế quy trách nhiệm rõ ràng sẽ đẩy nhóm vào vùng dễ dãi (Comfort) và ỷ lại tập thể (Ringelmann).',
      },
      {
        title: 'Chủ quan rằng nhóm Thực hiện (Performing) không bao giờ thoái lui',
        detail:
          'Mỗi đợt bổ sung thành viên mới hay đổi chiến lược đều kích hoạt lại giai đoạn Xung đột (Storming) và đòi hỏi cập nhật lại Khế ước nhóm.',
      },
    ],
    miniCase: {
      company: 'Hệ thống Bán lẻ Bách Hóa Xanh Sơn',
      industry: 'Bán lẻ đa điểm',
      scenario:
        'Chuỗi siêu thị thành lập nhóm dự án định giá động gồm 10 thành viên từ năm phòng ban. Khi họp chung toàn bộ 10 người, thời lượng họp chiếm 60% tuần làm việc và nhân viên Kho vận thường im lặng vì sợ phản bác Giám đốc Vận hành về lịch giao ban đêm. Ban dự án đề xuất chia đều 10 người thành 2 nhóm con (mỗi nhóm 5 người, cử 1 đại diện liên lạc qua lại giữa hai nhóm) kèm quy tắc thu ý kiến phản biện ẩn danh trước buổi họp chốt.',
      question:
        'Sau khi chia thành 2 nhóm con có đại diện, tổng số cặp trao đổi là bao nhiêu và tác dụng chính của phiếu phản biện ẩn danh là gì?',
      options: [
        'Giảm từ 45 xuống 20 cặp vì mỗi nhóm có 10 cặp và hai đại diện báo cáo riêng lên cấp trên nên không tính kênh nối giữa hai nhóm.',
        'Giảm từ 90 xuống 42 cặp vì mọi liên kết giao tiếp hai chiều phải nhân đôi số chiều gửi và nhận.',
        'Giữ nguyên 45 cặp để mọi người nghe trực tiếp nhau là tốt nhất, vì tách nhóm sẽ tự động sinh ra tư duy nhóm nặng hơn.',
        'Giảm từ 45 xuống 21 cặp (gồm 20 cặp nội bộ và 1 cặp giữa hai đại diện), đồng thời phiếu ẩn danh bảo vệ an toàn tâm lý để Kho vận nêu rủi ro trước khi có sự neo ý kiến của lãnh đạo.',
      ],
      correct: 3,
      feedback: [
        'Thiếu 1 cặp kết nối trực tiếp giữa hai người đại diện ($k(k-1)/2 = 1$); nếu cắt luôn kênh ngang giữa hai đại diện thì hai nhóm con sẽ đứt gãy phối hợp.',
        'Công thức cặp trao đổi không phân biệt chiều là $n(n-1)/2$, không nhân đôi lên $n(n-1)$; ở $n=10$ là 45 cặp chứ không phải 90.',
        'Giữ họp chung 10 người dưới sự áp đảo vị trí của cấp trên chính là mảnh đất màu mỡ cho tư duy nhóm và sự im lặng phòng thủ.',
        'Phép tính chuẩn xác ($2 \\times 10 + 1 = 21$ cặp, giảm 53,3%) và giải pháp tách pha thu ý kiến độc lập giải quyết đúng điểm nghẽn an toàn tâm lý.',
      ],
      solutionSteps: [
        'Tính số cặp ban đầu ở cấu trúc phẳng: $C_{\\text{toàn phần}} = \\frac{10 \\times 9}{2} = 45$ cặp trao đổi.',
        'Tính số cặp khi chia $k = 2$ nhóm đều ($m_1 = m_2 = 5$): nội bộ mỗi nhóm có $\\frac{5 \\times 4}{2} = 10$ cặp $\\Rightarrow$ 2 nhóm có 20 cặp, cộng thêm $\\frac{2 \\times 1}{2} = 1$ cặp nối giữa 2 đại diện, tổng bằng $20 + 1 = 21$ cặp (giảm $53{,}3\\%$).',
        'Kết hợp cơ chế an toàn tâm lý: phiếu ẩn danh độc lập chặn hiệu ứng neo từ Giám đốc Vận hành và giúp rủi ro ca đêm được đưa ra sớm theo mô hình Edmondson.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi chia thành hai nhóm con $k = 2$, rủi ro mới là hiệu ứng **"chúng ta – họ" (In-group / Out-group bias)** khiến mỗi nhóm con bảo vệ lợi ích cục bộ; cần dùng mục tiêu chung cấp cao (superordinate goals) và luân phiên ghép cặp kiểm tra chéo để duy trì phối hợp liên nhóm.',
    },
  },

  // ===========================================================================
  // BÀI 22 · GIAO TIẾP VÀ ĐÀM PHÁN
  // ===========================================================================
  {
    title: 'Giao tiếp và đàm phán',
    en: 'Communication, conflict & negotiation',
    question:
      'Mộc có thể mua từ nguồn khác với tổng chi 58 triệu. Nhà cung cấp hiện tại cần thu tối thiểu 51. Mục tiêu là thỏa thuận cả hai chấp nhận và không trả quá phương án dự phòng.',
    metrics: ['Giá triệu', 'Ngày giao'],
    options: [
      {
        label: 'Đề nghị 55 kèm lịch giao cố định',
        values: [55, 3],
        reason: 'Mức 55 nằm trong khoảng chấp nhận. Lịch giao cố định giúp đối tác giảm chi phí điều xe.',
      },
      {
        label: 'Đề nghị 49 và giữ mọi yêu cầu',
        values: [49, 2],
        reason: 'Mức này thấp hơn giới hạn bên bán. Báo giá hấp dẫn trên giấy chưa tạo thành giao dịch.',
      },
    ],
    best: 0,
    why: 'Với điều kiện khác tương đương, khoảng 51–58 là vùng có thể đạt thỏa thuận. Đừng nhầm mức mong muốn với lựa chọn thay thế thật.',
    intuition:
      'Giao dịch chỉ chốt được bên trong vùng thỏa thuận ZOPA nơi thặng dư của cả người mua và người bán đều không âm, khớp đúng hai đường cắt nhau trên thanh trượt đàm phán. Đưa ra mức 49 dưới sàn bên bán làm giao dịch vỡ, còn kết hợp giá 55 với lịch giao cố định giúp tạo thêm giá trị tích hợp nhờ cắt chi phí điều xe cho đối tác.',
    mechanisms: [
      {
        heading: 'Truyền thông và Độ giàu Kênh (Daft & Lengel)',
        body: 'Chọn đúng độ giàu tín hiệu của kênh giúp triệt tiêu nhiễu hiểu lầm trước khi triển khai thực thi.',
        points: [
          'Chu trình Mã hóa $\\rightarrow$ Kênh (có nhiễu) $\\rightarrow$ Giải mã $\\rightarrow$ Phản hồi đòi hỏi kiểm tra chéo.',
          'Theo **Media Richness**, dùng trao đổi trực tiếp cho vấn đề mơ hồ hoặc nhạy cảm, rồi chốt trách nhiệm và hạn bằng văn bản.',
          'Yêu cầu bên nhận diễn giải lại (teach-back) để phát hiện sớm sai lệch giải mã.',
        ],
      },
      {
        heading: 'Xung đột và Năm Chế độ Thomas–Kilmann',
        body: 'Xử lý xung đột bắt đầu từ việc tách bất đồng công việc khỏi va chạm cá nhân và truy tìm lợi ích ẩn sau lập trường.',
        points: [
          'Tách **xung đột nhiệm vụ** (có ích nếu giữ khách quan) khỏi **xung đột quy trình** và **xung đột quan hệ**.',
          'Năm chế độ **Thomas–Kilmann** (Khẳng định × Hợp tác): Cạnh tranh, Hợp tác, Thỏa hiệp, Tránh né, Nhượng bộ.',
          'Đặt câu hỏi mở tìm **lợi ích ẩn** (như áp lực dòng tiền hay chi phí chạy xe rỗng) đằng sau yêu cầu giữ giá.',
        ],
      },
      {
        heading: 'BATNA, Giới hạn chấp nhận, ZOPA và Đàm phán Tích hợp',
        body: 'Giới hạn đàm phán thực tế phải tính trên tổng chi phí phương án thay thế khả thi cộng chi phí chuyển đổi.',
        points: [
          'Xác định **BATNA** rồi cộng chi phí chuyển đổi để ra giá trần bên mua hoặc giá sàn bên bán.',
          '**ZOPA** là khoảng $[P_{\\text{min, bán}}, P_{\\text{max, mua}}]$; neo giá hợp lý chỉ phát huy trong vùng này.',
          '**Đàm phán phân phối** chia phần sẵn có; **đàm phán tích hợp** trao đổi các điều khoản bất đối xứng giá trị để mở rộng lợi ích chung.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Giá trần từ BATNA và Vùng Thỏa thuận (ZOPA)',
        math: 'P_{\\text{max, mua}} = C_{\\text{BATNA}} + C_{\\text{chuyển đổi}}, \\quad \\text{ZOPA} = [P_{\\text{min, bán}}, P_{\\text{max, mua}}]',
        vars: '$C_{\\text{BATNA}}$ là giá phương án dự phòng tốt nhất, $C_{\\text{chuyển đổi}}$ là phí kiểm định lại và rủi ro gián đoạn, $P_{\\text{min, bán}}$ là giá sàn bên bán.',
        rule: 'Thỏa thuận một biến chỉ đạt được khi $P_{\\text{min, bán}} \\le P_{\\text{max, mua}}$.',
      },
      {
        name: 'Thặng dư đàm phán hai bên (Negotiation Surplus)',
        math: 'S_{\\text{mua}} = P_{\\text{max, mua}} - P, \\quad S_{\\text{bán}} = P - P_{\\text{min, bán}}, \\quad S_{\\text{chung}} = S_{\\text{mua}} + S_{\\text{bán}}',
        vars: '$P$ là mức giá thỏa thuận; $S_{\\text{mua}}$ và $S_{\\text{bán}}$ là phần lợi ích ròng so với rút về BATNA.',
        rule: 'Trong đàm phán tích hợp, trao đổi điều khoản có chi phí và giá trị chênh lệch giữa hai bên giúp mở rộng $S_{\\text{chung}}$.',
      },
    ],
    workedExample: {
      company: 'Bao bì Công nghiệp Tân Tiến',
      industry: 'Sản xuất & cung ứng B2B',
      setup:
        'Tân Tiến mua lô 10.000 thùng carton từ Giấy An Phát. Nguồn thay thế BATNA báo 245 triệu nhưng tốn thêm 15 triệu thử khuôn mới, nên $P_{\\text{max, mua}} = 260$ triệu. Với điều kiện nợ 65 ngày và gọi xe đột xuất, giá sàn An Phát là $P_{\\text{min, bán}} = 230$ triệu. Chi phí vốn của Tân Tiến là $0{,}5\\%$/tháng, còn An Phát là $1{,}25\\%$/tháng.',
      steps: [
        {
          label: 'Bước 1 — Xác định ZOPA và hai gói phân phối (A, B)',
          detail:
            'ZOPA gốc là $[230, 260]$ triệu ($S_{\\text{chung}} = 30{,}0$ triệu). Gói A ép giá 225 triệu làm $S_{\\text{bán}} = -5{,}0$ triệu nên vỡ giao dịch; Gói B chia đôi ở 245 triệu cho mỗi bên $15{,}0$ triệu.',
        },
        {
          label: 'Bước 2 — Thiết kế gói tích hợp nhiều điều khoản (Gói C)',
          detail:
            'Chốt giá 240 triệu kèm: (1) Trả sớm trong 5 ngày (sớm hơn 2 tháng) giúp An Phát tiết kiệm $240 \\times 1{,}25\\% \\times 2 = 6{,}0$ triệu lãi vay, Tân Tiến mất $240 \\times 0{,}5\\% \\times 2 = 2{,}4$ triệu cơ hội vốn; (2) Giao 2 chuyến cố định/tháng giúp An Phát giảm $8{,}0$ triệu phí xe, Tân Tiến tốn $2{,}0$ triệu lưu kho.',
        },
        {
          label: 'Bước 3 — Kiểm tra thặng dư ròng ở Gói C',
          detail:
            'Bên mua thu $S_{\\text{mua}} = (260 - 240) - 2{,}4 - 2{,}0 = 15{,}6$ triệu; bên bán thu $S_{\\text{bán}} = (240 - 230) + 6{,}0 + 8{,}0 = 24{,}0$ triệu. Tổng thặng dư vọt lên $39{,}6$ triệu (tăng $+9{,}6$ triệu so với Gói B).',
        },
      ],
      table: {
        caption: 'So sánh ba phương án đàm phán (triệu đồng/lô)',
        headers: ['Phương án', 'Giá ($P$)', 'Điều khoản', '$S_{\\text{mua}}$', '$S_{\\text{bán}}$', '$S_{\\text{chung}}$'],
        rows: [
          ['Gói A · Ép dưới sàn', '225,0', 'Nợ 65 ngày, giao đột xuất', '0,0 (Vỡ)', '-5,0', '0,0'],
          ['Gói B · Chia đôi', '245,0', 'Nợ 65 ngày, giao đột xuất', '15,0', '15,0', '30,0'],
          ['Gói C · Tích hợp', '240,0', 'Trả 5 ngày + 2 chuyến cố định', '15,6', '24,0', '39,6'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Gói C tạo thêm 9,6 triệu đồng giá trị ròng (+32%) nhờ khai thác chênh lệch chi phí vốn và tối ưu lịch xe, giúp cả hai bên cùng hưởng lợi cao hơn hẳn Gói B.',
    },
    links: [
      {
        ch: 37,
        note: 'Đàm phán hợp đồng cung ứng nhiều điều khoản giúp hạ tổng chi phí sở hữu và ổn định tồn kho.',
      },
      {
        ch: 21,
        note: 'Tách xung đột nhiệm vụ khỏi xung đột quan hệ giúp đội ngũ liên phòng hợp tác thay vì né tránh.',
      },
      {
        ch: 44,
        note: 'Đổi kỳ hạn công nợ (DPO/DSO) lấy chiết khấu giá dựa trên chênh lệch chi phí vốn giữa hai doanh nghiệp.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch26', label: 'Ra quyết định ngắn hạn & Chi phí cơ hội' }],
    traps: [
      {
        title: 'Quên cộng chi phí chuyển đổi khi tính BATNA',
        detail:
          'Dùng báo giá thô của nhà cung cấp mới làm trần đàm phán khiến bên mua đánh giá quá thấp ZOPA thực tế và dễ đánh mất đối tác ổn định vì chênh lệch nhỏ.',
      },
      {
        title: 'Nhầm giá mong muốn thấp kỷ lục với điểm thắng đàm phán',
        detail:
          'Đưa ra mức giá thấp hơn $P_{\\text{min, bán}}$ có thể tạo cảm giác cứng rắn lúc đầu nhưng dẫn tới đổ vỡ thương thảo hoặc bên bán cắt ngầm chất lượng để bù lỗ.',
      },
      {
        title: 'Thỏa thuận miệng trên bàn họp mà thiếu xác nhận văn bản',
        detail:
          'Kênh trao đổi trực tiếp rất tốt để xử lý lợi ích ẩn, nhưng nếu không khóa bằng biên bản kèm diễn giải lại sẽ phát sinh tranh chấp lúc giao nhận.',
      },
    ],
    miniCase: {
      company: 'Logistics Cảng Biển Cửu Long',
      industry: 'Vận tải & giao nhận',
      scenario:
        'Cửu Long cần thuê ngoài đội xe kéo 200 chuyến/tháng. Nhà cung cấp dự phòng A báo giá trọn gói 1,20 tỷ đồng/tháng, nhưng chuyển sang A khiến Cửu Long tốn thêm 0,08 tỷ đồng/tháng chi phí kiểm soát GPS và rủi ro chậm cảng (BATNA thực 1,28 tỷ đồng). Nhà cung cấp hiện tại B đang giữ giá sàn 1,18 tỷ đồng/tháng với điều kiện gọi xe đột xuất từng ngày. Nếu Cửu Long chốt lịch điều xe cố định theo tuần, Cửu Long tốn thêm 0,01 tỷ đồng/tháng công lập lịch trước nhưng giúp B tiết kiệm được 0,05 tỷ đồng/tháng chi phí chạy xe rỗng.',
      question:
        'Nhận định nào sau đây mô tả đúng nhất ZOPA và phương án đàm phán tích hợp cho Cửu Long?',
      options: [
        'Theo điều kiện cũ, ZOPA là 1,18–1,28 tỷ đồng (tổng thặng dư 100 triệu); chốt lịch cố định theo tuần mở rộng tổng thặng dư lên 140 triệu (ZOPA mới 1,13–1,27 tỷ), nên mức 1,19 tỷ mang lại lợi ích ròng 80 triệu cho Cửu Long và 60 triệu cho B.',
        'Giá trần thực tế của Cửu Long là 1,20 tỷ theo báo giá gốc của A, nên mức 1,19 tỷ chỉ cho thặng dư 10 triệu và không đáng bỏ ra 10 triệu để lập lịch cố định.',
        'Đề nghị 1,16 tỷ giữ nguyên điều kiện gọi xe đột xuất là tối ưu cho Cửu Long vì tạo lợi ích ròng 120 triệu so với BATNA và buộc đối tác B phải cắt biên lợi nhuận.',
        'Lịch cố định giúp B tiết kiệm 50 triệu nên giá sàn của B tăng lên 1,23 tỷ đồng, thu hẹp ZOPA còn lại đúng 50 triệu đồng.',
      ],
      correct: 0,
      feedback: [
        'Giá trần sau chi phí lập lịch của Cửu Long là $1{,}28 - 0{,}01 = 1{,}27$ tỷ; giá sàn của B hạ xuống $1{,}18 - 0{,}05 = 1{,}13$ tỷ. Mức 1,19 tỷ tạo $S_{\\text{mua}} = 0{,}08$ tỷ và $S_{\\text{bán}} = 0{,}06$ tỷ, tổng 140 triệu.',
        'Bỏ qua 0,08 tỷ chi phí chuyển đổi khi chuyển sang A làm tính sai BATNA; ngoài ra lịch cố định tạo ròng $50 - 10 = 40$ triệu giá trị mới.',
        'Với điều kiện cũ, 1,16 tỷ nằm dưới giá sàn 1,18 tỷ của B nên B sẽ từ chối ký để rút về phương án khác.',
        'Tiết kiệm được 50 triệu chi phí chạy xe rỗng làm chi phí vận hành của bên bán giảm, từ đó hạ giá sàn tối thiểu xuống 1,13 tỷ chứ không tăng lên.',
      ],
      solutionSteps: [
        'Tính BATNA và ZOPA ban đầu: $P_{\\text{max, mua}} = 1{,}20 + 0{,}08 = 1{,}28$ tỷ; $P_{\\text{min, bán}} = 1{,}18$ tỷ $\\Rightarrow$ ZOPA cũ $[1{,}18; 1{,}28]$ tỷ ($S_{\\text{chung}} = 100$ triệu).',
        'Điều chỉnh giới hạn khi áp dụng lịch đặt xe cố định: $P_{\\text{max, mua}}^{\\text{mới}} = 1{,}28 - 0{,}01 = 1{,}27$ tỷ; $P_{\\text{min, bán}}^{\\text{mới}} = 1{,}18 - 0{,}05 = 1{,}13$ tỷ $\\Rightarrow$ ZOPA mới $[1{,}13; 1{,}27]$ tỷ ($S_{\\text{chung}} = 140$ triệu).',
        'Kiểm tra mức giá chốt 1,19 tỷ: thặng dư bên mua là $1{,}27 - 1{,}19 = 0{,}08$ tỷ (80 triệu đồng), thặng dư bên bán là $1{,}19 - 1{,}13 = 0{,}06$ tỷ (60 triệu đồng).',
      ],
      solutionTable: {
        caption: 'So sánh giới hạn và thặng dư trước và sau tích hợp lịch xe (tỷ đồng/tháng)',
        headers: ['Chỉ tiêu', 'Điều kiện gọi xe đột xuất', 'Lịch cố định + Giá 1,19 tỷ'],
        rows: [
          ['Giá trần thực tế bên mua ($P_{\\text{max, mua}}$)', '1,28', '1,27'],
          ['Giá sàn tối thiểu bên bán ($P_{\\text{min, bán}}$)', '1,18', '1,13'],
          ['Biên độ ZOPA / Tổng thặng dư ($S_{\\text{chung}}$)', '0,10 (100 triệu)', '0,14 (140 triệu)'],
        ],
        hasTotal: false,
        alignText: false,
      },
      universityExtension:
        'Mở rộng bậc đại học: Nếu nhiều điều khoản cùng biến động theo sản lượng (ví dụ phụ phí nhiên liệu hoặc chiết khấu bậc thang trên 220 chuyến), hợp đồng tích hợp thường sử dụng cơ chế chia sẻ rủi ro đối xứng (gainsharing / painsharing) thay vì giá trần cứng.',
    },
  },

  // ===========================================================================
  // BÀI 23 · HIỆU SUẤT, LƯƠNG THƯỞNG VÀ HỌC TẬP
  // ===========================================================================
  {
    title: 'Hiệu suất, lương thưởng và học tập',
    en: 'Performance appraisal & learning',
    question:
      'Mộc muốn tỷ lệ làm đúng độc lập sau 30 ngày ít nhất 85% và chi phí đào tạo tối đa 20 triệu.',
    metrics: ['Đạt chuẩn %', 'Chi triệu'],
    options: [
      {
        label: 'Chiếu video một lần',
        values: [63, 6],
        reason: 'Tất cả xem hết nhưng ít người xử lý được ngoại lệ khi khách đổi món.',
      },
      {
        label: 'Huấn luyện phân tán và làm lại sau phản hồi',
        values: [89, 18],
        reason: 'Kiểm tra trên đơn thật sau 30 ngày cho thấy kỹ năng được chuyển sang công việc.',
      },
    ],
    best: 1,
    why: 'Đánh giá ở nơi áp dụng kỹ năng. Hoàn thành khóa học và thay đổi hành vi là hai kết quả khác nhau.',
    intuition:
      'Xem video một lần chỉ tạo cảm giác hiểu thụ động nên tỷ lệ làm đúng sau 30 ngày chỉ đạt 63%. Thực hành phân tán kèm phản hồi tại chỗ cần chi phí cao hơn (18 so với 6 triệu) nhưng chuyển hóa thành hành vi độc lập (89%). Nguyên tắc tương tự chi phối đánh giá hiệu suất: phải đo ở nơi áp dụng thực tế, hiệu chuẩn sai lệch người chấm và thiết kế đãi ngộ chống trò chơi hóa chỉ số.',
    mechanisms: [
      {
        heading: 'Vòng quản trị hiệu suất, BARS và Hiệu chuẩn',
        body: 'Đánh giá hiệu suất gắn mục tiêu đầu ra với hành vi kiểm soát được và hiệu chuẩn chéo để ngăn thiên lệch cá nhân.',
        points: [
          'Chu trình bốn bước: thống nhất **thang neo hành vi (BARS)** $\\rightarrow$ phản hồi ngắn theo sự kiện $\\rightarrow$ rà soát tiến bộ $\\rightarrow$ hiệu chuẩn và quyết định đãi ngộ.',
          'Kết hợp KPI đầu ra với hành vi trong tầm kiểm soát để không trừng phạt nhân viên vì biến động thị trường.',
          'Họp **hiệu chuẩn (Calibration)** giữa các quản lý để chặn thiên lệch gần đây, chấm dồn mức giữa và chấm quá dễ hoặc quá gắt.',
        ],
      },
      {
        heading: 'Tổng đãi ngộ và Biến dạng cơ chế khuyến khích',
        body: 'Cấu trúc lương thưởng dẫn dắt hành vi mạnh hơn khẩu hiệu; kẽ hở đo lường luôn tạo động cơ tối ưu hóa lệch chuẩn.',
        points: [
          '**Tổng đãi ngộ** kết hợp lương cơ bản (giá trị vị trí), phần biến đổi (kết quả), phúc lợi và cơ hội phát triển.',
          '**Thưởng sản lượng cá nhân** dễ kích thích chạy số bất chấp chất lượng; **thưởng nhóm chia đều** dễ sinh tâm lý ỷ lại.',
          'Gắn **ngưỡng gác chất lượng** hoặc kết hợp thưởng cá nhân với chỉ tiêu phối hợp liên nhóm.',
        ],
      },
      {
        heading: 'Đánh giá 4 cấp độ Kirkpatrick và Phillips Training ROI',
        body: 'Phải tách mức hài lòng sau khóa học khỏi tác động tài chính ròng được chứng minh qua nhóm đối chứng.',
        points: [
          'Bốn cấp **Kirkpatrick**: Cấp 1 Phản ứng (hài lòng), Cấp 2 Học tập (bài kiểm tra), Cấp 3 Hành vi (áp dụng thật) và Cấp 4 Kết quả kinh doanh.',
          '**Phillips Cấp 5 (Training ROI)** tách phần lợi ích thuần nhờ **nhóm đối chứng** rồi so với chi phí đào tạo toàn phần.',
          'Dùng **luyện tập phân tán** và phản hồi tại chỗ để kéo chuyển giao kiến thức sang Cấp 3–4.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tỷ suất Lợi nhuận Đào tạo (Phillips Training ROI)',
        math: '\\text{ROI} = \\frac{B_{\\text{ròng}} - C_{\\text{đào tạo}}}{C_{\\text{đào tạo}}} \\times 100\\%, \\quad \\text{BCR} = \\frac{B_{\\text{ròng}}}{C_{\\text{đào tạo}}}',
        vars: '$B_{\\text{ròng}}$ là lợi ích tài chính ròng đã tách nhiễu (qua đối chứng); $C_{\\text{đào tạo}}$ là chi phí trực tiếp cộng chi phí cơ hội giờ công ngừng việc.',
        rule: 'Chỉ tính $B_{\\text{ròng}}$ từ dữ liệu Cấp 3–4 đã tách tác động nền; không dùng điểm hài lòng Cấp 1 để suy ra ROI.',
      },
      {
        name: 'Chuẩn hóa Z trong Hiệu chuẩn Người chấm',
        math: 'Z_{ij} = \\frac{X_{ij} - \\bar{X}_j}{s_j}',
        vars: '$X_{ij}$ là điểm thô của nhân viên $i$ do quản lý $j$ chấm, $\\bar{X}_j$ là điểm trung bình và $s_j$ là độ lệch chuẩn của người chấm $j$.',
        rule: 'Hiệu chuẩn điểm giúp phát hiện và điều chỉnh thiên lệch chấm quá dễ hay quá khắt khe giữa các phòng ban.',
      },
    ],
    workedExample: {
      company: 'Cơ khí Chính xác Bạch Đằng',
      industry: 'Cơ khí & gia công CNC',
      setup:
        'Nhà máy huấn luyện phân tán cho 20 thợ CNC trong 12 giờ/người để giảm phế phẩm. Phí giảng viên 30 triệu, phôi thực hành 18 triệu và chi phí cơ hội ngừng máy 150 nghìn đồng/giờ. Sau 6 tháng (30.000 chi tiết), nhóm học giảm phế phẩm 2,5 điểm phần trăm, còn phân xưởng đối chứng giảm 0,5 điểm phần trăm nhờ bảo trì chung. Mỗi chi tiết phế phẩm mất 210 nghìn đồng.',
      steps: [
        {
          label: 'Bước 1 — Tổng hợp chi phí đào tạo toàn phần ($C_{\\text{đào tạo}}$)',
          detail:
            'Chi phí cơ hội ngừng máy là $20 \\times 12 \\times 0{,}15 = 36{,}0$ triệu đồng. Tổng chi phí $C_{\\text{đào tạo}} = 30 + 18 + 36 = 84{,}0$ triệu đồng.',
        },
        {
          label: 'Bước 2 — Tách hiệu ứng thuần qua nhóm đối chứng',
          detail:
            'Trừ mức giảm nền $0{,}5\\%$ của phân xưởng đối chứng, hiệu ứng thuần từ đào tạo đạt $2{,}5\\% - 0{,}5\\% = 2{,}0$ điểm phần trăm, tránh được $30.000 \\times 2{,}0\\% = 600$ chi tiết phế phẩm.',
        },
        {
          label: 'Bước 3 — Tính lợi ích ròng, BCR và ROI',
          detail:
            'Lợi ích quy đổi $B_{\\text{ròng}} = 600 \\times 0{,}21 = 126{,}0$ triệu đồng. Lãi ròng $126{,}0 - 84{,}0 = 42{,}0$ triệu đồng, đạt $\\text{BCR} = 1{,}50$ và $\\text{ROI} = \\frac{126{,}0 - 84{,}0}{84{,}0} \\times 100\\% = 50{,}0\\%$.',
        },
      ],
      table: {
        caption: 'Đánh giá 5 cấp độ Kirkpatrick–Phillips khóa CNC',
        headers: ['Cấp độ', 'Thước đo', 'Kết quả'],
        rows: [
          ['Cấp 1 · Phản ứng', 'Khảo sát cuối khóa', '94% đánh giá tốt'],
          ['Cấp 2 · Học tập', 'Kiểm tra dung sai', '88/100 điểm'],
          ['Cấp 3 · Hành vi', 'Quan sát gá dao sau 60 ngày', '90% đạt chuẩn mới'],
          ['Cấp 4 · Kết quả thuần', 'Giảm phế phẩm sau trừ đối chứng', '-2,0 điểm % (600 chi tiết)'],
          ['Cấp 5 · Training ROI', 'Lợi ích 126 triệu / Chi phí 84 triệu', 'BCR = 1,50 · ROI = 50,0%'],
        ],
        hasTotal: true,
        alignText: true,
      },
      conclusion:
        'Khóa học đạt ROI thực 50,0% khi tính đủ chi phí cơ hội ngừng máy và tách nhiễu từ phân xưởng đối chứng, ngăn ảo giác thành tích từ sự hài lòng.',
    },
    links: [
      {
        ch: 15,
        note: 'Cân bằng KPI sản lượng với ngưỡng chất lượng và an toàn trong thẻ điểm để chống biến dạng thưởng.',
      },
      {
        ch: 19,
        note: 'Hiệu chuẩn công bằng và phản hồi đúng lúc giúp củng cố niềm tin $I$ trong mô hình kỳ vọng Vroom.',
      },
      {
        ch: 38,
        note: 'Quy đổi hiệu quả đào tạo qua giảm chi phí chất lượng kém (COPQ) và tỷ lệ sai lỗi quy trình.',
      },
    ],
    libraryLinks: [
      { href: '/accounting/#ch25', label: 'Kế toán trách nhiệm và phân quyền' },
      { href: '/accounting/#ch28', label: 'Thẻ điểm cân bằng và hiệu quả' },
    ],
    traps: [
      {
        title: 'Bỏ sót chi phí cơ hội giờ công ngừng việc trong chi phí đào tạo',
        detail:
          'Chỉ cộng hóa đơn thuê giảng viên và tài liệu làm mẫu số $C_{\\text{đào tạo}}$ bị thu nhỏ giả tạo, đẩy ROI lên cao quá mức thực tế.',
      },
      {
        title: 'Gán toàn bộ cải thiện kinh doanh cho khóa học mà không tách nhiễu',
        detail:
          'Không dùng nhóm đối chứng hoặc không loại bỏ yếu tố mùa vụ, bảo trì máy hay chiến dịch bán hàng đồng thời sẽ biến may mắn thành ROI ảo.',
      },
      {
        title: 'Chấm thưởng chỉ dựa trên sản lượng thô và thiên lệch gần đây',
        detail:
          'Trả hoa hồng đơn thuần theo số lượng khiến nhân viên chạy số bất chấp chất lượng, còn người chấm dễ bỏ quên thành tích nửa đầu năm.',
      },
    ],
    miniCase: {
      company: 'Giải pháp Doanh nghiệp Sao Mai',
      industry: 'Phần mềm & bán hàng B2B',
      scenario:
        'Sao Mai chi 60 triệu đồng thuê chuyên gia đào tạo kỹ năng đàm phán B2B cho 10 nhân viên kinh doanh. Trong 3 ngày học thực hành phân tán, nhóm này tạm ngừng tiếp khách, gây chi phí cơ hội thời gian là 40 triệu đồng. Khảo sát cuối khóa ghi nhận điểm hài lòng đạt 96%. Sau một quý, lợi nhuận gộp của nhóm học tăng thêm 180 triệu đồng so với quý trước, nhưng một nhóm đối chứng không tham gia khóa học cũng có lợi nhuận gộp tăng thêm 30 triệu đồng nhờ chiến dịch quảng cáo chung toàn công ty.',
      question:
        'Theo chuẩn đánh giá Kirkpatrick–Phillips, Training ROI thực chất của khóa học bằng bao nhiêu và cần bổ sung kiểm soát gì cho cơ chế thưởng bán hàng?',
      options: [
        'ROI đạt 200%, vì chi phí trực tiếp chỉ là 60 triệu đồng còn lợi nhuận gộp tăng thêm ghi nhận đủ 180 triệu đồng.',
        'ROI đạt 80%, vì nhóm đối chứng chỉ để tham khảo còn toàn bộ 180 triệu đồng phát sinh trên nhóm học thuộc về khóa học.',
        'ROI đạt 50% (tính trên tổng chi phí 100 triệu đồng và lợi ích thuần đã tách đối chứng 150 triệu đồng), đồng thời cần gắn ngưỡng kiểm soát tỷ lệ hủy hợp đồng sau 3 tháng.',
        'Điểm hài lòng cuối khóa đạt 96% đã đủ kết luận khóa học thành công ở cấp độ kết quả kinh doanh mà không cần đối chứng.',
      ],
      correct: 2,
      feedback: [
        'Phép tính này phạm cả hai lỗi: bỏ quên 40 triệu đồng chi phí cơ hội giờ công và không trừ 30 triệu đồng hiệu ứng chiến dịch marketing chung ở nhóm đối chứng.',
        'Nếu không trừ mức tăng nền 30 triệu đồng ở nhóm đối chứng, bạn đang tính trùng tác động của ngân sách quảng cáo vào hiệu quả đào tạo.',
        'Tổng chi phí toàn phần là $60 + 40 = 100$ triệu; lợi ích tách nhiễu là $180 - 30 = 150$ triệu $\\Rightarrow \\text{ROI} = (150 - 100)/100 = 50\\%$, và ngưỡng hủy hợp đồng ngăn bán ép lấy thưởng.',
        'Điểm hài lòng 96% chỉ phản ánh Cấp độ 1 (Reaction) theo Kirkpatrick, hoàn toàn không đo hành vi áp dụng hay lợi nhuận ròng.',
      ],
      solutionSteps: [
        'Tính tổng chi phí đào tạo toàn phần: $C_{\\text{đào tạo}} = 60 + 40 = 100$ triệu đồng.',
        'Tách lợi ích thuần do đào tạo: $B_{\\text{ròng}} = 180 - 30 = 150$ triệu đồng (loại bỏ tác động chiến dịch marketing chung).',
        'Tính Phillips Training ROI: $\\text{ROI} = \\frac{150 - 100}{100} \\times 100\\% = 50\\%$, kết hợp kiểm tra tỷ lệ giữ chân khách hàng sau 90 ngày để phòng biến dạng hoa hồng.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Ở cấp độ nghiên cứu ứng dụng, khi kết quả bán hàng chịu nhiều biến số như quy mô địa bàn hay thâm niên nhân viên, nhà phân tích áp dụng mô hình **Diff-in-Diff (Difference-in-Differences)** để ước lượng tác động thuần chính xác hơn.',
    },
  },

  // ===========================================================================
  // BÀI 24 · QUAN HỆ LAO ĐỘNG VÀ SỨC KHỎE NGHỀ NGHIỆP
  // ===========================================================================
  {
    title: 'Quan hệ lao động và sức khỏe nghề nghiệp',
    en: 'Labor relations, wellbeing & careers',
    question:
      'Mộc thiếu nhân sự giờ trưa. Cần 95% ca đủ người và giữ giờ làm thêm bình quân không quá 5 giờ mỗi tuần theo mục tiêu nội bộ.',
    metrics: ['Ca đủ người %', 'Giờ làm thêm'],
    options: [
      {
        label: 'Dùng làm thêm liên tục',
        values: [99, 9],
        reason: 'Độ phủ cao nhưng kiệt sức, lịch khó dự đoán và lỗi cuối ca tăng.',
      },
      {
        label: 'Đào tạo chéo và công bố lịch sớm',
        values: [96, 4],
        reason: 'Nhóm có thời gian đổi ca, người thay đủ kỹ năng và nhu cầu làm thêm giảm.',
      },
    ],
    best: 1,
    why: 'Cần đánh giá bền vững qua nhiều chu kỳ, tuân thủ giờ làm, nghỉ và trả công theo luật áp dụng. Mục tiêu bài tập không phải giới hạn pháp luật.',
    intuition:
      'Dùng làm thêm liên tục đẩy độ phủ tức thời lên 99% nhưng tích tụ kiệt sức, lỗi cuối ca và kích hoạt làn sóng nghỉ việc ở chu kỳ sau. Đào tạo chéo và công bố lịch sớm bổ sung nguồn lực phục hồi, giữ độ phủ 96% với làm thêm 4 giờ/tuần—qua đó tránh được tổn thất thay thế nhân sự khổng lồ vốn ẩn ngoài hóa đơn tuyển dụng.',
    mechanisms: [
      {
        heading: 'Quan hệ lao động, Pháp lý và Quy trình khiếu nại',
        body: 'Quan hệ việc làm ổn định đòi hỏi tuân thủ chuẩn luật định cùng cơ chế giải quyết khiếu nại an toàn.',
        points: [
          'Phân biệt bốn tầng: **quyền theo luật** (giờ làm, nghỉ, trả công làm thêm, an toàn), **hợp đồng cá nhân**, **thỏa ước tập thể** và **kỳ vọng ngầm**.',
          'Thương lượng với đại diện người lao động về lịch ổn định và an toàn giúp giữ chân bền hơn tăng thưởng tạm thời.',
          'Quy trình khiếu nại (Due Process) cần đầu mối độc lập, thời hạn phản hồi, bảo mật và **chống trả đũa**.',
        ],
      },
      {
        heading: 'Mô hình JD-R và Tháp kiểm soát rủi ro nghề nghiệp',
        body: 'Kiệt sức (Burnout) xảy ra khi đòi hỏi công việc vượt quá nguồn lực hỗ trợ và thời gian phục hồi.',
        points: [
          'Theo **JD-R**, tải cao, làm thêm triền miên và vai trò mơ hồ làm kiệt sức; tự chủ lịch ca và hỗ trợ đồng đội giúp đệm áp lực.',
          'Ưu tiên **loại bỏ mối nguy tại nguồn** và thiết kế lại quy trình thay vì chỉ phát đồ bảo hộ.',
          'Theo dõi chỉ báo sớm như sự cố suýt xảy ra, nghỉ ốm ngắn ngày và lỗi cuối ca.',
        ],
      },
      {
        heading: 'Tỷ lệ nghỉ việc và Tổng chi phí thay thế nhân sự',
        body: 'Phần lớn thiệt hại khi mất người nằm ở tăng ca bù chỗ trống và hụt năng suất giai đoạn đầu.',
        points: [
          'Tính **tỷ lệ nghỉ việc** trên nhân sự bình quân, phân rã theo tự nguyện, thâm niên, ca kíp và quản lý trực tiếp.',
          'Đo đủ năm khoản: chia tay, trống vị trí/tăng ca, tuyển mới, đào tạo và hụt năng suất làm quen.',
          'Xây song song lộ trình chuyên gia và quản lý, kế hoạch kế nhiệm và cố vấn.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tỷ lệ nghỉ việc theo kỳ (Turnover Rate)',
        math: '\\text{Tỷ lệ nghỉ việc} = \\frac{N_{\\text{rời đi}}}{\\bar{N}} \\times 100\\%, \\quad \\bar{N} = \\frac{N_{\\text{đầu}} + N_{\\text{cuối}}}{2}',
        vars: '$N_{\\text{rời đi}}$ là số người rời đi trong kỳ, $N_{\\text{đầu}}$ và $N_{\\text{cuối}}$ là quân số đầu kỳ và cuối kỳ, $\\bar{N}$ là nhân sự bình quân.',
        rule: 'Luôn tách thêm theo thâm niên và ca làm việc; tỷ lệ chung thấp có thể che giấu điểm nóng rò rỉ nhân lực.',
      },
      {
        name: 'Tổng Chi phí Thay thế Một Nhân sự Nghỉ việc',
        math: 'C_{\\text{nghỉ việc}} = C_{\\text{chia tay}} + C_{\\text{trống vị trí}} + C_{\\text{tuyển mới}} + C_{\\text{đào tạo}} + C_{\\text{hụt năng suất}}',
        vars: 'Gồm phí bàn giao, tăng ca bù chỗ trống, tuyển dụng mới, đào tạo hội nhập và đóng góp mất đi lúc người mới làm quen.',
        rule: 'Khoản trống vị trí và hụt năng suất thường chiếm 50%–70% tổng thiệt hại dù ít hiện trên sổ tuyển dụng.',
      },
    ],
    workedExample: {
      company: 'Dược phẩm & Chuỗi lạnh Bảo An',
      industry: 'Phân phối dược phẩm & logistics lạnh',
      setup:
        'Kho lạnh mở năm 58 người, chốt năm 62 người, có 9 kỹ thuật viên kỳ cựu nghỉ việc vì tăng ca 10–12 giờ/tuần và sàn trơn. Mỗi người lương 16 triệu, đóng góp chuẩn 36 triệu/tháng. Công ty định giá một ca nghỉ việc để so với gói đầu tư 150 triệu/năm (đào tạo chéo 15 người, báo lịch trước 14 ngày, sửa sàn chống trượt).',
      steps: [
        {
          label: 'Bước 1 — Tính tỷ lệ nghỉ việc bình quân',
          detail:
            'Quân số bình quân $\\bar{N} = (58 + 62) / 2 = 60$ người $\\Rightarrow$ Tỷ lệ nghỉ việc $= 9 / 60 \\times 100\\% = 15{,}0\\%$.',
        },
        {
          label: 'Bước 2 — Lượng hóa năm cấu phần cho một ca nghỉ',
          detail:
            'Gồm: chia tay $3{,}0$ triệu; 160 giờ tăng ca bù chỗ trống $\\times 0{,}125 = 20{,}0$ triệu; tuyển mới $9{,}0$ triệu; đào tạo chứng chỉ $12{,}0$ triệu; người mới 3 tháng đầu chỉ đạt 40%, 70%, 90% chuẩn (hụt $60\\% + 30\\% + 10\\% = 100\\%$ của 1 tháng), mất $36{,}0$ triệu. Tổng $C_{\\text{nghỉ việc}} = 80{,}0$ triệu đồng/người (5,0 tháng lương).',
        },
        {
          label: 'Bước 3 — Đối chiếu thiệt hại và hiệu quả JD-R',
          detail:
            '9 ca nghỉ mất $9 \\times 80{,}0 = 720{,}0$ triệu (chi phí ẩn chiếm $56{,}0/80{,}0 = 70{,}0\\%$). Đầu tư 150 triệu kéo số ca nghỉ về 4 người/năm (tiết kiệm $5 \\times 80{,}0 = 400{,}0$ triệu), lãi ròng $250{,}0$ triệu/năm và tăng ca còn 3,5 giờ/tuần.',
        },
      ],
      table: {
        caption: 'Chi phí thay thế một kỹ thuật viên chuỗi lạnh',
        headers: ['Cấu phần', 'Cơ sở tính', 'Triệu đồng', 'Tỷ trọng'],
        rows: [
          ['1. Chia tay & bàn giao', 'Hành chính, phỏng vấn rời đi', '3,0', '3,75%'],
          ['2. Trống vị trí & tăng ca', '160 giờ × 125 nghìn/giờ', '20,0', '25,00%'],
          ['3. Tuyển mới', 'Đăng tin, sàng lọc, khám', '9,0', '11,25%'],
          ['4. Đào tạo GDP', 'Giảng viên, vật tư, kèm cặp', '12,0', '15,00%'],
          ['5. Hụt năng suất 3 tháng', 'Hụt 60% + 30% + 10%', '36,0', '45,00%'],
          ['Tổng 1 ca nghỉ việc', 'Gấp 5,0 tháng lương', '80,0', '100,00%'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Chi phí ẩn từ tăng ca và hụt năng suất chiếm 70% tổn thất (56/80 triệu); xử lý tận gốc theo JD-R tiết kiệm ròng 250 triệu/năm.',
    },
    links: [
      {
        ch: 17,
        note: 'Mỗi ca nghỉ việc lập tức đẩy chỉ tiêu cần tuyển bù và chi phí phễu tuyển dụng ở chu kỳ kế tiếp.',
      },
      {
        ch: 19,
        note: 'Lịch làm việc ổn định và quyền đổi ca chủ động đóng vai trò nguồn lực công việc giúp ngăn kiệt sức.',
      },
      {
        ch: 23,
        note: 'Xây dựng lộ trình chuyên gia và đào tạo chéo nâng khả năng giữ chân nhóm nhân sự kỹ thuật chủ chốt.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch29', label: 'Kế toán và báo cáo bền vững' }],
    traps: [
      {
        title: 'Chỉ xem tỷ lệ nghỉ việc bình quân toàn công ty',
        detail:
          'Mức 15% bình quân cả năm có thể đang che lấp thực trạng 40% nhân sự ca đêm hoặc nhóm dưới 90 ngày nghỉ việc liên tục do lịch dồn ép.',
      },
      {
        title: 'Coi phí đăng tin tuyển dụng là toàn bộ chi phí nghỉ việc',
        detail:
          'Bỏ qua chi phí tăng ca bù chỗ trống và 3 tháng hụt năng suất người mới khiến ban giám đốc đầu tư quá thấp cho giữ chân và phòng ngừa tai nạn.',
      },
      {
        title: 'Thay thế loại bỏ mối nguy tại nguồn bằng phụ cấp độc hại',
        detail:
          'Trả thêm tiền làm thêm hay phát khẩu trang bảo hộ không khắc phục được lỗi quy trình và kiệt sức mãn tính; phải tái thiết kế tải việc và loại bỏ nguy cơ ngay từ gốc.',
      },
    ],
    miniCase: {
      company: 'Kỹ thuật Phần mềm Lạc Hồng',
      industry: 'Công nghệ phần mềm',
      scenario:
        'Lạc Hồng mở đầu năm với 92 kỹ sư và chốt cuối năm với 108 kỹ sư. Trong năm có tổng cộng 15 kỹ sư rời đi, trong đó 12 kỹ sư tự nguyện nghỉ vì phải trực xử lý sự cố ban đêm quá dày và thiếu công cụ lọc cảnh báo giả. Phòng tài chính chỉ hạch toán phí tuyển dụng và hành chính là 20 triệu đồng/người, nhưng kiểm toán vận hành cho thấy mỗi ca nghỉ việc phát sinh thêm 25 triệu đồng chi phí tăng ca gánh trực thay và 55 triệu đồng hụt năng suất hội nhập trong ba tháng đầu (tổng 100 triệu đồng/người).',
      question:
        'Tỷ lệ nghỉ việc tổng thể cả năm, tổng chi phí thay thế thật cho 12 ca tự nguyện nghỉ và giải pháp gốc rễ theo mô hình JD-R là gì?',
      options: [
        'Tỷ lệ nghỉ việc là 13,9% (15/108), tổng thiệt hại 12 ca tự nguyện là 240 triệu đồng; giải pháp tốt nhất là giữ nguyên lịch trực và mở rộng nguồn tuyển.',
        'Tỷ lệ nghỉ việc tổng thể là 15,0%, tổng thiệt hại 12 ca tự nguyện là 1,2 tỷ đồng; cần giảm đòi hỏi trực đêm bằng lịch xoay vòng và lọc cảnh báo giả thay vì chỉ tăng phụ cấp.',
        'Tỷ lệ nghỉ việc tổng thể là 15,0%, tổng thiệt hại 12 ca tự nguyện là 240 triệu đồng vì chi phí tăng ca và hụt năng suất không nằm trên hóa đơn tuyển dụng.',
        'Tỷ lệ nghỉ tự nguyện 12,0% là mức bình thường; chỉ cần trả phụ cấp trực đêm cao hơn để bù mệt mỏi và giữ chi phí tuyển dụng ở 20 triệu đồng/người.',
      ],
      correct: 1,
      feedback: [
        'Mẫu số chuẩn phải dùng nhân sự bình quân hai đầu kỳ là $(92+108)/2 = 100$ người chứ không lấy số cuối kỳ 108; đồng thời 240 triệu đã bỏ quên 80 triệu chi phí ẩn mỗi người.',
        'Với $\\bar{N} = 100$, tỷ lệ nghỉ việc tổng thể là $15/100 = 15{,}0\\%$ (tự nguyện 12,0%); thiệt hại thật là $12 \\times 100 = 1{,}2$ tỷ đồng, đòi hỏi cắt đòi hỏi trực đêm tại nguồn.',
        'Dù không xuất hiện trên hóa đơn tuyển dụng, tăng ca bù chỗ (25 triệu) và hụt năng suất hội nhập (55 triệu) vẫn là tổn thất dòng tiền và sản lượng thực tế.',
        'Trong mô hình JD-R, tăng phụ cấp không triệt tiêu được tình trạng kiệt sức do thiếu ngủ kéo dài; nguồn lực phục hồi và cắt cảnh báo giả mới là lời giải bền vững.',
      ],
      solutionSteps: [
        'Tính quân số bình quân và tỷ lệ nghỉ việc tổng thể: $\\bar{N} = (92 + 108) / 2 = 100$ người $\\Rightarrow$ Tỷ lệ nghỉ việc $= 15 / 100 = 15{,}0\\%$ (trong đó tự nguyện $12 / 100 = 12{,}0\\%$).',
        'Tính tổng chi phí thay thế thật cho 12 ca nghỉ việc tự nguyện: $12 \\times (20 + 25 + 55) = 12 \\times 100 = 1.200$ triệu đồng ($1{,}2$ tỷ đồng).',
        'Áp dụng mô hình JD-R và tháp kiểm soát rủi ro: tự động hóa lọc cảnh báo giả (loại bỏ tải vô ích tại nguồn), chia lịch trực xoay vòng và bố trí ngày nghỉ bù phục hồi sau ca trực sự cố.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi phân tích giữ chân nhóm kỹ sư cao cấp, cần tính **chi phí nghỉ việc điều chỉnh theo năng suất biên (Value-Adjusted Turnover Cost)** — vì sự ra đi của một kiến trúc sư hệ thống làm chậm năng suất của cả đội 6–8 người xung quanh chứ không chỉ riêng một vị trí trống.',
    },
  },
]
