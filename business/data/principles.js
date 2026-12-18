export default [
  {
    title: 'Công việc của nhà quản trị',
    en: 'Management & the POLC framework',
    question:
      'Mộc có 3 nhân viên mỗi ca. Hai người thường cùng xử lý một đơn trong khi khách khác bị bỏ quên. Cần phục vụ ít nhất 90 đơn mỗi giờ với tối đa 3 đơn sai.',
    metrics: ['Đơn mỗi giờ', 'Đơn sai'],
    options: [
      {
        label: 'Đặt thưởng theo số ly mỗi người pha',
        values: [104, 9],
        reason:
          'Quầy pha chạy nhanh nhưng nhiều người cùng chọn đơn dễ. Không ai chịu trách nhiệm kiểm tra trước khi giao.',
      },
      {
        label: 'Chia vai nhận đơn, pha và giao',
        values: [94, 2],
        reason:
          'Mỗi đơn có một mã và một người kiểm tra. Nhóm đổi vai sau giờ cao điểm để giữ kỹ năng.',
      },
    ],
    best: 1,
    why: 'Đạt cả sản lượng và độ chính xác. Số ly một cá nhân pha chưa phản ánh trải nghiệm hoàn chỉnh của khách.',
    intuition:
      'Thưởng theo sản lượng thô kích thích tốc độ cá nhân nhưng làm đứt khâu kiểm tra bàn giao. Khi phân vai rành mạch kèm chốt kiểm soát, vòng lặp POLC khép kín ngay trong ca để đạt cả mục tiêu sản lượng lẫn ngưỡng chất lượng.',
    mechanisms: [
      {
        heading: 'Vòng lặp khép kín POLC trong vận hành thực tế',
        body: 'Hoạch định (**Planning**), Tổ chức (**Organizing**), Lãnh đạo (**Leading**) và Kiểm soát (**Controlling**) tạo thành **vòng phản hồi khép kín** liên tục thay vì kế hoạch tĩnh đầu năm. Khi cầu hoặc sai sót lệch chuẩn, kiểm soát phải phản hồi ngay về hoạch định và phân công ca.',
        points: [
          '**Hoạch định & Tổ chức:** Khóa mục tiêu kép (sản lượng tối thiểu và trần lỗi), đồng thời tách người thực hiện với người kiểm tra độc lập.',
          '**Điểm gãy:** Vòng POLC đứt gãy khi kiểm soát chỉ tổng kết cuối tháng hoặc trả thưởng theo số lượng thô không trừ phế phẩm.',
        ],
      },
      {
        heading: 'Hiệu lực (Effectiveness) và Hiệu suất hiệu chỉnh chất lượng',
        body: '**Hiệu lực** đo mức đạt mục tiêu cam kết (đúng việc), còn **Hiệu suất** đo đầu ra hữu ích trên mỗi đơn vị nguồn lực (đúng cách). Năng suất gộp dễ gây ngộ nhận nếu bỏ qua tỷ lệ làm lại và hàng tồn không bán được.',
        points: [
          '**Năng suất hữu ích:** Chỉ ghi nhận sản phẩm đạt chuẩn giao khách và tiêu thụ thực tế, trừ toàn bộ đơn sai hoặc ế.',
          '**Chi phí ẩn của sai sót:** Mỗi đơn lỗi vừa mất giờ công ban đầu vừa ngốn thêm giờ sửa chữa và tiền phạt hợp đồng.',
        ],
      },
      {
        heading: 'Kỹ năng theo cấp bậc (Katz) và 10 vai trò của Mintzberg',
        body: '**Robert Katz** chia ba kỹ năng quản trị: tuyến đầu cần **kỹ thuật**, cấp trung dựa vào **con người**, cấp cao dùng **tư duy hệ thống**. **Henry Mintzberg** gom 10 vai trò thành ba cụm: liên kết cá nhân, thông tin và ra quyết định.',
        points: [
          '**Phân mảnh thời gian:** Bị ngắt quãng liên tục đẩy quản lý vào vai trò **Xử lý biến cố (Disturbance Handler)** cả ngày.',
          '**Hệ quả chiến lược:** Thiếu chuẩn bàn giao làm cạn thời gian cho vai trò **Khởi xướng** và **Phân bổ nguồn lực** dài hạn.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tỷ lệ hiệu lực đạt chuẩn (Effectiveness Rate)',
        math: 'E_{\\text{hiệu lực}} = \\frac{Q_{\\text{đạt chuẩn}}}{Q_{\\text{mục tiêu}}} \\times 100\\%',
        vars: '$Q_{\\text{đạt chuẩn}}$ là sản lượng thỏa mãn cả ngưỡng chất lượng và tiến độ; $Q_{\\text{mục tiêu}}$ là định mức cam kết.',
        rule: 'Không cộng hàng lỗi hay hàng tồn không có người mua vào tử số $Q_{\\text{đạt chuẩn}}$.',
      },
      {
        name: 'Hiệu suất hữu ích hiệu chỉnh chất lượng',
        math: 'H_{\\text{hữu ích}} = \\frac{Q_{\\text{tổng}} - Q_{\\text{lỗi}} - Q_{\\text{tồn ế}}}{L_{\\text{giờ công}}}',
        vars: '$Q_{\\text{tổng}}$ là tổng sản lượng; $Q_{\\text{lỗi}}$ là phần sai hỏng; $Q_{\\text{tồn ế}}$ là phần sản xuất vượt cầu; $L_{\\text{giờ công}}$ là giờ lao động.',
        rule: 'Chỉ so sánh $H_{\\text{hữu ích}}$ giữa các phương án cùng thỏa mãn ràng buộc chất lượng tối thiểu.',
      },
    ],
    workedExample: {
      company: 'Kho vận MekongLogis',
      industry: 'Logistics & Kho lạnh B2B',
      setup:
        'Tổ đóng gói MekongLogis có 4 nhân viên làm ca 4 giờ ($L = 16$ giờ công), cần tối thiểu $240$ kiện/ca và sai mã vạch tối đa $2\\%$ (4 kiện). Tổ trưởng so sánh **khoán theo kiện tự dán (PA X)** với **phân vai soạn – đóng – kiểm tra chéo (PA Y)**. Đóng góp mỗi kiện đúng là $45$ nghìn đồng; phạt và sửa mỗi kiện sai là $120$ nghìn đồng.',
      steps: [
        {
          label: 'Bước 1 — Kiểm tra hiệu lực SLA',
          detail:
            'PA X đóng $268$ kiện nhưng lỗi $14$ kiện ($5{,}22\\% > 2\\%$), vi phạm SLA và chỉ còn $254$ kiện đúng. PA Y đóng $248$ kiện, lỗi $3$ kiện ($1{,}21\\% \\le 2\\%$), đạt chuẩn $245$ kiện ($\\ge 240$).',
        },
        {
          label: 'Bước 2 — Tính hiệu suất hữu ích',
          detail:
            'PA X đạt năng suất gộp $268/16 = 16{,}75$ kiện/giờ, nhưng $H_{\\text{hữu ích}} = (268-14)/16 = 15{,}88$ kiện/giờ. PA Y đạt $15{,}31$ kiện/giờ nhưng thỏa trọn SLA.',
        },
        {
          label: 'Bước 3 — Đối chiếu đóng góp ròng',
          detail:
            'PA X thu ròng $254 \\times 45 - 14 \\times 120 = 9{.}750$ nghìn đồng. PA Y thu $245 \\times 45 - 3 \\times 120 = 10{.}665$ nghìn đồng, cao hơn $915$ nghìn đồng/ca.',
        },
        {
          label: 'Bước 4 — Khép vòng POLC',
          detail:
            'Gắn chốt quét mã bắt buộc trước khi xuất bến và đảo vai mỗi nửa ca để giữ kỹ năng đồng đều cho cả tổ.',
        },
      ],
      table: {
        caption: 'So sánh hiệu quả ca đóng gói tại MekongLogis',
        headers: ['Chỉ tiêu', 'Khoán cá nhân (PA X)', 'Phân vai (PA Y)', 'Ngưỡng SLA'],
        rows: [
          ['Tổng kiện đóng', '268', '248', '—'],
          ['Kiện sai mã vạch', '14 (5,22%)', '3 (1,21%)', '≤ 2%'],
          ['Kiện đạt chuẩn', '254', '245', '≥ 240'],
          ['Hiệu suất hữu ích (kiện/h)', '15,88', '15,31', '—'],
          ['Đóng góp ròng (nghìn đ)', '9.750', '10.665', 'Tối đa hóa'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Phân vai kiểm soát giảm $7{,}5\\%$ tốc độ gộp để cắt $78{,}6\\%$ lỗi, giữ hợp đồng SLA và tăng lãi ròng thêm $915$ nghìn đồng mỗi ca.',
    },
    links: [
      {
        ch: 15,
        note: 'Cơ chế kiểm soát trong POLC được cụ thể hóa qua hệ thống chỉ tiêu dẫn dắt và thẻ điểm cân bằng.',
      },
      {
        ch: 14,
        note: 'Phân chia vai trò và quyền kiểm tra độc lập là nền tảng của cơ cấu tổ chức và phân quyền.',
      },
      {
        ch: 33,
        note: 'Sắp xếp nhân sự theo từng công đoạn phải khớp với năng lực trạm nghẽn để tránh ùn ứ.',
      },
    ],
    libraryLinks: [
      {
        href: '/accounting/#ch25',
        label: 'Nguyên lý kế toán · Bài 25: Kế toán trách nhiệm và phân quyền',
      },
    ],
    traps: [
      {
        title: 'Đánh đồng sản lượng thô với hiệu suất quản trị',
        detail:
          'Sản xuất vượt tốc độ nhưng tạo ra tỷ lệ lỗi cao hoặc hàng không có người mua thực chất làm giảm hiệu suất kinh tế ròng vì tiêu tốn chi phí sửa sai và tồn kho.',
      },
      {
        title: 'Thăng chức theo chuyên môn mà quên chuyển dịch kỹ năng Katz',
        detail:
          'Nhân viên kỹ thuật giỏi nhất thường thất bại khi lên quản lý nếu không được rèn kỹ năng con người và tư duy hệ thống để phối hợp nhiều vai trò.',
      },
      {
        title: 'Nhầm sự bận rộn chữa cháy là năng lực điều hành',
        detail:
          'Nhà quản trị bị cuốn vào vai trò xử lý sự cố vụn vặt suốt ngày thường bỏ trống chức năng hoạch định và phân bổ nguồn lực chiến lược.',
      },
    ],
    miniCase: {
      company: 'Phần mềm B2B BaseFlow',
      industry: 'B2B SaaS / Phần mềm doanh nghiệp',
      scenario:
        'Đội triển khai BaseFlow gồm 5 chuyên viên làm việc tổng cộng $200$ giờ công mỗi tuần. Khi thưởng theo số tài khoản kích hoạt mới (PA A), đội kích hoạt được $50$ khách hàng doanh nghiệp nhưng để lọt $6$ ca lỗi phân quyền nghiêm trọng ($12\\%$), tốn thêm $30$ giờ sửa lỗi (5 giờ/ca) và mất $12$ triệu đồng giá trị hợp đồng rời bỏ mỗi ca lỗi. Khi siết quy trình rà soát chéo (PA B), đội kích hoạt $44$ khách hàng với chỉ $1$ ca lỗi (tốn $5$ giờ sửa), giữ tỷ lệ lỗi dưới ngưỡng SLA tối thiểu $40$ khách và tối đa $5\\%$ lỗi.',
      question:
        'Theo khung POLC và thước đo hiệu suất hiệu chỉnh chất lượng, phương án nào vượt trội hơn và vì sao?',
      options: [
        'Giữ nguyên thưởng kích hoạt (PA A) vì năng suất gộp đạt $0{,}25$ khách/giờ cao hơn $0{,}22$ khách/giờ của PA B.',
        'Chọn rà soát chéo (PA B) vì đạt SLA ($2{,}27\\% \\le 5\\%$), nâng năng suất thực lên $0{,}210$ khách chuẩn/giờ tổng công và tiết kiệm $60$ triệu đồng tổn thất rời bỏ.',
        'Giữ PA A nhưng tuyển thêm người trực đêm chuyên sửa 6 ca lỗi phát sinh mỗi tuần.',
        'Chỉ đánh giá đội triển khai theo số hợp đồng ký mới của bộ phận kinh doanh để giữ tinh thần làm việc.',
      ],
      correct: 1,
      feedback: [
        'Chưa chính xác. Con số $0{,}25$ mới là tốc độ gộp chưa trừ $6$ ca lỗi ($12\\%$ vượt trần $5\\%$) và $30$ giờ công sửa sai thực tế.',
        'Chính xác. Tính cả giờ sửa lỗi vào mẫu số, PA B đạt $43 / 205 = 0{,}210$ khách chuẩn/giờ (so với $44 / 230 = 0{,}191$ ở PA A), thỏa SLA và tránh được $60$ triệu thiệt hại.',
        'Chưa hợp lý. Tăng nhân sự chỉ để vá lỗi lặp lại là lãng phí nguồn lực thay vì khắc phục lỗ hổng tổ chức và kiểm soát đầu ra.',
        'Sai nguyên tắc POLC. Tách rời chỉ tiêu ký hợp đồng khỏi chất lượng bàn giao sẽ làm khách hàng rời bỏ ngay sau tháng đầu.',
      ],
      solutionSteps: [
        'Kiểm tra ràng buộc hiệu lực SLA (tối thiểu $40$ khách và lỗi $\\le 5\\%$): PA A có $6 / 50 = 12{,}0\\% > 5\\%$ (vi phạm SLA); PA B có $1 / 44 = 2{,}27\\% \\le 5\\%$ và $43$ khách chuẩn $\\ge 40$ (đạt SLA).',
        'Tính năng suất hữu ích trên tổng giờ thực tế (giờ gốc + giờ sửa lỗi): PA A đạt $(50 - 6) / (200 + 30) = 44 / 230 \\approx 0{,}191$ khách chuẩn/giờ; PA B đạt $(44 - 1) / (200 + 5) = 43 / 205 \\approx 0{,}210$ khách chuẩn/giờ.',
        'Định lượng lợi ích giữ chân: Cắt giảm từ $6$ xuống $1$ ca lỗi giúp tiết kiệm $25$ giờ hỗ trợ kỹ thuật và ngăn được $5 \\times 12 = 60$ triệu đồng giá trị hợp đồng mất đi.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khung Quản trị theo Mục tiêu (MBO) của Peter Drucker đòi hỏi mục tiêu cấp dưới phải đồng thời phản ánh sản lượng và chỉ số chất lượng đối trọng (countervailing metrics), giúp hạn chế hiện tượng tối ưu cục bộ khi nhân viên bị đánh giá bằng một chỉ số đơn.',
    },
  },
  {
    title: 'Các trường phái quản trị',
    en: 'History of management & contingency theory',
    question:
      'Hai cửa hàng có nhiệm vụ khác nhau. Quầy ga tàu bán món cố định, phòng thử nghiệm phát triển đồ uống mới. Cần giữ thời gian quầy dưới 4 phút và tạo ít nhất 3 mẫu đạt chuẩn.',
    metrics: ['Phút chờ', 'Mẫu mới'],
    options: [
      {
        label: 'Chuẩn hóa mọi thao tác ở cả hai nơi',
        values: [3, 1],
        reason:
          'Quầy ổn định. Phòng thử nghiệm phải xin phép mỗi khi đổi tỷ lệ nên bỏ nhiều thử nghiệm.',
      },
      {
        label: 'Chuẩn hóa quầy, cho nhóm thử nghiệm tự chủ',
        values: [3.5, 4],
        reason:
          'Quầy dùng định mức và hướng dẫn. Nhóm thử nghiệm có trần ngân sách, quy tắc an toàn và quyền chọn công thức.',
      },
    ],
    best: 1,
    why: 'Mức tự chủ nên phụ thuộc độ lặp lại, bất định và hậu quả của sai sót trong từng công việc.',
    intuition:
      'Công việc lặp lại cao cần chuẩn hóa cổ điển để khóa sai sót, còn công việc khám phá bất định sẽ tê liệt dưới nhiều tầng phê duyệt. Cơ cấu hiệu quả phải tách mức tự chủ theo bản chất từng đơn vị nhưng giữ chung khung an toàn và ngân sách.',
    mechanisms: [
      {
        heading: 'Trường phái Cổ điển: Taylor, Fayol và Bộ máy Weber',
        body: '**Frederick Taylor** tối ưu thao tác chuẩn và định mức; **Henri Fayol** đặt nguyên tắc phân công, thống nhất chỉ huy và quyền hạn gắn trách nhiệm; **Max Weber** xây bộ máy trên quy tắc văn bản, thẩm quyền hợp pháp – lý tính và năng lực.',
        points: [
          '**Lợi thế:** Triệt tiêu tùy tiện, giữ ổn định chất lượng ở quy mô lớn và bảo đảm công bằng.',
          '**Điểm gãy (Red tape):** Khi quy tắc trở thành mục đích tự thân, độ trễ ký duyệt bóp nghẹt khả năng xử lý ngoại lệ.',
        ],
      },
      {
        heading: 'Trường phái Hành vi: Hawthorne Studies và Thuyết X / Thuyết Y',
        body: 'Nghiên cứu **Hawthorne** chỉ ra vai trò chuẩn mực nhóm phi chính thức, dù nhiều biến đổi song song khiến việc quy về một hiệu ứng đơn lẻ thiếu chắc chắn. **Douglas McGregor** đối chiếu hai giả định qua **Thuyết X** và **Thuyết Y**.',
        points: [
          '**Thuyết X vs Thuyết Y:** Thuyết X giả định nhân viên né việc nên siết kiểm soát; Thuyết Y tin con người chủ động nhận trách nhiệm khi được trao quyền.',
          '**Tự ứng nghiệm:** Áp đặt giám sát Thuyết X lên đội sáng tạo làm mất động lực, khiến cấp trên càng siết chặt hơn.',
        ],
      },
      {
        heading: 'Hệ thống mở và Lý thuyết Tình huống (Lawrence & Lorsch)',
        body: '**Hệ thống mở** cảnh báo tối ưu cục bộ (**sub-optimization**) đẩy tắc nghẽn sang khâu sau. **Lawrence & Lorsch** chứng minh tổ chức thích ứng tốt phải cân bằng đồng thời **Phân hóa** và **Tích hợp**.',
        points: [
          '**Phân hóa (Differentiation):** Nhà máy lặp lại dùng cấu trúc cơ học (SOP chặt); phòng R&D dùng cấu trúc hữu cơ (tự chủ thử nghiệm).',
          '**Tích hợp (Integration):** Phân hóa càng cao càng cần cầu nối liên phòng và chuẩn an toàn chung.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Cân bằng Tình huống (Lawrence & Lorsch Fit)',
        math: '\\text{Hiệu quả} = f\\left(\\text{Phân hóa}_{\\text{bất định}},\\ \\text{Tích hợp}_{\\text{liên phòng}}\\right)',
        vars: '$\\text{Phân hóa}$ là mức khác biệt cấu trúc theo độ bất định nhiệm vụ; $\\text{Tích hợp}$ là cơ chế đồng bộ giữa các đơn vị.',
        rule: 'Phân hóa cao mà thiếu tích hợp gây xung đột cục bộ; đồng phục hóa mọi bộ phận triệt tiêu đổi mới.',
      },
      {
        name: 'Chu trình công việc qua các tầng phê duyệt',
        math: 'T_{\\text{chu trình}} = T_{\\text{xử lý}} + n_{\\text{cấp}} \\times T_{\\text{duyệt}}',
        vars: '$T_{\\text{xử lý}}$ là thời gian chuyên môn; $n_{\\text{cấp}}$ là số tầng ký duyệt; $T_{\\text{duyệt}}$ là độ trễ mỗi cấp.',
        rule: 'Chỉ giữ tầng duyệt khi tổn thất kỳ vọng của sai sót lớn hơn chi phí cơ hội của độ trễ $n_{\\text{cấp}} \\times T_{\\text{duyệt}}$.',
      },
    ],
    workedExample: {
      company: 'Công ty Chế tạo & R&D Việt Hàn Tech',
      industry: 'Sản xuất linh kiện chính xác & R&D',
      setup:
        'Việt Hàn Tech vận hành **Xưởng CNC** ($12.000$ chi tiết/tháng, dung sai $\\le 0{,}02$ mm) và **Phòng R&D**. Quy trình cũ áp chung 4 cấp duyệt Weber cho cả hai: mỗi phép thử $1$ ngày tại R&D phải chờ $4 \\times 1{,}5 = 6$ ngày duyệt ($T_{\\text{chu trình}} = 7$ ngày). Ban điều hành tái cấu trúc theo Lawrence & Lorsch.',
      steps: [
        {
          label: 'Bước 1 — Đo độ lặp lại và rủi ro',
          detail:
            'Xưởng CNC lặp lại cao và lỗi máy gây hỏng hàng loạt nên giữ chuẩn hóa Taylor – Weber. R&D bất định cao và thử nghiệm nhỏ dễ đảo ngược.',
        },
        {
          label: 'Bước 2 — Phân hóa hai tốc độ',
          detail:
            'Xưởng CNC giữ SOP và kiểm định lô. R&D chuyển sang Thuyết Y: tự quyết thông số trong trần $150$ triệu/tháng và khung an toàn hóa chất.',
        },
        {
          label: 'Bước 3 — Đo tốc độ R&D (60 ngày/quý)',
          detail:
            'Bỏ 4 tầng duyệt rút chu kỳ thử từ $7$ xuống $1{,}5$ ngày ($1$ ngày chạy + $0{,}5$ ngày kiểm tra an toàn), nâng số vòng từ $8{,}5$ lên $40$ vòng và số mẫu đạt chuẩn từ $2$ lên $6$ mẫu/quý.',
        },
        {
          label: 'Bước 4 — Tích hợp liên phòng',
          detail:
            'Kỹ sư Chuyển giao họp 2 tuần/lần giữa R&D và Xưởng CNC để bảo đảm mẫu mới gia công được hàng loạt.',
        },
      ],
      table: {
        caption: 'Phân hóa và tích hợp tại Việt Hàn Tech',
        headers: ['Tiêu chí', 'Xưởng CNC (Cổ điển)', 'Phòng R&D (Hữu cơ)', 'Tích hợp chung'],
        rows: [
          ['Nhiệm vụ', 'Lặp lại, ±0,02 mm', 'Bất định, thử – sai', 'Cổng chuyển giao'],
          ['Kiểm soát', 'SOP + kiểm định lô', 'Trần 150 tr. + an toàn', 'Chuẩn an toàn chung'],
          ['Chu kỳ thử', 'Cố định theo ca', '7 → 1,5 ngày (−78,6%)', 'Họp 2 tuần/lần'],
          ['Kết quả', 'Phế phẩm < 0,3%', '2 → 6 mẫu chuẩn/quý', 'Không nghẽn xưởng'],
        ],
        hasTotal: false,
        alignText: true,
      },
      conclusion:
        'Phân hóa có giới hạn rút ngắn $78{,}6\\%$ chu kỳ R&D trong khi vẫn giữ phế phẩm xưởng dưới $0{,}3\%$ và đồng bộ chuyển giao sản xuất.',
    },
    links: [
      {
        ch: 14,
        note: 'Cụ thể hóa sự đối lập giữa cơ cấu cơ học (mechanistic) và cơ cấu hữu cơ (organic) trong sơ đồ tổ chức.',
      },
      {
        ch: 19,
        note: 'Lý giải cách giả định Thuyết X/Y tác động trực tiếp đến thiết kế công việc và động lực nội tại.',
      },
      {
        ch: 16,
        note: 'Chuyển đổi từ bộ máy quan liêu cứng nhắc sang tổ chức học hỏi đòi hỏi quản trị thay đổi và văn hóa.',
      },
    ],
    libraryLinks: [],
    traps: [
      {
        title: 'Áp đặt quy chuẩn nhà máy cho nhóm đổi mới sáng tạo',
        detail:
          'Bắt bộ phận thiết kế hoặc R&D xin chữ ký qua nhiều tầng hành chính trước mỗi thử nghiệm nhỏ làm kéo dài chu kỳ học hỏi và triệt tiêu sáng kiến.',
      },
      {
        title: 'Ngộ nhận hiệu ứng Hawthorne là thay thế được đãi ngộ và quy trình',
        detail:
          'Các nghiên cứu Hawthorne có nhiều yếu tố biến động song song nên quan tâm tâm lý xã hội không thể bù đắp cho thiết kế công việc lỗi hoặc thù lao thiếu công bằng.',
      },
      {
        title: 'Hiểu nhầm phân hóa tự chủ là xóa bỏ cơ chế tích hợp',
        detail:
          'Trao quyền tối đa cho từng bộ phận mà thiếu chuẩn an toàn tối thiểu, trần ngân sách và cầu nối liên phòng sẽ dẫn đến tối ưu cục bộ và xung đột hệ thống.',
      },
    ],
    miniCase: {
      company: 'Hệ thống Chuỗi Siêu thị & Xưởng Chế biến NamFood',
      industry: 'Bán lẻ chuỗi & Chế biến thực phẩm',
      scenario:
        'NamFood vận hành Xưởng sơ chế thực phẩm tươi đóng gói $30.000$ khay/ngày (rủi ro ngộ độc vi sinh rất cao nếu sai quy trình) và Nhóm Phát triển sản phẩm & Số gồm $12$ người thử nghiệm công thức nước sốt cùng giao diện đặt hàng. Ban giám đốc vừa ban hành quy định đồng phục: mọi thay đổi thông số nhỏ đều phải qua 3 cấp ký duyệt hành chính, nhưng lại chưa lập chuẩn vệ sinh thống nhất giữa các ca đêm tại xưởng.',
      question:
        'Theo Lý thuyết Tình huống (Lawrence & Lorsch) và cân bằng các trường phái quản trị, giải pháp nào đúng nhất cho NamFood?',
      options: [
        'Trao quyền tự chủ Thuyết Y đồng loạt cho cả ca đêm Xưởng sơ chế lẫn Nhóm sản phẩm để tăng tốc độ phản hồi.',
        'Chuẩn hóa SOP và vệ sinh bắt buộc kiểu Taylor – Weber tại Xưởng sơ chế; gỡ bớt tầng duyệt cho Nhóm sản phẩm trong trần ngân sách/an toàn và lập cơ chế tích hợp liên phòng.',
        'Giữ nguyên 3 cấp ký duyệt chung cho toàn công ty nhưng trả thưởng tiền mặt cao hơn cho mỗi công thức mới.',
        'Tách Nhóm phát triển sản phẩm hoạt động độc lập hoàn toàn khỏi xưởng để tránh vướng quy trình phê duyệt.',
      ],
      correct: 1,
      feedback: [
        'Nguy hiểm. Xưởng sơ chế thực phẩm có hậu quả sai sót an toàn vi sinh cực lớn nên không thể để các ca tự đặt chuẩn vệ sinh khác nhau.',
        'Chính xác. Giải pháp tách cấu trúc theo độ lặp lại và rủi ro sai sót (Phân hóa) đồng thời giữ cầu nối đồng bộ giữa công thức mới và dây chuyền xưởng (Tích hợp).',
        'Chưa xử lý nút nghẽn. Thưởng tiền không làm giảm $T_{\\text{duyệt}}$ của 3 cấp ký duyệt, khiến tốc độ thử nghiệm vẫn đình trệ.',
        'Thiếu tích hợp hệ thống. Nếu R&D không phối hợp với xưởng, công thức thử nghiệm có thể không đóng gói được ở quy mô $30.000$ khay/ngày.',
      ],
      solutionSteps: [
        'Đánh giá bản chất nhiệm vụ: Xưởng sơ chế có độ lặp lại cao và hậu quả sai sót nghiêm trọng về an toàn thực phẩm, bắt buộc áp dụng chuẩn mực cổ điển (SOP thống nhất mọi ca).',
        'Giải phóng nút thắt quan liêu tại Nhóm sản phẩm – số: Thay 3 cấp tiền kiểm bằng trần ngân sách thử nghiệm và danh mục phụ gia an toàn được phép dùng ngay.',
        'Bảo đảm tích hợp hệ thống: Thiết lập lịch đánh giá khả năng sản xuất đại trà giữa Nhóm sản phẩm và quản đốc xưởng trước khi mở rộng quy mô.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Tom Burns và G.M. Stalker (1961) phân biệt hệ thống Cơ học (Mechanistic) phù hợp môi trường ổn định với hệ thống Hữu cơ (Organic) phù hợp môi trường biến động; nghiên cứu kinh điển của Lawrence & Lorsch (1967) khẳng định doanh nghiệp xuất sắc là đơn vị có độ phân hóa khớp với tiểu môi trường và cơ chế tích hợp tỷ lệ thuận với mức phân hóa đó.',
    },
  },
  {
    title: 'Doanh nghiệp trong nền kinh tế',
    en: 'Economic systems, supply & demand',
    question:
      'Chi phí hạt tăng, Mộc cân nhắc tăng giá. Trong thí nghiệm một ngày, chi phí biến đổi là 20 nghìn mỗi ly, định phí 2 triệu. Chọn phương án tạo lãi hoạt động cao hơn.',
    metrics: ['Ly bán', 'Lãi triệu đồng'],
    options: [
      {
        label: 'Giữ giá 40 nghìn',
        values: [200, 2],
        reason: 'Mỗi ly còn 20 nghìn sau biến phí. 200 ly tạo 4 triệu để bù định phí 2 triệu.',
      },
      {
        label: 'Tăng giá lên 45 nghìn',
        values: [150, 1.75],
        reason:
          'Mỗi ly đóng góp 25 nghìn nhưng sản lượng giảm mạnh. Tổng đóng góp còn 3,75 triệu.',
      },
    ],
    best: 0,
    why: 'Phải bán trên 160 ly ở giá mới để vượt 4 triệu đóng góp. Cần đo phản ứng khách hàng trước khi áp dụng đại trà.',
    intuition:
      'Tăng giá nâng biên đóng góp đơn vị nhưng kéo sản lượng trượt xuống dọc đường cầu, nên lợi nhuận chỉ tăng khi $MR > MC$. Trên đồ thị thí nghiệm, đỉnh doanh thu ($MR = 0$) luôn nằm ở mức giá thấp hơn đỉnh tổng đóng góp ($MR = MC > 0$).',
    mechanisms: [
      {
        heading: 'Bốn cấu trúc thị trường và quyền định giá',
        body: 'Sức mạnh định giá phụ thuộc cấu trúc cạnh tranh: **Cạnh tranh hoàn hảo** (rất nhiều người bán đồng nhất, chấp nhận giá $P=MC$, vd: nông sản thô), **Cạnh tranh độc quyền** (nhiều đối thủ dị biệt hóa, định giá hẹp $P>MC$, vd: bán lẻ/bao bì), **Độc quyền nhóm** (vài đại gia phụ thuộc nhau, rào cản vốn lớn như viễn thông, hàng không) và **Độc quyền tự nhiên** (một đơn vị tối ưu nhờ quy mô hạ tầng, bị điều tiết giá như truyền tải điện, cấp nước).',
        points: [
          '**Dịch chuyển vs Di chuyển:** Giá chính hàng hóa đổi gây di chuyển dọc đường cầu; thu nhập, thị hiếu hay giá hàng thay thế làm dịch chuyển cả đường cầu.',
          '**Rào cản gia nhập:** Rào cản vốn, pháp lý và quy mô quyết định khả năng duy trì lợi nhuận dài hạn.',
        ],
      },
      {
        heading: 'Tối đa hóa lợi nhuận (MR = MC), đóng cửa ngắn hạn và chuyển giá',
        body: 'Doanh nghiệp tăng sản lượng tới đơn vị cuối cùng còn thỏa $MR \\ge MC$. Khi định phí đã chìm trong ngắn hạn, doanh nghiệp vẫn vận hành dù lỗ tổng thể miễn $P \\ge AVC$ để thu số dư đảm phí bù lỗ.',
        points: [
          '**Ngưỡng đóng cửa:** Chỉ ngừng máy ngắn hạn khi $P < AVC$.',
          '**Chuyển giá theo độ co giãn:** Khi cầu co giãn mạnh ($|\\varepsilon_d|$ lớn hơn $\\varepsilon_s$), doanh nghiệp buộc phải hấp thụ phần lớn cú sốc chi phí đầu vào.',
        ],
      },
      {
        heading: 'Tăng trưởng thực Fisher và truyền dẫn vĩ mô',
        body: 'Doanh thu danh nghĩa dễ gây ảo giác tăng trưởng khi giá chung leo thang; cần quy đổi bằng **công thức Fisher**. Chính sách vĩ mô tác động thẳng vào bảng cân đối qua các kênh giá vốn và tổng cầu.',
        points: [
          '**Tiền tệ & Tín dụng:** Tăng lãi suất nâng chi phí vay lưu động và WACC; siết tín dụng thu hẹp sức mua B2B; tỷ giá tăng đội giá nhập khẩu.',
          '**Tài khóa:** Giảm thuế VAT hoặc đẩy đầu tư công kích thích tổng cầu nhưng có độ trễ thực thi.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tối đa hóa lợi nhuận và Ngưỡng đóng cửa ngắn hạn',
        math: 'MR = \\frac{\\Delta TR}{\\Delta Q} = MC = \\frac{\\Delta TC}{\\Delta Q} \\quad ; \\quad \\text{Vận hành ngắn hạn} \\Leftrightarrow P \\ge AVC',
        vars: '$TR, TC$ là tổng doanh thu và tổng chi phí; $MR, MC$ là doanh thu biên và chi phí biên; $AVC$ là biến phí bình quân.',
        rule: 'Mở rộng sản lượng khi $MR > MC$; không đóng cửa ngắn hạn nếu $P > AVC$.',
      },
      {
        name: 'Công thức tăng trưởng thực Fisher',
        math: 'g_{\\text{thực}} = \\frac{1 + g_{\\text{danh nghĩa}}}{1 + \\pi} - 1',
        vars: '$g_{\\text{danh nghĩa}}$ là tăng trưởng danh nghĩa; $\\pi$ là tỷ lệ lạm phát (chỉ số giá ngành).',
        rule: 'Dùng phép chia Fisher thay cho trừ thô $g_{\\text{danh nghĩa}} - \\pi$.',
      },
      {
        name: 'Độ co giãn cầu và Tỷ lệ chuyển chi phí',
        math: '\\varepsilon_d = \\frac{\\%\\Delta Q}{\\%\\Delta P} \\quad ; \\quad \\text{Chuyển giá} \\approx \\frac{\\varepsilon_s}{\\varepsilon_s + |\\varepsilon_d|}',
        vars: '$\\varepsilon_d, \\varepsilon_s$ là độ co giãn cầu và cung theo giá.',
        rule: 'Cầu càng co giãn, tỷ lệ chuyển tăng chi phí sang giá bán càng thấp.',
      },
    ],
    workedExample: {
      company: 'Công ty Bao bì Sinh học XanhPack',
      industry: 'Sản xuất công nghiệp B2B',
      setup:
        'XanhPack có cầu $P = 64 - 5Q$ (nghìn đ/thùng; $Q$ tính bằng nghìn thùng/tháng) và định phí $FC = 60$ triệu đồng/tháng. Năm qua doanh thu danh nghĩa tăng $12{,}5\\%$ khi chỉ số giá ngành tăng $\\pi = 7{,}2\\%$. Tìm $Q^*$, kiểm tra đóng cửa nếu giá rớt còn $28$ nghìn/thùng và tính tăng trưởng thực.',
      steps: [
        {
          label: 'Bước 1 — Tìm điểm tối ưu theo MR và MC',
          detail:
            'Từ $Q=3$ lên $Q=4$, $MR=29 > MC=28$ đưa lợi nhuận đạt đỉnh $+20$ triệu ($P^*=44$ nghìn). Sang $Q=5$, $MR=19 < MC=36$ làm lãi rớt còn $+3$ triệu dù doanh thu tiếp tục tăng tới $Q=6$.',
        },
        {
          label: 'Bước 2 — Kiểm tra đóng cửa ngắn hạn tại Q = 4',
          detail:
            '$TVC = 156 - 60 = 96$ triệu $\\Rightarrow AVC = 24$ nghìn/thùng. Ở giá $28$ nghìn ($> 24$), tiếp tục chạy thu số dư đảm phí $(28-24)\\times 4 = +16$ triệu, giảm lỗ từ $-60$ xuống $-44$ triệu.',
        },
        {
          label: 'Bước 3 — Tính tăng trưởng thực Fisher',
          detail:
            '$g_{\\text{thực}} = \\frac{1{,}125}{1{,}072} - 1 = 4{,}94\\%$ (trừ thô $12{,}5\\% - 7{,}2\\% = 5{,}30\\%$ bị thổi phồng $0{,}36$ điểm phần trăm).',
        },
      ],
      table: {
        caption: 'Lịch trình sản lượng, MR, MC và lợi nhuận của XanhPack',
        headers: ['Q (nghìn)', 'P (nghìn đ)', 'TR (tr. đ)', 'MR', 'TC (tr. đ)', 'MC', 'Lãi π (tr. đ)'],
        rows: [
          ['1', '59', '59', '59', '82', '22', '−23'],
          ['2', '54', '108', '49', '104', '22', '+4'],
          ['3', '49', '147', '39', '128', '24', '+19'],
          ['4', '44', '176', '29', '156', '28', '+20'],
          ['5', '39', '195', '19', '192', '36', '+3'],
          ['6', '34', '204', '9', '236', '44', '−32'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'XanhPack tối đa hóa lãi tại $Q^* = 4$ nghìn thùng ($+20$ triệu), giữ máy khi $P \\ge 24$ nghìn và tăng trưởng thực đạt $4{,}94\\%$.',
    },
    links: [
      {
        ch: 29,
        note: 'Định giá theo độ co giãn cầu và tìm khoảng chuyển giá tối ưu theo từng phân khúc khách.',
      },
      {
        ch: 42,
        note: 'Mối liên hệ giữa định phí, biến phí, điểm hòa vốn và quyết định đơn hàng đặc biệt ngắn hạn.',
      },
      {
        ch: 9,
        note: 'Phân tích cấu trúc ngành và áp lực cạnh tranh quyết định biên lợi nhuận dài hạn.',
      },
    ],
    libraryLinks: [
      {
        href: '/accounting/#ch19',
        label: 'Nguyên lý kế toán · Bài 19: Sản lượng, lợi nhuận và hòa vốn',
      },
      {
        href: '/accounting/#ch26',
        label: 'Nguyên lý kế toán · Bài 26: Ra quyết định ngắn hạn',
      },
    ],
    traps: [
      {
        title: 'Theo đuổi doanh thu tối đa thay vì lợi nhuận tối đa',
        detail:
          'Mở rộng sản lượng sau điểm $MR = MC$ vẫn kéo doanh thu đi lên chừng nào $MR > 0$, nhưng mỗi đơn vị tăng thêm lúc này đang bào mòn lợi nhuận ròng.',
      },
      {
        title: 'Đóng cửa nhà máy ngay khi báo cáo lỗ kế toán ngắn hạn',
        detail:
          'Định phí đã cam kết vẫn phải chi trả kể cả khi ngừng máy; nếu $P > AVC$, ngừng chạy làm doanh nghiệp mất trắng phần số dư đảm phí đang bù lỗ.',
      },
      {
        title: 'Đánh giá thành tích kinh doanh bằng doanh thu danh nghĩa khi có lạm phát',
        detail:
          'Khi mặt bằng giá chung tăng $8\\%$ mà doanh số chỉ tăng $6\\%$, quy mô tiêu thụ thực tế của doanh nghiệp thực chất đang thu hẹp gần $1{,}85\\%$.',
      },
    ],
    miniCase: {
      company: 'Công ty Vật liệu Xây dựng Cửu Long',
      industry: 'Sản xuất công nghiệp & VLXD',
      scenario:
        'Cửu Long hoạt động trong ngành cạnh tranh độc quyền gồm nhiều doanh nghiệp tầm trung với rào cản gia nhập vừa phải. Tháng này giá thị trường giảm về $185$ nghìn đồng/tấn; tại sản lượng tối ưu $80.000$ tấn/tháng, biến phí bình quân $AVC = 160$ nghìn đồng/tấn và định phí $FC = 3{,}0$ tỷ đồng/tháng. Năm qua doanh thu danh nghĩa tăng $10\\%$ khi chỉ số giá ngành tăng $4{,}5\\%$. Quý tới chi phí năng lượng dự kiến tăng thêm $20$ nghìn đồng/tấn trong khi cầu nhạy cảm giá ($|\\varepsilon_d| = 2{,}5$; $\\varepsilon_s = 0{,}5$).',
      question:
        'Đánh giá nào chính xác nhất về quyết định vận hành tháng này, tăng trưởng thực và tác động chi phí năng lượng quý tới?',
      options: [
        'Tạm đóng cửa nhà máy tháng này vì đang lỗ $1{,}0$ tỷ đồng; tăng trưởng thực đạt $5{,}50\\%$.',
        'Tiếp tục vận hành tháng này để thu $2{,}0$ tỷ số dư đảm phí (giảm lỗ từ $3{,}0$ xuống $1{,}0$ tỷ), ghi nhận tăng trưởng thực $5{,}26\\%$, và dự phòng tự hấp thụ khoảng $83{,}3\\%$ cú sốc chi phí quý tới.',
        'Tiếp tục vận hành và tăng giá bán thêm trọn $20$ nghìn đồng/tấn vào quý tới vì định phí đang cao.',
        'Đóng cửa tạm thời để tránh lỗ biến phí và chuyển sang đầu tư sang ngành độc quyền tự nhiên.',
      ],
      correct: 1,
      feedback: [
        'Sai ở cả hai vế: $P = 185 > AVC = 160$ nên đóng cửa sẽ lỗ tới $3{,}0$ tỷ thay vì $1{,}0$ tỷ; đồng thời phép trừ thô $10\\% - 4{,}5\\%$ làm sai công thức Fisher.',
        'Chính xác. $P > AVC$ giúp thu hồi $2{,}0$ tỷ bù định phí; Fisher cho $1{,}10 / 1{,}045 - 1 = 5{,}26\\%$; tỷ lệ chuyển giá chỉ khoảng $0{,}5 / (0{,}5 + 2{,}5) = 16{,}7\\%$ nên doanh nghiệp phải hấp thụ $83{,}3\\%$.',
        'Sai cơ chế cầu co giãn. Với $|\\varepsilon_d| = 2{,}5$, tăng giá $10{,}8\\%$ khiến sản lượng sụt gần $27\\%$ và doanh thu rơi mạnh.',
        'Không đúng bản chất chi phí: $P = 185 > AVC = 160$ không gây lỗ biến phí; ngoài ra ngành độc quyền tự nhiên có rào cản hạ tầng cực cao.',
      ],
      solutionSteps: [
        'Vận hành ngắn hạn: $TR = 80.000 \\times 0{,}185 = 14{,}8$ tỷ; $TVC = 80.000 \\times 0{,}160 = 12{,}8$ tỷ. Số dư đảm phí $= +2{,}0$ tỷ giúp lỗ hoạt động chỉ còn $2{,}0 - 3{,}0 = -1{,}0$ tỷ, tốt hơn hẳn mức lỗ $-3{,}0$ tỷ khi đóng cửa.',
        'Tăng trưởng thực Fisher: $g_{\\text{thực}} = \\frac{1{,}10}{1{,}045} - 1 \\approx 0{,}05263 = 5{,}26\\%$.',
        'Phân bổ cú sốc chi phí quý tới: Tỷ lệ chuyển giá $= \\frac{0{,}5}{0{,}5 + 2{,}5} = 16{,}67\\%$ (tăng giá khoảng $3{,}33$ nghìn/tấn); phần còn lại $83{,}33\\%$ ($16{,}67$ nghìn/tấn) nén trực tiếp vào biên lợi nhuận.',
      ],
      solutionTable: {
        caption: 'Đối chiếu 4 cấu trúc thị trường trong kinh tế học quản trị',
        headers: ['Cấu trúc thị trường', 'Số đối thủ & sản phẩm', 'Quyền định giá & rào cản', 'Ví dụ tại Việt Nam'],
        rows: [
          ['Cạnh tranh hoàn hảo', 'Rất nhiều; đồng nhất', 'Không ($P = MC$); rất thấp', 'Nông sản thô, gạo xá chưa thương hiệu'],
          ['Cạnh tranh độc quyền', 'Nhiều; dị biệt hóa', 'Hạn chế ($P > MC$); thấp – trung bình', 'VLXD tầm trung, thời trang bán lẻ'],
          ['Độc quyền nhóm', 'Vài ông lớn; phụ thuộc nhau', 'Đáng kể; cao (vốn, quy mô)', 'Viễn thông di động, hàng không, thép cuộn'],
          ['Độc quyền tự nhiên', 'Một đơn vị tối ưu chi phí', 'Rất cao (nhà nước điều tiết); độc đạo', 'Truyền tải điện quốc gia, cấp nước đô thị'],
        ],
        hasTotal: false,
        alignText: true,
      },
      universityExtension:
        'Mở rộng bậc đại học: Trong dài hạn của thị trường cạnh tranh độc quyền (mô hình Chamberlin), việc gia nhập tự do đẩy đường cầu tiếp xúc với đường $ATC$ khiến lợi nhuận kinh tế tiến về 0, nhưng doanh nghiệp vẫn vận hành bên trái đáy $ATC$ (dư thừa công suất, $P > MC$) để duy trì sự đa dạng thương hiệu.',
    },
  },
  {
    title: 'Sở hữu, pháp lý và quản trị công ty',
    en: 'Ownership, agency & corporate governance',
    question:
      'Người sáng lập muốn gọi 2 tỷ vốn mới, vẫn giữ trên 50% quyền biểu quyết và giới hạn trách nhiệm theo mô hình công ty giả định. Mỗi cổ phần có một phiếu.',
    metrics: ['Tỷ lệ sáng lập %', 'Vốn mới tỷ đồng'],
    options: [
      {
        label: 'Phát hành để nhà đầu tư sở hữu 35%',
        values: [65, 2],
        reason:
          'Nhà đầu tư nhận 35% số phiếu sau phát hành. Cần đọc thêm các quyền phủ quyết và yêu cầu biểu quyết đặc biệt.',
      },
      {
        label: 'Bán 55% cổ phần hiện hữu của sáng lập',
        values: [45, 0],
        reason:
          'Tiền mua cổ phần trả cho cá nhân bán. Công ty không nhận thêm tiền từ giao dịch này.',
      },
    ],
    best: 0,
    why: 'Phân biệt phát hành sơ cấp với chuyển nhượng thứ cấp. Tỷ lệ sở hữu còn phải được đọc cùng điều lệ và quyền các nhóm cổ đông.',
    intuition:
      'Phát hành sơ cấp đưa tiền trực tiếp vào công ty và pha loãng tỷ lệ sáng lập theo tích giữa sở hữu ban đầu với phần còn lại sau vòng vốn, đúng như đồ thị mô phỏng. Chuyển nhượng thứ cấp chỉ đổi chủ cổ phần cũ nên không bơm thêm đồng vốn nào cho doanh nghiệp.',
    mechanisms: [
      {
        heading: 'Đánh đổi giữa các hình thức pháp lý doanh nghiệp',
        body: 'Chọn giữa **Doanh nghiệp tư nhân**, **Hợp danh**, **Công ty TNHH** và **Công ty cổ phần** là đánh đổi giữa tốc độ quyết định, giới hạn trách nhiệm tài sản và năng lực gọi vốn. Doanh nghiệp tư nhân gọn nhẹ nhưng chủ chịu trách nhiệm vô hạn.',
        points: [
          '**Lá chắn hữu hạn:** TNHH và Cổ phần giới hạn rủi ro trong vốn góp, song bảo lãnh cá nhân với ngân hàng vô hiệu hóa lá chắn này cho khoản vay đó.',
          '**Tuân thủ & Chuyển nhượng:** Công ty cổ phần gọi vốn rộng nhất nhưng chịu chi phí công bố thông tin và kiểm toán cao hơn.',
        ],
      },
      {
        heading: 'Vấn đề Người ủy quyền – Người đại diện (Jensen & Meckling)',
        body: 'Tách rời chủ vốn (**Principal**) khỏi người điều hành (**Agent**) tạo bất đối xứng thông tin và **Chi phí đại diện (Agency Cost)** gồm ba cấu phần thực tế.',
        points: [
          '**Ba cấu phần chi phí đại diện:** Chi phí giám sát (kiểm toán, HĐQT), chi phí ràng buộc (báo cáo minh bạch, điều khoản hoàn thưởng) và tổn thất còn lại do quyết định lệch lợi ích.',
          '**Kỷ luật hợp đồng:** Hợp đồng kinh doanh và nhượng quyền phải khóa điều khoản nghiệm thu, IP, bảo mật và cơ chế xử lý vi phạm.',
        ],
      },
      {
        heading: 'Rút ruột cổ đông thiểu số (Tunneling) và HĐQT độc lập',
        body: 'Tại doanh nghiệp sở hữu tập trung, xung đột chính diễn ra giữa **cổ đông chi phối** và **cổ đông thiểu số** qua hành vi **rút ruột (Tunneling)** núp bóng giao dịch bên liên quan (RPT) như mua hàng sân sau giá cao hay cho vay ưu đãi.',
        points: [
          '**HĐQT & Ủy ban Kiểm toán độc lập:** Thẩm định giá thị trường (arm’s-length), chỉ đạo kiểm toán nội bộ và chặn giao dịch tư lợi.',
          '**Biểu quyết tách biệt:** Bên có lợi ích liên quan buộc phải khai báo và rút khỏi quyền biểu quyết giao dịch.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Pha loãng sở hữu sau phát hành sơ cấp',
        math: 'S_{\\text{sau}} = S_{\\text{trước}} \\times \\left(1 - p_{\\text{mới}}\\right) \\quad ; \\quad V_{\\text{sau}} = \\frac{I}{p_{\\text{mới}}}',
        vars: '$S_{\\text{trước}}, S_{\\text{sau}}$ là tỷ lệ sở hữu trước và sau gọi vốn; $p_{\\text{mới}}$ là tỷ lệ phát hành mới; $I$ là vốn công ty thực nhận.',
        rule: 'Bán cổ phần thứ cấp giữ nguyên tổng cổ phần nên $I = 0$ dù $S_{\\text{sau}}$ giảm.',
      },
      {
        name: 'Tổng chi phí đại diện (Jensen & Meckling)',
        math: 'AC = C_{\\text{giám sát}} + C_{\\text{ràng buộc}} + L_{\\text{còn lại}}',
        vars: '$C_{\\text{giám sát}}$ là chi phí kiểm soát; $C_{\\text{ràng buộc}}$ là chi phí cam kết; $L_{\\text{còn lại}}$ là tổn thất giá trị còn sót lại.',
        rule: 'Mục tiêu quản trị là tối thiểu hóa tổng $AC$ tại biên chứ không cắt $C_{\\text{giám sát}}$ mù quáng.',
      },
    ],
    workedExample: {
      company: 'CTCP Thiết bị Y tế MedTech Sài Gòn',
      industry: 'Sản xuất Thiết bị Y tế',
      setup:
        'Sáng lập MedTech nắm $75\\%$ trong $4{,}0$ triệu cổ phần hiện hữu, cần gọi $18$ tỷ đồng với định giá trước vòng vốn $42$ tỷ. **PA 1** phát hành cổ phần mới (kèm chi phí Ủy ban Kiểm toán $0{,}45$ tỷ/năm giúp giảm tổn thất đại diện từ $2{,}8$ xuống $0{,}4$ tỷ/năm). **PA 2** sáng lập bán cổ phần cá nhân thu $18$ tỷ rồi cho công ty vay lại lãi suất $12\\%/\\text{năm}$.',
      steps: [
        {
          label: 'Bước 1 — Tính định giá sau gọi vốn và tỷ lệ phát hành (PA 1)',
          detail:
            '$V_{\\text{sau}} = 42 + 18 = 60$ tỷ đồng; $p_{\\text{mới}} = 18 / 60 = 30\\%$, tương đương phát hành thêm $1{,}714$ triệu cổ phần mới.',
        },
        {
          label: 'Bước 2 — Kiểm tra quyền biểu quyết và vốn thực nhận',
          detail:
            'PA 1 giữ sáng lập ở $S_{\\text{sau}} = 75\\% \\times (1 - 0{,}30) = 52{,}5\\%$ ($> 50\\%$) và bơm đủ $18$ tỷ vốn chủ. PA 2 đẩy sáng lập xuống $75\\% - 42{,}86\\% = 32{,}14\\%$, không tăng vốn chủ và phát sinh lãi vay $2{,}16$ tỷ/năm.',
        },
        {
          label: 'Bước 3 — Lượng hóa hiệu quả chi phí đại diện',
          detail:
            'PA 1 giảm tổng $AC$ từ $2{,}80$ xuống $0{,}45 + 0{,}40 = 0{,}85$ tỷ/năm (tiết kiệm ròng $1{,}95$ tỷ/năm) và loại bỏ xung đột vay bên liên quan.',
        },
      ],
      table: {
        caption: 'So sánh hai phương án vốn tại MedTech Sài Gòn',
        headers: ['Chỉ tiêu', 'Hiện trạng', 'PA 1: Sơ cấp', 'PA 2: Thứ cấp + Vay'],
        rows: [
          ['Vốn chủ mới (tỷ đ)', '0', '18,0', '0'],
          ['Sở hữu sáng lập (%)', '75,0%', '52,5%', '32,14%'],
          ['Lãi vay phát sinh (tỷ/năm)', '0', '0', '2,16'],
          ['Chi phí đại diện (tỷ/năm)', '2,80', '0,85', 'Tăng rủi ro RPT'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Phát hành sơ cấp huy động trọn $18$ tỷ vốn chủ, giữ đa số $52{,}5\\%$ và cắt $1{,}95$ tỷ chi phí đại diện mỗi năm nhờ giám sát độc lập.',
    },
    links: [
      {
        ch: 5,
        note: 'Bảo vệ quyền lợi cổ đông thiểu số và ngăn giao dịch tư lợi gắn chặt với chuẩn mực đạo đức.',
      },
      {
        ch: 45,
        note: 'Đánh đổi giữa huy động vốn cổ phần pha loãng với sử dụng đòn bẩy nợ vay ngân hàng.',
      },
      {
        ch: 47,
        note: 'Kỷ luật phân bổ vốn đầu tư hạn chế hành vi xây dựng đế chế riêng của ban điều hành.',
      },
    ],
    libraryLinks: [
      {
        href: '/accounting/#ch8',
        label: 'Nguyên lý kế toán · Bài 08: Gian lận & kiểm soát nội bộ',
      },
    ],
    traps: [
      {
        title: 'Nhầm chuyển nhượng cổ phần thứ cấp là tăng vốn cho công ty',
        detail:
          'Tiền mua cổ phần hiện hữu thuộc về người bán; công ty không tăng thêm tiền mặt hay năng lực đầu tư nào từ giao dịch này.',
      },
      {
        title: 'Tưởng nắm trên 50% cổ phần là toàn quyền thông qua mọi nghị quyết',
        detail:
          'Điều lệ doanh nghiệp và luật thường đặt ngưỡng biểu quyết đặc biệt $65\\%$–$75\\%$ hoặc quyền phủ quyết của cổ đông ưu đãi đối với sửa điều lệ và M&A.',
      },
      {
        title: 'Cắt giảm chi phí giám sát để tăng lợi nhuận ngắn hạn',
        detail:
          'Thiếu Ủy ban Kiểm toán độc lập và kiểm tra giá thị trường chỉ tiết kiệm một phần phí kiểm soát nhỏ nhưng mở đường cho tổn thất rút ruột gấp nhiều lần.',
      },
    ],
    miniCase: {
      company: 'CTCP Công nghệ Vận tải SmartPort',
      industry: 'Logistics Cảng biển & Doanh nghiệp niêm yết',
      scenario:
        'SmartPort có $40\\%$ cổ phần do nhóm sáng lập nắm giữ và $60\\%$ thuộc cổ đông đại chúng. Tổng giám đốc (thuộc nhóm sáng lập) trình phương án thuê phần mềm điều phối bãi container trị giá $14$ tỷ đồng/năm từ một công ty tư nhân do người thân sở hữu, trong khi giá thị trường cho giải pháp tương đương là $9$ tỷ đồng/năm. Nếu thuê Ủy ban Kiểm toán và thẩm định giá độc lập tốn $0{,}6$ tỷ đồng/năm, khoản chênh lệch giá $5$ tỷ đồng/năm sẽ bị chặn hoàn toàn.',
      question:
        'Theo mô hình chi phí đại diện Jensen & Meckling và thông lệ quản trị công ty, cơ chế xử lý nào tối ưu nhất?',
      options: [
        'Cho phép Tổng giám đốc tự ký hợp đồng $14$ tỷ vì nhóm sáng lập là cổ đông lớn nhất và am hiểu phần mềm.',
        'Áp dụng quy trình phê duyệt giao dịch bên liên quan: người liên quan rút khỏi biểu quyết, Ủy ban Kiểm toán độc lập đối chiếu giá thị trường $9$ tỷ (tốn $0{,}6$ tỷ giám sát) để giảm tổng chi phí đại diện từ $5{,}0$ xuống $0{,}6$ tỷ/năm.',
        'Cấm mọi giao dịch thuê ngoài và tự tuyển đội lập trình nội bộ tốn $16$ tỷ đồng/năm để tránh thủ tục RPT.',
        'Không thuê thẩm định $0{,}6$ tỷ đồng để tránh làm giảm lợi nhuận kế toán trên báo cáo quý hiện tại.',
      ],
      correct: 1,
      feedback: [
        'Sai nguyên tắc quản trị. Đây là hình thức rút ruột (Tunneling) cổ đông đại chúng, chuyển $5$ tỷ đồng lợi nhuận công ty sang công ty sân sau.',
        'Chính xác. Bỏ $0{,}6$ tỷ chi phí giám sát giúp chặn $5{,}0$ tỷ tổn thất còn lại, mang lại giá trị bảo vệ ròng $4{,}4$ tỷ/năm cho toàn bộ cổ đông.',
        'Lãng phí nguồn lực. Giải pháp nội bộ tốn $16$ tỷ đắt hơn $7$ tỷ so với giá thị trường chuẩn $9$ tỷ.',
        'Thiển cận. Tiết kiệm $0{,}6$ tỷ phí giám sát làm công ty thiệt hại tới $5{,}0$ tỷ đồng giá trị dòng tiền thật mỗi năm.',
      ],
      solutionSteps: [
        'Nhận diện xung đột lợi ích: Hợp đồng $14$ tỷ cao hơn giá thị trường $9$ tỷ tạo tổn thất chuyển dịch lợi ích (Tunneling) $L_{\\text{còn lại}} = 5{,}0$ tỷ đồng/năm nếu không có kiểm soát.',
        'So sánh tổng chi phí đại diện: Khi không giám sát, $AC = 0 + 0 + 5{,}0 = 5{,}0$ tỷ. Khi kích hoạt Ủy ban Kiểm toán và thẩm định độc lập, $AC = 0{,}6 + 0 + 0 = 0{,}6$ tỷ (tiết kiệm ròng $4{,}4$ tỷ đồng/năm).',
        'Áp dụng thủ tục chuẩn mực: Khai báo quan hệ, miễn nhiệm quyền biểu quyết của bên liên quan, công bố thông tin RPT và lấy biểu quyết đa số cổ đông không liên quan.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Nghiên cứu kinh điển của La Porta, Lopez-de-Silanes, Shleifer và Vishny (2000) chỉ ra ở các nền kinh tế có sở hữu tập trung cao, chỉ số bảo vệ cổ đông thiểu số khỏi giao dịch tư lợi (anti-self-dealing index) tương quan thuận trực tiếp với định giá thị trường và khả năng phát triển thị trường vốn.',
    },
  },
  {
    title: 'Đạo đức và các bên liên quan',
    en: 'Ethics, stakeholders & sustainability',
    question:
      'Chọn bao bì cho một sự kiện. Ngân sách 15 triệu. Hợp đồng yêu cầu đo lượng rác còn lại sau thu hồi và giảm xuống dưới 100 kg.',
    metrics: ['Chi triệu đồng', 'Rác kg'],
    options: [
      {
        label: 'Mua loại dùng một lần giá thấp',
        values: [9, 210],
        reason: 'Giá mua rẻ nhưng vượt giới hạn rác. Chi phí thu dọn của địa phương chưa xuất hiện trên hóa đơn.',
      },
      {
        label: 'Dùng cốc đặt cọc và rửa tập trung',
        values: [14, 65],
        reason:
          'Hệ thống hoàn cốc giảm lượng bỏ đi. Cần kiểm tra vệ sinh, nước rửa và tỷ lệ cốc mất trước khi nhân rộng.',
      },
    ],
    best: 1,
    why: 'Chỉ kết luận về lượng rác theo phạm vi đã đo. Muốn so dấu chân môi trường tổng thể cần tính vòng đời và số vòng tái sử dụng.',
    intuition:
      'Hóa đơn giá rẻ thường đẩy ngoại ứng môi trường và phí xử lý sang cộng đồng, chỉ lộ ra khi bị phạt hợp đồng hoặc tẩy chay. Quản trị bền vững đòi hỏi bảo vệ các nhóm yếu thế ít quyền lực và đo đồng thời tổng phát thải lẫn cường độ trên toàn vòng đời.',
    mechanisms: [
      {
        heading: 'Mô hình Stakeholder Salience (Mitchell, Agle & Wood)',
        body: 'Bản đồ lợi ích xếp hạng các bên liên quan theo ba thuộc tính: **Quyền lực (Power)**, **Tính chính đáng (Legitimacy)** và **Tính khẩn cấp (Urgency)**. Tùy mức giao thoa mà đối tượng thuộc nhóm tiềm ẩn (1 thuộc tính), kỳ vọng (2 thuộc tính) hoặc quyết định (đủ cả 3 thuộc tính).',
        points: [
          '**Bẫy thiên lệch quyền lực:** Chỉ ưu tiên bên có Quyền lực cao (cổ đông lớn, cơ quan quản lý) dễ đẩy rủi ro sang lao động thời vụ hoặc cộng đồng quanh nhà máy.',
          '**Rủi ro bùng phát trễ:** Thiệt hại tích tụ ở nhóm có Legitimacy và Urgency cao thường chuyển thành đình công, tẩy chay hoặc siết quy định đột ngột.',
        ],
      },
      {
        heading: 'Ba phép thử đạo đức: Vị lợi, Nghĩa vụ và Công bằng',
        body: 'Một quyết định quản trị chỉ đạt chuẩn đạo đức khi vượt qua đồng thời ba bộ lọc độc lập, vì mỗi khung khắc phục điểm mù của hai khung còn lại.',
        points: [
          '**Vị lợi (Utilitarian):** Tổng lợi ích ròng cho toàn xã hội phải dương, song dễ bỏ sót tổn hại tập trung vào một nhóm thiểu số.',
          '**Nghĩa vụ & Công bằng (Deontological & Justice):** Bảo vệ quyền bất khả xâm phạm (an toàn lao động, quyền riêng tư, thông tin trung thực) và bảo đảm công bằng phân phối lẫn kênh khiếu nại minh bạch.',
        ],
      },
      {
        heading: 'Kế toán Carbon (Scope 1, 2, 3) và Nghịch lý Cường độ',
        body: 'Chuẩn GHG Protocol phân tách kiểm kê thành **Scope 1** (phát thải trực tiếp từ lò đốt, đội xe), **Scope 2** (điện, hơi mua ngoài) và **Scope 3** (chuỗi cung ứng thượng nguồn và sử dụng, thải bỏ hạ nguồn).',
        points: [
          '**Nghịch lý cường độ:** Giảm phát thải trên mỗi đơn vị sản phẩm không làm giảm tổng lượng khí thải tuyệt đối nếu tốc độ tăng trưởng sản lượng vượt quá mức giảm cường độ.',
          '**Chống tẩy xanh (Greenwashing):** Doanh nghiệp phải khóa ranh giới kiểm kê, năm gốc, người chịu trách nhiệm dữ liệu và công bố đồng thời cả cường độ lẫn tổng phát thải.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tổng phát thải tuyệt đối và Cường độ phát thải',
        math: 'E_{\\text{tổng}} = E_1 + E_2 + E_3 = I_c \\times Q \\quad ; \\quad 1 + g_E = (1 + g_I)(1 + g_Q)',
        vars: '$E_1, E_2, E_3$ là phát thải Scope 1, 2, 3; $I_c$ là cường độ trên đơn vị $Q$; $g_E, g_I, g_Q$ là tỷ lệ thay đổi.',
        rule: 'Tổng phát thải chỉ giảm ($g_E < 0$) khi $(1 + g_I)(1 + g_Q) < 1$.',
      },
      {
        name: 'Chi phí xã hội toàn phần và Ngoại ứng nội hóa',
        math: 'C_{\\text{xã hội}} = C_{\\text{hóa đơn}} + C_{\\text{ngoại ứng}}',
        vars: '$C_{\\text{hóa đơn}}$ là chi phí ghi sổ; $C_{\\text{ngoại ứng}}$ là thiệt hại môi trường và xã hội đẩy ra ngoài.',
        rule: 'Thuế carbon và hạn mức xả thải biến dần $C_{\\text{ngoại ứng}}$ thành chi phí tiền mặt.',
      },
    ],
    workedExample: {
      company: 'Nhà máy Vật liệu Xi măng Bình Minh',
      industry: 'Sản xuất Vật liệu Xây dựng',
      setup:
        'Năm gốc $2024$, Bình Minh sản xuất $500.000$ tấn với Scope 1+2 bằng $360.000$ tấn $\\text{CO}_2\\text{e}$ (cường độ $0{,}720$ tấn/tấn) và Scope 3 vận tải bằng $90.000$ tấn ($0{,}180$ tấn/tấn). Năm $2025$, nâng cấp lò giúp giảm $10\\%$ cường độ Scope 1+2 nhưng sản lượng tăng $20\\%$ lên $600.000$ tấn; cường độ Scope 3 không đổi.',
      steps: [
        {
          label: 'Bước 1 — Tính Scope 1+2 năm 2025',
          detail:
            'Cường độ mới $I_1 = 0{,}720 \\times 0{,}90 = 0{,}648$ tấn/tấn, nhưng tổng Scope 1+2 tăng lên $0{,}648 \\times 600.000 = 388.800$ tấn ($0{,}90 \\times 1{,}20 = 1{,}08$, tức $+8{,}0\\%$).',
        },
        {
          label: 'Bước 2 — Cộng Scope 3 toàn phần',
          detail:
            'Scope 3 tăng theo sản lượng lên $0{,}180 \\times 600.000 = 108.000$ tấn ($+20\\%$), đẩy tổng Scope 1+2+3 từ $450.000$ lên $496.800$ tấn ($+10{,}4\\%$).',
        },
        {
          label: 'Bước 3 — Lượng hóa chi phí hạn mức carbon',
          detail:
            'Với phí $500$ nghìn đ/tấn cho phần Scope 1+2 vượt $360.000$ tấn, chi phí tuân thủ phát sinh $(388.800 - 360.000) \\times 0{,}5 = 14{,}4$ tỷ đồng.',
        },
      ],
      table: {
        caption: 'Kiểm kê phát thải tại Nhà máy Bình Minh (2024 vs 2025)',
        headers: ['Hạng mục', 'Năm 2024', 'Năm 2025', 'Biến động'],
        rows: [
          ['Sản lượng (tấn)', '500.000', '600.000', '+20,0%'],
          ['Cường độ Scope 1+2', '0,720', '0,648', '−10,0%'],
          ['Tổng Scope 1+2 (tấn CO2e)', '360.000', '388.800', '+8,0%'],
          ['Scope 3 đầu vào (tấn CO2e)', '90.000', '108.000', '+20,0%'],
          ['Tổng Scope 1+2+3', '450.000', '496.800', '+10,4%'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Giảm $10\\%$ cường độ không ngăn được tổng Scope 1+2 tăng $8{,}0\\%$ (toàn phần $+10{,}4\\%$); báo cáo ESG phải công bố cả hai số liệu và dự phòng $14{,}4$ tỷ phí carbon.',
    },
    links: [
      {
        ch: 4,
        note: 'Hội đồng quản trị và hệ thống kiểm soát nội bộ chịu trách nhiệm xác thực số liệu ESG công bố.',
      },
      {
        ch: 37,
        note: 'Cắt giảm Scope 3 đòi hỏi hợp tác tái thiết kế bao bì, vận tải và tiêu chuẩn hóa nhà cung ứng.',
      },
      {
        ch: 15,
        note: 'Tích hợp chỉ số bền vững vào Thẻ điểm cân bằng để tránh mục tiêu môi trường bị gạt ra rìa.',
      },
    ],
    libraryLinks: [
      {
        href: '/accounting/#ch29',
        label: 'Nguyên lý kế toán · Bài 29: Báo cáo phát triển bền vững',
      },
    ],
    traps: [
      {
        title: 'Đánh tráo giảm cường độ đơn vị thành giảm phát thải tuyệt đối',
        detail:
          'Chỉ nêu tỷ lệ giảm trên mỗi sản phẩm khi sản lượng tăng nhanh dễ che giấu việc tổng khí thải đổ vào khí quyển vẫn tăng mạnh.',
      },
      {
        title: 'Bỏ quên Scope 3 để làm đẹp báo cáo môi trường',
        detail:
          'Chỉ đo điện văn phòng (Scope 2) trong khi đẩy gia công ô nhiễm hoặc bao bì khó tái chế ra nhà cung cấp tạo sai lệch lớn về dấu chân thật.',
      },
      {
        title: 'Dùng phép thử Vị lợi biện minh cho vi phạm quyền cá nhân',
        detail:
          'Lợi ích tài chính gộp lớn cho cổ đông và khách hàng không thể hợp thức hóa việc tước quyền an toàn lao động hoặc ẩn kênh khiếu nại của người yếu thế.',
      },
    ],
    miniCase: {
      company: 'Nền tảng Giao vận XanhMove',
      industry: 'Logistics đô thị & Công nghệ vận tải',
      scenario:
        'XanhMove vận hành đội $2.000$ tài xế giao hàng bằng xe máy xăng. Nhờ thuật toán ghép tuyến, cường độ phát thải trên mỗi đơn hàng giảm $12\\%$, nhưng số đơn tăng $25\\%$ khiến tổng phát thải Scope 1 tăng từ $4.000$ lên $4.400$ tấn $\\text{CO}_2\\text{e}$ ($+10\\%$). Truyền thông dự định chỉ đăng tiêu đề "Giảm 12% phát thải nhờ ghép tuyến". Song song, thuật toán rút thời gian giao tối đa làm tỷ lệ tai nạn của tài xế thời vụ tăng lên nhưng ứng dụng lại ẩn nút khiếu nại phạt trễ.',
      question:
        'Đánh giá nào chính xác nhất theo mô hình Stakeholder Salience, ba phép thử đạo đức và kế toán carbon?',
      options: [
        'Thông cáo hoàn toàn chính xác vì cường độ trên mỗi đơn đã giảm $12\\%$ và tổng doanh thu công ty tăng.',
        'Thông cáo gây hiểu nhầm vì thiếu mức tăng tuyệt đối $10\\%$ Scope 1; đồng thời thuật toán ép thời gian giao vi phạm phép thử Quyền và Công bằng đối với nhóm tài xế có tính chính đáng – khẩn cấp cao nhưng quyền lực thấp.',
        'Chỉ cần báo cáo điện tiêu thụ tại trụ sở (Scope 2) vì tài xế sử dụng phương tiện cá nhân không thuộc trách nhiệm XanhMove.',
        'Theo mô hình Mitchell, Agle & Wood, tài xế thời vụ có quyền lực thấp nên doanh nghiệp chỉ cần ưu tiên nhà đầu tư và khách hàng.',
      ],
      correct: 1,
      feedback: [
        'Tẩy xanh số liệu. $0{,}88 \\times 1{,}25 = 1{,}10$ chứng tỏ tổng khí thải thực tế tăng $10\\%$, không thể chỉ trích dẫn mức giảm cường độ $12\\%$.',
        'Chính xác. Báo cáo minh bạch phải song hành tổng và cường độ; đồng thời chính sách an toàn và quyền khiếu nại của tài xế là nghĩa vụ đạo đức không thể đánh đổi lấy tốc độ giao hàng.',
        'Sai phạm vi kiểm kê. Đội xe chạy trực tiếp dưới sự điều phối thuật toán và tạo ra dịch vụ lõi của doanh nghiệp cần được kiểm kê minh bạch theo chuẩn GHG.',
        'Hiểu sai mô hình Salience. Nhóm thiếu quyền lực (Dependent Stakeholders) vẫn có tính chính đáng và khẩn cấp cao; bỏ qua họ sẽ gây khủng hoảng pháp lý và đình công.',
      ],
      solutionSteps: [
        'Kiểm tra toán học phát thải: $1 + g_E = (1 - 0{,}12)(1 + 0{,}25) = 0{,}88 \\times 1{,}25 = 1{,}10$, tức tổng phát thải Scope 1 tăng từ $4.000$ lên $4.400$ tấn ($+10\\%$).',
        'Áp dụng 3 phép thử đạo đức: Thuật toán rút thời gian có thể làm tăng tổng tiện ích giao nhanh (Vị lợi bề mặt), nhưng đẩy rủi ro tai nạn và bịt quyền khiếu nại vi phạm trực diện phép thử Quyền an toàn và Công bằng quy trình.',
        'Định vị Stakeholder Salience: Tài xế thời vụ có Legitimacy và Urgency cao dù Power đơn lẻ thấp; quản trị bền vững phải mở kênh khiếu nại độc lập và nới khung thời gian giao an toàn.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Chuẩn mực công bố khí hậu IFRS S2 của ISSB yêu cầu doanh nghiệp báo cáo đồng thời tổng phát thải Scope 1, 2, 3 theo đơn vị tuyệt đối và cường độ, kèm giải trình mức độ phơi nhiễm trước rủi ro chuyển đổi (thuế carbon, giới hạn xe xăng đô thị).',
    },
  },
  {
    title: 'Kinh doanh quốc tế',
    en: 'Global business & entry modes',
    question:
      'Mộc muốn thử thị trường mới trong 6 tháng với ngân sách tối đa 600 triệu. Cần ít nhất 20 điểm bán và chưa muốn sở hữu nhà máy tại nước ngoài.',
    metrics: ['Vốn triệu đồng', 'Điểm bán'],
    options: [
      {
        label: 'Xuất khẩu qua nhà phân phối',
        values: [420, 25],
        reason:
          'Đạt độ phủ ban đầu nhưng ít dữ liệu người mua cuối. Hợp đồng cần quyền nhận dữ liệu bán ra và quy định tồn kho.',
      },
      {
        label: 'Tự mở chi nhánh bán lẻ',
        values: [920, 8],
        reason:
          'Kiểm soát trải nghiệm tốt hơn nhưng phải chịu vốn cố định, tuyển dụng và pháp lý sở tại.',
      },
    ],
    best: 0,
    why: 'Xuất khẩu giữ quyền rút lui khi cầu chưa chắc chắn. Thiết lập mốc đánh giá doanh số bán thực và biên sau logistics trước khi mở rộng.',
    intuition:
      'Thâm nhập quốc tế là bài toán đánh đổi giữa quyền kiểm soát và chi phí rút lui khi nhu cầu chưa kiểm chứng. Giao thương sinh lợi từ chênh lệch chi phí cơ hội tương đối, nhưng lựa chọn phương thức phải khớp khoảng cách CAGE, giá tới đích (Total Landed Cost) và mức phơi nhiễm tỷ giá.',
    mechanisms: [
      {
        heading: 'Lợi thế so sánh Ricardo và Giá tới đích (Total Landed Cost)',
        body: '**David Ricardo** chứng minh hai nước vẫn cùng có lợi khi chuyên môn hóa theo **chi phí cơ hội tương đối**, ngay cả khi một nước có năng suất tuyệt đối cao hơn ở mọi ngành. Ở cấp hợp đồng, lợi thế chỉ thành tiền nếu vượt **Giá tới đích (Total Landed Cost)**.',
        points: [
          '**Cấu phần giá tới đích:** Giá xuất xưởng FOB, cước và bảo hiểm (CIF), thuế nhập khẩu trên CIF, phí kiểm định kỹ thuật (TBT/SPS) và lưu kho.',
          '**Rào cản phi thuế:** Hạn ngạch và thời gian thông quan kéo dài có thể xóa sạch chênh lệch chi phí sản xuất.',
        ],
      },
      {
        heading: 'Khoảng cách CAGE (Ghemawat) và 5 Phương thức thâm nhập',
        body: 'Khung **CAGE** đo khoảng cách **Văn hóa (Cultural)**, **Hành chính (Administrative)**, **Địa lý (Geographic)** và **Kinh tế (Economic)** để chọn giữa 5 phương thức thâm nhập thị trường.',
        points: [
          '**Xuất khẩu (Export):** Vốn thấp, giữ quyền rút lui nhanh, bảo vệ lõi công nghệ nhưng ít dữ liệu người mua cuối.',
          '**Cấp phép (Licensing) & Nhượng quyền (Franchising):** Đòn bẩy vốn đối tác nhanh nhưng rủi ro rò rỉ IP và chuẩn chất lượng; **Liên doanh (JV)** chia sẻ vốn lẫn quyền lực; **Greenfield FDI** kiểm soát tối đa nhưng chôn vốn và chi phí rút lui rất cao.',
        ],
      },
      {
        heading: 'Phơi nhiễm tỷ giá giao dịch (FX Exposure) và phòng ngừa',
        body: 'Chênh lệch tỷ giá giữa ngày ghi nhận và thanh toán khoản phải thu/trả ngoại tệ đi thẳng vào lãi lỗ theo **IAS 21**.',
        points: [
          '**Phòng ngừa tự nhiên (Natural Hedge):** Đối ứng dòng thu và chi cùng ngoại tệ để tự triệt tiêu rủi ro trùng khớp.',
          '**Hợp đồng kỳ hạn (Forward):** Khóa tỷ giá trước cho phần phơi nhiễm ròng để bảo vệ biên lợi nhuận.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Chi phí cơ hội và Khung tỷ giá trao đổi (Ricardo)',
        math: 'OC_X = \\frac{a_X}{a_Y} \\quad ; \\quad OC_X^{(1)} < P_{\\text{trao đổi}} < OC_X^{(2)}',
        vars: '$a_X, a_Y$ là giờ công cho 1 đơn vị $X, Y$; $OC_X$ là lượng $Y$ đánh đổi cho 1 đơn vị $X$.',
        rule: 'Mỗi nước xuất khẩu hàng có $OC$ thấp hơn; cả hai cùng có lợi khi tỷ giá đổi nằm giữa hai ngưỡng $OC$.',
      },
      {
        name: 'Giá tới đích toàn phần (Total Landed Cost)',
        math: 'TLC = \\text{Giá FOB} + C_{\\text{vận tải và bảo hiểm}} + \\text{Thuế nhập khẩu} + C_{\\text{tuân thủ và lưu kho}}',
        vars: '$\\text{Giá FOB} + C_{\\text{vận tải và bảo hiểm}} = \\text{CIF}$; thuế nhập khẩu thường tính trên giá CIF.',
        rule: 'So sánh cạnh tranh tại thị trường đích dựa trên $TLC$, tuyệt đối không lấy giá FOB.',
      },
      {
        name: 'Tác động tỷ giá trên phơi nhiễm ngoại tệ ròng',
        math: '\\Delta V_{\\text{VND}} = \\left(Q_{\\text{thu FX}} - Q_{\\text{chi FX}}\\right) \\times \\left(S_1 - S_0\\right)',
        vars: '$Q_{\\text{thu FX}} - Q_{\\text{chi FX}}$ là phơi nhiễm ròng; $S_0, S_1$ là tỷ giá ghi nhận và thanh toán.',
        rule: 'Chỉ mua forward cho phần phơi nhiễm ròng sau khi trừ đối ứng tự nhiên.',
      },
    ],
    workedExample: {
      company: 'Tập đoàn Xuất khẩu Việt Thái',
      industry: 'Dệt may kỹ thuật & Thương mại quốc tế',
      setup:
        'Việt Nam ($2.400$ giờ/tháng) và Đức ($1.200$ giờ/tháng) làm **Áo kỹ thuật** và **Cảm biến**. Đức cần $2$h/Áo và $4$h/Cảm biến (hơn tuyệt đối cả hai); Việt Nam cần $3$h/Áo và $12$h/Cảm biến. Trước thương mại, mỗi nước chia $50\\%$ giờ cho mỗi ngành. Với tỷ giá $1\\text{ Cảm biến} = 3\\text{ Áo}$, Việt Nam xuất $360$ Áo thu $36.000$ USD (FOB $80$, CIF cộng $4$, thuế $8\\%$ CIF, kiểm định $1{,}28$ USD/áo).',
      steps: [
        {
          label: 'Bước 1 — So chi phí cơ hội tương đối',
          detail:
            'Tại Việt Nam, $1$ Áo tốn $3/12 = 0{,}25$ Cảm biến ($< 2/4 = 0{,}50$ của Đức) nên Việt Nam có lợi thế so sánh về Áo, còn Đức có lợi thế so sánh về Cảm biến ($2{,}0 < 4{,}0$ Áo).',
        },
        {
          label: 'Bước 2 — Chứng minh lợi ích thương mại',
          detail:
            'Tự cấp: VN làm $400$ Áo + $100$ CB; Đức làm $300$ Áo + $150$ CB (tổng $700$ Áo, $250$ CB). Chuyên môn hóa: VN làm $800$ Áo, Đức làm $300$ CB. Đổi $360$ Áo lấy $120$ CB giúp VN đạt $440$ Áo ($+40$) và $120$ CB ($+20$); Đức đạt $360$ Áo ($+60$) và $180$ CB ($+30$).',
        },
        {
          label: 'Bước 3 — Tính Landed Cost và rủi ro tỷ giá',
          detail:
            'CIF $= 84$ USD, thuế $8\\% = 6{,}72$ USD, kiểm định $1{,}28$ USD cho $TLC = 92{,}0$ USD/áo. Nếu tỷ giá giảm $25.400 \\to 24.800$, khoản thu $36.000$ USD lỗ $21{,}6$ triệu đồng nếu không chốt forward.',
        },
      ],
      table: {
        caption: 'Lợi thế so sánh Ricardo (Việt Nam 2.400h vs Đức 1.200h)',
        headers: ['Quốc gia', 'Giờ/Áo', 'Giờ/CB', 'OC 1 Áo', 'Tự cấp (Áo/CB)', 'Sau giao thương'],
        rows: [
          ['Việt Nam', '3h', '12h', '0,25 CB', '400 / 100', '440 / 120 (+40/+20)'],
          ['Đức', '2h', '4h', '0,50 CB', '300 / 150', '360 / 180 (+60/+30)'],
          ['Thế giới', '—', '—', '1 CB = 3 Áo', '700 / 250', '800 / 300 (+100/+50)'],
        ],
        hasTotal: true,
        alignText: true,
      },
      conclusion:
        'Chuyên môn hóa theo chi phí cơ hội tạo thêm $+100$ Áo và $+50$ Cảm biến bất chấp chênh lệch tuyệt đối; hợp đồng cần định giá trên $TLC = 92$ USD và khóa tỷ giá kỳ hạn.',
    },
    links: [
      {
        ch: 9,
        note: 'Đánh giá rào cản thương mại, quy định kỹ thuật và áp lực cạnh tranh tại quốc gia đích.',
      },
      {
        ch: 37,
        note: 'Quản trị thời gian vận tải biển, tồn kho trên đường và rủi ro đứt gãy chuỗi cung ứng xuyên biên giới.',
      },
      {
        ch: 45,
        note: 'Sử dụng công cụ tài chính, bảo lãnh thanh toán quốc tế (L/C) và phòng ngừa rủi ro tỷ giá.',
      },
    ],
    libraryLinks: [
      {
        href: '/accounting/#ch35',
        label: 'Nguyên lý kế toán · Bài 35: Ngoại tệ (IAS 21)',
      },
    ],
    traps: [
      {
        title: 'Nhầm lợi thế tuyệt đối với lợi thế so sánh',
        detail:
          'Một quốc gia có thể làm mọi mặt hàng với ít giờ công hơn nhưng vẫn có lợi khi nhập khẩu mặt hàng có chi phí cơ hội nội địa cao hơn đối tác.',
      },
      {
        title: 'Lấy giá xuất xưởng FOB để dự báo khả năng cạnh tranh tại thị trường đích',
        detail:
          'Cước vận tải tăng đột biến, thuế nhập khẩu trên CIF và phí đạt chuẩn kỹ thuật địa phương có thể đẩy Total Landed Cost vượt trần giá bán lẻ.',
      },
      {
        title: 'Gán khuôn mẫu văn hóa quốc gia cho mọi khách hàng hoặc đối tác',
        detail:
          'Khoảng cách CAGE cảnh báo rủi ro cấu trúc ở cấp thị trường, nhưng đàm phán thực tế phải quan sát chuẩn mực doanh nghiệp và dữ liệu thử nghiệm địa phương.',
      },
    ],
    miniCase: {
      company: 'Công ty Thiết bị Điện thông minh LumiTech VN',
      industry: 'Phần cứng IoT & Xuất khẩu B2B',
      scenario:
        'LumiTech VN muốn thâm nhập thị trường Đức với ngân sách năm đầu tối đa $8$ tỷ đồng, lõi firmware độc quyền nhạy cảm về sở hữu trí tuệ (IP), và khoảng cách CAGE lớn ở chuẩn kỹ thuật điện CE (Administrative) cùng ngôn ngữ hỗ trợ (Cultural). Đơn hàng thử $5.000$ bộ có giá FOB $60$ USD/bộ, cước bảo hiểm $6$ USD/bộ, thuế nhập khẩu $5\\%$ trên CIF, phí kiểm định CE và lưu kho địa phương $4{,}7$ USD/bộ. Hợp đồng thu $450.000$ USD sau 90 ngày, trong khi công ty có khoản phải trả nhập chip cùng kỳ hạn là $270.000$ USD.',
      question:
        'Kết hợp khung CAGE, 5 phương thức thâm nhập, giá tới đích và phòng ngừa tỷ giá, phương án nào đúng nhất?',
      options: [
        'Mở nhà máy Greenfield FDI tại Đức ngay năm đầu để kiểm soát hoàn toàn IP và tính $TLC = 69{,}3$ USD/bộ.',
        'Xuất khẩu qua nhà phân phối kỹ thuật đạt chuẩn CE để giữ IP tại Việt Nam trong trần vốn $8$ tỷ; tính đúng $TLC = 74{,}0$ USD/bộ và chỉ cần mua hợp đồng kỳ hạn cho phơi nhiễm FX ròng $180.000$ USD.',
        'Cấp phép (Licensing) toàn bộ mã nguồn firmware cho đối tác Đức sản xuất và chốt hợp đồng kỳ hạn cho toàn bộ $450.000$ USD.',
        'Nhượng quyền thương hiệu để thu phí cố định và bỏ qua chi phí kiểm định CE vì hàng đã đạt chuẩn Việt Nam.',
      ],
      correct: 1,
      feedback: [
        'Vượt ngân sách và sai $TLC$. Greenfield FDI vượt xa $8$ tỷ với chi phí rút lui cao; ngoài ra $69{,}3$ mới tính tới thuế nhập khẩu, bỏ sót $4{,}7$ USD phí CE và lưu kho.',
        'Chính xác. Xuất khẩu qua nhà phân phối giữ quyền rút lui linh hoạt và không lộ mã nguồn firmware; $TLC = 60 + 6 + 3{,}3 + 4{,}7 = 74{,}0$ USD/bộ; khoản chi chip $270.000$ USD tạo phòng ngừa tự nhiên $60\\%$.',
        'Rủi ro mất IP rất cao và phòng ngừa thừa $270.000$ USD. Cấp phép công nghệ lõi dễ tạo đối thủ cạnh tranh trực tiếp; chốt forward cả $450.000$ USD làm phát sinh chi phí dư trên phần đã đối ứng tự nhiên.',
        'Sai quy định CAGE hành chính. Thiết bị điện muốn lưu thông tại Đức bắt buộc đạt chứng nhận CE bất kể tiêu chuẩn nội địa.',
      ],
      solutionSteps: [
        'Tính Total Landed Cost: Giá CIF $= 60 + 6 = 66{,}0$ USD. Thuế nhập khẩu $= 5\\% \\times 66{,}0 = 3{,}3$ USD. Cộng phí CE và lưu kho $4{,}7$ USD cho $TLC = 66{,}0 + 3{,}3 + 4{,}7 = 74{,}0$ USD/bộ.',
        'Phòng ngừa tỷ giá thông minh: Khoản thu $450.000$ USD và khoản chi nhập chip $270.000$ USD cùng bằng USD tự bù trừ lẫn nhau (Natural Hedge), chỉ còn $450.000 - 270.000 = 180.000$ USD phơi nhiễm ròng cần khóa kỳ hạn.',
        'Chọn phương thức theo CAGE và ngân sách: Với vốn $\\le 8$ tỷ và yêu cầu bảo mật firmware cao, Xuất khẩu qua nhà phân phối đạt chuẩn CE tối ưu hơn Licensing/Franchising (rủi ro rò rỉ IP) và JV/Greenfield (cam kết vốn và chi phí rút lui lớn).',
      ],
      solutionTable: {
        caption: 'So sánh 5 phương thức thâm nhập thị trường quốc tế',
        headers: ['Phương thức', 'Cam kết vốn', 'Quyền kiểm soát', 'Rủi ro rò rỉ IP', 'Chi phí rút lui & Bối cảnh phù hợp'],
        rows: [
          ['Xuất khẩu (Export)', 'Thấp', 'Thấp – Trung bình', 'Thấp (giữ lõi tại nội địa)', 'Thấp; thử nghiệm thị trường ngân sách hạn chế'],
          ['Cấp phép (Licensing)', 'Rất thấp', 'Thấp', 'Rất cao', 'Thấp; phù hợp công nghệ phụ hoặc thị trường đóng'],
          ['Nhượng quyền (Franchising)', 'Thấp', 'Trung bình (qua chuẩn)', 'Trung bình – Cao', 'Thấp; dịch vụ bán lẻ chuẩn hóa cao'],
          ['Liên doanh (Joint Venture)', 'Trung bình – Cao', 'Chia sẻ (dễ xung đột)', 'Cao với đối tác', 'Cao; khi luật sở tại buộc có đối tác nội'],
          ['Đầu tư mới 100% (Greenfield FDI)', 'Rất cao', 'Tối đa', 'Rất thấp', 'Rất cao; quy mô cầu đã kiểm chứng, bảo vệ IP lõi'],
        ],
        hasTotal: false,
        alignText: true,
      },
      universityExtension:
        'Mở rộng bậc đại học: Khung OLI của John Dunning (Ownership – Location – Internalization) giải thích doanh nghiệp chỉ chọn Greenfield FDI thay vì Xuất khẩu hoặc Licensing khi đồng thời sở hữu lợi thế công nghệ độc quyền (O), lợi thế địa điểm nước sở tại (L) và chi phí giao dịch bảo vệ bí quyết qua hợp đồng thị trường quá đắt đỏ nên buộc phải nội bộ hóa (I).',
    },
  },
  {
    title: 'Khởi nghiệp và mô hình kinh doanh',
    en: 'Entrepreneurship & business models',
    question:
      'Mộc thử dịch vụ cà phê định kỳ cho văn phòng. Có 30 triệu và cần ít nhất 5 khách trả tiền trước khi mua máy mới. Cách nào kiểm tra nhu cầu thật?',
    metrics: ['Chi triệu đồng', 'Đơn trả tiền'],
    options: [
      {
        label: 'Mở trang giới thiệu và hỏi ý định',
        values: [8, 0],
        reason:
          'Có 300 người bấm quan tâm. Không có bước thanh toán nên chưa kiểm tra được khả năng chuyển đổi sang mua thật.',
      },
      {
        label: 'Giao thử thủ công có thu phí',
        values: [24, 7],
        reason:
          'Bảy văn phòng đặt thử, ba nơi gia hạn tuần sau. Cần đo chi phí phục vụ từng tuyến và tiếp tục theo dõi giữ chân.',
      },
    ],
    best: 1,
    why: 'Khách trả tiền là bằng chứng mạnh hơn khi giả thuyết liên quan mức sẵn lòng chi trả. Bảy đơn vẫn chưa đủ chứng minh mô hình có thể mở rộng.',
    intuition:
      'Khởi nghiệp giai đoạn đầu là chuỗi thí nghiệm nhằm bác bỏ giả thuyết rủi ro nhất trước khi chôn vốn cố định. Chỉ thanh toán thật và gia hạn kỳ sau mới chứng minh cầu lặp lại, trong khi các chỉ số kinh tế đơn vị quyết định việc tăng tốc sẽ tạo lãi hay làm cạn tiền nhanh hơn.',
    mechanisms: [
      {
        heading: 'Liên kết kinh tế đơn vị qua 9 khối Business Model Canvas',
        body: 'Business Model Canvas (**Alexander Osterwalder**) không phải bản liệt kê tĩnh mà nối hai vế cân bằng tài chính: vế phải (Phân khúc, Đề xuất giá trị, Kênh, Quan hệ khách hàng, Dòng thu) quyết định doanh thu lặp lại $ARPU$ và tỷ lệ giữ chân; vế trái (Hoạt động chính, Nguồn lực, Đối tác, Cấu trúc chi phí) quyết định biên gộp $GM\\%$ và chi phí thu hút $CAC$.',
        points: [
          '**Tác động dây chuyền:** Bổ sung tư vấn trực tiếp giúp tăng chuyển đổi bên phải nhưng lập tức đẩy $CAC$ tăng và thu hẹp biên gộp $GM\\%$.',
          '**Kiểm chứng liên kết:** Mỗi mũi tên nối giữa đề xuất giá trị và kênh phân phối là một giả thuyết cần chứng minh bằng dữ liệu thực tế.',
        ],
      },
      {
        heading: 'Lean Startup (Build–Measure–Learn) và Tiêu chí MVP có thể bác bỏ',
        body: 'Vòng lặp **Xây – Đo – Học (Eric Ries)** ưu tiên kiểm chứng giả thuyết rủi ro nhất trên mỗi đồng vốn tiêu hao. Một **MVP** chuẩn đại học phải gắn **tiêu chí bác bỏ (falsifiable criteria)** đặt trước về hành vi trả tiền thật và thời hạn chốt.',
        points: [
          '**Hành vi trả tiền vs Chỉ số ảo (Vanity Metrics):** Lượt thích, đăng ký danh sách chờ hay lời khen phỏng vấn không đo được mức sẵn lòng chi trả như tiền cọc và tỷ lệ tái gia hạn.',
          '**Kỷ luật Pivot / Persevere:** Khóa trước ngưỡng đỗ/trượt giúp đội ngũ khách quan chuyển hướng (pivot) thay vì tự thuyết phục kéo dài mô hình lỗ.',
        ],
      },
      {
        heading: 'Kinh tế đơn vị: Runway, Burn Multiple và LTV : CAC / Payback',
        body: 'Tăng trưởng bền vững đòi hỏi đồng bộ hiệu quả chuyển hóa vốn đốt với tốc độ thu hồi chi phí thu hút khách hàng.',
        points: [
          '**Runway & Burn Multiple:** Runway đo số tháng sống sót còn lại; **Burn Multiple** ($\\text{Net Burn} / \\text{Net New ARR}$) dưới $1{,}5\\times$ là khỏe mạnh, vượt $2{,}5\\times$ cảnh báo cỗ máy đốt tiền lãng phí.',
          '**LTV : CAC & CAC Payback:** Tỷ số $LTV:CAC$ tính trên lợi nhuận gộp phải đạt tối thiểu $3{,}0\\times$ và thời gian hoàn vốn $CAC$ phải ngắn hơn Runway để tránh đứt thanh khoản.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Runway và Bội số đốt vốn (Burn Multiple)',
        math: '\\text{Runway} = \\frac{\\text{Tiền mặt khả dụng}}{\\text{Net Burn}} \\quad ; \\quad \\text{Burn Multiple} = \\frac{\\text{Net Burn kỳ}}{\\text{Net New ARR kỳ}}',
        vars: '$\\text{Net Burn}$ là tiền chi vượt thu thực tế; $\\text{Net New ARR}$ là doanh thu định kỳ quy năm tăng thêm ròng.',
        rule: 'Khi Burn Multiple vượt $2{,}0$–$2{,}5\\times$, phải tối ưu phễu chuyển đổi và định phí trước khi đẩy ngân sách quảng cáo.',
      },
      {
        name: 'Giá trị vòng đời (LTV) và Tỷ số LTV : CAC',
        math: 'LTV = \\frac{ARPU \\times GM\\%}{c} \\quad ; \\quad \\frac{LTV}{CAC} \\ge 3',
        vars: '$ARPU$ là doanh thu/khách/tháng; $GM\\%$ là biên gộp; $c$ là tỷ lệ rời bỏ tháng; $CAC$ là chi phí thu hút một khách.',
        rule: 'Luôn nhân $ARPU$ với $GM\\%$ để không thổi phồng giả tạo $LTV$.',
      },
      {
        name: 'Thời gian hoàn vốn CAC (CAC Payback)',
        math: '\\text{CAC Payback} = \\frac{CAC}{ARPU \\times GM\\%}',
        vars: 'Số tháng biên gộp hàng tháng từ một khách hàng bù đủ $CAC$ ban đầu.',
        rule: 'Payback dài hơn Runway làm startup cạn tiền mặt ngay cả khi $LTV:CAC > 3$.',
      },
    ],
    workedExample: {
      company: 'Startup Fintech FinLink SME',
      industry: 'Fintech B2B / Đối soát hóa đơn',
      setup:
        'FinLink thu $ARPU = 3{,}0$ triệu đồng/tháng, $GM\\% = 80\\%$, churn $c = 4\\%$/tháng và $CAC = 19{,}2$ triệu đồng. Tiền mặt hiện còn $3{,}6$ tỷ đồng. Quý vừa qua công ty đốt ròng $450$ triệu/tháng ($1{,}35$ tỷ/quý) để tăng ròng $15$ khách ($\\text{Net New ARR} = 540$ triệu). Xét kịch bản tối ưu hạ $CAC$ về $14{,}4$ triệu và cắt đốt ròng về $300$ triệu/tháng ($900$ triệu/quý).',
      steps: [
        {
          label: 'Bước 1 — Đo LTV, LTV:CAC và Payback hiện trạng',
          detail:
            'Biên gộp/tháng $= 3{,}0 \\times 80\\% = 2{,}4$ triệu. $LTV = 2{,}4/0{,}04 = 60{,}0$ triệu $\\Rightarrow LTV:CAC = 60/19{,}2 = 3{,}13\\times$ và $\\text{Payback} = 19{,}2/2{,}4 = 8{,}0$ tháng.',
        },
        {
          label: 'Bước 2 — Kiểm tra Runway và Burn Multiple',
          detail:
            'Runway $= 3.600/450 = 8{,}0$ tháng (bằng đúng Payback). $\\text{Burn Multiple} = 1.350/540 = 2{,}50\\times$, cho thấy định phí đốt quá nhanh.',
        },
        {
          label: 'Bước 3 — Kiểm chứng kịch bản tối ưu đốt vốn',
          detail:
            'Giảm $CAC$ xuống $14{,}4$ triệu và đốt ròng về $300$ triệu/tháng nâng $LTV:CAC$ lên $4{,}17\\times$, rút Payback về $6{,}0$ tháng, kéo Runway thành $12{,}0$ tháng và hạ Burn Multiple xuống $900/540 = 1{,}67\\times$.',
        },
      ],
      table: {
        caption: 'Chỉ số kinh tế đơn vị FinLink SME trước và sau tối ưu',
        headers: ['Chỉ số', 'Hiện trạng', 'Sau tối ưu', 'Chuẩn B2B'],
        rows: [
          ['Biên gộp/khách/tháng (tr. đ)', '2,40', '2,40', '—'],
          ['LTV khách hàng (tr. đ)', '60,0', '60,0', '—'],
          ['LTV : CAC', '3,13×', '4,17×', '≥ 3,0×'],
          ['CAC Payback (tháng)', '8,0', '6,0', '< Runway'],
          ['Runway (tháng)', '8,0', '12,0', '≥ 12 tháng'],
          ['Burn Multiple', '2,50×', '1,67×', '≤ 1,5–2,0×'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Dù $LTV:CAC = 3{,}13\\times$ đạt chuẩn, Burn Multiple $2{,}50\\times$ và Runway 8 tháng đòi hỏi cắt đốt cố định và kéo Payback về 6 tháng trước khi mở rộng.',
    },
    links: [
      {
        ch: 32,
        note: 'Quản trị phễu bán hàng, giữ chân theo cohort và tối ưu hóa giá trị vòng đời khách hàng.',
      },
      {
        ch: 25,
        note: 'Thiết kế phỏng vấn hành vi quá khứ và thử nghiệm đối chứng để kiểm chứng giả thuyết MVP.',
      },
      {
        ch: 44,
        note: 'Quản trị dòng tiền ngắn hạn và chu kỳ thu nợ giúp kéo dài Runway thực tế của doanh nghiệp non trẻ.',
      },
    ],
    libraryLinks: [
      {
        href: '/accounting/#ch16',
        label: 'Nguyên lý kế toán · Bài 16: Báo cáo lưu chuyển tiền tệ',
      },
    ],
    traps: [
      {
        title: 'Dùng doanh thu gộp thay cho lợi nhuận gộp khi tính LTV',
        detail:
          'Không nhân $ARPU$ với biên gộp $GM\\%$ làm ảo giác $LTV:CAC$ cao hơn thực tế, che giấu chi phí phục vụ và hoàn vốn chậm.',
      },
      {
        title: 'Nhầm lượt đăng ký miễn phí hoặc lời khen là Product-Market Fit',
        detail:
          'Chỉ hành vi rút ví thanh toán thật và tỷ lệ gia hạn sau lần dùng đầu tiên mới kiểm chứng được mức sẵn lòng chi trả.',
      },
      {
        title: 'Chạy quảng cáo tăng trưởng trước khi vá tỷ lệ rời bỏ (leaky bucket)',
        detail:
          'Nếu churn cao và CAC Payback vượt Runway, tăng ngân sách marketing chỉ đẩy tốc độ đốt tiền lên nhanh hơn trước khi thu hồi được vốn.',
      },
    ],
    miniCase: {
      company: 'Nền tảng SaaS Quản lý Phòng khám CareCloud',
      industry: 'HealthTech B2B SaaS',
      scenario:
        'CareCloud thu phí $ARPU = 4{,}0$ triệu đồng/tháng/phòng khám với biên lợi nhuận gộp $GM\\% = 75\\%$ và chi phí thu hút $CAC = 24$ triệu đồng/phòng khám. Do thiếu tính năng xuất hóa đơn điện tử, tỷ lệ rời bỏ thực tế lên tới $c = 10\\%$/tháng. Công ty còn $2{,}4$ tỷ đồng tiền mặt, đốt ròng $400$ triệu đồng/tháng ($1{,}2$ tỷ/quý), và $\\text{Net New ARR}$ tăng thêm trong quý chỉ đạt $300$ triệu đồng.',
      question:
        'Theo các chỉ số Unit Economics chuẩn mực, chẩn đoán và hành động ưu tiên nào đúng nhất cho CareCloud?',
      options: [
        'Tăng gấp đôi ngân sách quảng cáo vì doanh thu gộp vòng đời $40$ triệu đã lớn hơn $CAC = 24$ triệu.',
        'Dừng mở rộng quảng cáo vì $LTV:CAC$ chỉ đạt $1{,}25\\times$, Burn Multiple lên tới $4{,}0\\times$ và Runway chỉ còn 6 tháng (ngắn hơn Payback 8 tháng); ưu tiên làm MVP hóa đơn điện tử để hạ churn xuống $\\le 4\\%$.',
        'Giữ nguyên tốc độ đốt vốn hiện tại vì CAC Payback 8 tháng ngắn hơn tuổi thọ bình quân 10 tháng của khách hàng.',
        'Giảm giá thuê bao xuống $30\\%$ để hạ $CAC$ và tự động kéo tỷ số $LTV:CAC$ vượt $3{,}0\\times$.',
      ],
      correct: 1,
      feedback: [
        'Sai công thức $LTV$. Lấy $4{,}0 / 0{,}10 = 40$ triệu là quên trừ $25\\%$ giá vốn; $LTV$ thật chỉ có $30$ triệu nên $LTV:CAC = 1{,}25\\times$ dưới chuẩn rất xa.',
        'Chính xác. Với $LTV = 30$ triệu, Payback 8 tháng vượt Runway 6 tháng và Burn Multiple $4{,}0\\times$; hạ churn về $4\\%$ nâng $LTV$ lên $75$ triệu ($LTV:CAC = 3{,}13\\times$).',
        'Nguy cơ cạn tiền mặt. Khi Runway chỉ còn 6 tháng mà mỗi khách mới mất 8 tháng mới hoàn CAC, tuyển thêm khách càng nhanh càng hết tiền sớm.',
        'Phản tác dụng. Giảm giá thuê bao kéo $ARPU$ và lợi nhuận gộp đi xuống trực tiếp, làm $LTV$ giảm mạnh hơn nữa.',
      ],
      solutionSteps: [
        'Tính kinh tế đơn vị hiện tại: Biên gộp/tháng $= 4{,}0 \\times 75\\% = 3{,}0$ triệu; $LTV = 3{,}0 / 0{,}10 = 30{,}0$ triệu; $LTV:CAC = 30{,}0 / 24{,}0 = 1{,}25\\times$ (kém xa chuẩn $\\ge 3{,}0\\times$).',
        'Kiểm tra dòng tiền và hiệu quả đốt vốn: $\\text{CAC Payback} = 24{,}0 / 3{,}0 = 8{,}0$ tháng, dài hơn $\\text{Runway} = 2.400 / 400 = 6{,}0$ tháng; $\\text{Burn Multiple} = 1.200 / 300 = 4{,}0\\times$.',
        'Phương án sửa gốc: Thử nghiệm Concierge MVP kết nối hóa đơn điện tử cho nhóm phòng khám đang dùng để kéo churn về $4\\%$/tháng ($LTV = 3{,}0 / 0{,}04 = 75$ triệu, $LTV:CAC = 3{,}13\\times$) trước khi chi thêm tiền quảng cáo.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khái niệm "Vùng thung lũng chết dòng tiền" (Cash Flow Valley of Death) trong tài chính khởi nghiệp xảy ra ngay cả khi $LTV:CAC > 3$ nếu chu kỳ hoàn vốn CAC dài hơn thời gian sống sót Runway; khi đó doanh nghiệp phải chuyển từ mô hình thu phí tháng sang thu gói năm trả trước hoặc gọi vốn cầu nối trước khi tăng trưởng.',
    },
  },
  {
    title: 'Ra quyết định trong bất định',
    en: 'Managerial decisions & expected value',
    question:
      'Có hai hợp đồng cho mùa lễ. Xác suất cao điểm 60%, thấp điểm 40%. Mộc ưu tiên giá trị kỳ vọng cao nhất nhưng không chấp nhận lỗ quá 20 triệu trong tình huống xấu.',
    metrics: ['Kỳ vọng triệu đồng', 'Mức lỗ tối đa'],
    options: [
      {
        label: 'Nhận hợp đồng cố định',
        values: [24, 0],
        reason: 'Cả hai trạng thái đều lãi 24. Ít tiềm năng tăng thêm nhưng dòng tiền ổn định.',
      },
      {
        label: 'Nhận hợp đồng linh hoạt',
        values: [30, 15],
        reason:
          'Lãi 60 khi cao điểm và lỗ 15 khi thấp điểm. Kỳ vọng 0,6 × 60 − 0,4 × 15 = 30.',
      },
    ],
    best: 1,
    why: 'Cả hai đều thỏa giới hạn lỗ. Hợp đồng linh hoạt thắng về kỳ vọng khi xác suất cao điểm vượt 52%. Đánh giá lại nếu dự báo thiếu tin cậy.',
    intuition:
      'Ra quyết định trong bất định bắt đầu bằng lọc bỏ phương án vượt giới hạn chịu lỗ, rồi chọn nhánh có giá trị kỳ vọng cao nhất. Khi xác suất vượt ngưỡng hòa vốn (như 52% trên đồ thị), lựa chọn tối ưu đổi chiều; còn khảo sát thêm chỉ đáng mua khi giá trị thông tin mẫu vượt chi phí.',
    mechanisms: [
      {
        heading: 'Lý tính có giới hạn (Simon), Cây quyết định và EMV',
        body: '**Herbert Simon** chỉ ra giới hạn thông tin và thời gian buộc nhà quản trị đặt ngưỡng ràng buộc trước khi tối ưu. **Cây quyết định** tách nút hành động khỏi nút ngẫu nhiên và tính lùi từ phải sang trái (**rollback**).',
        points: [
          '**Nút ngẫu nhiên & Hành động:** Lấy trung bình gia quyền xác suất tại nút ngẫu nhiên; chọn nhánh $EMV$ lớn nhất thỏa ngưỡng lỗ tại nút hành động.',
          '**Chi phí trì hoãn:** Dừng thu thập thêm thông tin khi giá trị kỳ vọng biên nhỏ hơn phí chờ đợi.',
        ],
      },
      {
        heading: 'EVPI và EVSI qua cập nhật xác suất Bayes',
        body: '**EVPI** là trần giá trị cho thông tin hoàn hảo biết trước tương lai, còn khảo sát thị trường thực tế luôn có sai số nên chỉ tạo ra **EVSI** thông qua cập nhật xác suất hậu nghiệm theo **Định lý Bayes**.',
        points: [
          '**Cập nhật Bayes:** Chuẩn hóa tích độ tin cậy $P(T_j | S_i)$ và xác suất tiên nghiệm $P(S_i)$ qua xác suất biên $P(T_j)$ thành hậu nghiệm $P(S_i | T_j)$.',
          '**Điều kiện tạo giá trị:** $EVSI > 0$ chỉ xảy ra khi ít nhất một tín hiệu $T_j$ làm đảo ngược lựa chọn tối ưu ban đầu, và chỉ đáng mua nếu $EVSI > C_{\\text{mẫu}}$.',
        ],
      },
      {
        heading: 'Thiên lệch nhận thức và Quy trình khử thiên lệch',
        body: 'Ngay cả khi cây quyết định đúng cấu trúc, sai lệch tâm lý của đội ngũ vẫn bóp méo ước lượng xác suất và giữ lại các dự án thất bại nếu thiếu quy trình phản biện độc lập.',
        points: [
          '**Ba bẫy nhận thức:** **Neo nhận thức** bám vào con số mở đầu; **Thiên lệch xác nhận** chỉ lọc bằng chứng ủng hộ lựa chọn yêu thích; **Ngụy biện chi phí chìm / Leo thang cam kết** đổ thêm tiền vì tiếc vốn đã mất.',
          '**Giao thức khử thiên lệch:** Dùng **Reference Class Forecasting** (lấy tỷ lệ thành công lịch sử của nhóm dự án tương tự làm tiên nghiệm), họp **Pre-mortem** giả định dự án thất bại để tìm rủi ro ẩn và viết sẵn ngưỡng dừng.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Giá trị kỳ vọng (EMV) và Thông tin hoàn hảo (EVPI)',
        math: 'EMV(A_k) = \\sum_{i} P(S_i) \\cdot V_{k,i} \\quad ; \\quad EVPI = \\left[\\sum_{i} P(S_i) \\max_{k} V_{k,i}\\right] - \\max_{k} EMV(A_k)',
        vars: '$P(S_i)$ là xác suất tiên nghiệm; $V_{k,i}$ là lợi ích ròng phương án $A_k$ ở trạng thái $S_i$.',
        rule: 'Không trả phí thông tin vượt $EVPI$; loại phương án vi phạm giới hạn lỗ trước khi so $EMV$.',
      },
      {
        name: 'Cập nhật hậu nghiệm theo Định lý Bayes',
        math: 'P(S_i | T_j) = \\frac{P(T_j | S_i) \\cdot P(S_i)}{P(T_j)} \\quad ; \\quad P(T_j) = \\sum_{m} P(T_j | S_m) \\cdot P(S_m)',
        vars: '$P(T_j | S_i)$ là độ tin cậy tín hiệu $T_j$ khi trạng thái thật là $S_i$; $P(T_j)$ là xác suất biên.',
        rule: 'Không nhầm $P(T_j | S_i)$ với $P(S_i | T_j)$.',
      },
      {
        name: 'Giá trị kỳ vọng của thông tin mẫu (EVSI)',
        math: 'EVSI = \\left[\\sum_{j} P(T_j) \\cdot \\max_{k} \\sum_{i} P(S_i | T_j) \\cdot V_{k,i}\\right] - \\max_{k} EMV(A_k)',
        vars: 'Số hạng đầu là $EMV$ tối ưu khi rẽ nhánh theo từng tín hiệu $T_j$.',
        rule: 'Luôn có $0 \\le EVSI \\le EVPI$; chỉ mua khảo sát khi $EVSI > C_{\\text{mẫu}}$.',
      },
    ],
    workedExample: {
      company: 'Công ty Xây dựng & Năng lượng SolarGrid VN',
      industry: 'Hạ tầng & Năng lượng tái tạo',
      setup:
        'SolarGrid chọn quy mô trạm điện: **PA A (Lớn)** lãi $+120$ tỷ nếu thuận lợi ($S_1, P=0{,}40$) hoặc lỗ $-40$ tỷ nếu cầu thấp ($S_2, P=0{,}60$); **PA B (Chuẩn)** lãi $+40$ tỷ ($S_1$) và $+20$ tỷ ($S_2$). Báo cáo lưới điện giá $10$ tỷ đồng có độ tin cậy $P(T_1 | S_1) = 0{,}80$ và $P(T_2 | S_2) = 0{,}70$ (nên $P(T_1 | S_2) = 0{,}30$).',
      steps: [
        {
          label: 'Bước 1 — Tính EMV ban đầu và EVPI',
          detail:
            '$EMV(A) = 0{,}4(120)+0{,}6(-40) = 24$ tỷ; $EMV(B) = 0{,}4(40)+0{,}6(20) = 28$ tỷ $\\Rightarrow$ chọn **B** ($28$ tỷ). $EMV_{\\text{chắc chắn}} = 0{,}4(120)+0{,}6(20) = 60$ tỷ $\\Rightarrow EVPI = 60 - 28 = 32$ tỷ.',
        },
        {
          label: 'Bước 2 — Cập nhật xác suất Bayes',
          detail:
            'Với $T_1$: $P(S_1, T_1) = 0{,}32$ và $P(S_2, T_1) = 0{,}18 \\Rightarrow P(T_1) = 0{,}50$, suy ra $P(S_1 | T_1) = 0{,}64$ và $P(S_2 | T_1) = 0{,}36$. Tương tự $P(T_2) = 0{,}50$ cho $P(S_1 | T_2) = 0{,}16$ và $P(S_2 | T_2) = 0{,}84$.',
        },
        {
          label: 'Bước 3 — Tính EMV hậu nghiệm và EVSI',
          detail:
            'Gặp $T_1$: chọn **A** đạt $0{,}64(120)+0{,}36(-40) = 62{,}4$ tỷ ($> 32{,}8$ của B). Gặp $T_2$: chọn **B** đạt $0{,}16(40)+0{,}84(20) = 23{,}2$ tỷ ($> -14{,}4$ của A). Vậy $EMV_{\\text{mẫu}} = 0{,}5(62{,}4)+0{,}5(23{,}2) = 42{,}8$ tỷ $\\Rightarrow EVSI = 42{,}8 - 28 = 14{,}8$ tỷ.',
        },
        {
          label: 'Bước 4 — Quyết định mua báo cáo',
          detail:
            'Lợi ích ròng $ENGS = 14{,}8 - 10{,}0 = +4{,}8$ tỷ đồng ($> 0$), nên SolarGrid mua báo cáo và rẽ nhánh theo tín hiệu.',
        },
      ],
      table: {
        caption: 'Bảng cập nhật Bayes cho báo cáo SolarGrid VN',
        headers: ['Trạng thái', 'Tiên nghiệm', 'Tin cậy P(T₁|S)', 'Đồng thời P(S,T₁)', 'Hậu nghiệm P(S|T₁)', 'Hậu nghiệm P(S|T₂)'],
        rows: [
          ['Thuận lợi (S₁)', '0,40', '0,80', '0,32', '0,64', '0,16'],
          ['Cầu thấp (S₂)', '0,60', '0,30', '0,18', '0,36', '0,84'],
          ['Tổng biên', '1,00', '—', 'P(T₁) = 0,50', '1,00', '1,00'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Thông tin mẫu Bayes tạo $EVSI = 14{,}8$ tỷ ($46{,}25\\%$ của $EVPI$), vượt phí $10$ tỷ và mang lại giá trị ròng $+4{,}8$ tỷ đồng.',
    },
    links: [
      {
        ch: 34,
        note: 'Kết hợp dữ liệu dự báo nhu cầu và khoảng sai số vào kế hoạch sản xuất tổng hợp.',
      },
      {
        ch: 46,
        note: 'Mở rộng phân tích cây quyết định sang thẩm định dòng tiền chiết khấu NPV và phân tích độ nhạy.',
      },
      {
        ch: 48,
        note: 'Tích hợp khẩu vị rủi ro, ngưỡng cắt lỗ và điều hành liên phòng trước bất định vĩ mô.',
      },
    ],
    libraryLinks: [
      {
        href: '/accounting/#ch26',
        label: 'Nguyên lý kế toán · Bài 26: Ra quyết định ngắn hạn',
      },
    ],
    traps: [
      {
        title: 'Dùng EVPI để quyết định mua khảo sát không hoàn hảo',
        detail:
          'Mọi khảo sát thực tế đều có xác suất sai; trả phí mua báo cáo chỉ vì phí thấp hơn $EVPI$ nhưng cao hơn $EVSI$ sẽ làm giảm giá trị kỳ vọng.',
      },
      {
        title: 'Đưa chi phí chìm R&D hoặc đầu tư cũ vào cây quyết định tương lai',
        detail:
          'Khoản tiền đã chi không thể thu hồi giữ nguyên ở mọi nhánh tương lai; níu kéo dự án lỗ vì "đã lỡ tốn nhiều" là thiên lệch leo thang cam kết.',
      },
      {
        title: 'Đánh đồng chất lượng quyết định với kết quả ngẫu nhiên',
        detail:
          'Một quyết định có $EMV$ chuẩn xác vẫn có thể rơi vào nhánh xác suất thấp không may; chỉ đánh giá quy trình, giả định xác suất và giao thức Pre-mortem.',
      },
    ],
    miniCase: {
      company: 'Tập đoàn Hàng tiêu dùng Nhanh LotusFMCG',
      industry: 'FMCG & Phân phối Toàn quốc',
      scenario:
        'LotusFMCG đã chi $15$ tỷ đồng R&D không thu hồi được cho sản phẩm nước điện giải mới. Nay ban điều hành xét chi thêm $50$ tỷ để tung hàng toàn quốc (**Mở rộng**): dòng tiền tăng thêm ròng là $+90$ tỷ nếu thị trường chuộng ($S_1$, $P(S_1) = 0{,}50$) hoặc $-50$ tỷ nếu thị trường thờ ơ ($S_2$, $P(S_2) = 0{,}50$); còn nếu dừng dự án (**Dừng**), dòng tiền tăng thêm bằng $0$ tỷ. Một công ty nghiên cứu chào khảo sát giá $6{,}0$ tỷ với độ chính xác $P(T_1 | S_1) = 0{,}70$ và $P(T_2 | S_2) = 0{,}70$. Giám đốc tài chính phản đối phương án Dừng vì "không thể vứt bỏ $15$ tỷ R&D".',
      question:
        'Theo cây quyết định, $EVPI$, $EVSI$ Bayes và quy tắc chống thiên lệch, kết luận nào đúng nhất?',
      options: [
        'Mua khảo sát $6{,}0$ tỷ vì thấp hơn rất nhiều so với $EVPI = 25$ tỷ đồng.',
        'Tính cả $15$ tỷ R&D vào nhánh Dừng thành $-15$ tỷ và bắt buộc tung hàng để gỡ lại vốn.',
        'Không mua khảo sát vì $EVSI = 4{,}0$ tỷ nhỏ hơn phí $6{,}0$ tỷ; loại $15$ tỷ chi phí chìm khỏi phân tích và dùng Pre-mortem cùng Reference Class Forecasting trước khi chốt tung hàng ($EMV = 20$ tỷ).',
        'Không mua khảo sát vì hậu nghiệm $P(S_1 | T_2) = 0{,}30$ vẫn khiến phương án Mở rộng có kỳ vọng dương nên $EVSI = 0$.',
      ],
      correct: 2,
      feedback: [
        'Mắc bẫy nhầm $EVPI$ với $EVSI$. Khảo sát chỉ chính xác $70\\%$ mang lại $EVSI = 4{,}0$ tỷ, thấp hơn mức phí $6{,}0$ tỷ nên mua khảo sát làm lỗ kỳ vọng $2{,}0$ tỷ.',
        'Mắc ngụy biện chi phí chìm (Sunk Cost Fallacy). Khoản $15$ tỷ đã chi dù chọn Mở rộng hay Dừng đều không lấy lại được nên không thay đổi chênh lệch lợi ích biên.',
        'Chính xác. $EVSI = 24 - 20 = 4{,}0 < 6{,}0$ tỷ; loại chi phí chìm $15$ tỷ để tránh leo thang cam kết và dùng Reference Class của ngành FMCG để kiểm tra độ tin cậy giả định $50\\%$.',
        'Sai phép tính nhánh $T_2$. Tại $T_2$, $EMV(\\text{Mở rộng} | T_2) = 0{,}30(90) + 0{,}70(-50) = 27 - 35 = -8$ tỷ $< 0$, nên tín hiệu $T_2$ làm đổi quyết định sang Dừng ($0$ tỷ) và $EVSI = 4{,}0 > 0$.',
      ],
      solutionSteps: [
        'Loại bỏ chi phí chìm $15$ tỷ R&D: Không mua khảo sát, $EMV(\\text{Mở rộng}) = 0{,}50(90) + 0{,}50(-50) = 20$ tỷ $> EMV(\\text{Dừng}) = 0$. Giá trị thông tin hoàn hảo $EVPI = [0{,}50(90) + 0{,}50(0)] - 20 = 25$ tỷ.',
        'Cập nhật Bayes khi $P(S_1) = P(S_2) = 0{,}50$: $P(T_1) = P(T_2) = 0{,}50$; hậu nghiệm $P(S_1 | T_1) = 0{,}70$, $P(S_2 | T_1) = 0{,}30$ và $P(S_1 | T_2) = 0{,}30$, $P(S_2 | T_2) = 0{,}70$.',
        'Tính $EVSI$: Khi thấy $T_1$, chọn Mở rộng cho $0{,}70(90) + 0{,}30(-50) = 48$ tỷ; khi thấy $T_2$, $EMV(\\text{Mở rộng}|T_2) = 0{,}30(90) + 0{,}70(-50) = -8$ tỷ nên chọn Dừng ($0$ tỷ). Do đó $EMV_{\\text{mẫu}} = 0{,}50(48) + 0{,}50(0) = 24$ tỷ và $EVSI = 24 - 20 = 4{,}0$ tỷ $< 6{,}0$ tỷ.',
        'Khử thiên lệch: Bỏ qua lập luận gỡ $15$ tỷ của CFO, tổ chức phiên Pre-mortem giả định sản phẩm thất bại sau 6 tháng và đối chiếu xác suất thành công lịch sử của đồ uống mới (Reference Class Forecasting) trước khi phê duyệt $50$ tỷ.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Định lý giá trị thông tin mẫu trong kinh tế học thông tin chứng minh $EVSI$ tăng lồi theo độ chính xác của thử nghiệm: một khảo sát có sai số trung bình $30\\%$ chỉ giữ lại được $4 / 25 = 16\\%$ giá trị của thông tin hoàn hảo ($EVPI$). Khi $EVSI < C_{\\text{mẫu}}$, giải pháp tốt hơn là tìm một thí nghiệm rẻ hơn hoặc điều chỉnh cấu trúc hợp đồng để giảm rủi ro nhánh xấu.',
    },
  },
]
