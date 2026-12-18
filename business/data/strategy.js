export default [
  // Bài 09: Môi trường và cấu trúc ngành
  {
    title: 'Môi trường và cấu trúc ngành',
    en: "PESTEL & Porter's Five Forces",
    question:
      'Mộc cân nhắc hai thị trường có cùng quy mô. Muốn biên đóng góp trên 25% và không để một khách chiếm quá 35% doanh thu.',
    metrics: ['Biên %', 'Khách lớn nhất %'],
    options: [
      {
        label: 'Bán qua một chuỗi siêu thị',
        values: [21, 75],
        reason:
          'Chuỗi yêu cầu chiết khấu cao, phí lên kệ và quyền trả hàng. Khó chuyển kênh ngay nếu chuỗi ép giá.',
      },
      {
        label: 'Phục vụ nhiều văn phòng vừa',
        values: [29, 18],
        reason:
          'Phải quản lý nhiều hợp đồng nhỏ, đổi lại ít lệ thuộc và giữ được mức giá tốt hơn.',
      },
    ],
    best: 1,
    why: 'Sức mặc cả của người mua ảnh hưởng phần giá trị doanh nghiệp giữ được. Kiểm tra cả chi phí chăm sóc nhiều tài khoản.',
    intuition:
      'Quy mô doanh thu lớn không đồng nghĩa với lợi nhuận cao nếu cấu trúc kênh phân phối dồn toàn bộ quyền mặc cả về phía người mua. Khi một đối tác nắm quá nửa đầu ra, họ có thể ép chiết khấu và thu hồi phần lớn biên đóng góp mà doanh nghiệp tạo ra. Phân tích môi trường ngành giúp nhận diện ai thực sự giữ quyền định giá trước khi cam kết vốn.',
    mechanisms: [
      {
        heading: 'Chuỗi nhân quả PESTEL và kinh tế đơn vị',
        body: 'Phân tích vĩ mô không dừng ở việc liệt kê sáu nhóm yếu tố Chính trị, Kinh tế, Xã hội, Công nghệ, Môi trường và Pháp lý mà phải nối thành chuỗi tác động tới cầu, chi phí biên hoặc rào cản gia nhập.',
        points: [
          '**Pháp lý – Môi trường**: quy định tái chế bao bì tăng định phí tuân thủ, đẩy xưởng nhỏ khỏi ngành nhưng củng cố vị thế doanh nghiệp đạt chuẩn.',
          '**Công nghệ – Kinh tế**: chuẩn hóa hóa đơn điện tử hay biến động lãi suất làm dịch chuyển chi phí vốn và tốc độ chuyển đổi kênh.',
        ],
      },
      {
        heading: 'Cơ chế sinh lời trong Năm lực cạnh tranh',
        body: 'Mô hình Porter xác định lợi nhuận dài hạn của ngành qua cạnh tranh nội bộ, đối thủ mới, hàng thay thế, quyền lực người mua và nhà cung cấp.',
        points: [
          'Chỉ số tập trung **HHI** cao đi kèm chi phí chuyển đổi lớn giúp hạn chế cạnh tranh giá trực diện.',
          '**Rào cản rút lui** cao (máy chuyên dụng khó thanh lý) khiến đối thủ chịu lỗ vẫn bám trụ, kéo dài chiến tranh giá.',
          '**Sản phẩm bổ trợ (complementors)** như hạ tầng thanh toán mở rộng giá trị cảm nhận của toàn hệ sinh thái.',
        ],
      },
      {
        heading: 'Từ cấu trúc ngành đến bể lợi nhuận',
        body: 'Hai thị trường cùng doanh thu có thể sở hữu bể lợi nhuận chênh nhau nhiều lần tùy mức giá trị giữ lại được.',
        points: [
          'Đo **chi phí chuyển đổi** thực tế theo thời gian tích hợp, chi phí đào tạo lại và rủi ro gián đoạn.',
          'Kiểm tra tỷ trọng khách hàng lớn nhất để dự báo nguy cơ ép giá hoặc tung nhãn hàng riêng.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Chỉ số tập trung thị phần Herfindahl–Hirschman (HHI)',
        math: '\\text{HHI} = \\sum_{i=1}^{n} s_i^2',
        vars: '$s_i$ là thị phần tính theo điểm phần trăm ($0$ đến $100$) của doanh nghiệp $i$; $n$ là số đối thủ trong ngành.',
        rule: '$\\text{HHI} < 1.500$: cạnh tranh phân mảnh; $1.500 \\le \\text{HHI} \\le 2.500$: tập trung vừa; $\\text{HHI} > 2.500$: tập trung cao, giảm áp lực giá nội bộ nếu có rào cản gia nhập.',
      },
      {
        name: 'Bể lợi nhuận cấu trúc toàn ngành (Industry Profit Pool)',
        math: '\\pi_{\\text{ngành}} = \\sum_{i=1}^{n} Q_i \\times (P_i - C_i) = Q_{\\text{tổng}} \\times (\\bar{P} - \\bar{C})',
        vars: '$Q_i$, $P_i$, $C_i$ là sản lượng, giá bán và tổng chi phí đơn vị của doanh nghiệp $i$; $\\bar{P}$ và $\\bar{C}$ là mức bình quân gia quyền toàn ngành.',
        rule: 'Năm lực cạnh tranh quyết định độ rộng chênh lệch $\\bar{P} - \\bar{C}$ và phần thặng dư doanh nghiệp giữ được trước người mua và nhà cung cấp.',
      },
    ],
    workedExample: {
      company: 'Công ty Cổ phần Phần mềm Quản trị Trường Sơn',
      industry: 'Công nghệ B2B SaaS',
      setup:
        'Ban chiến lược Trường Sơn so sánh hai thị trường cùng quy mô doanh thu 4.000 tỷ đồng/năm: **Phần mềm ERP đám mây B2B** và **Bao bì dệt PP thương phẩm**.',
      steps: [
        {
          label: 'Bước 1 — Đo độ tập trung HHI',
          detail:
            'Ngành ERP B2B có 4 hãng dẫn đầu nắm 35%, 25%, 15%, 10% và 15% chia đều cho 15 hãng nhỏ (1%/hãng): $\\text{HHI} = 35^2 + 25^2 + 15^2 + 10^2 + 15 \\times 1^2 = 2.190$. Ngành Bao bì dệt PP có 4 hãng đầu chỉ nắm 8%, 7%, 5%, 5% và 75% chia cho 75 xưởng (1%/xưởng): $\\text{HHI} = 8^2 + 7^2 + 5^2 + 5^2 + 75 \\times 1^2 = 238$.',
        },
        {
          label: 'Bước 2 — Đánh giá chi phí chuyển đổi và rào cản rút lui',
          detail:
            'Khách ERP tốn 1.800 triệu đồng và 6 tháng chuyển dữ liệu nên ngại đổi hãng. Bao bì PP chuẩn hóa nên khách đổi xưởng trong 2 tuần (chi phí chuyển đổi gần bằng 0), còn máy dệt cũ tạo rào cản rút lui cao.',
        },
        {
          label: 'Bước 3 — Kiểm tra chuỗi PESTEL và sức ép người mua',
          detail:
            'Luật hóa đơn điện tử thúc đẩy cầu ERP, trong khi 3 tập đoàn FMCG mua 55% sản lượng bao bì PP nên ép giá khi định phí tái chế EPR tăng.',
        },
        {
          label: 'Bước 4 — Tính quy mô bể lợi nhuận',
          detail:
            'ERP đạt biên EBIT 28,0% (ROIC 24,0%), bể lợi nhuận là $4.000 \\times 28\\% = 1.120$ tỷ đồng. Bao bì PP đạt biên EBIT 5,5% (ROIC 7,5%), bể lợi nhuận chỉ còn $4.000 \\times 5,5\\% = 220$ tỷ đồng.',
        },
      ],
      table: {
        caption: 'So sánh cấu trúc lợi nhuận hai ngành cùng doanh thu 4.000 tỷ đồng',
        headers: ['Ngành đánh giá', 'Chỉ số HHI', 'Biên EBIT', 'ROIC', 'Doanh thu (tỷ)', 'Bể lợi nhuận (tỷ)'],
        rows: [
          ['Phần mềm ERP B2B', '2.190', '28,0%', '24,0%', '4.000', '1.120'],
          ['Bao bì dệt PP thương phẩm', '238', '5,5%', '7,5%', '4.000', '220'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Cùng doanh thu 4.000 tỷ đồng nhưng bể lợi nhuận ERP lớn gấp $1.120 / 220 \\approx 5,09$ lần Bao bì PP nhờ tập trung vừa, chi phí chuyển đổi cao và người mua phân tán.',
    },
    links: [
      { ch: 3, note: 'Hiểu mối quan hệ cung – cầu và lợi nhuận kinh tế của doanh nghiệp trong thị trường cạnh tranh.' },
      { ch: 11, note: 'Chọn vị thế cạnh tranh phù hợp để bảo vệ biên lợi nhuận trước năm áp lực ngành.' },
      { ch: 29, note: 'Định lượng độ co giãn của cầu và quyền lực định giá khi chi phí chuyển đổi thay đổi.' },
    ],
    traps: [
      {
        title: 'Đồng nhất tốc độ tăng trưởng cao với mức sinh lời cao',
        detail:
          'Ngành tăng trưởng nhanh nhưng rào cản gia nhập thấp sẽ thu hút ồ ạt đối thủ mới, kéo biên lợi nhuận chung sụt giảm ngay khi quy mô thị trường mở rộng.',
      },
      {
        title: 'Chỉ đếm số đối thủ trực tiếp mà bỏ qua hàng thay thế',
        detail:
          'Một giải pháp công nghệ khác hẳn về hình thức vẫn lấy mất ngân sách của doanh nghiệp nếu thỏa mãn cùng nhu cầu cốt lõi của khách hàng.',
      },
      {
        title: 'Liệt kê PESTEL như danh sách sự kiện rời rạc',
        detail:
          'Một biến cố vĩ mô chỉ có ý nghĩa chiến lược khi chứng minh được nó dịch chuyển đường cầu, tăng định phí tuân thủ hay làm thay đổi cán cân quyền lực trong năm lực.',
      },
    ],
    miniCase: {
      company: 'Công ty Cổ phần Bao bì Dệt Sài Gòn Đông',
      industry: 'Bao bì công nghiệp',
      scenario:
        'Ngành bao bì công nghiệp đạt doanh thu 5.000 tỷ đồng/năm, biên EBIT bình quân 6% và $\\text{HHI} = 320$. Quy định EPR mới buộc mỗi nhà máy đầu tư thêm 40 tỷ đồng định phí dây chuyền lọc tái chế. Hai tập đoàn hàng tiêu dùng chiếm 62% sản lượng mua toàn ngành cảnh báo sẽ đổi nhà cung cấp trong 3 tuần nếu giá bán tăng quá 2%.',
      question:
        'Theo chuỗi tác động PESTEL và Năm lực cạnh tranh, nhận định nào phản ánh đúng nhất triển vọng lợi nhuận trung hạn của các xưởng bao bì?',
      options: [
        'Bể lợi nhuận ngành tăng tự động vì chi phí tuân thủ EPR được chuyển toàn bộ vào giá bán.',
        'Định phí tăng ép xưởng nhỏ rút lui làm HHI tăng, nhưng sức mặc cả người mua lớn và rào cản rút lui cao vẫn kìm biên lợi nhuận ngành ở mức thấp.',
        'Luật EPR làm giảm ngay lập tức sức mặc cả của hai tập đoàn hàng tiêu dùng.',
        'HHI ban đầu ở mức 320 chứng tỏ ngành đang ở trạng thái độc quyền nhóm có biên lợi nhuận ổn định.',
      ],
      correct: 1,
      feedback: [
        'Hai khách hàng lớn chiếm 62% cầu và có thể đổi xưởng trong 3 tuần nên các nhà cung cấp không thể tự ý chuyển chi phí vào giá.',
        'Định phí 40 tỷ đồng đẩy xưởng thiếu vốn rời thị trường làm tăng HHI, nhưng thiết bị chuyên dụng khó thanh lý khiến nhiều xưởng cố giữ đơn với biên lợi nhuận mỏng dưới áp lực của hai khách hàng nắm 62% cầu.',
        'Chi phí chuyển đổi của người mua vẫn rất thấp (3 tuần), nên quyền mặc cả của hai tập đoàn mua hàng vẫn áp đảo trong giai đoạn chuyển tiếp.',
        '$\\text{HHI} = 320$ là thị trường phân mảnh cạnh tranh cao (xa dưới ngưỡng $1.500$), giải thích vì sao biên EBIT chỉ đạt 6%.',
      ],
      solutionSteps: [
        'Tính bể lợi nhuận hiện tại: $5.000 \\times 6\\% = 300$ tỷ đồng trên cấu trúc phân mảnh cao ($\\text{HHI} = 320$).',
        'Xác định chuỗi PESTEL (Pháp lý – Môi trường): quy định EPR bổ sung 40 tỷ đồng định phí mỗi nhà máy, nâng rào cản gia nhập nhưng gây sốc vốn cho xưởng nhỏ.',
        'Kiểm tra Năm lực: hai người mua nắm 62% đầu ra với thời gian chuyển đổi 3 tuần chặn trần tăng giá ở 2%, còn máy móc chuyên dụng khó bán tạo rào cản rút lui khiến cạnh tranh giữ đơn càng gắt.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi phân tích cú sốc quy định (regulatory shock), cần tách biệt cân bằng ngắn hạn (rào cản rút lui và áp lực thanh khoản đẩy cạnh tranh giá lên cao) với cân bằng dài hạn (sau khi các nhà máy yếu rút lui hoàn toàn làm tăng HHI và thu hẹp công suất dư thừa).',
    },
  },

  // Bài 10: Nguồn lực và năng lực cạnh tranh
  {
    title: 'Nguồn lực và năng lực cạnh tranh',
    en: 'VRIO, value chain & SWOT',
    question:
      'Mộc chỉ có thể đầu tư vào một tài sản. Cần giảm lỗi ít nhất 30% và tạo lợi thế đối thủ mất trên một năm để tái tạo.',
    metrics: ['Giảm lỗi %', 'Tháng để sao chép'],
    options: [
      {
        label: 'Mua máy phổ biến',
        values: [36, 1],
        reason: 'Máy tốt và dễ mua. Đối thủ đạt hiệu quả tương tự sau một chu kỳ đặt hàng.',
      },
      {
        label: 'Xây quy trình học từ lỗi từng mẻ',
        values: [41, 18],
        reason: 'Dữ liệu mẻ rang, hướng dẫn hiệu chỉnh và huấn luyện liên ca tích lũy theo thời gian.',
      },
    ],
    best: 1,
    why: 'Máy có thể cần để theo kịp ngành. Quy trình gắn với dữ liệu và thói quen nhóm có triển vọng tạo khác biệt lâu hơn.',
    intuition:
      'Tài sản mua được trên thị trường mở thường chỉ giúp doanh nghiệp không bị tụt hậu chứ không tạo ra lợi thế bền vững, vì đối thủ có tiền đều mua được trong vài tuần. Lợi thế thực sự nảy sinh từ những năng lực tích lũy qua thời gian và gắn chặt vào cách phối hợp giữa dữ liệu, quy trình và con người. Đó là rào cản sao chép tự nhiên bảo vệ biên lợi nhuận.',
    mechanisms: [
      {
        heading: 'Chuỗi giá trị Porter và điểm rò rỉ bàn giao',
        body: 'Chuỗi giá trị chia doanh nghiệp thành năm hoạt động chính (hậu cần vào, vận hành, hậu cần ra, bán hàng, hậu mãi) và bốn hoạt động hỗ trợ (hạ tầng, nhân sự, công nghệ, mua sắm).',
        points: [
          'Lợi thế đến từ **liên kết ngang** giữa các khâu, nơi phần lớn sai lỗi phát sinh tại điểm bàn giao.',
          'Theo dõi dòng chảy một đơn hàng giúp tách khâu tạo giá trị khách sẵn sàng trả thêm khỏi khâu chỉ đội chi phí.',
        ],
      },
      {
        heading: 'Bốn bài kiểm định VRIO và rào cản bắt chước',
        body: 'Khung VRIO thẩm định nguồn lực qua bốn tiêu chí tuần tự: Giá trị (**V**), Hiếm (**R**), Khó bắt chước (**I**) và Tổ chức khai thác (**O**).',
        points: [
          'Ba cơ chế tạo chữ **I** gồm **phụ thuộc đường đi** (lịch sử dữ liệu), **mơ hồ nhân quả** và **phức tạp xã hội** (sự ăn ý liên phòng).',
          'Bí quyết nằm ở một cá nhân chưa số hóa thành quy trình mới đạt lợi thế tạm thời do thiếu chữ **O**.',
        ],
      },
      {
        heading: 'Ghép cặp TOWS có kiểm chứng định lượng',
        body: 'Ma trận **TOWS** nối Điểm mạnh/Yếu nội bộ với Cơ hội/Thách thức bên ngoài thành phương án có kiểm định tài chính.',
        points: [
          'Chỉ chọn phương án **S–O** dùng năng lực đạt đủ 4 chữ VRIO khi lãi tăng thêm vượt chi phí kiểm định và phối hợp.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Biên giá trị ròng toàn chuỗi hoạt động (Value Chain Margin)',
        math: 'M_{\\text{VC}} = V_{\\text{khách}} - \\sum_{k=1}^{5} C_{\\text{chính},k} - \\sum_{j=1}^{4} C_{\\text{hỗ trợ},j}',
        vars: '$V_{\\text{khách}}$ là giá trị cảm nhận tối đa khách chấp nhận; $C_{\\text{chính},k}$ và $C_{\\text{hỗ trợ},j}$ là chi phí tại năm hoạt động chính và bốn hoạt động hỗ trợ.',
        rule: 'Mọi tối ưu cục bộ làm tăng lỗi bàn giao hoặc hạ $V_{\\text{khách}}$ nhiều hơn phần tiết kiệm chi phí đều làm co hẹp $M_{\\text{VC}}$.',
      },
      {
        name: 'Đóng góp ròng của phương án ghép cặp TOWS',
        math: '\\Delta \\pi_{\\text{TOWS}} = \\Delta R_{\\text{cơ hội}} - \\Delta C_{\\text{kiểm định}} - \\Delta C_{\\text{tổ chức}}',
        vars: '$\\Delta R_{\\text{cơ hội}}$ là lãi gộp tăng thêm từ cơ hội; $\\Delta C_{\\text{kiểm định}}$ là chi phí đạt chuẩn mới; $\\Delta C_{\\text{tổ chức}}$ là chi phí hệ thống hóa (chữ O trong VRIO).',
        rule: 'Ưu tiên phương án TOWS dựa trên năng lực đạt đủ V-R-I-O và có $\\Delta \\pi_{\\text{TOWS}} > 0$.',
      },
    ],
    workedExample: {
      company: 'Công ty Cổ phần Dược phẩm Cửu Long Bio',
      industry: 'Sản xuất Dược phẩm',
      setup:
        'Cửu Long Bio kiểm định bốn nguồn lực trong Chuỗi giá trị trước khi quyết định đầu tư gói **S–O**: đấu thầu kênh bệnh viện nhóm 1 cần chuẩn tương đương sinh học (BE).',
      steps: [
        {
          label: 'Bước 1 — Sàng lọc bất lợi và năng lực ngang bằng',
          detail:
            'Phần mềm kho–kế toán rời rạc thường lệch số liệu (không đạt V $\\Rightarrow$ **Bất lợi cạnh tranh**). Máy ép vỉ nhập từ Đức giúp giảm lỗi nhưng đối thủ mua được trong 4 tháng (đạt V, không R $\\Rightarrow$ **Ngang bằng cạnh tranh**).',
        },
        {
          label: 'Bước 2 — Nhận diện rủi ro chữ O ở bí quyết cá nhân',
          detail:
            'Kinh nghiệm phối trộn tá dược của một kỹ sư sắp nghỉ hưu vừa giá trị vừa hiếm nhưng chưa mã hóa thành SOP nên thiếu chữ O ($\Rightarrow$ **Lợi thế tạm thời**).',
        },
        {
          label: 'Bước 3 — Xác định năng lực đạt đủ V-R-I-O',
          detail:
            'Kho dữ liệu độ ổn định 12 năm của 420 lô thuốc gắn với quy trình phối hợp R&D–QA–Sản xuất đạt đủ phụ thuộc đường đi, phức tạp xã hội và tổ chức khai thác ($\Rightarrow$ **Lợi thế bền vững**).',
        },
        {
          label: 'Bước 4 — Định lượng phương án TOWS (S4 + O1)',
          detail:
            'Đấu thầu bệnh viện mang lại 45 tỷ đồng doanh thu, biên gộp 42% $\\Rightarrow$ lãi gộp tăng thêm $45 \\times 0,42 = 18,9$ tỷ đồng. Trừ chi phí kiểm định BE 6,4 tỷ đồng và nâng cấp dữ liệu 2,5 tỷ đồng: $\\Delta \\pi_{\\text{TOWS}} = 18,9 - 6,4 - 2,5 = 10,0$ tỷ đồng/năm.',
        },
      ],
      table: {
        caption: 'Bảng kiểm định VRIO cho bốn nguồn lực của Cửu Long Bio',
        headers: ['Nguồn lực / Năng lực', 'V', 'R', 'I', 'O', 'Hệ quả cạnh tranh'],
        rows: [
          ['Phần mềm kho–kế toán rời rạc', 'Không', 'Không', 'Không', 'Không', 'Bất lợi cạnh tranh'],
          ['Máy ép vỉ nhập khẩu phổ biến', 'Có', 'Không', 'Không', 'Có', 'Ngang bằng cạnh tranh'],
          ['Bí quyết tá dược của 1 cá nhân', 'Có', 'Có', 'Ngắn hạn', 'Chưa đủ', 'Lợi thế tạm thời'],
          ['Dữ liệu ổn định 12 năm & phối hợp R&D–QA', 'Có', 'Có', 'Dài hạn', 'Có', 'Lợi thế bền vững'],
        ],
        hasTotal: false,
        alignText: true,
      },
      conclusion:
        'Chỉ kho dữ liệu 12 năm gắn phối hợp R&D–QA đạt lợi thế bền vững, tạo đòn bẩy TOWS thu ròng 10,0 tỷ đồng/năm mà đối thủ mất trên 4 năm mới tái tạo được.',
    },
    links: [
      { ch: 9, note: 'Đối chiếu sức mạnh nội bộ với cấu trúc áp lực của ngành để chọn mặt trận có lợi thế.' },
      { ch: 11, note: 'Chuyển hóa năng lực VRIO thành hệ thống hoạt động tạo nêm giá trị cao hơn đối thủ.' },
      { ch: 38, note: 'Xây dựng quy trình học từ dữ liệu lỗi liên tục để củng cố chữ I và O trong VRIO.' },
    ],
    traps: [
      {
        title: 'Nhầm lẫn thiết bị đắt tiền với năng lực khó sao chép',
        detail:
          'Nếu nhà cung cấp thiết bị bán công khai cho mọi đối thủ có vốn, máy móc đó chỉ tạo sự ngang bằng cạnh tranh sau một chu kỳ mua sắm.',
      },
      {
        title: 'Đánh đồng tài năng cá nhân với năng lực tổ chức',
        detail:
          'Khi tri thức hiếm chưa được mã hóa thành quy trình, dữ liệu chung và cơ chế kế thừa (chữ O), lợi thế sẽ biến mất ngay khi nhân sự chủ chốt chuyển việc.',
      },
      {
        title: 'Lập SWOT không gắn kiểm chứng tài chính',
        detail:
          'Một ý tưởng ghép S–O nghe hợp lý vẫn có thể hủy hoại giá trị nếu chi phí kiểm định, chứng nhận hoặc mở rộng đội ngũ vượt quá phần biên khách sẵn sàng trả thêm.',
      },
    ],
    miniCase: {
      company: 'Công ty TNHH Chuỗi lạnh Phương Nam',
      industry: 'Logistics & Chuỗi cung ứng lạnh',
      scenario:
        'Phương Nam đánh giá hai tài sản: (1) Đội xe tải đông lạnh thế hệ mới mua được trên thị trường trong 2 tháng; (2) Hệ thống định tuyến tích hợp thói quen xử lý sự cố nhiệt độ giữa điều độ cảng, tài xế và kho lạnh tích lũy 7 năm, giảm hao hụt 3,2 điểm phần trăm và đã chuẩn hóa trên hệ thống điều hành. Công ty dùng tài sản (2) đấu thầu vận chuyển sinh phẩm y tế doanh thu 28 tỷ đồng/năm, biên gộp 35%, chi phí đạt chuẩn GDP và bảo hiểm 4,8 tỷ đồng/năm, cùng chi phí nâng cấp cảm biến IoT 1,5 tỷ đồng/năm.',
      question:
        'Theo khung VRIO và định lượng TOWS, kết luận nào đúng về tài sản tạo lợi thế bền vững và lợi ích ròng hằng năm?',
      options: [
        'Đội xe tải mới tạo lợi thế bền vững; phương án mang lại 9,8 tỷ đồng/năm.',
        'Hệ thống định tuyến & phối hợp 7 năm tạo lợi thế bền vững; phương án mang lại 3,5 tỷ đồng/năm.',
        'Cả hai tài sản đều tạo lợi thế bền vững; phương án mang lại 5,0 tỷ đồng/năm.',
        'Hệ thống định tuyến chỉ tạo lợi thế tạm thời; phương án làm lỗ ròng 1,3 tỷ đồng/năm.',
      ],
      correct: 1,
      feedback: [
        'Đội xe tải mua được trong 2 tháng chỉ đạt V nhưng không R và không I, tạo năng lực ngang bằng; 9,8 tỷ đồng mới là lãi gộp chưa trừ chi phí.',
        'Hệ thống định tuyến gắn với thói quen phối hợp 7 năm đạt cả V, R, I và O; lãi ròng TOWS $= 28 \\times 35\\% - 4,8 - 1,5 = 3,5$ tỷ đồng/năm.',
        'Đội xe tải phổ biến không hiếm và dễ sao chép; 5,0 tỷ đồng bỏ sót 1,5 tỷ đồng chi phí cảm biến.',
        'Năng lực (2) đã chuẩn hóa trên hệ thống điều hành nên đạt chữ O, và $\\Delta \\pi_{\\text{TOWS}} = +3,5$ tỷ đồng/năm.',
      ],
      solutionSteps: [
        'Kiểm định VRIO: Đội xe tải (V: Có, R: Không $\\Rightarrow$ Ngang bằng cạnh tranh). Hệ thống định tuyến & phối hợp liên khâu 7 năm (đạt đủ V, R, I, O $\\Rightarrow$ Lợi thế bền vững).',
        'Tính lãi gộp tăng thêm từ hợp đồng sinh phẩm y tế: $28 \\times 35\\% = 9,8$ tỷ đồng/năm.',
        'Tính đóng góp ròng TOWS: $\\Delta \\pi_{\\text{TOWS}} = 9,8 - 4,8 - 1,5 = 3,5$ tỷ đồng/năm.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Trong thực hành thẩm định VRIO, giá trị kinh tế của chữ I (khó bắt chước) được đo bằng chi phí và độ trễ tái tạo của đối thủ có năng lực gần nhất, từ đó ước lượng thời gian tồn tại của dòng lợi nhuận siêu ngạch trước khi bị cạnh tranh san bằng.',
    },
  },

  // Bài 11: Định vị và chiến lược cạnh tranh
  {
    title: 'Định vị và chiến lược cạnh tranh',
    en: 'Competitive positioning & trade-offs',
    question:
      'Khách đi tàu có tối đa 4 phút và trả tới 50 nghìn. Cần đóng góp ít nhất 18 nghìn mỗi đơn. Mô hình nào phù hợp?',
    metrics: ['Phút phục vụ', 'Đóng góp nghìn'],
    options: [
      {
        label: 'Quầy sáu món pha theo mẻ',
        values: [3, 20],
        reason:
          'Danh mục ngắn giảm thời gian chọn và số lần đổi dụng cụ. Hạn chế tùy chỉnh cần được báo rõ.',
      },
      {
        label: 'Quầy cá nhân hóa toàn bộ',
        values: [8, 29],
        reason: 'Mỗi đơn có biên cao nhưng khách mục tiêu dễ rời hàng trước khi nhận ly.',
      },
    ],
    best: 0,
    why: 'Định vị đòi hỏi từ bỏ những hoạt động không phù hợp với giá trị khách mục tiêu coi trọng.',
    intuition:
      'Chiến lược không phải là làm mọi thứ tốt hơn đối thủ, mà là chọn làm những việc khác biệt và dám từ chối phần còn lại. Nếu cố vừa phục vụ siêu tốc vừa tùy chỉnh phức tạp trên cùng một dây chuyền, độ trễ và chi phí phát sinh sẽ phá hỏng trải nghiệm của cả hai nhóm khách. Giá trị bền vững đến từ sự ăn khớp giữa mọi hoạt động quanh một lựa chọn định vị rõ ràng.',
    mechanisms: [
      {
        heading: 'Chiến lược tổng quát và Nêm giá trị (Value Wedge)',
        body: 'Ba định hướng cốt lõi gồm **Dẫn đầu chi phí** (hạ $C$), **Khác biệt hóa** (nâng $\\text{WTP}$ vượt mức tăng chi phí) và **Tập trung** phục vụ một phân khúc hẹp.',
        points: [
          '**Nêm giá trị** $W = \\text{WTP} - C$ chia thành **Thặng dư khách hàng** ($\\text{WTP} - P$) và **Lợi nhuận đơn vị** ($P - C$).',
          'Doanh nghiệp không chấp nhận đánh đổi sẽ rơi vào bẫy **kẹt ở giữa (stuck in the middle)** khi $C$ tăng nhanh hơn $\\text{WTP}$.',
        ],
      },
      {
        heading: 'Độ khớp hệ thống hoạt động và sự đánh đổi',
        body: 'Vị thế chỉ bền vững khi sản phẩm, tồn kho, nhân sự và hậu cần khóa chặt thành một mạng lưới hoạt động bổ trợ lẫn nhau.',
        points: [
          'Nếu đối thủ bắt chước một khâu, họ buộc phải phá cấu trúc chi phí hoặc thị trường cũ đang nuôi mình.',
          'Mọi món hay tính năng mới phải trừ **chi phí cơ hội** do làm chậm nhịp vận hành cốt lõi.',
        ],
      },
      {
        heading: 'Tương tác đối thủ qua Ma trận 2×2 và Cân bằng Nash',
        body: 'Hiệu quả định giá phụ thuộc vào phản ứng đáp trả của đối thủ trong trò chơi chiến lược.',
        points: [
          'Khi **Giảm giá** là chiến lược trội của từng bên, hai đối thủ bị đẩy vào **Cân bằng Nash** kiểu Tiến thoái lưỡng nan với lợi nhuận sụt giảm.',
          'Cạnh tranh bằng **khác biệt hóa phi giá** (nâng $\\text{WTP}$) khó sao chép giúp thoát vòng xoáy cắt giá.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Nêm giá trị (Value Wedge) và phân chia thặng dư',
        math: 'W = \\text{WTP} - C = (\\text{WTP} - P) + (P - C)',
        vars: '$\\text{WTP}$ là mức sẵn sàng chi trả tối đa của khách; $P$ là giá bán; $C$ là chi phí đơn vị đầy đủ.',
        rule: 'Định vị thắng thế khi $W$ vượt trội đối thủ; giảm $P$ đơn thuần chỉ chuyển thặng dư cho người mua mà không mở rộng $W$.',
      },
      {
        name: 'Điều kiện Cân bằng Nash trong trò chơi 2×2',
        math: '\\pi_i(s_i^*, s_{-i}^*) \\ge \\pi_i(s_i, s_{-i}^*) \\quad (\\text{với mọi chiến lược } s_i)',
        vars: '$\\pi_i$ là lợi nhuận của doanh nghiệp $i$; $s_i^*$ là lựa chọn tối ưu của $i$ khi đối thủ giữ chiến lược $s_{-i}^*$.',
        rule: 'Tại Cân bằng Nash, không bên nào có động lực đơn phương đổi nước đi dù kết cục có thể tệ hơn trạng thái cùng giữ giá.',
      },
    ],
    workedExample: {
      company: 'Hệ thống Nhà thuốc Minh Tâm',
      industry: 'Bán lẻ Dược phẩm',
      setup:
        'Minh Tâm phục vụ bệnh nhân mãn tính với $\\text{WTP} = 420$ nghìn đồng/đơn. Ban điều hành phân tích rủi ro **kẹt ở giữa** nếu mở thêm quầy mỹ phẩm tự chọn giá rẻ và đối chiếu cuộc chiến giá với Chuỗi Phúc An.',
      steps: [
        {
          label: 'Bước 1 — Định lượng Nêm giá trị hiện tại',
          detail:
            'Mô hình tư vấn dược sĩ 1-1 chuyên sâu có $C = 285$ nghìn đồng, $P = 370$ nghìn đồng. Thặng dư khách hàng là $420 - 370 = 50$ nghìn đồng, lợi nhuận là $370 - 285 = 85$ nghìn đồng, tổng Nêm giá trị $W = 420 - 285 = 135$ nghìn đồng.',
        },
        {
          label: 'Bước 2 — Tính thiệt hại nếu kẹt ở giữa',
          detail:
            'Chèn quầy mỹ phẩm giá rẻ vào cùng diện tích đẩy $C$ lên 315 nghìn đồng (tồn kho đa ngành, đào tạo dàn trải), còn chờ đợi kéo dài khiến $\\text{WTP}$ khách bệnh mãn tính giảm còn 380 nghìn đồng. Nêm giá trị rơi từ 135 xuống $380 - 315 = 65$ nghìn đồng.',
        },
        {
          label: 'Bước 3 — Xác định Cân bằng Nash trong ma trận giá 2×2',
          detail:
            'Xét lợi nhuận tháng (tỷ đồng): nếu Phúc An giữ giá, Minh Tâm giảm giá lãi $15 > 12$; nếu Phúc An giảm giá, Minh Tâm giảm giá lãi $7 > 5$. Vì giảm giá là chiến lược trội của cả hai, thị trường rơi vào Cân bằng Nash (Giảm giá, Giảm giá) tại (7 ; 7), mất 10 tỷ đồng tổng ngành so với (12 ; 12).',
        },
        {
          label: 'Bước 4 — Thoát bẫy bằng cạnh tranh phi giá',
          detail:
            'Minh Tâm giữ giá 370 nghìn đồng và triển khai hồ sơ nhắc đơn thuốc 30 ngày, nâng $\\text{WTP}$ lên 440 nghìn đồng với chi phí tăng thêm 8 nghìn đồng/đơn, đẩy $W$ lên $440 - 293 = 147$ nghìn đồng.',
        },
      ],
      table: {
        caption: 'Ma trận lợi nhuận 2×2 (Minh Tâm ; Phúc An, tỷ đồng/tháng)',
        headers: ['Minh Tâm \\ Phúc An', 'Phúc An: Giữ giá + Tư vấn', 'Phúc An: Giảm giá 15%'],
        rows: [
          ['Minh Tâm: Giữ giá + Tư vấn', '12 ; 12', '5 ; 15'],
          ['Minh Tâm: Giảm giá 15%', '15 ; 5', '7 ; 7 (Cân bằng Nash)'],
        ],
        hasTotal: false,
        alignText: true,
      },
      conclusion:
        'Giữ kỷ luật đánh đổi bảo vệ Nêm giá trị ở mức 135–147 nghìn đồng/đơn thay vì tụt về 65 nghìn đồng; đồng thời nhận diện Cân bằng Nash (7 ; 7) giúp tránh châm ngòi chiến tranh giá.',
    },
    links: [
      { ch: 9, note: 'Kiểm tra sức ép đối thủ và hàng thay thế trước khi chọn phân khúc định vị.' },
      { ch: 27, note: 'Gắn định vị chiến lược ở cấp doanh nghiệp với thông điệp giá trị tới từng phân khúc.' },
      { ch: 29, note: 'Thiết kế cấu trúc giá khai thác phần $\\text{WTP}$ tăng thêm từ khác biệt hóa.' },
    ],
    traps: [
      {
        title: 'Cố giữ cả giá thấp nhất lẫn dịch vụ cá nhân hóa tối đa',
        detail:
          'Không có sự đánh đổi rõ ràng, doanh nghiệp vừa gánh chi phí phức tạp của khác biệt hóa vừa không đạt quy mô của dẫn đầu chi phí, dẫn tới $W$ thu hẹp.',
      },
      {
        title: 'Tính chiến lược giảm giá như thể đối thủ đứng yên',
        detail:
          'Giảm giá rất dễ bị sao chép trong 24 giờ, đẩy cả ngành vào Cân bằng Nash có lợi nhuận thấp hơn mà không ai giành được thị phần bền vững.',
      },
      {
        title: 'Cộng thêm sản phẩm mới mà bỏ qua tác động lên hệ thống hoạt động',
        detail:
          'Một dòng sản phẩm biên cao nhưng phá nhịp phục vụ hoặc làm loãng nhận diện có thể kéo tụt lợi nhuận tổng thể của toàn chuỗi.',
      },
    ],
    miniCase: {
      company: 'Công ty Cổ phần May mặc Bắc Giang Xanh',
      industry: 'Sản xuất & Bán lẻ thời trang công sở',
      scenario:
        'Bắc Giang Xanh vận hành chuỗi bán lẻ áo polo công sở chuẩn hóa chi phí thấp với $\\text{WTP} = 360$ nghìn đồng, $C = 220$ nghìn đồng và $P = 300$ nghìn đồng. Ban điều hành cân nhắc hai hướng: (1) giảm giá 15% trong ma trận 2×2 với đối thủ đồng hạng (lợi nhuận tháng tính bằng triệu đồng: cùng giữ giá thu (900 ; 900), một bên giảm giá thu (1.100 ; 450), cùng giảm giá thu (600 ; 600)); (2) chèn thêm dịch vụ may đo chỉnh số đo riêng ngay tại chuỗi cửa hàng chi phí thấp.',
      question:
        'Nhận định nào chuẩn xác nhất về Nêm giá trị và Cân bằng Nash của Bắc Giang Xanh?',
      options: [
        'Cân bằng Nash của trò chơi định giá là cùng giữ giá ở (900 ; 900); thêm may đo riêng giúp mở rộng Nêm giá trị thêm 50%.',
        'Cân bằng Nash là cùng giảm giá ở (600 ; 600); thêm may đo riêng vào chuỗi chuẩn hóa dễ gây "kẹt ở giữa" vì đẩy C tăng nhanh hơn WTP.',
        'Giảm giá đơn phương đảm bảo giữ lợi nhuận 1.100 triệu đồng dài hạn vì đối thủ không thể giảm theo.',
        'Nêm giá trị ban đầu của áo polo là 80 nghìn đồng, bằng đúng phần lợi nhuận đơn vị.',
      ],
      correct: 1,
      feedback: [
        'Cùng giữ giá (900 ; 900) không bền vững vì mỗi bên đều có động cơ đơn phương giảm giá để nhảy từ 900 lên 1.100 triệu đồng; may đo riêng cũng phá hỏng sự đánh đổi của chuỗi chuẩn hóa.',
        'Vì $1.100 > 900$ và $600 > 450$, giảm giá là chiến lược trội đẩy hai bên vào Cân bằng Nash (600 ; 600); đồng thời nhồi may đo cá nhân vào dây chuyền chi phí thấp làm tăng $C$ và chậm tốc độ phục vụ, tạo nguy cơ kẹt ở giữa.',
        'Trong ma trận đối xứng, đối thủ cũng có chiến lược trội là giảm giá nên kết cục rơi về (600 ; 600).',
        '80 nghìn đồng ($300 - 220$) chỉ là lợi nhuận đơn vị $(P - C)$; tổng Nêm giá trị $W = \\text{WTP} - C = 360 - 220 = 140$ nghìn đồng.',
      ],
      solutionSteps: [
        'Tính Nêm giá trị ban đầu: $W = 360 - 220 = 140$ nghìn đồng, gồm thặng dư người mua 60 nghìn đồng và lợi nhuận 80 nghìn đồng.',
        'Giải Cân bằng Nash 2×2: nếu đối thủ giữ giá, chọn giảm giá ($1.100 > 900$); nếu đối thủ giảm giá, chọn giảm giá ($600 > 450$). Cặp (Giảm giá, Giảm giá) tại (600 ; 600) là Cân bằng Nash duy nhất.',
        'Đánh giá rủi ro kẹt ở giữa: đưa may đo cá nhân vào cửa hàng tối ưu cho bán sẵn phá vỡ độ khớp hoạt động (tồn kho vải lẻ, thời gian thử đồ, nhân sự thợ sửa), kéo $C$ tăng mạnh hơn $\\text{WTP}$.',
      ],
      solutionTable: {
        caption: 'Phân rã ma trận trò chơi định giá (triệu đồng/tháng)',
        headers: ['Bắc Giang Xanh \\ Đối thủ', 'Đối thủ: Giữ giá', 'Đối thủ: Giảm giá 15%'],
        rows: [
          ['Bắc Giang Xanh: Giữ giá', '900 ; 900', '450 ; 1.100'],
          ['Bắc Giang Xanh: Giảm giá 15%', '1.100 ; 450', '600 ; 600 (Nash)'],
        ],
        hasTotal: false,
        alignText: true,
      },
      universityExtension:
        'Mở rộng bậc đại học: Trong trò chơi lặp lại vô hạn (infinitely repeated game), doanh nghiệp có thể duy trì kết cục hợp tác (900 ; 900) bằng chiến lược trừng phạt (grim trigger) nếu hệ số chiết khấu dòng tiền tương lai đủ cao và giá niêm yết minh bạch, nhưng lại dễ sụp đổ khi nhu cầu suy giảm hoặc đối thủ mới gia nhập.',
    },
  },

  // Bài 12: Danh mục và tăng trưởng
  {
    title: 'Danh mục và tăng trưởng',
    en: 'Corporate strategy, Ansoff & integration',
    question:
      'Mộc muốn tăng đóng góp thêm ít nhất 100 triệu trong năm với vốn tối đa 500 triệu. So hai dự án trên cùng thời hạn.',
    metrics: ['Vốn triệu', 'Đóng góp thêm triệu'],
    options: [
      {
        label: 'Mua một xưởng bao bì',
        values: [720, 145],
        reason:
          'Tích hợp ngược kiểm soát đầu vào nhưng cần chuyên môn mới, vốn cố định và đơn hàng đủ lớn.',
      },
      {
        label: 'Đưa cà phê hiện có sang tỉnh mới',
        values: [380, 112],
        reason:
          'Phát triển thị trường tận dụng công thức cũ. Rủi ro còn lại nằm ở nhận biết thương hiệu và tuyến giao.',
      },
    ],
    best: 1,
    why: 'Dự án thị trường đáp ứng cả hai điều kiện. Trước quyết định thật cần kiểm tra dòng tiền, vốn lưu động và chi phí mở rộng.',
    intuition:
      'Chiến lược cấp công ty giải quyết hai câu hỏi lớn: doanh nghiệp nên mở rộng vào những mảng kinh doanh nào và ranh giới tự làm hay mua ngoài nằm ở đâu. Mỗi bước tiến ra khỏi sản phẩm và thị trường quen thuộc đều nhân bội số giả định phải kiểm chứng bằng vốn thực. Tăng trưởng chỉ tạo ra giá trị khi dòng tiền cộng hưởng vượt quá phần bù giá mua và chi phí tích hợp.',
    mechanisms: [
      {
        heading: 'Ma trận Ansoff và bậc thang rủi ro giả định',
        body: 'Ma trận Ansoff phân chia bốn hướng tăng trưởng theo Sản phẩm (Cũ–Mới) và Thị trường (Cũ–Mới) với mức bất định tăng dần.',
        points: [
          '**Thâm nhập thị trường** và **Phát triển thị trường** tận dụng được công nghệ và công thức lõi sẵn có.',
          '**Phát triển sản phẩm** và **Đa dạng hóa** đòi hỏi kiểm chứng đồng thời năng lực vận hành mới và hành vi khách hàng mới.',
        ],
      },
      {
        heading: 'Ranh giới doanh nghiệp theo Chi phí giao dịch (Williamson)',
        body: 'Lựa chọn Tự làm (Make) hay Mua ngoài (Buy) phụ thuộc vào **tính chuyên biệt tài sản**, bất định và tần suất giao dịch.',
        points: [
          'Tài sản chuyên biệt cao dễ gặp **rủi ro kìm giữ (hold-up)** khi đối tác ép giá lúc ta đã phụ thuộc $\\Rightarrow$ nên tích hợp dọc.',
          'Đầu vào chuẩn hóa có nhiều nhà cung cấp nên mua ngoài để giữ linh hoạt.',
        ],
      },
      {
        heading: 'Cân bằng danh mục BCG và kiểm định NPV cộng hưởng M&A',
        body: 'Ma trận BCG dùng tăng trưởng ngành và thị phần tương đối để cân đối dòng tiền giữa các SBU, còn thương vụ M&A phải qua kiểm định NPV ròng.',
        points: [
          'Dòng tiền dương từ **Bò sữa** tài trợ cho **Dấu hỏi** chọn lọc, trong khi **Ngôi sao** tự cân bằng vốn mở rộng.',
          'Cộng hưởng M&A phải trừ cả **phần bù giá (Premium)** và **chi phí tích hợp** mới phản ánh giá trị thực cho bên mua.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Kiểm định giá trị ròng thương vụ M&A (Synergy NPV Test)',
        math: '\\text{NPV}_{\\text{ròng}} = \\text{PV}(\\text{Synergy}) - \\text{Premium} - C_{\\text{tích hợp}}',
        vars: '$\\text{PV}(\\text{Synergy})$ là hiện giá cộng hưởng; $\\text{Premium} = P_{\\text{mua}} - V_{\\text{độc lập}}$ là phần bù giá; $C_{\\text{tích hợp}}$ là chi phí tái cấu trúc.',
        rule: 'Chỉ chốt M&A khi $\\text{NPV}_{\\text{ròng}} > 0$; phần bù giá quá cao sẽ chuyển toàn bộ lợi ích cộng hưởng sang cổ đông bên bán.',
      },
      {
        name: 'Cân bằng dòng tiền danh mục BCG',
        math: '\\text{NCF}_{\\text{danh mục}} = \\sum \\text{NCF}_{\\text{Bò sữa}} + \\sum \\text{NCF}_{\\text{Ngôi sao}} - \\sum I_{\\text{Dấu hỏi}}',
        vars: '$\\text{NCF}$ là dòng tiền tự do ròng của từng nhóm SBU; $I_{\\text{Dấu hỏi}}$ là nhu cầu vốn đầu tư ròng cho nhóm Dấu hỏi.',
        rule: 'Kiểm tra đồng thời khả năng chuyển hóa Dấu hỏi thành Ngôi sao và liên kết chuỗi giá trị giữa các SBU trước khi rút vốn.',
      },
    ],
    workedExample: {
      company: 'Tập đoàn Thực phẩm Sông Hồng',
      industry: 'FMCG & Đồ uống',
      setup:
        'Sông Hồng cân đối danh mục BCG và thẩm định hai quyết định: đầu tư khâu bao bì vô trùng hay mua ngoài, và mua lại công ty phân phối lạnh miền Trung.',
      steps: [
        {
          label: 'Bước 1 — Cân bằng dòng tiền danh mục BCG',
          detail:
            'Gia vị truyền thống (**Bò sữa**, thị phần $1,8\\times$, tăng trưởng 4%) tạo $+180$ tỷ đồng; Trà đóng chai (**Ngôi sao**, $1,3\\times$, tăng 18%) còn $+10$ tỷ đồng; Thực phẩm hữu cơ (**Dấu hỏi**, $0,4\\times$, tăng 25%) hút $-95$ tỷ đồng. Thặng dư danh mục là $180 + 10 - 95 = 95$ tỷ đồng.',
        },
        {
          label: 'Bước 2 — Quyết định Make-vs-Buy theo Williamson',
          detail:
            'Thùng carton phổ thông (tính chuyên biệt thấp, hơn 20 nhà cung cấp) $\\Rightarrow$ **Mua ngoài**. Dây chuyền chiết rót vô trùng thiết kế riêng có rủi ro hold-up cao $\\Rightarrow$ **Tích hợp dọc ngược**.',
        },
        {
          label: 'Bước 3 — Kiểm định NPV cộng hưởng thương vụ M&A',
          detail:
            'Mục tiêu có giá trị độc lập $V_{\\text{độc lập}} = 400$ tỷ đồng, giá chào $P_{\\text{mua}} = 520$ tỷ đồng ($\\text{Premium} = 120$ tỷ đồng). Hiện giá cộng hưởng $\\text{PV}(\\text{Synergy}) = 145$ tỷ đồng, nhưng chi phí tích hợp $C_{\\text{tích hợp}} = 40$ tỷ đồng.',
        },
        {
          label: 'Bước 4 — Chốt giá trần đàm phán',
          detail:
            'Tính $\\text{NPV}_{\\text{ròng}} = 145 - 120 - 40 = -15$ tỷ đồng $< 0$. Thương vụ phá hủy 15 tỷ đồng; chỉ mua nếu hạ giá xuống tối đa 505 tỷ đồng.',
        },
      ],
      table: {
        caption: 'Cân đối dòng tiền danh mục BCG của Tập đoàn Sông Hồng (tỷ đồng/năm)',
        headers: ['Nhóm SBU (BCG)', 'Thị phần tương đối', 'Tăng trưởng ngành', 'Dòng tiền tự do (tỷ)'],
        rows: [
          ['Bò sữa · Gia vị truyền thống', '1,8×', '4,0%', '+180'],
          ['Ngôi sao · Trà đóng chai', '1,3×', '18,0%', '+10'],
          ['Dấu hỏi · Thực phẩm hữu cơ', '0,4×', '25,0%', '-95'],
          ['Tổng dòng tiền tự do danh mục', '—', '—', '+95'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Danh mục tạo thặng dư 95 tỷ đồng đủ tài trợ tích hợp dọc khâu vô trùng; đồng thời bài kiểm định $\\text{NPV}_{\\text{ròng}} = -15$ tỷ đồng ngăn tập đoàn trả hớ cho thương vụ M&A.',
    },
    links: [
      { ch: 10, note: 'Kiểm tra năng lực lõi VRIO có chuyển giao được sang thị trường hoặc sản phẩm mới hay không.' },
      { ch: 46, note: 'Áp dụng chiết khấu dòng tiền NPV khi thẩm định các dự án đầu tư mở rộng hoặc M&A.' },
      { ch: 47, note: 'So sánh suất sinh lời trên vốn phân bổ giữa các SBU trong danh mục tập đoàn.' },
    ],
    libraryLinks: [{ href: '/accounting/#ch27', label: 'Nguyên lý kế toán · Bài 27: Quyết định ngân sách vốn' }],
    traps: [
      {
        title: 'Quên trừ phần bù giá và chi phí tích hợp trong M&A',
        detail:
          'Nhìn thấy $\\text{PV}(\\text{Synergy})$ dương rồi kết luận có lãi sẽ khiến bên mua trả hết toàn bộ cộng hưởng vào túi bên bán thông qua Premium.',
      },
      {
        title: 'Tích hợp dọc vì muốn "tự chủ" đối với nguyên liệu phổ thông',
        detail:
          'Tự sản xuất đầu vào có tính chuyên biệt thấp biến chi phí biến đổi thành định phí cồng kềnh và khóa cứng vốn vào mảng không có lợi thế quy mô.',
      },
      {
        title: 'Đánh đồng quy mô doanh thu lớn với Bò sữa sinh tiền',
        detail:
          'Một SBU doanh thu cao nhưng tăng trưởng nhanh vẫn có thể hút ròng tiền mặt để bù vốn lưu động và công suất mới nếu chưa qua đỉnh đầu tư.',
      },
    ],
    miniCase: {
      company: 'Công ty Cổ phần Kết cấu Thép Đông Nam',
      industry: 'Sản xuất công nghiệp & Vật liệu xây dựng',
      scenario:
        'Đông Nam xét mua một xưởng mạ kẽm nhúng nóng chuyên dụng nằm sát công trường vì bể mạ cỡ lớn rất chuyên biệt và nhà cung cấp hiện tại liên tục ép giá vào mùa cao điểm (rủi ro hold-up). Giá trị độc lập của xưởng là $V_{\\text{độc lập}} = 300$ tỷ đồng, giá mua thỏa thuận là $P_{\\text{mua}} = 375$ tỷ đồng. Hiện giá cộng hưởng là $\\text{PV}(\\text{Synergy}) = 110$ tỷ đồng, chi phí tích hợp là $C_{\\text{tích hợp}} = 22$ tỷ đồng.',
      question:
        'Tính $\\text{NPV}_{\\text{ròng}}$ của thương vụ và đánh giá lập luận tích hợp dọc theo Kinh tế học chi phí giao dịch.',
      options: [
        '+35 tỷ đồng; nên mua vì tài sản chuyên biệt thấp giúp dễ bán lại máy mạ.',
        '+13 tỷ đồng; nên mua vì cộng hưởng vượt cả phần bù 75 tỷ đồng lẫn chi phí tích hợp, đồng thời triệt tiêu rủi ro hold-up.',
        '+88 tỷ đồng; nên mua để mở rộng sang thị trường mới theo chiến lược đa dạng hóa.',
        '-13 tỷ đồng; nên từ chối vì chi phí tích hợp luôn làm xói mòn toàn bộ cộng hưởng.',
      ],
      correct: 1,
      feedback: [
        '+35 tỷ đồng bỏ sót chi phí tích hợp 22 tỷ đồng; đồng thời bể mạ cỡ lớn là tài sản chuyên biệt cao chứ không thấp.',
        '$\\text{Premium} = 375 - 300 = 75$ tỷ đồng; $\\text{NPV}_{\\text{ròng}} = 110 - 75 - 22 = +13$ tỷ đồng $> 0$, phù hợp tích hợp dọc để xóa rủi ro hold-up của tài sản chuyên biệt cao.',
        '+88 tỷ đồng mắc lỗi quên trừ phần bù giá 75 tỷ đồng đã trả thêm cho bên bán.',
        'Tính toán chuẩn cho giá trị dương +13 tỷ đồng chứ không âm.',
      ],
      solutionSteps: [
        'Tính phần bù giá mua: $\\text{Premium} = 375 - 300 = 75$ tỷ đồng.',
        'Tính giá trị ròng cho cổ đông: $\\text{NPV}_{\\text{ròng}} = 110 - 75 - 22 = +13$ tỷ đồng.',
        'Đối chiếu khung Williamson: bể mạ cỡ lớn có tính chuyên biệt cao và tần suất sử dụng lớn nên tích hợp dọc loại bỏ rủi ro hold-up.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Ngoài kiểm định $\\text{NPV}_{\\text{ròng}} > 0$, doanh nghiệp cần làm bài kiểm tra "Better-Off Test" và "Ownership Test" của Porter để chứng minh quyền sở hữu trực tiếp tạo giá trị lớn hơn hợp đồng dài hạn có điều khoản phạt ràng buộc.',
    },
  },

  // Bài 13: Mục tiêu và lập kế hoạch
  {
    title: 'Mục tiêu và lập kế hoạch',
    en: 'Planning, MBO & OKRs',
    question:
      'Mục tiêu quý là giảm thời gian chờ xuống 5 phút mà tỷ lệ pha lại tối đa 2%. Chọn cách triển khai.',
    metrics: ['Chờ phút', 'Pha lại %'],
    options: [
      {
        label: 'Chỉ thưởng theo tốc độ',
        values: [4, 6],
        reason: 'Bỏ kiểm tra đơn giúp giao nhanh nhưng nhiều lượt phải làm lại.',
      },
      {
        label: 'Lập lịch theo giờ và kiểm tra mã đơn',
        values: [5, 1.5],
        reason:
          'Điều phối theo tải xử lý nguyên nhân chờ. Mã đơn kiểm soát chất lượng ngay trước giao.',
      },
    ],
    best: 1,
    why: 'Mục tiêu có chỉ số bảo vệ giúp ngăn một nhóm tối ưu kết quả riêng bằng cách đẩy chi phí sang nhóm khác.',
    intuition:
      'Đặt một mục tiêu đơn lẻ mà không có ngưỡng bảo vệ chẳng khác nào khuyến khích nhân viên hy sinh chất lượng để lấy thành tích bề mặt. Kế hoạch tốt không chỉ phân tầng từ chiến lược xuống lịch vận hành hằng ngày mà còn dự trù trước cách phản ứng khi giả định nền đảo chiều. Mục tiêu có kỷ luật là mục tiêu tách bạch rõ hành động đã làm với kết quả thực sự thay đổi.',
    mechanisms: [
      {
        heading: 'Chuỗi phân tầng Chiến lược – Chiến thuật – Vận hành',
        body: 'Hệ thống kế hoạch nối ba tầng thời gian và thẩm quyền: **chiến lược** (phân bổ vốn 2–5 năm), **chiến thuật** (chương trình quý cấp phòng ban) và **vận hành** (lịch ca, định mức, đầu mối chịu trách nhiệm).',
        points: [
          'Thiếu tầng chiến thuật dịch mục tiêu vĩ mô thành chương trình liên phòng sẽ làm kế hoạch gãy khúc khi xuống tuyến đầu.',
        ],
      },
      {
        heading: 'SMART, MBO, OKR và Chỉ số bảo vệ (Guardrail Metrics)',
        body: '**MBO** thống nhất chỉ tiêu đo lường trực tiếp theo vị trí, còn **OKR** ghép mục tiêu định tính với các kết quả then chốt đo được ở mức tham vọng.',
        points: [
          'Tách bạch **hoạt động** (mở 5 lớp) với **kết quả** (giảm tỷ lệ lỗi từ 5% xuống 2%).',
          'Mọi KPI tốc độ hoặc sản lượng đều cần **Chỉ số bảo vệ (Guardrail Metric)** về lỗi, hoàn trả hay nợ xấu để khóa thưởng nếu đạt số nhờ đẩy chi phí ẩn.',
        ],
      },
      {
        heading: 'Hoạch định kịch bản 2×2 và ngưỡng kích hoạt',
        body: 'Hoạch định kịch bản chọn hai bất định tác động mạnh nhất để lập ma trận 4 kịch bản tương lai thay vì dự báo một đường thẳng.',
        points: [
          'Gắn sẵn **tín hiệu kích hoạt sớm (Early Warning Trigger)**, người có quyền bấm nút và **quỹ dự phòng** để hành động ngay.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Điểm số OKR có trọng số gắn ngưỡng bảo vệ',
        math: '\\text{Score}_{O} = \\sum_{k=1}^{m} w_k \\times \\min\\left(1, \\frac{\\text{Thực tế}_k - \\text{Nền}_k}{\\text{Đích}_k - \\text{Nền}_k}\\right)',
        vars: '$w_k$ là trọng số của Kết quả then chốt $k$ ($\\sum w_k = 1$); $\\text{Nền}_k$ và $\\text{Đích}_k$ là mốc xuất phát và mục tiêu cuối kỳ.',
        rule: 'Điểm $\\text{Score}_O$ chỉ được tính thưởng khi toàn bộ Chỉ số bảo vệ đạt ngưỡng sàn; vi phạm ngưỡng bảo vệ sẽ phong tỏa thưởng dù điểm thô đạt $1,0$.',
      },
      {
        name: 'Quỹ dự phòng rủi ro kịch bản (Contingency Reserve)',
        math: 'R_{\\text{dự phòng}} = \\sum_{s=1}^{K} p_s \\times \\Delta C_{\\text{ứng phó},s}',
        vars: '$p_s$ là xác suất gán cho kịch bản bất lợi $s$; $\\Delta C_{\\text{ứng phó},s}$ là chi phí kích hoạt phương án ứng phó ở kịch bản $s$.',
        rule: 'Phải quy định trước ngưỡng cảnh báo định lượng và thẩm quyền giải ngân $R_{\\text{dự phòng}}$ trước khi khủng hoảng xảy ra.',
      },
    ],
    workedExample: {
      company: 'Ngân hàng TMCP Đại Việt',
      industry: 'Tài chính – Ngân hàng bán lẻ',
      setup:
        'Khối Thẻ số Đại Việt triển khai OKR quý kèm Guardrail nợ xấu và lập ma trận kịch bản 2×2 cho hai bất định: Lãi suất điều hành và Thu nhập hộ gia đình.',
      steps: [
        {
          label: 'Bước 1 — Tính điểm OKR cuối quý',
          detail:
            'KR1 (trọng số $0,6$) tăng thẻ chi tiêu thực từ 20.000 lên 50.000 thẻ, đạt 44.000 $\\Rightarrow (44.000 - 20.000)/(50.000 - 20.000) = 0,80$. KR2 (trọng số $0,4$) giảm thời gian duyệt từ 48 xuống 12 giờ, đạt 15,6 giờ $\\Rightarrow (48 - 15,6)/(48 - 12) = 0,90$. Điểm tổng $\\text{Score}_O = 0,6 \\times 0,80 + 0,4 \\times 0,90 = 0,84$.',
        },
        {
          label: 'Bước 2 — Khóa Chỉ số bảo vệ chống chạy KPI ảo',
          detail:
            'Khóa hai Guardrails: thẻ không giao dịch tháng thứ 2 $\\le 8\\%$ và nợ quá hạn 30 ngày (NPL30) $\\le 2,2\\%$. Đơn vị đẩy thẻ nhưng NPL30 vượt 2,2% bị khóa toàn bộ thưởng OKR.',
        },
        {
          label: 'Bước 3 — Đặt ngưỡng kích hoạt trong ma trận 2×2',
          detail:
            'Kết hợp Lãi suất (Ổn định vs Tăng $+150$ bps) và Thu nhập (Phục hồi vs Chậm). Nếu tỷ lệ quá hạn 10 ngày vượt 3,0% hai tuần liên tiếp hoặc chi phí vốn vượt 5,5%/năm, Giám đốc Rủi ro tự động giảm 25% hạn mức duyệt nhanh.',
        },
        {
          label: 'Bước 4 — Tính quỹ dự phòng theo xác suất',
          detail:
            'Hai kịch bản thuận lợi ($p = 55\\%$) chi 0 tỷ; kịch bản Biên hẹp ($p = 30\\%$) cần 20 tỷ; kịch bản Đình lạm ($p = 15\\%$) cần 40 tỷ. Quỹ dự phòng mục tiêu $R_{\\text{dự phòng}} = 0,30 \\times 20 + 0,15 \\times 40 = 12$ tỷ đồng.',
        },
      ],
      table: {
        caption: 'Ma trận kịch bản 2×2 của Khối Thẻ số – Ngân hàng Đại Việt',
        headers: ['Lãi suất \\ Thu nhập', 'Thu nhập phục hồi', 'Thu nhập chậm lại'],
        rows: [
          [
            'Lãi suất ổn định',
            'Tăng trưởng (p=40%): Mở rộng hạn mức tự động, ứng phó 0 tỷ.',
            'Thận trọng (p=15%): Siết phân khúc biến động, ứng phó 0 tỷ.',
          ],
          [
            'Lãi suất tăng +150 bps',
            'Biên hẹp (p=30%): Vốn > 5,5% → chỉnh phí thường niên, chi 20 tỷ.',
            'Đình lạm (p=15%): DPD10 > 3,0% → hạ 25% hạn mức nhanh, chi 40 tỷ.',
          ],
        ],
        hasTotal: false,
        alignText: true,
      },
      conclusion:
        'Điểm OKR $0,84$ chỉ có ý nghĩa khi giữ NPL30 $\\le 2,2\\%$, còn quỹ dự phòng 12 tỷ đồng gắn ngưỡng kích hoạt giúp khối thẻ phản ứng tức thời khi vĩ mô đảo chiều.',
    },
    links: [
      { ch: 8, note: 'Sử dụng cây quyết định và xác suất kỳ vọng để lượng hóa các kịch bản bất định.' },
      { ch: 15, note: 'Kết nối mục tiêu OKR với hệ thống chỉ số dẫn dắt – kết quả trong Thẻ điểm cân bằng.' },
      { ch: 43, note: 'Gắn kế hoạch ngân sách với phân tích sai lệch giữa kịch bản dự kiến và thực tế.' },
    ],
    libraryLinks: [{ href: '/accounting/#ch23', label: 'Nguyên lý kế toán · Bài 23: Lập dự toán' }],
    traps: [
      {
        title: 'Viết Kết quả then chốt (KR) dưới dạng danh sách việc phải làm',
        detail:
          'Hoàn thành 10 cuộc gọi hay mở 3 buổi đào tạo chỉ là đầu vào hoạt động; KR phải đo sự thay đổi hành vi hoặc kết quả kinh doanh thực tế.',
      },
      {
        title: 'Tối ưu đơn biến dẫn đến chuyển chi phí sang bộ phận khác',
        detail:
          'Thưởng thuần cho tốc độ giao hàng hoặc doanh số gộp mà thiếu chỉ số bảo vệ tỷ lệ lỗi, hoàn trả hay nợ xấu sẽ tạo ra tăng trưởng phá hủy biên.',
      },
      {
        title: 'Lập kịch bản cho có mà không ghi tín hiệu kích hoạt và người bấm nút',
        detail:
          'Nếu không định nghĩa trước ngưỡng số liệu kích hoạt và quyền giải ngân dự phòng, tổ chức vẫn mất nhiều tuần tranh luận khi biến cố xảy ra.',
      },
    ],
    miniCase: {
      company: 'Công ty Cổ phần Bán lẻ Điện máy Hải Đăng',
      industry: 'Bán lẻ Điện máy',
      scenario:
        'Hải Đăng đặt OKR quý 3 cho khối vận hành: KR1 (trọng số $0,5$) tăng doanh số máy lạnh từ 80 lên 120 tỷ đồng, thực đạt 116 tỷ đồng; KR2 (trọng số $0,5$) giảm thời gian giao lắp từ 36 xuống 12 giờ, thực đạt 16,8 giờ. Để chạy nhanh KR2, đội lắp đặt bỏ qua bước hút chân không ống đồng, khiến tỷ lệ bảo hành rò gas 30 ngày nhảy lên 5,8% (ngưỡng bảo vệ $\\le 1,5\\%$), gây thiệt hại hậu mãi 3,2 tỷ đồng.',
      question:
        'Điểm số OKR thô của khối đạt bao nhiêu và ban điều hành cần xử lý cơ chế đánh giá như thế nào?',
      options: [
        'Điểm thô đạt 0,85; vẫn chi thưởng 85% vì mục tiêu chính đã gần hoàn thành, tách riêng lỗi bảo hành sang bộ phận kỹ thuật.',
        'Điểm thô đạt 0,85; phong tỏa thưởng OKR do vi phạm chỉ số bảo vệ rò gas ≤ 1,5% và gắn điều kiện mở khóa vào tỷ lệ đạt chuẩn lắp đặt.',
        'Điểm thô đạt 0,90; giảm trọng số KR2 xuống 0,2 để giữ công bằng cho đội bán hàng.',
        'Điểm thô đạt 0,75; hủy bỏ hoàn toàn hệ thống OKR vì OKR không dùng được cho bộ phận vận hành.',
      ],
      correct: 1,
      feedback: [
        'Chi thưởng 85% khi tỷ lệ lỗi tăng gấp gần 4 lần ngưỡng sàn sẽ hợp thức hóa hành vi đẩy 3,2 tỷ đồng chi phí sang đội hậu mãi.',
        'KR1 đạt $(116 - 80)/(120 - 80) = 0,90$ và KR2 đạt $(36 - 16,8)/(36 - 12) = 0,80$, nên điểm thô là $0,5 \\times 0,90 + 0,5 \\times 0,80 = 0,85$; nhưng vi phạm Guardrail $5,8\\% > 1,5\\%$ buộc phải khóa thưởng để bảo vệ chất lượng ròng.',
        'Điểm thô chính xác là $0,85$ chứ không phải $0,90$, và việc sửa trọng số hồi tố làm mất kỷ luật quản trị.',
        'Sai số tính điểm ($0,85$ chứ không phải $0,75$); vấn đề không nằm ở bản thân OKR mà ở việc thiếu thực thi chỉ số bảo vệ kèm kiểm tra mẫu.',
      ],
      solutionSteps: [
        'Tính tiến độ KR1: $(116 - 80) / (120 - 80) = 36 / 40 = 0,90$.',
        'Tính tiến độ KR2: $(36 - 16,8) / (36 - 12) = 19,2 / 24 = 0,80$.',
        'Tính điểm OKR tổng hợp: $0,5 \\times 0,90 + 0,5 \\times 0,80 = 0,85$.',
        'Kiểm tra Guardrail Metric: tỷ lệ rò gas 5,8% vượt trần 1,5%, gây thiệt hại 3,2 tỷ đồng $\\Rightarrow$ phong tỏa thưởng và bổ sung bước kiểm tra áp suất trên ứng dụng trước khi đóng đơn.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Trong thiết kế hợp đồng khuyến khích (incentive design), sự cố này minh họa bài toán đa tác vụ (multitasking problem của Holmstrom–Milgrom): khi thưởng mạnh vào đại lượng dễ đo (tốc độ) mà không đo được đại lượng khó quan sát (độ kín mối nối), nhân viên sẽ dồn nỗ lực vào tốc độ và bỏ qua chất lượng.',
    },
  },

  // Bài 14: Cơ cấu tổ chức và phân quyền
  {
    title: 'Cơ cấu tổ chức và phân quyền',
    en: 'Organizational design & delegation',
    question:
      'Mộc có sáu cửa hàng. Cần giải quyết hoàn tiền dưới 24 giờ và giữ thiệt hại dưới 4 triệu mỗi tháng.',
    metrics: ['Giờ xử lý', 'Thiệt hại triệu'],
    options: [
      {
        label: 'Ủy quyền theo hạn mức và kiểm tra sau',
        values: [8, 3],
        reason: 'Cửa hàng xử lý khoản nhỏ, hệ thống lưu lý do và chuyển ngoại lệ lên vùng.',
      },
      {
        label: 'Mọi khoản đều chờ tổng giám đốc',
        values: [48, 2],
        reason:
          'Thiệt hại trực tiếp thấp nhưng quyết định xếp hàng và người đứng đầu bị kéo khỏi việc chiến lược.',
      },
    ],
    best: 0,
    why: 'Giao quyền gần nơi có thông tin và giữ cơ chế giám sát theo mức hậu quả. Phải giao cả quyền truy cập lẫn giới hạn.',
    intuition:
      'Tập trung mọi quyết định lên cấp cao nhất có thể giảm sai sót đơn lẻ nhưng lại tạo nút thắt cổ chai làm tê liệt tốc độ phản ứng thị trường. Cơ cấu tổ chức tốt đặt quyền ra quyết định sát nơi phát sinh thông tin, đồng thời thiết kế tầm quản lý và ma trận trách nhiệm đủ rõ để tránh chồng chéo. Ủy quyền thông minh luôn đi đôi với hạn mức rủi ro và kiểm soát hậu kiểm.',
    mechanisms: [
      {
        heading: 'Chức năng, bộ phận, ma trận và mạng lưới',
        body: 'Cách gom nhóm phản ánh bài toán phối hợp trọng tâm của doanh nghiệp tại từng quy mô phát triển.',
        points: [
          '**Chức năng** tối ưu chuyên môn sâu nhưng chậm theo sản phẩm; **Bộ phận** chịu trách nhiệm đầu ra nhưng dễ trùng lặp nguồn lực.',
          '**Ma trận** chia sẻ chuyên gia giữa dự án và chuyên môn nên cần quy tắc phân xử ưu tiên kép; **Mạng lưới** tinh gọn và thuê ngoài khâu phụ.',
        ],
      },
      {
        heading: 'Tầm quản lý, chi phí tầng và Cơ học – Hữu cơ',
        body: 'Mở rộng **tầm quản lý (Span of Control)** giúp cắt giảm tầng trung gian theo hàm logarit, hạ quỹ lương và rút ngắn độ trễ thông tin.',
        points: [
          'Theo **Burns & Stalker**, quy trình ổn định hợp cơ cấu **Cơ học** chuẩn hóa; môi trường đổi mới nhanh hợp cơ cấu **Hữu cơ** phẳng và linh hoạt.',
        ],
      },
      {
        heading: 'Phân quyền rõ bằng ma trận RACI',
        body: 'Mỗi quy trình liên phòng phải khóa vai trò quyết định để tránh đùn đẩy hoặc chồng lấn.',
        points: [
          'Chỉ định đúng một **A (Accountable)** phê duyệt cuối, người **R (Responsible)** thực hiện, **C (Consulted)** tham vấn và **I (Informed)** cập nhật.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Liên hệ Tầm quản lý (S) và Số tầng quản lý (L)',
        math: 'N_{\\text{tuyến đầu}} = S^{L} \\Rightarrow L = \\log_{S}(N_{\\text{tuyến đầu}})',
        vars: '$N_{\\text{tuyến đầu}}$ là số nhân sự thực thi trực tiếp; $S$ là tầm quản lý bình quân mỗi cấp; $L$ là số tầng quản lý trên tuyến đầu.',
        rule: 'Nâng $S$ giảm số tầng $L$ theo hàm logarit, nhưng chỉ bền vững khi quy trình chuẩn hóa và có hệ thống phần mềm giám sát hậu kiểm.',
      },
      {
        name: 'Tổng số quản lý và chi phí bộ máy trung gian',
        math: 'M_{\\text{tổng}} = \\sum_{k=0}^{L-1} S^{k} = \\frac{S^{L} - 1}{S - 1}, \\quad C_{\\text{QL}} = \\sum_{k=0}^{L-1} n_k \\times w_k',
        vars: '$M_{\\text{tổng}}$ là tổng số quản lý ($S > 1$); $n_k$ và $w_k$ là số người và lương năm bình quân ở tầng $k$.',
        rule: 'So sánh phần $C_{\\text{QL}}$ tiết kiệm được với chi phí nâng cấp hệ thống ERP và lương tăng thêm cho quản lý phạm vi rộng.',
      },
    ],
    workedExample: {
      company: 'Tổng công ty Hạ tầng Thái Bình Dương',
      industry: 'Xây dựng & Hạ tầng EPC',
      setup:
        'Thái Bình Dương có $N = 4.096$ kỹ sư và thợ kỹ thuật hiện trường. Tổng công ty so sánh mô hình **Tháp cao** ($S = 4, L = 6$) với mô hình **Phẳng có ủy quyền** ($S = 8, L = 4$) kèm chuẩn RACI.',
      steps: [
        {
          label: 'Bước 1 — Tính bộ máy Tháp cao (S = 4, L = 6)',
          detail:
            'Gồm 1 TGĐ (3,6 tỷ), 4 Phó TGĐ ($4 \\times 2,4 = 9,6$ tỷ), 16 GĐ Vùng ($16 \\times 1,5 = 24,0$ tỷ), 64 GĐ Dự án ($64 \\times 1,0 = 64,0$ tỷ), 256 Trưởng ban ($256 \\times 0,65 = 166,4$ tỷ) và 1.024 Tổ trưởng ($1.024 \\times 0,40 = 409,6$ tỷ). Tổng $M = (4^6 - 1)/3 = 1.365$ quản lý, tốn 677,2 tỷ đồng/năm.',
        },
        {
          label: 'Bước 2 — Tính bộ máy Phẳng (S = 8, L = 4)',
          detail:
            'Cắt 2 tầng còn 1 TGĐ (3,6 tỷ), 8 GĐ Vùng ($8 \\times 1,8 = 14,4$ tỷ), 64 GĐ Dự án ($64 \\times 1,1 = 70,4$ tỷ) và 512 Chỉ huy trưởng ($512 \\times 0,50 = 256,0$ tỷ). Tổng còn 585 quản lý (344,4 tỷ), cộng 25,0 tỷ chi phí ERP giám sát thành 369,4 tỷ đồng/năm.',
        },
        {
          label: 'Bước 3 — Đối chiếu tiết kiệm ròng và độ trễ',
          detail:
            'Tiết kiệm ròng $677,2 - 369,4 = 307,8$ tỷ đồng/năm (giảm 780 vị trí trung gian), rút thời gian duyệt phát sinh vật tư từ 72 giờ xuống 10 giờ.',
        },
        {
          label: 'Bước 4 — Chuẩn hóa RACI và Cơ học – Hữu cơ',
          detail:
            'Phát sinh dưới 500 triệu đồng: Kỹ sư vật tư là **R**, Chỉ huy trưởng là **A**, Kế toán dự án là **C** và GĐ Dự án là **I**. Khối thi công theo chuẩn Cơ học, còn đội R&D vật liệu theo nhóm Hữu cơ.',
        },
      ],
      table: {
        caption: 'So sánh Tháp cao (S=4) và Phẳng (S=8) cho 4.096 nhân sự tuyến đầu',
        headers: ['Chỉ tiêu cơ cấu', 'Tháp cao (S=4, L=6)', 'Phẳng (S=8, L=4)', 'Chênh lệch'],
        rows: [
          ['Số tầng quản lý trung gian (L)', '6', '4', '-2'],
          ['Tổng số vị trí quản lý (M)', '1.365', '585', '-780'],
          ['Quỹ lương quản lý (tỷ đồng/năm)', '677,2', '344,4', '-332,8'],
          ['Chi phí ERP giám sát (tỷ/năm)', '0,0', '25,0', '+25,0'],
          ['Tổng chi phí điều hành (tỷ/năm)', '677,2', '369,4', '-307,8'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Tăng $S$ từ 4 lên 8 kết hợp ủy quyền hạn mức trên ERP cắt 2 tầng trung gian, giảm 780 vị trí quản lý và tiết kiệm ròng 307,8 tỷ đồng/năm.',
    },
    links: [
      { ch: 13, note: 'Phân quyền hiệu quả phải đi cùng mục tiêu và ngưỡng bảo vệ rõ ràng cho từng cấp.' },
      { ch: 15, note: 'Dùng cơ chế kiểm soát trước và sau để bảo đảm an toàn khi nới rộng tầm quản lý.' },
      { ch: 21, note: 'Giải quyết chi phí phối hợp giao tiếp khi thiết kế cấu trúc nhóm và ma trận liên phòng.' },
    ],
    libraryLinks: [
      { href: '/accounting/#ch25', label: 'Nguyên lý kế toán · Bài 25: Kế toán trách nhiệm và phân quyền' },
    ],
    traps: [
      {
        title: 'Nới rộng tầm quản lý nhưng không nâng chuẩn hóa và công nghệ',
        detail:
          'Cắt tầng quản lý khi quy trình còn rời rạc và nhân viên thiếu kỹ năng tự chủ sẽ khiến cấp trên quá tải vì phải xử lý sự vụ thay cho thuộc cấp.',
      },
      {
        title: 'Gán hai chữ A trong cùng một quyết định RACI',
        detail:
          'Có hai người cùng giữ quyền phê duyệt cuối (A) đồng nghĩa không ai thực sự chịu trách nhiệm khi sự cố xảy ra, kéo dài thời gian xử lý.',
      },
      {
        title: 'Dùng cơ cấu ma trận mà thiếu cơ chế phân xử ưu tiên kép',
        detail:
          'Khi trưởng dự án và trưởng phòng chuyên môn cùng kéo một chuyên gia mà thiếu trọng tài quy tắc ưu tiên, xung đột nội bộ sẽ làm đình trệ cả hai bên.',
      },
    ],
    miniCase: {
      company: 'Công ty Cổ phần Thiết bị Y tế Việt Hàn',
      industry: 'Thiết bị y tế',
      scenario:
        'Việt Hàn có $N = 729$ kỹ thuật viên bảo trì thiết bị bệnh viện toàn quốc. Hiện công ty tổ chức theo $S = 3$ ($L = 6$ tầng trên tuyến đầu, tổng $M = (3^6 - 1)/(3 - 1) = 364$ quản lý) với tổng quỹ lương quản lý 120 tỷ đồng/năm. Ban điều hành muốn chuyển sang mô hình phẳng $S = 9$ ($L = 3$ tầng) để giảm quỹ lương quản lý xuống 48 tỷ đồng/năm, chi thêm 12 tỷ đồng/năm cho phần mềm điều phối tự động. Đồng thời, trong nhóm R&D theo cơ cấu ma trận, một kỹ sư bị cả Giám đốc Dự án Bệnh viện lẫn Giám đốc Kỹ thuật yêu cầu làm ưu tiên trong cùng tuần.',
      question:
        'Mức tiết kiệm chi phí ròng và tổng số quản lý còn lại ở mô hình phẳng là bao nhiêu, và điểm nghẽn ma trận cần xử lý ra sao?',
      options: [
        'Còn 81 quản lý, tiết kiệm 72 tỷ đồng/năm; cho phép cả hai giám đốc giữ vai trò A trong RACI.',
        'Còn 91 quản lý, tiết kiệm ròng 60 tỷ đồng/năm; thiết lập quy tắc phân xử ưu tiên và chỉ định một người giữ vai trò A duy nhất.',
        'Còn 91 quản lý, tiết kiệm ròng 72 tỷ đồng/năm; xóa bỏ hoàn toàn vai trò chuyên môn để chuyển sang cơ cấu cơ học.',
        'Còn 243 quản lý, tiết kiệm ròng 60 tỷ đồng/năm; giao toàn quyền quyết định lên tổng giám đốc.',
      ],
      correct: 1,
      feedback: [
        '81 chỉ tính tầng sát tuyến đầu mà thiếu $1 + 9$ quản lý cấp trên; 72 tỷ quên trừ 12 tỷ chi phí phần mềm; và hai chữ A sẽ làm xung đột nặng hơn.',
        'Với $S = 9, L = 3$, số quản lý là $1 + 9 + 81 = 91$ người (giảm 273 vị trí); tiết kiệm ròng $120 - 48 - 12 = 60$ tỷ đồng/năm; đồng thời xử lý xung đột ma trận bằng quy tắc ưu tiên nguồn lực và nguyên tắc một chữ A duy nhất.',
        '72 tỷ đồng quên trừ 12 tỷ đồng chi phí phần mềm điều phối; và R&D cần linh hoạt hơn cơ cấu cơ học thuần túy.',
        '243 là số quản lý tầng đáy của mô hình cũ $S = 3$, và đẩy mọi xung đột lên tổng giám đốc đi ngược tinh thần phân quyền.',
      ],
      solutionSteps: [
        'Tính số quản lý ở mô hình phẳng ($S = 9, L = 3$): $M = (9^3 - 1)/(9 - 1) = 728/8 = 91$ người ($1 + 9 + 81$), giảm $364 - 91 = 273$ vị trí.',
        'Tính tiết kiệm chi phí ròng hằng năm: $(120 - 48) - 12 = 60$ tỷ đồng/năm.',
        'Xử lý cơ cấu ma trận: thiết lập bảng ưu tiên dự án theo cam kết hợp đồng (SLA) để phân bổ giờ công kỹ sư, đồng thời quy định đúng một người giữ vai trò A (Accountable) cho mỗi đầu việc.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi cắt giảm mạnh các tầng trung gian (delayering), tổ chức cần tính đến "sức chứa thông tin" (information-processing capacity của Galbraith): nếu hệ thống ERP và chuẩn quy trình không kịp hấp thụ luồng phối hợp ngang, độ trễ sẽ chuyển từ hàng đợi phê duyệt sang lỗi chất lượng tại hiện trường.',
    },
  },

  // Bài 15: Kiểm soát và thẻ điểm cân bằng
  {
    title: 'Kiểm soát và thẻ điểm cân bằng',
    en: 'Managerial control & balanced scorecard',
    question:
      'Hội đồng đặt yêu cầu lãi tháng ít nhất 40 triệu và tỷ lệ khách quay lại từ 60%. Cần chọn chiến dịch đủ cả hai.',
    metrics: ['Lãi triệu', 'Quay lại %'],
    options: [
      {
        label: 'Cắt chăm sóc sau bán',
        values: [49, 44],
        reason:
          'Tiết kiệm chi phí ngay nhưng nhiều khiếu nại chưa khép lại. Giá trị khách dài hạn có thể giảm.',
      },
      {
        label: 'Rút ngắn quy trình giải quyết lỗi',
        values: [43, 64],
        reason:
          'Tốn chi phí huấn luyện và trao quyền. Tỷ lệ khách quay lại cao hơn trong nhóm được theo dõi.',
      },
    ],
    best: 1,
    why: 'Chỉ số tài chính và khách hàng cùng đạt. Để chứng minh nguyên nhân, so với nhóm đối chứng cùng thời gian và cơ cấu khách.',
    intuition:
      'Lợi nhuận kế toán chỉ phản ánh hệ quả của những quyết định đã qua, tương tự nhìn qua gương chiếu hậu khi đang lái xe. Nếu chỉ quản trị bằng báo cáo lãi lỗ cuối tháng, nhà quản lý có thể cắt giảm bảo trì hay chăm sóc khách hàng để làm đẹp số ngắn hạn trong khi nền tảng dài hạn đang mục rỗng. Kiểm soát chiến lược đòi hỏi theo dõi đồng thời chuỗi nhân quả từ năng lực con người đến kết quả tài chính.',
    mechanisms: [
      {
        heading: 'Ba thời điểm kiểm soát: Trước – Trong – Sau',
        body: 'Hệ thống kiểm soát phân bổ can thiệp tại ba điểm thời gian thay vì chờ thiệt hại xảy ra rồi mới xử lý.',
        points: [
          '**Kiểm soát trước (Feedforward)**: sàng lọc chứng chỉ nhân sự, nguyên liệu và thiết bị trước ca làm.',
          '**Kiểm soát trong (Concurrent)**: giám sát thời gian thực và cảnh báo sai lệch ngay lúc vận hành.',
          '**Kiểm soát sau (Feedback)**: so kết quả với chuẩn và nhóm đối chứng để chỉnh chu kỳ sau.',
        ],
      },
      {
        heading: 'Bản đồ chiến lược Thẻ điểm cân bằng và độ trễ nhân quả',
        body: 'Thẻ điểm cân bằng (BSC) nối bốn góc nhìn thành chuỗi giả thuyết: **Học hỏi & Phát triển** $\\to$ **Quy trình nội bộ** $\\to$ **Khách hàng** $\\to$ **Tài chính**.',
        points: [
          'Mỗi mũi tên có **độ trễ thời gian (lead/lag gap)**: đào tạo hôm nay cải thiện quy trình sau 1–2 tháng và chỉ lên báo cáo tài chính sau 2–3 quý.',
          'Kết hợp **chỉ số dẫn dắt** dự báo xu hướng với **chỉ số kết quả** xác nhận thành quả.',
        ],
      },
      {
        heading: 'Định luật Goodhart và ngăn hành vi đối phó',
        body: '**Định luật Goodhart**: "Khi một thước đo trở thành mục tiêu thưởng phạt trực tiếp, nó không còn phản ánh đúng thực tế."',
        points: [
          'Khóa tử số, mẫu số, nguồn dữ liệu và ghép **chỉ số đối trọng kiểm toán mẫu** để chống bấm đóng hồ sơ ảo.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Chuỗi nhân quả có độ trễ trên Bản đồ chiến lược BSC',
        math: '\\text{ROIC}_{t+2} = f\\!\\left(\\text{NPS}_{t+1}(\\text{OTIF}_{t}(\\text{Đào tạo}_{t-1}))\\right)',
        vars: '$\\text{Đào tạo}_{t-1}$ (Học hỏi & Phát triển) tác động tới $\\text{OTIF}_t$ (Quy trình giao đúng hẹn đủ hàng), kéo theo $\\text{NPS}_{t+1}$ (Khách hàng) và $\\text{ROIC}_{t+2}$ (Tài chính).',
        rule: 'Đo tương quan theo độ trễ từng bậc thay vì đòi hỏi chi phí đào tạo kỳ $t-1$ phải làm tăng lãi ngay trong kỳ $t-1$.',
      },
      {
        name: 'Hệ số biến dạng chất lượng thực theo Định luật Goodhart',
        math: 'Q_{\\text{thực}} = Q_{\\text{báo cáo}} \\times (1 - r_{\\text{đối phó}})',
        vars: '$Q_{\\text{báo cáo}}$ là tỷ lệ đạt chuẩn hiển thị; $r_{\\text{đối phó}}$ là tỷ lệ lách quy trình phát hiện qua kiểm toán mẫu ngẫu nhiên.',
        rule: 'Ghép chỉ số báo cáo với kiểm toán mẫu hoặc tỷ lệ khiếu nại mở lại trước khi dùng làm căn cứ trả thưởng.',
      },
    ],
    workedExample: {
      company: 'Công ty Cổ phần Chuyển phát nhanh Tín Việt',
      industry: 'Logistics & Chuyển phát nhanh',
      setup:
        'Tín Việt từng thưởng thuần theo "Tỷ lệ giao đúng hẹn trên app" (đạt 96%). Kiểm toán 500 đơn phát hiện 12% bưu tá tự bấm "khách hẹn lại" để né tính trễ. Công ty thiết kế lại kiểm soát và BSC trong 12 tháng.',
      steps: [
        {
          label: 'Bước 1 — Bóc tách Goodhart và gắn 3 tầng kiểm soát',
          detail:
            'Tỷ lệ đúng hẹn thực chỉ là $Q_{\\text{thực}} = 96\\% \\times (1 - 0,12) = 84,48\\%$. Công ty đặt **Feedforward** (kiểm máy quét trước ca), **Concurrent** (cảnh báo GPS lệch điểm giao $> 200$ m khi bấm hẹn lại) và **Feedback** (gọi xác nhận ngẫu nhiên).',
        },
        {
          label: 'Bước 2 — Tầng Học hỏi & Quy trình (Tháng 1–4)',
          detail:
            'Chi 2,4 tỷ đồng đào tạo bưu tá phân vùng (đạt chuẩn tăng từ 65% lên 95%). Sau độ trễ 1–2 tháng, phân loại nhầm giảm từ 4,2% xuống 1,4% và OTIF thực tăng từ 84,48% lên 94,0%.',
        },
        {
          label: 'Bước 3 — Kiểm chứng tầng Khách hàng và Tài chính (Tháng 5–12)',
          detail:
            'Tháng 5–7, khiếu nại giao trễ giảm 60% và gia hạn hợp đồng B2B tăng từ 72% lên 88%. Tháng 8–12, doanh thu giữ chân tăng 36,0 tỷ đồng, mang về 10,8 tỷ đồng lợi nhuận biên.',
        },
        {
          label: 'Bước 4 — Chốt giá trị ròng chuỗi BSC',
          detail:
            'Trừ 2,4 tỷ đồng chi phí đào tạo và cảnh báo GPS, sáng kiến sinh lời ròng $+8,4$ tỷ đồng ngay năm đầu.',
        },
      ],
      table: {
        caption: 'Bản đồ chiến lược BSC của Tín Việt theo chuỗi độ trễ',
        headers: ['Góc nhìn BSC', 'Chỉ số theo dõi', 'Trước', 'Sau (độ trễ)', 'Đối trọng chống Goodhart'],
        rows: [
          ['Học hỏi & Phát triển', '% Bưu tá đạt chuẩn lộ trình', '65,0%', '95,0% (T1–2)', 'Thi thực hành hiện trường'],
          ['Quy trình nội bộ', 'OTIF thực tế', '84,48%', '94,0% (T3–4)', 'GPS lệch > 200 m'],
          ['Khách hàng', 'Tỷ lệ gia hạn B2B', '72,0%', '88,0% (T5–7)', 'Khiếu nại mở lại < 2%'],
          ['Tài chính', 'Lợi ích ròng tăng thêm (tỷ)', '0', '+8,4 (T8–12)', 'Biên gộp hợp đồng B2B'],
        ],
        hasTotal: false,
        alignText: true,
      },
      conclusion:
        'Cảnh báo GPS lật tẩy 12% hành vi đối phó theo Định luật Goodhart, còn chuỗi BSC chứng minh 2,4 tỷ đồng đào tạo tạo ra lợi ích ròng $+8,4$ tỷ đồng qua độ trễ nhân quả rõ ràng.',
    },
    links: [
      { ch: 13, note: 'Đặt mục tiêu OKR và chỉ số bảo vệ gắn trực tiếp với từng góc nhìn của Thẻ điểm cân bằng.' },
      { ch: 16, note: 'Điều chỉnh cơ chế thưởng và phản hồi để củng cố hành vi trung thực thay vì đối phó số liệu.' },
      { ch: 38, note: 'Áp dụng biểu đồ kiểm soát quy trình (SPC) trong giai đoạn kiểm soát tại chỗ.' },
    ],
    libraryLinks: [{ href: '/accounting/#ch28', label: 'Nguyên lý kế toán · Bài 28: Thẻ điểm cân bằng' }],
    traps: [
      {
        title: 'Trả thưởng dựa trên một chỉ số thô duy nhất',
        detail:
          'Chỉ tiêu đơn độc sẽ kích hoạt Định luật Goodhart: nhân sự tìm cách tối ưu công thức tính thay vì kết quả thực chất cho khách hàng.',
      },
      {
        title: 'Kỳ vọng chỉ số dẫn dắt tạo lợi nhuận tức thì trong cùng tháng',
        detail:
          'Cắt bỏ chương trình đào tạo chỉ vì tháng thứ nhất chưa thấy tăng doanh số là bỏ qua độ trễ nhân quả tự nhiên trong Bản đồ chiến lược.',
      },
      {
        title: 'Nhầm lẫn giữa tương quan trùng hợp và quan hệ nhân quả',
        detail:
          'Không so sánh với nhóm đối chứng cùng mùa vụ và cơ cấu khách dễ khiến doanh nghiệp quy nhầm tác động thị trường chung cho chiến dịch nội bộ.',
      },
    ],
    miniCase: {
      company: 'Hệ thống Siêu thị Gia Đình Miền Trung',
      industry: 'Bán lẻ FMCG',
      scenario:
        'Chuỗi 18 siêu thị gắn 100% thưởng quý của cửa hàng trưởng vào chỉ tiêu "Tỷ lệ bán hết hàng tươi sống trong ngày" (mục tiêu $\\ge 98\\%$). Sau một quý, báo cáo đạt 98,5%, nhưng tỷ lệ khách quay lại rớt từ 68% xuống 54%. Kiểm tra dữ liệu giờ cao điểm phát hiện các cửa hàng chủ động cắt lượng nhập xuống còn 70% nhu cầu để không bao giờ dư hàng cuối ngày, khiến tỷ lệ cháy kệ (out-of-stock) tăng từ 4% lên 22% và làm mất 6,5 tỷ đồng doanh thu.',
      question:
        'Hiện tượng trên minh họa quy luật nào và cặp chỉ số nào trên BSC giúp khắc phục triệt để?',
      options: [
        'Hiệu ứng đường cong học tập; nâng mục tiêu bán hết hàng tươi sống lên 99,5%.',
        'Định luật Goodhart; ghép tỷ lệ tiêu thụ trong ngày với chỉ số đối trọng cháy kệ ≤ 5% (Quy trình) và tỷ lệ khách quay lại ≥ 68% (Khách hàng).',
        'Kiểm soát trước (Feedforward); chuyển sang kiểm toán tồn kho mỗi năm một lần.',
        'Lợi thế theo quy mô; thưởng thêm cho các cửa hàng cắt giảm mạnh nhất lượng hàng nhập.',
      ],
      correct: 1,
      feedback: [
        'Siết mục tiêu đơn biến lên 99,5% chỉ ép cửa hàng trưởng nhập hàng ít hơn nữa, làm trầm trọng tình trạng cháy kệ.',
        'Khi tỷ lệ bán hết trong ngày trở thành mục tiêu thưởng duy nhất, nó kích hoạt Định luật Goodhart làm méo hành vi nhập hàng; giải pháp chuẩn BSC là ghép cặp chỉ số đối trọng độ phủ kệ và tỷ lệ giữ chân khách hàng.',
        'Kiểm toán mỗi năm một lần quá chậm (Feedback trễ) và không liên quan đến nguyên nhân bóp méo hành vi nhập hàng.',
        'Việc cố tình nhập thiếu 30% cầu để làm đẹp tỷ lệ bán hết đã làm mất 6,5 tỷ đồng doanh thu chứ không phải lợi thế quy mô.',
      ],
      solutionSteps: [
        'Chẩn đoán theo Định luật Goodhart: cửa hàng tối ưu mẫu số (nhập ít đi để tử số/mẫu số đạt 98,5%) thay vì tối ưu doanh thu và độ hài lòng khách.',
        'Đo thiệt hại chéo trên BSC: Quy trình gãy do cháy kệ tăng từ 4% lên 22%, kéo Khách hàng tụt 14 điểm phần trăm tỷ lệ quay lại và Tài chính mất 6,5 tỷ đồng doanh thu.',
        'Thiết kế lại Thẻ điểm cân bằng: giữ mục tiêu giảm hủy hàng nhưng khóa điều kiện thưởng bằng chỉ số đối trọng "Cháy kệ giờ cao điểm $\\le 5\\%$" và "Khách quay lại $\\ge 68\\%$".',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Trong thiết kế hệ thống kiểm soát Simons (Levers of Control), việc chỉ dùng hệ thống kiểm soát chẩn đoán (Diagnostic Control) thiếu cơ chế đối trọng sẽ gây hành vi thao túng số liệu; cần kết hợp Hệ thống Ranh giới (Boundary Systems) định nghĩa rõ hành vi bị cấm như cố ý cắt tồn kho an toàn.',
    },
  },

  // Bài 16: Thay đổi và văn hóa tổ chức
  {
    title: 'Thay đổi và văn hóa tổ chức',
    en: 'Organizational change & culture',
    question:
      'Mộc đưa phần mềm đặt hàng mới vào bốn quán. Mục tiêu sau sáu tuần là ít nhất 85% đơn qua hệ thống và tối đa 3% nhập sai.',
    metrics: ['Đơn qua hệ thống %', 'Nhập sai %'],
    options: [
      {
        label: 'Bắt buộc cả chuỗi từ ngày đầu',
        values: [92, 8],
        reason:
          'Nhân viên dùng hệ thống nhưng nhập tạm mã bất kỳ khi không tìm thấy món. Số liệu bán chạy bị méo.',
      },
      {
        label: 'Thử một quán, sửa danh mục và huấn luyện chéo',
        values: [88, 2],
        reason:
          'Lỗi giảm sau khi đơn giản hóa màn hình. Người hướng dẫn tại cửa hàng hỗ trợ ca đầu.',
      },
    ],
    best: 1,
    why: 'Mức sử dụng cao có thể đi cùng hành vi đối phó. Đo chất lượng sử dụng và khả năng duy trì sau khi rút nhóm hỗ trợ.',
    intuition:
      'Chống đối thay đổi hiếm khi xuất phát từ sự lười biếng vô cớ; nó thường là phản ứng hợp lý của các nhóm nhân sự khi cách làm mới đe dọa quyền lực, năng lực nghề nghiệp hoặc thu nhập của họ. Thay đổi khẩu hiệu trên tường không bao giờ thắng nổi hệ thống thưởng phạt đang vận hành hằng ngày. Chuyển đổi thành công đòi hỏi đồng thời khơi thông động lực bất mãn với hiện trạng, chỉ ra lộ trình đầu tiên khả thi và sửa lại chính các quy tắc ngầm của văn hóa.',
    mechanisms: [
      {
        heading: 'Ba lớp văn hóa tổ chức của Edgar Schein',
        body: 'Văn hóa vận hành theo ba tầng từ hữu hình đến vô thức, giải thích vì sao khẩu hiệu thường bất lực trước thói quen.',
        points: [
          '**Hiện vật (Artifacts)**: không gian, phần mềm, quy chế thưởng phạt. **Giá trị tuyên bố**: khẩu hiệu lãnh đạo nói.',
          '**Giả định ngầm**: niềm tin thật lộ ra khi có sự cố; nếu tuyên bố học từ lỗi nhưng phạt tiền người báo lỗi, nhân sự sẽ giấu lỗi.',
        ],
      },
      {
        heading: 'Lewin 3 bước, Kotter 8 bước và Công thức Gleicher',
        body: 'Thay đổi đi qua **Phá băng – Chuyển đổi – Tái đóng băng (Lewin)** và 8 bước tạo cấp bách, thắng lợi ngắn, thể chế hóa của **Kotter**.',
        points: [
          '**Công thức Gleicher** ($D \\times V \\times F > R$) mang tính nhân: thiếu Bất mãn ($D$), Tầm nhìn ($V$) hoặc Bước đầu ($F$), động lực sẽ sụp đổ không vượt nổi Sức cản ($R$).',
        ],
      },
      {
        heading: 'Giải mã sức cản lợi ích và kiểm tra sau 90 ngày',
        body: 'Phải tách sức cản $R$ theo từng nhóm: mất quyền quyết định, sợ hụt kỹ năng mới hoặc lệch khớp thù lao.',
        points: [
          'Thí điểm đại diện, sửa công cụ, huấn luyện chéo tại chỗ và kiểm tra lại ở mốc **30 và 90 ngày** sau khi rút đội hỗ trợ.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Công thức vượt ngưỡng thay đổi Gleicher–Beckhard',
        math: 'C_{\\text{chuyển đổi}} = D \\times V \\times F > R',
        vars: '$D$ là mức bất mãn có bằng chứng; $V$ là tầm nhìn rõ ràng; $F$ là bước khởi đầu khả thi (thang $0$–$10$); $R$ là tổng lực cản thay đổi.',
        rule: 'Vì là phép nhân, bất kỳ biến nào trong $D, V, F$ gần $0$ đều làm chiến dịch thất bại; phải vừa nâng $D, V, F$ vừa gỡ trực tiếp gốc rễ tạo ra $R$.',
      },
      {
        name: 'Tỷ lệ duy trì chuyển đổi sau tái đóng băng',
        math: '\\text{Duy trì}_t = \\frac{\\text{Số đơn vị giữ chuẩn mới ở ngày } t}{\\text{Tổng đơn vị triển khai}} \\times 100\\%',
        vars: 'Đo lặp lại ở các mốc $t = 30, 60, 90$ ngày sau khi kết thúc hỗ trợ đặc biệt.',
        rule: 'Chỉ xác nhận Tái đóng băng thành công khi tỷ lệ duy trì giữ ổn định sau 90 ngày mà không xuất hiện tình trạng nhập liệu đối phó.',
      },
    ],
    workedExample: {
      company: 'Công ty Cổ phần Cơ khí Chính xác Thăng Long',
      industry: 'Sản xuất Cơ khí chế tạo',
      setup:
        'Thăng Long triển khai phần mềm MES ghi nhận lỗi gia công cho 3 phân xưởng (240 công nhân, 12 tổ trưởng). Đợt đầu thất bại vì xung đột văn hóa Schein và sức cản $R = 320$ từ nhóm tổ trưởng.',
      steps: [
        {
          label: 'Bước 1 — Chẩn đoán Schein và Gleicher trước can thiệp',
          detail:
            'Khẩu hiệu nói "Minh bạch lỗi", nhưng quy chế lại trừ 10% thưởng tổ nếu báo quá 3 lỗi/tháng $\\Rightarrow$ giả định ngầm "báo lỗi là tự cắt lương". Ép cài đặt không thí điểm ($D = 8$, $V = 6$, $F = 2$) khiến $D \\times V \\times F = 8 \\times 6 \\times 2 = 96 < 320$.',
        },
        {
          label: 'Bước 2 — Phá băng và sửa quy chế thưởng để hạ R',
          detail:
            'Công bố dữ liệu 4,8 tỷ đồng/năm phế phẩm ẩn để nâng $D = 9$; bỏ phạt báo lỗi sớm và thưởng theo tốc độ tìm nguyên nhân gốc giúp nâng $V = 8$ và hạ $R$ của tổ trưởng từ 320 xuống 210.',
        },
        {
          label: 'Bước 3 — Thí điểm Xưởng 2 để nâng F',
          detail:
            'Thí điểm 40 máy tại Xưởng 2, rút gọn màn hình xuống 3 chạm và cử 4 tổ trưởng nòng cốt hướng dẫn chéo tại máy. Nỗi sợ thiếu kỹ năng giảm giúp $R$ xuống 180, còn $F$ tăng lên 7: $9 \\times 8 \\times 7 = 504 > 180$.',
        },
        {
          label: 'Bước 4 — Tái đóng băng và kiểm tra mốc 30–90 ngày',
          detail:
            'Cập nhật tiêu chí MES vào quy chế thưởng và đào tạo hội nhập thợ mới. Sau 90 ngày rút đội IT, 11/12 tổ (91,7%) giữ chuẩn ghi nhận và phế phẩm giảm thực chất 38%.',
        },
      ],
      table: {
        caption: 'Đối chiếu các biến Gleicher của nhóm tổ trưởng trước và sau can thiệp',
        headers: ['Giai đoạn', 'Bất mãn (D)', 'Tầm nhìn (V)', 'Bước đầu (F)', 'Động lực (D×V×F)', 'Lực cản (R)'],
        rows: [
          ['Trước can thiệp (ép đồng loạt)', '8', '6', '2', '96', '320'],
          ['Sau sửa quy chế & thí điểm Xưởng 2', '9', '8', '7', '504', '180'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Thí điểm rút gọn thao tác ($F: 2 \\to 7$) và sửa quy chế thưởng ($R: 320 \\to 180$) đảo chiều bất đẳng thức Gleicher từ $96 < 320$ thành $504 > 180$, giúp 91,7% tổ duy trì bền vững sau 90 ngày.',
    },
    links: [
      { ch: 14, note: 'Phân quyền rõ cho đội hướng dẫn hiện trường trong suốt quá trình chuyển đổi cơ cấu.' },
      { ch: 15, note: 'Đưa chỉ số chất lượng dữ liệu vào Thẻ điểm cân bằng để tránh thái độ nhập liệu đối phó.' },
      { ch: 20, note: 'Vận dụng liên minh dẫn dắt và ảnh hưởng lãnh đạo trong 8 bước thay đổi của Kotter.' },
    ],
    traps: [
      {
        title: 'Chữa bệnh văn hóa bằng khẩu hiệu mà giữ nguyên quy chế thưởng phạt cũ',
        detail:
          'Nhân viên đọc giả định ngầm từ cơ chế lương thưởng hằng ngày chứ không đọc áp phích treo tường; quy chế phạt sai sót luôn triệt tiêu văn hóa học hỏi.',
      },
      {
        title: 'Đánh đồng tỷ lệ cài đặt phần mềm với thành công chuyển đổi',
        detail:
          'Tỷ lệ sử dụng 92% ngay tuần đầu có thể chỉ là hành vi đối phó nhập mã rác khi người dùng chưa hiểu lợi ích và bị thiếu hỗ trợ.',
      },
      {
        title: 'Rút đội triển khai ngay khi vừa kết thúc tuần chạy thử',
        detail:
          'Không tái đóng băng bằng quy chế, đào tạo hội nhập và lịch kiểm tra ngày 30–90 sẽ khiến tổ chức trượt dần về thói quen cũ khi gặp áp lực cao điểm.',
      },
    ],
    miniCase: {
      company: 'Công ty Cổ phần Bảo hiểm An Thịnh',
      industry: 'Bảo hiểm Phi nhân thọ',
      scenario:
        'An Thịnh triển khai công cụ AI gợi ý định giá bồi thường xe cơ giới cho 60 giám định viên. Ban giám đốc gửi thư chứng minh quy trình cũ chậm làm mất 14% khách tái tục ($D = 7$) và trình bày tầm nhìn duyệt bồi thường 24 giờ ($V = 8$). Tuy nhiên, công ty không thí điểm hay huấn luyện cầm tay ($F = 1$) và giữ nguyên hoa hồng gắn với quyền duyệt hồ sơ thủ công nên lực cản ở mức $R = 140$. Kết quả là giám định viên vẫn xử lý giấy ngầm rồi nhập lại cho đủ số.',
      question:
        'Theo công thức Gleicher và mô hình Schein, nguyên nhân cốt lõi khiến chuyển đổi thất bại và bước đi đầu tiên đúng đắn là gì?',
      options: [
        'Tầm nhìn chưa đủ lớn (V = 8); cần tăng chi phí truyền thông khẩu hiệu để đẩy V lên 10.',
        'Bước đi đầu tiên quá yếu (F = 1 khiến D×V×F = 56 < 140) kèm xung đột lợi ích thưởng cũ; cần thí điểm với nhóm đại diện để nâng F và điều chỉnh cơ chế thưởng giám định để hạ R.',
        'Bất mãn D = 7 bằng 0 trong mô hình; cần sa thải ngay 30% giám định viên kỳ cựu để làm gương.',
        'Giám định viên thiếu đạo đức nghề nghiệp; chỉ cần khóa quyền xử lý hồ sơ giấy từ ngày mai.',
      ],
      correct: 1,
      feedback: [
        'V đã ở mức cao (8/10); ngay cả khi $V = 10$ thì $7 \\times 10 \\times 1 = 70$ vẫn thấp hơn hẳn $R = 140$. Khẩu hiệu không giải quyết được $F$ và $R$.',
        '$D \\times V \\times F = 7 \\times 8 \\times 1 = 56 < 140$; việc thiếu bước thử nghiệm hỗ trợ ($F = 1$) kết hợp mâu thuẫn giữa quy chế thưởng cũ và công cụ mới là nguyên nhân thực sự cần tháo gỡ.',
        'D có giá trị 7 chứ không bằng 0; sa thải hàng loạt phá hỏng tri thức thực địa và làm tăng vọt lực cản $R$.',
        'Khóa cưỡng bức mà không sửa cơ chế thưởng và hỗ trợ thao tác sẽ đẩy mạnh hành vi nhập số liệu đối phó.',
      ],
      solutionSteps: [
        'Tính phương trình Gleicher hiện tại: $D \\times V \\times F = 7 \\times 8 \\times 1 = 56 < R = 140$.',
        'Chẩn đoán gốc rễ sức cản: nhóm giám định viên lo mất quyền tự quyết hạn mức và hụt hoa hồng thủ công (xung đột giữa giá trị tuyên bố mới và hiện vật thưởng phạt cũ theo Schein).',
        'Thiết kế can thiệp: chọn 1 chi nhánh thí điểm cùng giám định viên uy tín tinh chỉnh giao diện (nâng $F$ lên 6), đồng thời gắn thưởng với độ chính xác và tốc độ giải ngân qua hệ thống mới (giảm $R$ xuống dưới 100) rồi mới nhân rộng và kiểm tra sau 30 và 90 ngày.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi phân tích thất bại chuyển đổi số, thuyết cân bằng động lực (Force Field Analysis của Lewin) nhấn mạnh rằng việc giảm lực cản $R$ (bằng tham gia đồng thiết kế và bảo toàn lợi ích chuyển tiếp) hiệu quả và ít tạo phản ứng ngầm hơn việc chỉ cố tăng áp lực thúc đẩy từ trên xuống.',
    },
  },
]
