export default [
  // Bài 25 — Nghiên cứu thị trường
  {
    title: 'Nghiên cứu thị trường',
    en: 'Market research & experimentation',
    question:
      'Mộc muốn biết hình ảnh mới có làm tăng đơn đặt không. Cần hai nhóm cùng thời gian, chia ngẫu nhiên và ít nhất 1.000 lượt mỗi nhóm.',
    metrics: ['Lượt nhóm A', 'Lượt nhóm B'],
    options: [
      {
        label: 'So tháng trước và tháng lễ',
        values: [1800, 2100],
        reason: 'Khách và mùa vụ thay đổi đồng thời với ảnh. Không tách được hiệu ứng riêng.',
      },
      {
        label: 'Chia ngẫu nhiên khách cùng tuần',
        values: [1500, 1500],
        reason: 'Nhóm cũ mua 90 đơn, nhóm mới 120. Chuyển đổi quan sát được là 6% và 8%.',
      },
    ],
    best: 1,
    why: 'Chênh 2 điểm phần trăm tương ứng tăng tương đối khoảng 33,3%. Cần lượng hóa bất định, kiểm tra phân nhóm và tác động kinh tế trước khi triển khai.',
    intuition:
      'So sánh khác thời điểm trộn lẫn hiệu ứng hình ảnh với mùa vụ, còn chia ngẫu nhiên cùng tuần tạo hai nhóm tương đương mọi mặt trừ phiên bản thử nghiệm. Khi kéo thanh trượt đơn hàng trên biểu đồ, khoảng cách hai đường chuyển đổi mới chỉ là chênh lệch quan sát trên mẫu và cần kiểm định sai số lấy mẫu trước khi triển khai.',
    mechanisms: [
      {
        heading: 'Ba cấp độ nghiên cứu và kiểm soát thiên lệch',
        body: 'Nghiên cứu phải xuất phát từ quyết định sẽ thay đổi sau khi có số liệu.',
        points: [
          '**Khám phá, mô tả và nhân quả**: Phỏng vấn sâu khám phá giả thuyết; khảo sát mô tả quy mô; chỉ thí nghiệm đối chứng ngẫu nhiên (A/B test) mới đo được tác động nhân quả $E[Y | X=1] - E[Y | X=0]$.',
          '**Sai lệch chọn mẫu và kẻ sống sót**: Khung mẫu lệch tổng thể làm sai ước lượng; khảo sát riêng khách hiện tại bỏ sót nhóm đã rời bỏ (**survivorship bias**).',
          '**Không phản hồi và đơn vị ngẫu nhiên**: Nhóm im lặng thường khác biệt hành vi (**non-response bias**); phải gán ngẫu nhiên theo mã người dùng để giữ các quan sát độc lập.',
        ],
      },
      {
        heading: 'Kiểm định giả thuyết hai tỷ lệ và khoảng tin cậy 95%',
        body: 'Kiểm định giả thuyết không $H_0: p_2 = p_1$ trước đối thuyết hai phía $H_1: p_2 \\neq p_1$.',
        points: [
          '**Tỷ lệ gộp và thống kê Z**: Dưới $H_0$, gộp hai nhóm thành $\\hat{p}$ để tính $SE_0$ và $z = (\\hat{p}_2 - \\hat{p}_1)/SE_0$; ở mức $\\alpha = 5\\%$, bác bỏ $H_0$ khi $|z| \\ge 1,96$.',
          '**Diễn giải p-value**: Là xác suất gặp mức chênh lệch cực đoan ít nhất bằng mẫu nếu $H_0$ đúng, không phải xác suất nhóm cũ tốt hơn.',
          '**Khoảng tin cậy 95%**: Dựng từ sai số chuẩn chưa gộp $SE_{\\text{CI}}$; khoảng không chứa $0$ chứng tỏ hiệu ứng có ý nghĩa thống kê, cận dưới là mức bảo thủ.',
        ],
      },
      {
        heading: 'Sai lầm loại I, loại II, lực thống kê và kỷ luật chạy thử',
        body: 'Thiết kế thí nghiệm cân bằng rủi ro dương tính giả ($\\alpha$), âm tính giả ($\\beta$) và chi phí thời gian.',
        points: [
          '**Sai lầm loại I, II và lực thống kê**: $\\alpha$ (thường $5\\%$) là dương tính giả; $\\beta$ là âm tính giả; **lực thống kê** $1 - \\beta$ chuẩn đạt $\\ge 80\\%$.',
          '**MDE và cỡ mẫu cố định**: Mức chênh tối thiểu đáng làm (**MDE**) càng nhỏ thì cỡ mẫu càng tăng theo $1/\\text{MDE}^2$; chạy đủ $1\\text{–}2$ tuần trọn chu kỳ.',
          '**Chống nhìn trộm và tách trọng yếu thương mại**: Dừng sớm khi vừa thấy $p < 0,05$ (**peeking bias**) đẩy dương tính giả vượt $25\\%$; mẫu cực lớn dễ cho $p < 0,01$ dù lãi tăng không đủ bù chi phí hay hủy đơn.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Kiểm định Z hai tỷ lệ độc lập (dưới giả thuyết không)',
        math: '\\hat{p} = \\frac{x_1 + x_2}{n_1 + n_2}, \\quad SE_0 = \\sqrt{\\hat{p}(1 - \\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}, \\quad z = \\frac{\\hat{p}_2 - \\hat{p}_1}{SE_0}',
        vars: '$x_1, x_2$: số đơn; $n_1, n_2$: cỡ mẫu độc lập; $\\hat{p}_1 = x_1/n_1$, $\\hat{p}_2 = x_2/n_2$; $\\hat{p}$: tỷ lệ gộp dưới $H_0$.',
        rule: 'Áp dụng khi $n\\hat{p} \\ge 10$ và $n(1 - \\hat{p}) \\ge 10$. Bác bỏ $H_0$ ở mức hai phía $\\alpha = 5\\%$ khi $|z| \\ge 1,96$ ($\\text{p-value} \\le 0,05$).',
      },
      {
        name: 'Khoảng tin cậy 95% cho hiệu ứng chênh lệch tỷ lệ',
        math: '\\text{CI}_{95\\%} = (\\hat{p}_2 - \\hat{p}_1) \\pm 1,96 \\sqrt{\\frac{\\hat{p}_1(1 - \\hat{p}_1)}{n_1} + \\frac{\\hat{p}_2(1 - \\hat{p}_2)}{n_2}}',
        vars: '$\\hat{p}_2 - \\hat{p}_1$: chênh lệch chuyển đổi quan sát; $1,96$: giá trị tới hạn phân phối chuẩn ở độ tin cậy $95\\%$.',
        rule: 'Dùng sai số chuẩn chưa gộp để đo bất định quanh hiệu ứng thực và kiểm tra xem cận dưới có vượt ngưỡng hòa vốn thương mại hay không.',
      },
      {
        name: 'Cỡ mẫu tối thiểu mỗi nhánh khi lập kế hoạch',
        math: 'n \\approx \\frac{2\\bar{p}(1 - \\bar{p})\\left(z_{1-\\alpha/2} + z_{1-\\beta}\\right)^2}{\\text{MDE}^2}',
        vars: '$\\bar{p}$: chuyển đổi nền kỳ vọng; $\\text{MDE}$: chênh lệch tuyệt đối tối thiểu đáng triển khai; ở $\\alpha = 5\\%$, lực $80\\%$: $z_{0,975} \\approx 1,96$, $z_{0,80} \\approx 0,84$.',
        rule: 'Chốt cỡ mẫu $n$ trước khi chạy và tuyệt đối không nhìn trộm để dừng sớm giữa kỳ.',
      },
    ],
    workedExample: {
      company: 'Sàn TMĐT VinaHome',
      industry: 'Thương mại điện tử B2C',
      setup:
        'Thử nghiệm $14$ ngày trên giỏ hàng ($4.000$ người/nhóm): A cũ đạt $200$ đơn ($5,00\\%$); B hiện sớm phí giao đạt $256$ đơn ($6,40\\%$). Lưu lượng sàn $120.000$ lượt/tháng, đóng góp $180$ nghìn/đơn, phí API $25$ triệu/tháng.',
      steps: [
        {
          label: 'Bước 1 — Tỷ lệ gộp và sai số chuẩn',
          detail:
            '$\\Delta\\hat{p} = +1,40$ điểm. $\\hat{p} = 456 / 8.000 = 0,057$; $SE_0 = \\sqrt{0,057 \\times 0,943 \\times (2/4.000)} \\approx 0,005184$.',
        },
        {
          label: 'Bước 2 — Thống kê Z và p-value',
          detail:
            '$z = 0,014 / 0,005184 \\approx 2,70 > 1,96$ ($\\text{p-value} \\approx 0,0069 < 0,05$), bác bỏ $H_0$ ở mức $5\\%$.',
        },
        {
          label: 'Bước 3 — Khoảng tin cậy 95% và bảo vệ',
          detail:
            '$SE_{\\text{CI}} \\approx 0,005182$, biên sai số $1,02$ điểm $\\Rightarrow \\text{CI}_{95\\%} = [+0,38\\%;\\; +2,42\\%]$. Hủy đơn giữa A ($4,0\\%$) và B ($4,1\\%$) tương đương ($p = 0,82$).',
        },
        {
          label: 'Bước 4 — Trọng yếu thương mại',
          detail:
            'Kỳ vọng tăng $1.680$ đơn/tháng, lãi ròng $+277,4$ triệu. Tại cận dưới $+0,38\\%$, vẫn tăng $456$ đơn ($82,08$ triệu đóng góp), vượt phí $25$ triệu.',
        },
      ],
      table: {
        caption: 'Kết quả A/B test trang giỏ hàng VinaHome (14 ngày)',
        headers: ['Chỉ tiêu', 'Nhóm A', 'Nhóm B', 'Kiểm định'],
        rows: [
          ['Người dùng ($n$)', '4.000', '4.000', 'Ngẫu nhiên theo user'],
          ['Đơn thành công ($x$)', '200', '256', '$+56$ đơn ($+28,0\\%$)'],
          ['Chuyển đổi ($\\hat{p}_i$)', '5,00%', '6,40%', '$z = 2,70$; $p = 0,0069$'],
          ['Khoảng tin cậy 95%', '—', '—', '$[+0,38\\%;\\; +2,42\\%]$'],
          ['Hủy đơn (Guardrail)', '4,0%', '4,1%', '$p = 0,82$ (ổn định)'],
          ['Lãi ròng thêm/tháng', '0', '+277,4 triệu', 'Cận dưới: $+57,08$ triệu'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Triển khai B vì đạt $z = 2,70$ ($p = 0,0069$), không làm tăng hủy đơn và vẫn lãi ròng $+57,08$ triệu/tháng ngay tại cận dưới $\\text{CI}_{95\\%}$.',
    },
    links: [
      { ch: 8, note: 'Ra quyết định trong bất định đặt nền móng xác suất kỳ vọng trước khi lượng hóa sai số lấy mẫu.' },
      { ch: 31, note: 'Áp dụng thiết kế đối chứng ngẫu nhiên để đo lợi nhuận tăng thêm của quảng cáo số.' },
      { ch: 34, note: 'Phân biệt nhiễu ngẫu nhiên với xu hướng thật khi hiệu chỉnh dự báo nhu cầu.' },
    ],
    traps: [
      {
        title: 'Hiểu nhầm p-value là xác suất giả thuyết không đúng',
        detail:
          'Giá trị $p = 0,03$ không có nghĩa phiên bản mới chắc chắn thắng $97\\%$; nó chỉ đo xác suất quan sát được dữ liệu cực đoan như mẫu nếu hai phiên bản thực chất ngang nhau.',
      },
      {
        title: 'Nhìn trộm dữ liệu hàng ngày và dừng sớm khi vừa chạm ngưỡng 5%',
        detail:
          'Kiểm tra kết quả liên tục rồi dừng ngay lúc thấy $p < 0,05$ làm tỷ lệ dương tính giả thực tế nhảy vọt từ $5\\%$ lên trên $20\\text{–}30\\%$. Phải chốt cỡ mẫu cố định trước khi mở thí nghiệm.',
      },
      {
        title: 'Đánh đồng ý nghĩa thống kê với giá trị thương mại',
        detail:
          'Với mẫu hàng triệu lượt, mức tăng $0,04$ điểm phần trăm vẫn đạt $p < 0,01$ nhưng khoản lãi tăng thêm có thể nhỏ hơn chi phí bảo trì hoặc bị triệt tiêu bởi tỷ lệ hoàn trả tăng.',
      },
    ],
    miniCase: {
      company: 'Phần mềm kế toán đám mây VietLedger',
      industry: 'Phần mềm B2B SaaS',
      scenario:
        'VietLedger thử nghiệm trang đăng ký gói trả phí mới (B) so với trang cũ (A) trong $14$ ngày với $n_1 = n_2 = 2.000$ doanh nghiệp độc lập. Trước khi chạy, đội sản phẩm xác định mức chênh tối thiểu đáng đầu tư bảo trì là $\\text{MDE} = +1,50$ điểm phần trăm. Kết quả: nhóm A đạt $100$ đơn ($5,00\\%$), nhóm B đạt $128$ đơn ($6,40\\%$). Tính được $\\hat{p} = 5,70\\%$, $SE_0 \\approx 0,733\\%$, $z \\approx 1,91$ ($\\text{p-value} \\approx 0,056$) và $\\text{CI}_{95\\%} = [-0,04\\%;\\; +2,84\\%]$.',
      question: 'Theo chuẩn kiểm định hai phía ($\\alpha = 5\\%$) và kỷ luật thực nghiệm, đội sản phẩm nên quyết định thế nào?',
      options: [
        'Triển khai ngay trang B toàn hệ thống vì mức tăng tương đối lên tới $28\\%$ ($6,4\\%$ so với $5,0\\%$).',
        'Chưa bác bỏ $H_0$ ở mức $5\\%$ vì $|z| = 1,91 < 1,96$ và $\\text{CI}_{95\\%}$ còn chứa $0$; cần thiết kế lại thí nghiệm đủ cỡ mẫu cho $\\text{MDE} = 1,50\\%$ (khoảng $3.746$ mỗi nhánh) nếu muốn kết luận dứt khoát.',
        'Chạy nối tiếp từng $2$ ngày một và dừng ngay lập tức vào ngày đầu tiên thấy $\\text{p-value}$ tụt xuống dưới $0,05$.',
        'Kết luận trang B hoàn toàn vô hiệu và khẳng định hai giao diện chắc chắn giống nhau với xác suất $94,4\\%$.',
      ],
      correct: 1,
      feedback: [
        'Tăng tương đối $28\\%$ trên mẫu nhỏ vẫn có thể do dao động ngẫu nhiên; ở $n = 2.000$ mỗi nhánh, $\\text{CI}_{95\\%}$ còn vắt qua $0$ nên chưa đủ bằng chứng ở mức $5\\%$.',
        'Chính xác. Cỡ mẫu $2.000$ mỗi nhánh bị thiếu lực thống kê cho $\\text{MDE} = 1,50\\%$, khiến $z = 1,91$ nằm sát nhưng chưa vượt ngưỡng $1,96$; cách chuẩn là không kết luận vội và nâng cỡ mẫu theo công thức lực $80\\%$.',
        'Chạy nối tiếp và dừng ngay khi chạm $p < 0,05$ là lỗi nhìn trộm (peeking bias), làm phình sai số loại I và biến kết quả thành dương tính giả.',
        'Không bác bỏ $H_0$ khi thiếu lực thống kê không đồng nghĩa chứng minh $H_0$ đúng, càng không thể diễn giải $1 - p = 94,4\\%$ là xác suất hai trang bằng nhau.',
      ],
      solutionSteps: [
        'Tính tỷ lệ gộp $\\hat{p} = (100 + 128) / 4.000 = 0,057$, $SE_0 = \\sqrt{0,057 \\times 0,943 \\times (2 / 2.000)} \\approx 0,007332$, nên $z = 0,014 / 0,007332 \\approx 1,91 < 1,96$ ($\\text{p-value} \\approx 0,0562$).',
        'Khoảng tin cậy chưa gộp $\\text{CI}_{95\\%} = 1,40\\% \\pm 1,96 \\times 0,735\\% = [-0,04\\%;\\; +2,84\\%]$ vẫn bao gồm $0$, nên không đủ cơ sở bác bỏ $H_0$ ở ngưỡng $5\\%$.',
        'Kiểm tra cỡ mẫu kế hoạch cho $\\text{MDE} = 1,5\\%$ ở $\\bar{p} = 5,7\\%$, lực $80\\%$: $n \\approx 2 \\times 0,057 \\times 0,943 \\times (1,96 + 0,84)^2 / 0,015^2 \\approx 3.746$ người dùng mỗi nhánh. Cỡ mẫu $2.000$ ban đầu bị thiếu lực nghiêm trọng.',
      ],
      solutionTable: {
        caption: 'Đối chiếu kết quả mẫu hiện tại và cỡ mẫu chuẩn của VietLedger',
        headers: ['Thông số', 'Thí nghiệm hiện tại ($n = 2.000$)', 'Thiết kế đủ lực $80\\%$ ($\\text{MDE} = 1,5\\%$)'],
        rows: [
          ['Chênh lệch quan sát', '$+1,40\\%$ ($5,00\\% \\to 6,40\\%$)', 'Mục tiêu phát hiện $\\ge 1,50\\%$'],
          ['Thống kê $z$ / p-value', '$z = 1,91$ ($p = 0,056$)', 'Ngưỡng bác bỏ $|z| \\ge 1,96$ ($p \\le 0,05$)'],
          ['Cỡ mẫu mỗi nhánh', '2.000 (thiếu lực)', '$\\approx 3.746$ doanh nghiệp mỗi nhánh'],
        ],
        hasTotal: false,
        alignText: false,
      },
      universityExtension:
        'Mở rộng bậc đại học: Khi cần đọc kết quả sớm liên tục mà vẫn kiểm soát sai số loại I toàn cục ở mức $5\\%$, các đội ngũ dữ liệu chuyên nghiệp thay kiểm định truyền thống bằng kiểm định tuần tự nhóm (**Group Sequential Testing** với hàm tiêu xài $\\alpha$-spending kiểu O’Brien–Fleming) hoặc đặt ngưỡng dừng sớm cực chặt ở giữa kỳ.',
    },
  },

  // Bài 26 — Hành vi khách hàng cá nhân và tổ chức
  {
    title: 'Hành vi khách hàng cá nhân và tổ chức',
    en: 'Consumer behavior & B2B buying',
    question:
      'Khách văn phòng cần máy ít gián đoạn. Để vào danh sách rút gọn phải có cam kết xử lý trong 6 giờ và tổng chi ba năm dưới 180 triệu.',
    metrics: ['Giờ phản hồi', 'Chi triệu'],
    options: [
      {
        label: 'Máy rẻ, sửa tại xưởng xa',
        values: [48, 154],
        reason: 'Giá thấp làm người mua quan tâm nhưng bộ phận vận hành từ chối vì thời gian gián đoạn.',
      },
      {
        label: 'Gói bảo trì tại chỗ',
        values: [4, 172],
        reason: 'Đáp ứng tiêu chí dịch vụ với chi phí trọn đời trong giới hạn. Cần thể hiện cam kết trong hợp đồng.',
      },
    ],
    best: 1,
    why: 'Người dùng, người ảnh hưởng và người phê duyệt có thể đánh giá các tiêu chí khác nhau. Hồ sơ bán hàng phải trả lời từng yêu cầu.',
    intuition:
      'Mua sắm tổ chức chịu sự sàng lọc đồng thời của người vận hành, kỹ thuật và tài chính. Giá mua ban đầu thấp vẫn bị loại nếu thời gian khắc phục vượt trần SLA, còn phương án cân bằng cam kết dịch vụ với tổng chi trọn đời mới lọt vào danh sách rút gọn.',
    mechanisms: [
      {
        heading: 'Hành vi B2C: Ma trận mức tham gia và tâm lý giá',
        body: 'Hành trình năm bước (nhu cầu, tìm kiếm, so sánh, mua, hậu mua) thay đổi tùy rủi ro và khác biệt thương hiệu.',
        points: [
          '**Ma trận Assael 2×2**: Tham gia cao + khác biệt lớn tạo mua sắm phức tạp; tham gia cao + khác biệt ít đòi hỏi giảm bất hòa sau mua; tham gia thấp + khác biệt lớn thúc đẩy tìm mới; tham gia thấp + khác biệt ít theo thói quen.',
          '**Giá tham chiếu và kế toán tinh thần**: Khách neo đánh giá vào giá kỳ vọng sẵn có và tách ngân sách thành các quỹ tâm lý riêng.',
          '**Sợ mất mát (Loss Aversion)**: Nỗi đau do phí ẩn hay gián đoạn nặng gấp đôi niềm vui được giảm giá tương ứng.',
        ],
      },
      {
        heading: 'Trung tâm mua tổ chức B2B với sáu vai trò',
        body: 'Người ký duyệt hóa đơn thường khác người vận hành thiết bị; mỗi vai trò giữ quyền phủ quyết riêng.',
        points: [
          '**Sáu vai trò cốt lõi**: Người dùng, Người ảnh hưởng kỹ thuật (đặt chuẩn SLA), Người gác cổng (lọc hồ sơ), Người mua hàng (đàm phán giá), Người quyết định và Người phê duyệt ngân sách.',
          '**Ba tình huống mua**: Mua lặp lại trực tiếp theo quy trình sẵn; mua lặp lại có điều chỉnh; mua mới hoàn toàn cần thử nghiệm chứng minh rủi ro.',
          '**Đối thủ giữ nguyên hiện trạng**: Khách hàng tổ chức thường ngại đổi quy trình trừ khi lợi ích vượt xa chi phí chuyển đổi.',
        ],
      },
      {
        heading: 'Tổng chi phí sở hữu chiết khấu (Discounted TCO)',
        body: 'Đánh giá nhà cung cấp B2B phải quy mọi chi phí trọn vòng đời về giá trị hiện tại.',
        points: [
          '**Năm thành phần TCO**: Vốn mua lắp đặt ($I_0$), bảo trì–vật tư ($O_t$), thiệt hại ngừng máy ($D_t$) trừ giá trị thu hồi ($S_T$).',
          '**Chiết khấu theo thời điểm chi**: Hai báo giá cùng tổng danh nghĩa nhưng chi phí nặng về cuối kỳ có hiện giá thấp hơn nhờ suất chiết khấu $r$.',
          '**Định giá giờ ngừng máy**: Mỗi giờ gián đoạn kéo theo công nhàn rỗi, hỏng lô và phạt giao trễ — thường vượt chênh lệch phí bảo trì.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tổng chi phí sở hữu chiết khấu đa kỳ (Discounted TCO)',
        math: '\\text{TCO} = I_0 + \\sum_{t=1}^{T} \\frac{O_t + D_t}{(1 + r)^t} - \\frac{S_T}{(1 + r)^T}',
        vars: '$I_0$: vốn ban đầu; $O_t$: bảo trì–vật tư năm $t$; $D_t$: thiệt hại ngừng máy năm $t$; $S_T$: thu hồi năm $T$; $r$: chi phí vốn/năm.',
        rule: 'Lọc chuẩn SLA kỹ thuật trước, sau đó chọn nhà cung cấp có hiện giá TCO thấp nhất.',
      },
      {
        name: 'Thiệt hại ngừng hoạt động kỳ vọng hàng năm',
        math: 'D_t = \\lambda_t \\times \\left(T_{\\text{phản hồi}} + T_{\\text{sửa}}\\right) \\times c_{\\text{giờ}}',
        vars: '$\\lambda_t$: số sự cố/năm; $T_{\\text{phản hồi}} + T_{\\text{sửa}}$: giờ gián đoạn mỗi lần; $c_{\\text{giờ}}$: tổn thất mỗi giờ ngừng máy.',
        rule: 'Phải gắn SLA vào điều khoản phạt hợp đồng thay vì cam kết miệng.',
      },
    ],
    workedExample: {
      company: 'Nhà máy Dược phẩm MediViet',
      industry: 'Sản xuất dược phẩm B2B',
      setup:
        'MediViet mua máy đóng vỉ dùng $3$ năm ($r = 10\\%$/năm), trần gián đoạn tối đa $12$ giờ/lần, thiệt hại ngừng máy $c_{\\text{giờ}} = 4$ triệu đồng/giờ với $3$ sự cố/năm. So sánh NCC Alpha (từ xa, ngừng $15$ giờ/lần, $I_0 = 600$, $O_t = 60$, $S_3 = 100$) và NCC Beta (tại chỗ, ngừng $5$ giờ/lần, $I_0 = 760$, $O_t = 70$, $S_3 = 130$).',
      steps: [
        {
          label: 'Bước 1 — Tính thiệt hại ngừng máy năm',
          detail:
            'Alpha vi phạm trần $15 > 12$ giờ với $D_t = 3 \\times 15 \\times 4 = 180$ triệu/năm; Beta đạt chuẩn ($5 \\le 12$) với $D_t = 3 \\times 5 \\times 4 = 60$ triệu/năm.',
        },
        {
          label: 'Bước 2 — Tính hệ số hiện giá ở r = 10%/năm',
          detail:
            'Hệ số cuối năm $3$ là $1/1,1^3 \\approx 0,7513$; hệ số niên kim $3$ năm $PVAF(10\\%, 3) = 1/1,1 + 1/1,1^2 + 1/1,1^3 \\approx 2,4869$.',
        },
        {
          label: 'Bước 3 — Tổng hợp TCO chiết khấu',
          detail:
            'Alpha: $600 + 60 \\times 2,4869 + 180 \\times 2,4869 - 100 \\times 0,7513 = 1.121,71$ triệu. Beta: $760 + 70 \\times 2,4869 + 60 \\times 2,4869 - 130 \\times 0,7513 = 985,62$ triệu.',
        },
      ],
      table: {
        caption: 'So sánh TCO chiết khấu 3 năm tại MediViet (triệu đồng, r = 10%)',
        headers: ['Khoản mục hiện giá', 'NCC Alpha', 'NCC Beta', 'Beta − Alpha'],
        rows: [
          ['Vốn ban đầu ($I_0$)', '600,00', '760,00', '+160,00'],
          ['PV Bảo trì & vật tư', '149,21', '174,08', '+24,87'],
          ['PV Thiệt hại ngừng máy', '447,63', '149,21', '−298,42'],
          ['Trừ PV Thu hồi ($-S_3$)', '−75,13', '−97,67', '−22,54'],
          ['Tổng chi phí sở hữu (TCO)', '1.121,71', '985,62', '−136,09'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'NCC Beta đắt hơn $160$ triệu lúc mua nhưng TCO rẻ hơn $136,09$ triệu đồng nhờ giảm $298,42$ triệu thiệt hại ngừng máy và đạt chuẩn $5 \\le 12$ giờ.',
    },
    links: [
      { ch: 22, note: 'Điều chỉnh lập luận đàm phán cho kỹ thuật viên, bộ phận mua hàng và người phê duyệt.' },
      { ch: 37, note: 'Đưa tiêu chuẩn SLA và rủi ro gián đoạn vào chấm điểm nhà cung cấp.' },
      { ch: 46, note: 'Chiết khấu dòng tiền đầu tư tài sản cố định theo chi phí vốn doanh nghiệp.' },
    ],
    libraryLinks: [
      { href: '/accounting/#ch27', label: 'Kế toán · Bài 27: Ngân sách vốn và giá trị thời gian' },
      { href: '/accounting/#ch26', label: 'Kế toán · Bài 26: Ra quyết định ngắn hạn' },
    ],
    traps: [
      {
        title: 'Thuyết phục mỗi phòng mua hàng mà bỏ quên người ảnh hưởng kỹ thuật',
        detail:
          'Báo giá rẻ nhất vẫn bị gạt khỏi danh sách rút gọn nếu không đáp ứng ngưỡng thời gian phản hồi, chứng chỉ an toàn hay tiêu chuẩn tích hợp do bộ phận vận hành đặt ra.',
      },
      {
        title: 'So sánh giá mua hóa đơn (CapEx) thay vì tổng chi phí sở hữu (TCO)',
        detail:
          'Khoản tiết kiệm $10\\text{–}20\\%$ tiền mua máy ban đầu nhanh chóng bị xóa sạch bởi vật tư tiêu hao độc quyền, phí bảo trì leo thang và tổn thất dừng dây chuyền.',
      },
      {
        title: 'Cộng cơ học chi phí các năm mà không chiết khấu dòng tiền',
        detail:
          'Đặt $1$ triệu đồng chi phí đại tu năm thứ $3$ ngang bằng $1$ triệu đồng thanh toán ngay lúc nhận máy làm sai lệch lựa chọn giữa mua đứt và thuê bao dịch vụ.',
      },
    ],
    miniCase: {
      company: 'Chuỗi siêu thị điện máy NovaTech',
      industry: 'Bán lẻ công nghệ & Vận hành kho',
      scenario:
        'NovaTech trang bị phần mềm quản lý kho WMS dùng trong $2$ năm với chi phí vốn $r = 10\\%$/năm ($PVAF(10\\%, 2) = 1,7355$). Kiểm toán vận hành yêu cầu thời gian khắc phục tối đa $8$ giờ/sự cố; mỗi giờ ngừng kho gây thiệt hại $3$ triệu đồng với $2$ sự cố/năm và giá trị thu hồi bằng $0$. Gói X có giá bản quyền ban đầu $240$ triệu, bảo trì cuối mỗi năm $30$ triệu, thời gian khắc phục $10$ giờ/sự cố. Gói Y có giá ban đầu $280$ triệu, bảo trì $35$ triệu/năm, thời gian khắc phục $4$ giờ/sự cố.',
      question: 'Kết luận nào chính xác về tiêu chí SLA và hiện giá TCO 2 năm của hai gói phần mềm?',
      options: [
        'Chọn gói X vì giá mua cộng bảo trì $2$ năm chỉ là $300$ triệu, tiết kiệm $50$ triệu so với gói Y.',
        'Chọn gói Y vì đạt ngưỡng SLA $4 \\le 8$ giờ và có TCO chiết khấu $382,40$ triệu, thấp hơn $13,80$ triệu so với $396,20$ triệu của gói X.',
        'Chọn gói X vì TCO chiết khấu là $396,20$ triệu vẫn thấp hơn mức $412,00$ triệu của gói Y.',
        'Hai gói tương đương về tài chính vì chi phí ngừng kho chỉ là chi phí cơ hội không cần tính vào TCO.',
      ],
      correct: 1,
      feedback: [
        'Sai vì bỏ qua cả thiệt hại gián đoạn kho hàng lẫn điều kiện loại trực tiếp khi thời gian khắc phục $10$ giờ vượt ngưỡng $8$ giờ.',
        'Chính xác. Gói Y vừa đạt chuẩn kỹ thuật, vừa tiết kiệm $13,80$ triệu đồng theo hiện giá sau khi tính đủ $I_0$, bảo trì và tổn thất ngừng kho.',
        'Sai ở bước tính TCO của gói Y: tổng chi năm của Y chỉ là $35 + 24 = 59$ triệu/năm nên hiện giá hai năm là $102,40$ triệu, cộng $280$ triệu thành $382,40$ triệu.',
        'Sai. Thiệt hại ngừng kho do chậm giao hàng và nhân công chờ việc là dòng tiền kinh tế thực và là tiêu chí cốt lõi trong đánh giá TCO.',
      ],
      solutionSteps: [
        'Kiểm tra SLA: gói X mất $10$ giờ $> 8$ giờ (không đạt ngưỡng bắt buộc); gói Y mất $4$ giờ $\\le 8$ giờ (đạt chuẩn).',
        'Tính tổng chi phí hàng năm ($O_t + D_t$): gói X chịu $30 + 2 \\times 10 \\times 3 = 90$ triệu/năm; gói Y chịu $35 + 2 \\times 4 \\times 3 = 59$ triệu/năm.',
        'Chiết khấu về hiện tại với $PVAF(10\\%, 2) = 1/1,1 + 1/1,21 \\approx 1,7355$: $\\text{TCO}_X = 240 + 90 \\times 1,7355 = 396,20$ triệu; $\\text{TCO}_Y = 280 + 59 \\times 1,7355 = 382,40$ triệu (thấp hơn $13,80$ triệu).',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi đàm phán hợp đồng B2B, bên bán có thể cấu trúc điều khoản **SLA có thưởng/phạt theo bậc** (service credit) hoặc cam kết thiết bị dự phòng nóng để chuyển rủi ro $D_t$ từ bảng cân đối của người mua sang chi phí dự phòng có thể định giá của nhà cung cấp.',
    },
  },

  // Bài 27 — Phân khúc, lựa chọn và định vị
  {
    title: 'Phân khúc, lựa chọn và định vị',
    en: 'Segmentation, targeting & positioning',
    question:
      'Mộc chỉ đủ nguồn lực tiếp cận một phân khúc. Chọn nhóm có tổng đóng góp tháng cao hơn sau chi phí tiếp cận. Mỗi khách mua một lần.',
    metrics: ['Khách dự kiến', 'Đóng góp ròng triệu'],
    options: [
      {
        label: 'Đại trà, 8 nghìn mỗi khách, phí 10 triệu',
        values: [2500, 10],
        reason: '2.500 × 8 nghìn = 20 triệu. Trừ phí tiếp cận còn 10 triệu.',
      },
      {
        label: 'Văn phòng, 30 nghìn mỗi khách, phí 6 triệu',
        values: [650, 13.5],
        reason: '650 × 30 nghìn = 19,5 triệu. Trừ tiếp cận còn 13,5 triệu dù quy mô nhỏ.',
      },
    ],
    best: 1,
    why: 'Quy mô tiếp cận chưa cho thấy giá trị tạo thêm. Kiểm tra sức mua lặp, tính mùa vụ và nguy cơ phụ thuộc một khách.',
    intuition:
      'Quy mô tiếp cận lớn dễ tạo ảo giác tăng trưởng nếu biên đơn vị mỏng và phí tiếp cận ăn mòn lợi nhuận. Một phân khúc hẹp hơn nhưng có mức sẵn lòng trả cao và chi phí tiếp cận thấp lại tạo đóng góp ròng vượt trội khi nguồn lực có hạn.',
    mechanisms: [
      {
        heading: 'Phân khúc thị trường và năm tiêu chuẩn hữu ích',
        body: 'Phân khúc gom nhóm khách hàng có chung độ nhạy với giá trị và chính sách tiếp thị.',
        points: [
          '**Các trục phân khúc**: Địa lý, nhân khẩu hoặc quy mô tổ chức, tâm lý học, hoàn cảnh sử dụng và lợi ích tìm kiếm.',
          '**Năm tiêu chuẩn khả thi**: Đo lường được quy mô; tiếp cận được qua kênh thật; đủ lớn để sinh lời; phản ứng khác biệt với thông điệp hay giá; và phù hợp năng lực phục vụ.',
          '**Ưu tiên lợi ích tìm kiếm**: Khách cùng độ tuổi nhưng khác nhu cầu (tốc độ so với độ bền) thuộc các phân khúc khác nhau.',
        ],
      },
      {
        heading: 'Lựa chọn thị trường và đối chiếu phễu TAM → SAM → SOM',
        body: 'Đánh giá mục tiêu đòi hỏi đối chiếu sức hấp dẫn vĩ mô với năng lực thực thi từ dưới lên.',
        points: [
          '**Ba tầng phễu TAM → SAM → SOM**: **TAM** là tổng cầu lý thuyết; **SAM** là phần khớp địa bàn, pháp lý và sản phẩm; **SOM** là thị phần khả thi giành được trong kỳ.',
          '**Đối chiếu từ dưới lên**: Chặn lại các giả định từ trên xuống bằng số điểm chạm kênh, tỷ lệ chuyển đổi, đơn giá và trần công suất.',
          '**Chiến lược phủ thị trường**: Chọn tập trung một ngách, phục vụ chọn lọc nhiều nhóm hay phủ đại trà tùy nguồn lực.',
        ],
      },
      {
        heading: 'Định vị tâm trí và bản đồ nhận thức đa thuộc tính',
        body: 'Định vị xác lập vị trí khác biệt của thương hiệu trong tâm trí khách mục tiêu.',
        points: [
          '**Tuyên bố định vị chuẩn**: Nêu rõ khách mục tiêu, khung tham chiếu, điểm khác biệt (**POD**) và bằng chứng tin cậy.',
          '**Cân bằng POP và POD**: Đạt đủ điểm tương đồng (**POP**) để thuộc hạng mục, đồng thời bảo vệ $1\\text{–}2$ lợi thế khác biệt khó sao chép.',
          '**Bản đồ nhận thức có trọng số**: Đo điểm cảm nhận thật của khách hàng theo trọng số thuộc tính để phát hiện khoảng trống cạnh tranh.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Đối chiếu thị phần khả thi từ dưới lên (Bottom-up SOM)',
        math: '\\text{SOM} = \\min\\left(N_{\\text{kênh}} \\times \\text{CR} \\times \\bar{v} \\times f,\\; Q_{\\max} \\times \\bar{v}\\right)',
        vars: '$N_{\\text{kênh}}$: lượt tiếp cận kênh; $\\text{CR}$: tỷ lệ chuyển đổi; $\\bar{v}$: đơn giá trung bình; $f$: tần suất mua; $Q_{\\max}$: trần công suất phục vụ.',
        rule: 'Mọi mục tiêu doanh thu tính theo phần trăm TAM/SAM phải bị chặn dưới bởi phễu kênh và trần công suất.',
      },
      {
        name: 'Điểm nhận thức đa thuộc tính có trọng số',
        math: 'S_j = \\sum_{k=1}^{m} w_k \\cdot r_{jk}, \\quad \\sum_{k=1}^{m} w_k = 1',
        vars: '$w_k$: trọng số thuộc tính $k$ của phân khúc mục tiêu; $r_{jk}$: điểm cảm nhận thương hiệu $j$ trên thuộc tính $k$ (thang $1\\text{–}10$).',
        rule: 'Thu thập $w_k$ và $r_{jk}$ từ khảo sát khách hàng mục tiêu, không dùng điểm tự chấm nội bộ.',
      },
    ],
    workedExample: {
      company: 'Nền tảng học ngoại ngữ doanh nghiệp LinguaPro',
      industry: 'EdTech B2B/B2C',
      setup:
        'LinguaPro lập kế hoạch năm $1$: $\\text{TAM}$ học trực tuyến $6.000$ tỷ đồng, phân khúc tiếng Anh công sở ($\\text{SAM} = 25\\%$) đạt $1.500$ tỷ đồng; ban đầu đặt mục tiêu $4\\%$ SAM ($60$ tỷ). Thực tế phễu tiếp cận $180.000$ lượt/năm, chuyển đổi $2,5\\%$, gói $6$ triệu/năm, nhưng trần giảng viên chỉ dạy tối đa $4.000$ học viên/năm.',
      steps: [
        {
          label: 'Bước 1 — Đối chiếu TAM → SAM → SOM từ dưới lên',
          detail:
            'Cầu theo phễu đạt $180.000 \\times 2,5\\% = 4.500$ học viên ($27$ tỷ đồng). Trần công suất giảng viên đạt $4.000 \\times 6\\text{ triệu} = 24$ tỷ đồng $\\Rightarrow \\text{SOM} = \\min(27;\\; 24) = 24$ tỷ đồng (thấp hơn $60\\%$ so với $60$ tỷ).',
        },
        {
          label: 'Bước 2 — Chốt tuyên bố định vị và trọng số khảo sát',
          detail:
            'Hãng định vị học giao tiếp công việc $15$ phút/ngày có báo cáo nhân sự hàng tuần. Khảo sát $400$ khách cho trọng số: Tình huống công việc ($0,40$), Linh hoạt $15$ phút ($0,25$), Báo cáo nhân sự ($0,20$), Chi phí ($0,15$).',
        },
        {
          label: 'Bước 3 — Tính điểm nhận thức tổng hợp',
          detail:
            'LinguaPro đạt $0,40(8,5) + 0,25(8,0) + 0,20(8,5) + 0,15(6,0) = 8,00$, vượt trội so với App Đại trà A ($6,00$) và Trung tâm B ($6,08$).',
        },
      ],
      table: {
        caption: 'Bảng điểm bản đồ nhận thức đa thuộc tính LinguaPro (thang 1–10)',
        headers: ['Thuộc tính', 'Trọng số', 'LinguaPro', 'App A', 'Trung tâm B'],
        rows: [
          ['Tình huống công việc', '0,40', '8,5', '4,5', '7,5'],
          ['Lịch linh hoạt 15 phút', '0,25', '8,0', '9,0', '3,5'],
          ['Báo cáo nhân sự', '0,20', '8,5', '3,0', '8,0'],
          ['Chi phí hợp lý', '0,15', '6,0', '9,0', '4,0'],
          ['Điểm tổng hợp ($S_j$)', '1,00', '8,00', '6,00', '6,08'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'LinguaPro dẫn đầu phân khúc doanh nghiệp ($8,00$ điểm) nhờ dồn lực vào đúng $60\\%$ trọng số lõi, đồng thời kéo mục tiêu năm $1$ về ngưỡng khả thi $24$ tỷ đồng.',
    },
    links: [
      { ch: 11, note: 'Gắn định vị tâm trí khách hàng với lợi thế chi phí hoặc khác biệt hóa ở cấp chiến lược.' },
      { ch: 25, note: 'Thiết kế khảo sát đo trọng số thuộc tính và kiểm chứng nhu cầu phân khúc trước khi mở rộng.' },
      { ch: 33, note: 'Nút thắt công suất vận hành trực tiếp giới hạn quy mô SOM có thể phục vụ trong kỳ.' },
    ],
    traps: [
      {
        title: 'Ngụy biện "chỉ cần chiếm 1% của thị trường khổng lồ"',
        detail:
          'Lấy TAM hàng chục nghìn tỷ nhân với $1\\%$ không chứng minh được khả năng bán hàng thực tế nếu không giải trình kênh tiếp cận, tỷ lệ chuyển đổi và năng lực giao hàng từ dưới lên.',
      },
      {
        title: 'Phân khúc theo nhân khẩu học hình thức nhưng hành vi giống nhau',
        detail:
          'Tách nhóm theo độ tuổi hoặc vùng địa lý khi cả hai nhóm phản ứng y hệt nhau về giá và tính năng chỉ làm đội chi phí vận hành chiến dịch mà không tăng chuyển đổi.',
      },
      {
        title: 'Định vị ôm đồm mọi ưu điểm trái ngược nhau',
        detail:
          'Tuyên bố vừa rẻ nhất thị trường vừa cao cấp chuyên sâu nhất làm khách hàng không ghi nhớ được điểm khác biệt cốt lõi và nghi ngờ tính xác thực của thương hiệu.',
      },
    ],
    miniCase: {
      company: 'Hãng mỹ phẩm thuần chay AnLành',
      industry: 'Hàng tiêu dùng nhanh (FMCG)',
      scenario:
        'AnLành ước tính thị trường chăm sóc da toàn quốc ($\\text{TAM}$) là $20.000$ tỷ đồng/năm; dòng serum thuần chay tầm trung ($\\text{SAM}$) chiếm $10\\%$, tương đương $2.000$ tỷ đồng. Ban giám đốc đề xuất mục tiêu năm $1$ chiếm $2\\%$ SAM ($40$ tỷ đồng). Tuy nhiên, ngân sách thương mại chỉ đủ phủ $250$ nhà thuốc đối tác với sức bán tối đa $20$ chai/điểm/tháng ở giá giao kênh $300$ nghìn đồng/chai; đồng thời dây chuyền chiết rót đạt chuẩn tối đa $55.000$ chai/năm.',
      question: 'Thị phần khả thi thực tế (Bottom-up SOM) năm 1 của AnLành là bao nhiêu và yếu tố nào đang chặn trần?',
      options: [
        '$40$ tỷ đồng vì chiếm $2\\%$ SAM là mức tăng trưởng khiêm tốn đối với sản phẩm mới.',
        '$18$ tỷ đồng theo năng lực phủ $250$ nhà thuốc đối tác.',
        '$16,5$ tỷ đồng do bị giới hạn trực tiếp bởi công suất dây chuyền chiết rót $55.000$ chai/năm.',
        '$2.000$ tỷ đồng vì toàn bộ khách hàng trong SAM đều có thể tiếp cận qua kênh trực tuyến.',
      ],
      correct: 2,
      feedback: [
        'Sai. Mục tiêu $40$ tỷ đồng đặt từ trên xuống đòi hỏi bán hơn $133.333$ chai/năm, vượt hơn gấp đôi cả sức phủ kênh lẫn công suất nhà máy.',
        'Chưa đủ. Sức phủ kênh tạo ra nhu cầu tối đa $60.000$ chai ($18$ tỷ đồng), nhưng dây chuyền chỉ sản xuất được $55.000$ chai.',
        'Chính xác. Kiểm tra từ dưới lên cho năng lực kênh $18$ tỷ đồng ($60.000$ chai) và trần sản xuất $16,5$ tỷ đồng ($55.000$ chai), nên $\\text{SOM} = \\min(18;\\; 16,5) = 16,5$ tỷ đồng.',
        'Sai vì SAM là quy mô toàn phân khúc gồm nhiều đối thủ cạnh tranh, không phải doanh thu AnLành có thể giành ngay.',
      ],
      solutionSteps: [
        'Tính năng lực đầu ra của kênh phân phối: $250 \\text{ điểm} \\times 20 \\text{ chai/tháng} \\times 12 \\text{ tháng} = 60.000$ chai/năm, tương ứng $60.000 \\times 0,3 = 18,0$ tỷ đồng.',
        'Tính giới hạn công suất chiết rót: $55.000 \\times 0,3 = 16,5$ tỷ đồng/năm.',
        'Áp dụng hàm $\\min$: $\\text{SOM} = \\min(18,0;\\; 16,5) = 16,5$ tỷ đồng/năm, tương ứng chỉ đạt $0,825\\%$ SAM chứ không phải $2\\%$.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi mở rộng từ sản phẩm đơn lẻ sang **chiến lược đa phân khúc**, doanh nghiệp phải kiểm tra thêm hiệu ứng lan tỏa giữa các phân khúc — tránh để phân khúc giá rẻ làm xói mòn nhận thức giá trị của phân khúc cao cấp.',
    },
  },

  // Bài 28 — Sản phẩm, thương hiệu và dịch vụ
  {
    title: 'Sản phẩm, thương hiệu và dịch vụ',
    en: 'Product, branding & services',
    question:
      'Một món mới bán được 500 ly, mỗi ly đóng góp 20 nghìn. Chọn cách tung sản phẩm giúp tăng đóng góp danh mục trên 5 triệu, bỏ qua phí ra mắt.',
    metrics: ['Ly cũ mất', 'Tăng ròng triệu'],
    options: [
      {
        label: 'Thay món bán chạy ở quầy chính',
        values: [400, 2.8],
        reason: 'Mỗi ly cũ đóng góp 18 nghìn. Mất 7,2 triệu từ sản phẩm cũ, chỉ tăng 2,8 triệu.',
      },
      {
        label: 'Bổ sung khung giờ chiều ít khách',
        values: [150, 7.3],
        reason: 'Doanh thu mới thay thế ít đơn cũ hơn. Tăng 10 − 2,7 = 7,3 triệu.',
      },
    ],
    best: 1,
    why: 'Đo mức tăng của toàn danh mục sau khi trừ phần doanh số tự thay thế. Theo dõi khách mới và khách chỉ chuyển món.',
    intuition:
      'Sản phẩm mới chỉ tạo giá trị ròng khi mở rộng tổng đóng góp danh mục thay vì kéo khách khỏi dòng hàng chủ lực. Khi tăng số đơn cũ bị thay thế trên thanh trượt, mức tăng ròng sụt nhanh, nhắc nhở luôn trừ tự ăn thịt và phí ra mắt.',
    mechanisms: [
      {
        heading: 'Ba tầng sản phẩm và chiến lược thương hiệu',
        body: 'Khách hàng mua gói giá trị gồm ba lớp đồng tâm chứ không mua từng thông số rời rạc.',
        points: [
          '**Lợi ích lõi, sản phẩm thực và phần bổ sung**: Lợi ích lõi giải quyết nhu cầu gốc; sản phẩm thực gồm chất lượng, bao bì, nhãn hiệu; phần bổ sung gồm lắp đặt, bảo hành và đổi trả.',
          '**Giá trị thương hiệu (Brand Equity)**: Giảm chi phí tìm kiếm cho người mua, bảo vệ biên giá và giảm lệ thuộc khuyến mãi.',
          '**Rủi ro mở rộng thương hiệu**: Tung quá nhiều biến thể gần nhau dễ gây tự ăn thịt hoặc làm nhòa cam kết cốt lõi.',
        ],
      },
      {
        heading: 'Vòng đời sản phẩm (PLC) và bài toán tự ăn thịt',
        body: 'Chiến lược danh mục thay đổi theo vòng đời và phải đo trên lợi nhuận tăng thêm toàn danh mục.',
        points: [
          '**Bốn chặng PLC**: Giới thiệu (thử nghiệm, chi phí ra mắt cao); Tăng trưởng (mở phủ, chuẩn hóa cung ứng); Trưởng thành (giữ khách, tối ưu biên); Suy giảm (thu hoạch hoặc rút gọn). PLC mang tính mô tả, không dự báo chắc chắn.',
          '**Đóng góp ròng danh mục**: Lấy số dư đảm phí sản phẩm mới trừ phần đóng góp mất từ sản phẩm cũ bị thay thế và chi phí ra mắt.',
          '**Thiết kế chống tự ăn thịt**: Tách biệt kênh bán, khung sử dụng hoặc định vị tệp khách mới thay vì giảm giá phiên bản cũ.',
        ],
      },
      {
        heading: 'Đặc thù dịch vụ 7Ps và bản thiết kế dịch vụ',
        body: 'Dịch vụ mang tính vô hình, sản xuất đồng thời khi tiêu dùng, khó đồng nhất và không thể lưu kho.',
        points: [
          '**Mở rộng 7Ps**: Bổ sung **Con người**, **Quy trình** và **Bằng chứng hữu hình** (giao diện, không gian, chứng từ) để giữ chất lượng ổn định.',
          '**Service Blueprint**: Vẽ tách bạch hành động khách, tuyến đầu (**Frontstage**), **đường ranh giới tầm nhìn (Line of Visibility)**, hậu trường (**Backstage**) và hệ thống hỗ trợ.',
          '**Xử lý điểm gãy hậu trường**: Độ trễ khách cảm nhận thường bắt nguồn từ khâu phối hợp ẩn ở tầng hậu trường.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Đóng góp ròng tăng thêm của danh mục (Net Incremental Contribution)',
        math: '\\Delta CM = Q_{\\text{mới}} \\cdot cm_{\\text{mới}} - Q_{\\text{mất}} \\cdot cm_{\\text{cũ}} - F_{\\text{ra mắt}}',
        vars: '$Q_{\\text{mới}}, cm_{\\text{mới}}$: sản lượng và đóng góp đơn vị sản phẩm mới; $Q_{\\text{mất}}, cm_{\\text{cũ}}$: lượng sản phẩm cũ mất và đóng góp đơn vị; $F_{\\text{ra mắt}}$: phí cố định ra mắt.',
        rule: 'Chỉ tung biến thể mới khi $\\Delta CM > 0$ và không bào mòn định vị dòng chủ lực dài hạn.',
      },
      {
        name: 'Ngưỡng tỷ lệ tự ăn thịt hòa vốn theo sản lượng',
        math: '\\left(\\frac{Q_{\\text{mất}}}{Q_{\\text{mới}}}\\right)_{\\max} = \\frac{cm_{\\text{mới}}}{cm_{\\text{cũ}}} - \\frac{F_{\\text{ra mắt}}}{Q_{\\text{mới}} \\cdot cm_{\\text{cũ}}}',
        vars: '$Q_{\\text{mất}} / Q_{\\text{mới}}$: tỷ lệ đơn mới chỉ thay thế đơn cũ; $cm_{\\text{mới}}, cm_{\\text{cũ}}$: số dư đảm phí đơn vị.',
        rule: 'Khi $cm_{\\text{mới}} < cm_{\\text{cũ}}$, tỷ lệ chuyển dịch vượt ngưỡng này sẽ làm tổng lợi nhuận danh mục giảm.',
      },
    ],
    workedExample: {
      company: 'Công ty Sữa & Dinh dưỡng NutriVita',
      industry: 'Hàng tiêu dùng nhanh (FMCG)',
      setup:
        'NutriVita bán dòng Sữa Hạt Chuẩn hộp $1$ lít với $cm_{\\text{cũ}} = 14$ nghìn đồng/hộp. Hãng thử tung Sữa Hạt Không Đường với phí niêm yết và bao bì quý đầu $F_{\\text{ra mắt}} = 120$ triệu đồng, dự kiến bán $50.000$ hộp. So sánh ra mắt đại trà ($cm_{\\text{mới}} = 11$ nghìn, mất $30.000$ hộp cũ) với ra mắt kênh thể thao ($cm_{\\text{mới}} = 13$ nghìn, mất $15.000$ hộp cũ).',
      steps: [
        {
          label: 'Bước 1 — Tính đóng góp gộp sản phẩm mới',
          detail:
            'Đại trà: $50.000 \\times 11\\text{ nghìn} = 550$ triệu đồng. Kênh thể thao: $50.000 \\times 13\\text{ nghìn} = 650$ triệu đồng.',
        },
        {
          label: 'Bước 2 — Tính đóng góp cũ bị tự ăn thịt',
          detail:
            'Đại trà mất $30.000 \\times 14\\text{ nghìn} = 420$ triệu ($60\\%$ chuyển dịch). Kênh thể thao mất $15.000 \\times 14\\text{ nghìn} = 210$ triệu ($30\\%$).',
        },
        {
          label: 'Bước 3 — Trừ phí ra mắt ra đóng góp ròng danh mục',
          detail:
            'Đại trà: $\\Delta CM_1 = 550 - 420 - 120 = +10$ triệu. Kênh thể thao: $\\Delta CM_2 = 650 - 210 - 120 = +320$ triệu đồng.',
        },
      ],
      table: {
        caption: 'Tác động danh mục quý đầu của hai phương án ra mắt NutriVita (triệu đồng)',
        headers: ['Chỉ tiêu danh mục', 'PA 1 (Đại trà)', 'PA 2 (Thể thao)', 'PA 2 − PA 1'],
        rows: [
          ['Sản lượng mới ($Q_{\\text{mới}}$)', '50.000 hộp', '50.000 hộp', '0'],
          ['Đóng góp gộp SP mới', '550,0', '650,0', '+100,0'],
          ['Đóng góp SP cũ mất', '−420,0', '−210,0', '+210,0'],
          ['Phí ra mắt ($-F_{\\text{ra mắt}}$)', '−120,0', '−120,0', '0,0'],
          ['Đóng góp ròng ($\\Delta CM$)', '+10,0', '+320,0', '+310,0'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Dù cùng bán $50.000$ hộp mới, phương án đại trà chỉ lãi ròng $+10$ triệu do tự ăn thịt $60\\%$; tách kênh thể thao giúp tăng ròng $+320$ triệu đồng.',
    },
    links: [
      { ch: 12, note: 'Quản trị danh mục BCG và cân bằng dòng tiền giữa sản phẩm chủ lực với sản phẩm mới.' },
      { ch: 27, note: 'Tách phân khúc và định vị đúng giúp giảm tỷ lệ tự ăn thịt giữa các dòng sản phẩm.' },
      { ch: 35, note: 'Thiết kế dịch vụ và bản vẽ hậu trường quyết định trực tiếp thời gian chờ ở tầng phục vụ.' },
    ],
    libraryLinks: [{ href: '/accounting/#ch26', label: 'Kế toán · Bài 26: Ra quyết định ngắn hạn' }],
    traps: [
      {
        title: 'Đo thành công sản phẩm mới bằng doanh số riêng lẻ của mã hàng mới',
        detail:
          'Doanh số mới tăng mạnh vẫn có thể làm tổng lợi nhuận công ty đi lùi nếu phần lớn người mua chỉ chuyển từ dòng chủ lực biên cao sang dòng mới biên thấp hơn.',
      },
      {
        title: 'Mở rộng thương hiệu tràn lan sang hạng mục không tương thích',
        detail:
          'Gắn thương hiệu vào sản phẩm thiếu lợi thế kỹ thuật tương đồng làm phai nhòa lời hứa cốt lõi và kéo sụt uy tín của sản phẩm gốc.',
      },
      {
        title: 'Chỉ đào tạo nhân viên tuyến đầu mà bỏ quên quy trình hậu trường',
        detail:
          'Dù nhân viên trực tiếp rất lịch sự, chất lượng dịch vụ vẫn vỡ trận nếu thiếu hệ thống hậu trường đồng bộ và bằng chứng hữu hình nhất quán.',
      },
    ],
    miniCase: {
      company: 'Hãng thiết bị gia dụng thông minh SunTech',
      industry: 'Điện tử tiêu dùng',
      scenario:
        'SunTech dự kiến tung robot hút bụi bản Lite với số dư đảm phí $cm_{\\text{mới}} = 1,2$ triệu đồng/máy, chi phí ra mắt quý đầu $F_{\\text{ra mắt}} = 300$ triệu đồng và kỳ vọng bán $1.000$ máy. Dòng Pro hiện có đang tạo số dư đảm phí $cm_{\\text{cũ}} = 2,0$ triệu đồng/máy. Khảo sát đặt trước cho thấy $50\\%$ người chọn mua bản Lite thực chất sẽ mua bản Pro nếu bản Lite không tồn tại.',
      question: 'Đóng góp ròng danh mục $\\Delta CM$ của SunTech trong quý đầu là bao nhiêu và nên quyết định thế nào?',
      options: [
        'Tăng $+900$ triệu đồng ($1.200 - 300$) nên tung ngay bản Lite.',
        'Tăng $+200$ triệu đồng nên có lãi ngay quý đầu.',
        'Giảm $100$ triệu đồng ($-100$ triệu); không nên tung cấu hình này trừ khi giảm tỷ lệ ăn thịt xuống dưới $45\\%$.',
        'Hòa vốn chính xác $0$ triệu đồng vì doanh thu mới bù đủ doanh thu cũ.',
      ],
      correct: 2,
      feedback: [
        'Sai vì đã bỏ quên $500$ máy Pro biên cao bị mất tương đương $1.000$ triệu đồng đóng góp.',
        'Sai. Ngay cả khi bỏ qua phí ra mắt $300$ triệu, chênh lệch đóng góp chỉ là $+200$ triệu, không đủ bù $300$ triệu phí ra mắt.',
        'Chính xác. Đóng góp mới $1.200$ triệu trừ mất từ dòng Pro $1.000$ triệu trừ phí ra mắt $300$ triệu còn $-100$ triệu; ngưỡng hòa vốn tối đa chỉ cho phép mất $45\\%$ ($450$ máy).',
        'Sai về cách tính; lợi nhuận danh mục phụ thuộc số dư đảm phí bị mất chứ không phải hòa vốn doanh thu.',
      ],
      solutionSteps: [
        'Tính đóng góp từ bản Lite: $1.000 \\times 1,2 = 1.200$ triệu đồng.',
        'Tính đóng góp mất từ dòng Pro: $Q_{\\text{mất}} = 50\\% \\times 1.000 = 500$ máy $\\Rightarrow 500 \\times 2,0 = 1.000$ triệu đồng.',
        'Tính đóng góp ròng: $\\Delta CM = 1.200 - 1.000 - 300 = -100$ triệu đồng; ngưỡng ăn thịt hòa vốn tối đa là $1,2/2,0 - 300/(1.000 \\times 2,0) = 0,60 - 0,15 = 45\\%$.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi mở rộng dòng sản phẩm xuống phân khúc thấp (**down-market stretch**), doanh nghiệp thường khóa bớt tính năng cốt lõi hoặc tách thương hiệu phụ (sub-brand) để bảo vệ mức sẵn lòng trả của tệp khách cao cấp.',
    },
  },

  // Bài 29 — Định giá và độ co giãn
  {
    title: 'Định giá và độ co giãn',
    en: 'Pricing, elasticity & contribution',
    question:
      'Giá hiện tại 50 nghìn, biến phí 30 nghìn, bán 1.000 ly. Muốn tăng tổng đóng góp. Thử hai chính sách khi chưa bị giới hạn công suất.',
    metrics: ['Ly bán', 'Đóng góp triệu'],
    options: [
      {
        label: 'Giảm còn 45 nghìn',
        values: [1250, 18.75],
        reason: 'Doanh thu lên 56,25 triệu nhưng mỗi ly chỉ còn 15 nghìn đóng góp. Cần ít nhất 1.334 ly để vượt mức cũ.',
      },
      {
        label: 'Tăng lên 55 nghìn',
        values: [850, 21.25],
        reason: 'Doanh thu giảm còn 46,75 triệu. Biên mỗi ly tăng lên 25 nghìn nên tổng đóng góp vẫn tăng.',
      },
    ],
    best: 1,
    why: 'Giá tạo hai tác động đồng thời lên đơn giá và lượng. Tối đa doanh thu có thể khác tối đa lợi nhuận.',
    intuition:
      'Đổi giá luôn kéo biên đơn vị và sản lượng đi theo hai chiều ngược nhau. Khi kéo thanh trượt đơn giá trên đường cầu, đỉnh doanh thu nằm ở mức giá thấp hơn đỉnh tổng đóng góp vì doanh thu không trừ biến phí trên mỗi đơn vị bán thêm.',
    mechanisms: [
      {
        heading: 'Ba mốc tham chiếu và bẫy Markup so với Gross Margin',
        body: 'Giá bán nằm giữa sàn biến phí ($MC$), trần sẵn lòng trả (WTP) và điểm neo đối thủ.',
        points: [
          '**Ba mốc 3C**: Chi phí chặn dưới để không lỗ đơn vị; giá trị cảm nhận đặt trần; đối thủ định hình lựa chọn thay thế.',
          '**Phân biệt Markup và Gross Margin**: Cộng lãi trên chi phí ($M = (P - C)/C$) luôn lớn hơn biên gộp trên doanh thu ($GM = (P - C)/P$), quy đổi theo $GM = M / (1 + M)$.',
          '**Hệ quả chiết khấu**: Cộng lời $25\\%$ trên vốn $100$ cho giá $125$ ($GM = 20\\%$); giảm giá $20\\%$ sẽ xóa sạch toàn bộ lãi.',
        ],
      },
      {
        heading: 'Độ co giãn, Quy tắc Lerner và sản lượng hòa vốn',
        body: 'Phản ứng phần trăm của cầu giúp xác định ngay giá tối ưu và ngưỡng sản lượng tối thiểu khi đổi giá.',
        points: [
          '**Độ co giãn trung điểm (Arc Elasticity)**: Dùng trung bình hai điểm để $|E_d|$ nhất quán dù tăng hay giảm giá; $|E_d| > 1$ là cầu nhạy giá.',
          '**Quy tắc tối ưu Lerner**: Khi còn dư công suất, đỉnh lợi nhuận thỏa $(P^* - MC)/P^* = -1/E_d$; cầu càng kém nhạy thì biên tối ưu càng cao.',
          '**Liên kết điểm nghẽn (Bài 33) và CVP (Bài 42)**: Khi công suất đã kín, giảm giá chỉ tự cắt biên thay vì tăng đầu ra; cần tính sản lượng hòa vốn $\\%\\Delta Q_{\\text{BE}}$ trước mọi khuyến mãi.',
        ],
      },
      {
        heading: 'Phân biệt giá và đóng gói hỗn hợp (Mixed Bundling)',
        body: 'Cấu trúc giá đa tầng thu thêm thặng dư từ những nhóm khách có mức sẵn lòng trả khác nhau.',
        points: [
          '**Phân biệt giá bậc 2 và bậc 3**: Bậc $2$ để khách tự chọn gói dung lượng, thời điểm; bậc $3$ tách giá theo phân khúc khi chặn được bán lại.',
          '**Đóng gói hỗn hợp**: Bán lẻ từng món giá cao cho nhu cầu đơn lẻ và gói gộp chiết khấu nhẹ cho nhóm mua kèm.',
          '**Kiểm soát rò rỉ chuyển gói**: Phải theo dõi khách gói cao hạ xuống gói thấp và chi phí phục vụ phát sinh.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Chuyển đổi giữa Markup (M) và Biên gộp (GM)',
        math: 'M = \\frac{P - C}{C}, \\quad GM = \\frac{P - C}{P} = \\frac{M}{1 + M}',
        vars: '$P$: giá bán; $C$: chi phí đơn vị; $M$: cộng lãi trên chi phí; $GM$: biên gộp trên doanh thu.',
        rule: 'Luôn đối chiếu mức giảm giá với $GM$, tuyệt đối không đối chiếu với $M$.',
      },
      {
        name: 'Độ co giãn trung điểm và Quy tắc tối ưu Lerner',
        math: 'E_d = \\frac{(Q_2 - Q_1) / \\left(\\frac{Q_1 + Q_2}{2}\\right)}{(P_2 - P_1) / \\left(\\frac{P_1 + P_2}{2}\\right)}, \\quad \\frac{P^* - MC}{P^*} = -\\frac{1}{E_d}',
        vars: '$P_1, Q_1$ và $P_2, Q_2$: hai mức giá–lượng; $MC$: biến phí đơn vị; $P^*$: giá tối đa hóa lợi nhuận ($E_d < -1$).',
        rule: 'Nếu biên hiện tại nhỏ hơn $-1/E_d$ và còn công suất, tăng giá sẽ nâng tổng đóng góp.',
      },
      {
        name: 'Sản lượng hòa vốn khi thay đổi giá',
        math: '\\%\\Delta Q_{\\text{BE}} = \\frac{-\\Delta P}{CM_0 + \\Delta P} \\times 100\\%',
        vars: '$\\Delta P = P_{\\text{mới}} - P_0$: mức đổi giá; $CM_0 = P_0 - MC$: số dư đảm phí đơn vị ban đầu.',
        rule: 'Khi giảm giá ($\\Delta P < 0$), sản lượng thực tế phải tăng ít nhất bằng $\\%\\Delta Q_{\\text{BE}}$ mới giữ nguyên tổng đóng góp.',
      },
    ],
    workedExample: {
      company: 'Chuỗi nhà thuốc PharmWell',
      industry: 'Bán lẻ dược phẩm & chăm sóc sức khỏe',
      setup:
        'PharmWell bán hộp Omega-3 theo cầu $Q(P) = 6.400 - 10P$ (nghìn đồng), $MC = 240$ nghìn/hộp, trần kho $2.800$ hộp/tháng. Tại $P_0 = 400$, bán $2.400$ hộp ($CM_0 = 160$, $M = 66,7\\%$, $GM = 40,0\\%$, tổng đóng góp $384$ triệu). Thử giảm xuống $360$ và tăng lên $440$.',
      steps: [
        {
          label: 'Bước 1 — Kịch bản giảm giá xuống 360 nghìn',
          detail:
            'Bán $2.800$ hộp ($+16,67\\%$), doanh thu lên $1.008$ triệu nhưng $CM_1 = 120$ nghìn. Hòa vốn đòi hỏi $+40/(160 - 40) = +33,33\\%$ ($3.200$ hộp, vượt trần kho), nên tổng đóng góp rơi xuống $336$ triệu ($-48$ triệu).',
        },
        {
          label: 'Bước 2 — Kịch bản tăng giá lên 440 nghìn',
          detail:
            'Độ co giãn trung điểm $400 \\to 440$ là $E_d \\approx -1,91$. Lượng giảm $16,67\\%$ xuống $2.000$ hộp, tốt hơn ngưỡng chịu giảm $-40/(160 + 40) = -20,0\\%$. Tổng đóng góp đạt $400$ triệu ($+16$ triệu).',
        },
        {
          label: 'Bước 3 — Kiểm chứng tối ưu Lerner tại P = 440',
          detail:
            'Độ co giãn điểm tại $(440;\\; 2.000)$ là $E_d = -10 \\times 440 / 2.000 = -2,20$. Biên tối ưu Lerner $-1/(-2,20) = 45,45\\%$, khớp đúng biên thực tế $(440 - 240)/440 = 45,45\\%$.',
        },
      ],
      table: {
        caption: 'So sánh ba chính sách giá Omega-3 của PharmWell',
        headers: ['Chỉ tiêu', 'Giảm ($P_1 = 360$)', 'Hiện tại ($P_0 = 400$)', 'Tăng ($P_2 = 440$)'],
        rows: [
          ['Sản lượng tháng', '2.800 hộp', '2.400 hộp', '2.000 hộp'],
          ['Đóng góp đơn vị', '120 nghìn', '160 nghìn', '200 nghìn'],
          ['Biên gộp ($GM$)', '33,33%', '40,00%', '45,45%'],
          ['Doanh thu tháng', '1.008 triệu', '960 triệu', '880 triệu'],
          ['Tổng đóng góp', '336 triệu', '384 triệu', '400 triệu (Đỉnh)'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Giảm giá đưa doanh thu lên đỉnh $1.008$ triệu nhưng mất $48$ triệu lãi; tăng lên $440$ nghìn đạt đúng quy tắc Lerner ($45,45\\%$) và tối đa đóng góp ở $400$ triệu đồng/tháng.',
    },
    links: [
      { ch: 33, note: 'Khi nguồn lực đang ở điểm nghẽn, không giảm giá mở rộng lượng mà ưu tiên sản phẩm biên cao trên mỗi giờ máy.' },
      { ch: 42, note: 'Phân tích CVP gắn trực tiếp biến động giá bán và biến phí vào điểm hòa vốn doanh nghiệp.' },
      { ch: 3, note: 'Hàm cầu và chi phí biên tạo nên sự tách biệt giữa đỉnh doanh thu và đỉnh lợi nhuận.' },
    ],
    libraryLinks: [
      { href: '/accounting/#ch19', label: 'Kế toán · Bài 19: Sản lượng, lợi nhuận và hòa vốn' },
      { href: '/accounting/#ch26', label: 'Kế toán · Bài 26: Ra quyết định ngắn hạn' },
    ],
    traps: [
      {
        title: 'Đánh đồng Markup 25% trên giá vốn với biên gộp 25% trên giá bán',
        detail:
          'Dùng mẫu số giá vốn để ấn định mức giảm giá bán dễ xóa sạch toàn bộ biên đóng góp và gây lỗ ngay trên từng đơn giao đi.',
      },
      {
        title: 'Tin rằng cầu co giãn (|Ed| > 1) thì giảm giá luôn tăng lợi nhuận',
        detail:
          'Cầu co giãn ($|E_d| > 1$) chỉ đảm bảo giảm giá làm tăng **doanh thu**, còn **lợi nhuận** chỉ tăng nếu $|E_d|$ lớn hơn $1 / GM$ — tức vượt xa ngưỡng sản lượng hòa vốn $\\%\\Delta Q_{\\text{BE}}$.',
      },
      {
        title: 'Chạy khuyến mãi giảm giá khi công suất vận hành đã kín chỗ',
        detail:
          'Hạ giá lúc kho hoặc dây chuyền đã hết công suất chỉ chuyển phần biên lợi nhuận từ túi doanh nghiệp sang túi khách hàng cũ mà không bán thêm được đơn nào.',
      },
    ],
    miniCase: {
      company: 'Công ty Thiết bị Lọc nước AquaPure',
      industry: 'Gia dụng & Lọc nước',
      scenario:
        'Máy lọc nước mẫu S1 đang bán ở mức $P_0 = 6,0$ triệu đồng, biến phí $MC = 4,0$ triệu đồng ($CM_0 = 2,0$ triệu đồng; Markup $50\\%$; Gross Margin $33,33\\%$), sản lượng hiện tại $1.000$ máy/tháng (công suất lắp ráp tối đa $1.500$ máy/tháng). Giám đốc kinh doanh đề xuất giảm giá $10\\%$ xuống $5,4$ triệu đồng ($\\Delta P = -0,6$), dự báo lượng bán sẽ tăng $30\\%$ lên $1.300$ máy/tháng.',
      question: 'Theo phân tích hòa vốn thay đổi giá, đề xuất giảm giá 10% tác động thế nào đến tổng đóng góp tháng?',
      options: [
        'Tăng lãi mạnh vì doanh thu vọt từ $6,0$ tỷ lên $7,02$ tỷ đồng và độ co giãn đạt $-2,48 > 1$.',
        'Giảm $180$ triệu đồng tổng đóng góp (từ $2.000$ triệu xuống $1.820$ triệu) vì mức tăng $30\\%$ vẫn thấp hơn ngưỡng hòa vốn $+42,86\\%$.',
        'Hòa vốn chính xác ở mức $1.300$ máy vì số dư đảm phí đơn vị chỉ giảm $10\\%$.',
        'Tăng $180$ triệu đồng tổng đóng góp nhờ tận dụng thêm $300$ máy công suất nhàn rỗi.',
      ],
      correct: 1,
      feedback: [
        'Sai. Dù $|E_d| \\approx 2,48 > 1$ giúp doanh thu tăng lên $7,02$ tỷ đồng, biên gộp $33,33\\%$ vẫn nhỏ hơn ngưỡng tối ưu $1 / 2,48 = 40,3\\%$ nên lợi nhuận thực chất đi xuống.',
        'Chính xác. Khi giảm giá $0,6$ triệu trên biên cũ $2,0$ triệu ($CM$ giảm $30\\%$ xuống $1,4$ triệu), sản lượng phải tăng ít nhất $0,6 / 1,4 = 42,86\\%$ ($1.429$ máy) mới không mất lãi.',
        'Sai: giảm giá bán $10\\%$ làm biên đóng góp đơn vị giảm tới $30\\%$ (từ $2,0$ triệu xuống còn $1,4$ triệu), không phải giảm $10\\%$.',
        'Sai dấu chênh lệch: đóng góp mới $1.300 \\times 1,4 = 1.820$ triệu thấp hơn mức cũ $2.000$ triệu tới $180$ triệu đồng.',
      ],
      solutionSteps: [
        'Tính tổng đóng góp hiện tại: $1.000 \\times (6,0 - 4,0) = 2.000$ triệu đồng/tháng.',
        'Tính ngưỡng hòa vốn khi giảm giá $\\Delta P = -0,6$: $\\%\\Delta Q_{\\text{BE}} = 0,6 / (2,0 - 0,6) = 0,6 / 1,4 \\approx +42,86\\%$ (tức cần bán tối thiểu $1.429$ máy).',
        'Tính kết quả thực tế ở $1.300$ máy: $1.300 \\times 1,4 = 1.820$ triệu đồng, giảm ròng $180$ triệu đồng dù doanh thu tăng thêm $1,02$ tỷ đồng.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi công suất tối đa chỉ còn $1.200$ máy hoặc có sản phẩm khác dùng chung dây chuyền lắp ráp, chi phí cơ hội của nút thắt phải cộng vào $MC$ trước khi áp dụng quy tắc Lerner.',
    },
  },

  // Bài 30 — Kênh phân phối và bán lẻ
  {
    title: 'Kênh phân phối và bán lẻ',
    en: 'Channels, retailing & wholesaling',
    question:
      'Với mỗi đơn 100 nghìn, chi sản xuất 45 nghìn. So hai kênh sau mọi chi tăng thêm. Chọn tổng đóng góp cao hơn.',
    metrics: ['Đơn tháng', 'Đóng góp triệu'],
    options: [
      {
        label: 'Sàn giao hàng, phí và khuyến mãi 32 nghìn',
        values: [1500, 34.5],
        reason: 'Mỗi đơn còn 23 nghìn. Độ phủ lớn nhưng khó kiểm soát dữ liệu người mua và chi phí hiển thị.',
      },
      {
        label: 'Kênh trực tiếp, giao và thu hút 18 nghìn',
        values: [1000, 37],
        reason: 'Mỗi đơn còn 37 nghìn. Cần quản lý giao nhận, hoàn trả và chăm sóc.',
      },
    ],
    best: 1,
    why: 'So các kênh sau chi phí phục vụ. Khi phối hợp nhiều kênh, trừ phần đơn chỉ dịch chuyển từ kênh hiện có.',
    intuition:
      'Doanh thu gộp cao trên sàn trung gian dễ che khuất thực tế rằng hoa hồng, trợ giá và phí hiển thị đã ăn mòn phần lớn biên lãi. Phải bóc tách thác nước chi phí phục vụ từng kênh và trừ phần đơn dịch chuyển từ kênh sẵn có trước khi phân bổ ngân sách.',
    mechanisms: [
      {
        heading: 'Vai trò trung gian và hiệu quả giảm điểm tiếp xúc',
        body: 'Trung gian giải quyết chênh lệch quy mô lô hàng, chủng loại và thời điểm giữa sản xuất và tiêu dùng.',
        points: [
          '**Tiết kiệm kết nối**: Gom qua một nhà phân phối giảm giao dịch từ $M \\times N$ xuống $M + N$ (ví dụ $4 \\times 1.000 = 4.000$ còn $1.004$).',
          '**Chức năng hậu cần và tài chính**: Bán buôn chia nhỏ lô và cấp tín dụng; bán lẻ tạo thuận tiện; sàn số giảm chi phí tìm kiếm.',
          '**Bỏ trung gian không xóa chi phí chức năng**: Bán trực tiếp thu lại hoa hồng nhưng tự gánh lưu kho, giao lẻ và hoàn trả.',
        ],
      },
      {
        heading: 'Cường độ phủ, Sell-in với Sell-through và đẩy hàng vào kênh',
        body: 'Độ phủ kênh phải khớp tính chất sản phẩm và được kiểm chứng bằng sức mua cuối.',
        points: [
          '**Ba cấp độ phủ**: Phân phối rộng cho hàng tiện dụng; chọn lọc cho điện máy cần tư vấn; độc quyền cho thiết bị chuyên biệt bảo vệ đầu tư đại lý.',
          '**Sell-in so với Sell-through**: Sell-in là lượng giao vào kho đại lý; Sell-through là lượng thực bán tới người tiêu dùng cuối.',
          '**Cảnh báo Channel Stuffing**: Ép đại lý nhập cuối quý làm tồn kho cuối kênh $I_{\\text{cuối}}$ phình to, gây phá giá và sụt đơn quý sau.',
        ],
      },
      {
        heading: 'Xung đột đa kênh và thác nước biên đơn vị',
        body: 'Phối hợp song song D2C, đại lý và sàn TMĐT dễ gây xung đột giá và dịch chuyển đơn hàng.',
        points: [
          '**Xung đột dọc, ngang và showrooming**: Khách xem tư vấn tại cửa hàng rồi mua rẻ trên sàn làm đại lý ngừng trưng bày.',
          '**Quy tắc phối hợp kênh**: Tách mã hàng (SKU) riêng theo kênh, minh bạch giá sàn quảng cáo và đồng bộ tồn kho giao–nhận.',
          '**Thác nước biên đơn vị**: Trừ tuần tự chiết khấu, voucher, phí sàn, giá vốn, hoàn trả và quảng cáo nội sàn để so đóng góp ròng.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Giảm điểm tiếp xúc và Cân bằng tồn kho kênh',
        math: '\\Delta K = (M \\times N) - (M + N), \\quad I_{\\text{cuối}} = I_{\\text{đầu}} + Q_{\\text{sell-in}} - Q_{\\text{sell-through}}',
        vars: '$M, N$: số nhà sản xuất và điểm mua; $I_{\\text{đầu}}, I_{\\text{cuối}}$: tồn kho tại đại lý; $Q_{\\text{sell-in}}, Q_{\\text{sell-through}}$: lượng giao kênh và bán thực.',
        rule: 'Khi $Q_{\\text{sell-in}} > Q_{\\text{sell-through}}$ kéo dài, $I_{\\text{cuối}}$ tăng vọt là dấu hiệu nghẽn đầu ra hoặc ép hàng cuối kỳ.',
      },
      {
        name: 'Thác nước biên đóng góp đơn vị theo kênh',
        math: 'cm_k = P_{\\text{niêm yết}} - d_k - c_{\\text{COGS}} - f_{\\text{kênh},\,k} - c_{\\text{phục vụ},\,k}',
        vars: '$d_k$: giảm giá/voucher kênh $k$; $c_{\\text{COGS}}$: giá vốn; $f_{\\text{kênh}, k}$: chiết khấu đại lý/phí sàn; $c_{\\text{phục vụ}, k}$: giao nhận, hoàn hàng và quảng cáo nội sàn.',
        rule: 'So sánh kênh theo $cm_k$ và trừ thêm biên mất đi từ đơn dịch chuyển khỏi kênh biên cao.',
      },
    ],
    workedExample: {
      company: 'Thương hiệu gia dụng SmartClean',
      industry: 'Điện tử gia dụng',
      setup:
        'SmartClean bán máy hút bụi giá niêm yết $2.000$ nghìn đồng ($c_{\\text{COGS}} = 900$ nghìn) qua D2C ($600$ máy), Chuỗi bán lẻ ($1.100$ máy) và Sàn TMĐT ($1.500$ máy). Cần bóc tách biên đơn vị thực nhận từng kênh.',
      steps: [
        {
          label: 'Bước 1 — Thác nước Website trực tiếp (D2C)',
          detail:
            'Trừ mã giảm $100$ còn $1.900$ nghìn. Trừ COGS $900$, giao hoàn $80$ và quảng cáo $260$ còn $cm_{\\text{D2C}} = 660$ nghìn/đơn ($34,7\\%$), đóng góp $396,0$ triệu đồng.',
        },
        {
          label: 'Bước 2 — Thác nước Chuỗi bán lẻ đối tác',
          detail:
            'Chiết khấu thương mại $30\\%$ ($600$) còn $1.400$ nghìn. Trừ COGS $900$ và chi phí trưng bày–kho $60$ còn $cm_{\\text{Retail}} = 440$ nghìn/đơn ($31,4\\%$), đóng góp $484,0$ triệu.',
        },
        {
          label: 'Bước 3 — Thác nước Sàn TMĐT và rủi ro dịch chuyển',
          detail:
            'Trừ voucher $200$ còn $1.800$ nghìn. Trừ COGS $900$, phí sàn $12\\%$ ($216$), đóng gói–hoàn $94$ và đấu thầu hiển thị $210$ còn $cm_{\\text{Mkt}} = 380$ nghìn/đơn ($21,1\\%$). Tổng đóng góp $570,0$ triệu, nhưng mỗi $200$ đơn D2C chuyển sang sàn làm mất $56,0$ triệu.',
        },
      ],
      table: {
        caption: 'Thác nước biên đơn vị đa kênh của SmartClean (nghìn đồng/máy)',
        headers: ['Khoản mục thác nước', 'Website D2C', 'Chuỗi bán lẻ', 'Sàn TMĐT'],
        rows: [
          ['Giá niêm yết', '2.000', '2.000', '2.000'],
          ['Chiết khấu / Voucher', '−100', '−600', '−200'],
          ['Doanh thu thuần/đơn', '1.900', '1.400', '1.800'],
          ['Giá vốn (COGS)', '−900', '−900', '−900'],
          ['Phí sàn / Thanh toán ($12\\%$)', '0', '0', '−216'],
          ['Giao hoàn & trưng bày', '−80', '−60', '−94'],
          ['Quảng cáo biến đổi', '−260', '0', '−210'],
          ['Biên ròng ($cm_k$)', '660 (34,7%)', '440 (31,4%)', '380 (21,1%)'],
          ['Sản lượng · Tổng đóng góp', '600 · 396 triệu', '1.100 · 484 triệu', '1.500 · 570 triệu'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Sàn TMĐT đóng góp tổng $570$ triệu nhờ sản lượng cao nhưng biên ròng đơn vị chỉ còn $380$ nghìn ($58\\%$ so với D2C), đòi hỏi kiểm soát giá sàn để tránh hút khách từ D2C.',
    },
    links: [
      { ch: 28, note: 'Phân biệt SKU và gói sản phẩm theo từng kênh giúp hạn chế xung đột giá và dịch chuyển biên.' },
      { ch: 37, note: 'Phối hợp chuỗi cung ứng, điều độ tồn kho đa điểm và chia sẻ dữ liệu sell-through với nhà cung cấp.' },
      { ch: 44, note: 'Tồn kho ứ đọng tại kênh và công nợ đại lý làm kéo dài chu kỳ chuyển đổi tiền mặt.' },
    ],
    libraryLinks: [
      { href: '/accounting/#ch6', label: 'Kế toán · Bài 6: Mua bán hàng hóa' },
      { href: '/accounting/#ch1', label: 'Kế toán · Bài 1: Vai trò kế toán và đạo đức' },
    ],
    traps: [
      {
        title: 'Đánh đồng doanh số giao đại lý (sell-in) với sức tiêu thụ thực (sell-through)',
        detail:
          'Bơm hàng cuối quý vào kho nhà phân phối làm doanh thu quý hiện tại tăng đẹp nhưng tạo tồn kho ứ đọng, kéo theo trả hàng và đứt gãy đơn hàng quý sau.',
      },
      {
        title: 'Bán trực tiếp phá giá đại lý truyền thống trên cùng một mã hàng',
        detail:
          'Khách hàng tận dụng tư vấn miễn phí tại cửa hàng đối tác rồi đặt mua online giá rẻ khiến hệ thống đại lý ngừng nhập và quay sang đẩy hàng đối thủ.',
      },
      {
        title: 'Chỉ tính hoa hồng niêm yết của sàn mà quên phí hiển thị và hoàn trả',
        detail:
          'Phí sàn $10\\text{–}12\\%$ trên bảng giá thường đội lên $25\\text{–}35\\%$ khi cộng đủ voucher đồng tài trợ, chi phí đấu thầu từ khóa và tổn thất đơn hoàn.',
      },
    ],
    miniCase: {
      company: 'Công ty Nước giải khát dinh dưỡng FreshCo',
      industry: 'Hàng tiêu dùng nhanh (FMCG)',
      scenario:
        'Đầu quý, nhà phân phối khu vực của FreshCo có tồn kho $4.000$ thùng. Trong quý, FreshCo đẩy hàng vào kho nhà phân phối (sell-in) $18.000$ thùng qua gói thưởng sản lượng cuối kỳ, trong khi lượng thực bán ra cửa hàng bán lẻ (sell-through) chỉ đạt $13.000$ thùng. Song song trên sàn TMĐT, mỗi thùng niêm yết $250$ nghìn đồng (COGS $120$ nghìn), phí sàn + vận chuyển + voucher tài trợ hết $85$ nghìn đồng, và chi phí quảng cáo nội sàn hết $25$ nghìn đồng/thùng.',
      question: 'Tồn kho cuối quý tại nhà phân phối và đóng góp ròng mỗi thùng trên sàn TMĐT lần lượt là bao nhiêu?',
      options: [
        'Tồn kho $9.000$ thùng (dấu hiệu nghẽn kênh) và đóng góp sàn còn $20$ nghìn đồng/thùng ($8\\%$).',
        'Tồn kho $5.000$ thùng và đóng góp sàn còn $45$ nghìn đồng/thùng.',
        'Tồn kho $9.000$ thùng và đóng góp sàn còn $45$ nghìn đồng/thùng vì quảng cáo là chi phí cố định.',
        'Tồn kho $1.000$ thùng và đóng góp sàn là $130$ nghìn đồng/thùng.',
      ],
      correct: 0,
      feedback: [
        'Chính xác. Tồn kho kênh tăng vọt từ $4.000$ lên $9.000$ thùng (gấp $2,25$ lần) cảnh báo tồn ứ sell-in; đồng thời biên sàn chỉ còn $20$ nghìn đồng/thùng sau mọi chi phí biến đổi.',
        'Sai: $5.000$ thùng mới là phần tồn kho tăng thêm chứ chưa cộng tồn đầu $4.000$ thùng, và đã bỏ sót chi phí quảng cáo biến đổi $25$ nghìn đồng/thùng.',
        'Sai vì quảng cáo nội sàn gắn trực tiếp theo từng đơn hàng là chi phí biến đổi phục vụ kênh, phải trừ khi tính biên đơn vị.',
        'Sai dấu tồn kho và mới chỉ lấy giá niêm yết trừ giá vốn ($250 - 120 = 130$) mà chưa trừ phí sàn, giao nhận và quảng cáo.',
      ],
      solutionSteps: [
        'Tính tồn kho cuối kênh: $I_{\\text{cuối}} = 4.000 + 18.000 - 13.000 = 9.000$ thùng (tồn tăng thêm $5.000$ thùng so với đầu quý).',
        'Tính đóng góp ròng đơn vị trên sàn TMĐT: $250 - 120 - 85 - 25 = 20$ nghìn đồng/thùng ($8\\%$ giá niêm yết).',
        'Kết luận quản trị: cần giảm áp lực đẩy sell-in cuối kỳ và kiểm tra lại chi phí hiển thị nội sàn trước khi mở rộng thêm ngân sách sàn.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Theo chuẩn mực doanh thu (**IFRS 15**), nếu hợp đồng đẩy hàng vào kênh kèm quyền trả lại không giới hạn khi không bán được, phần doanh số vượt sell-through không đủ điều kiện ghi nhận là doanh thu chắc chắn.',
    },
  },

  // Bài 31 — Truyền thông và tăng trưởng số
  {
    title: 'Truyền thông và tăng trưởng số',
    en: 'Integrated marketing & digital attribution',
    question:
      'Chiến dịch tiêu 20 triệu. Nhóm mục tiêu tạo 300 đơn, nhóm đối chứng cùng quy mô tạo 180. Mỗi đơn đóng góp 150 nghìn trước quảng cáo. Nên dùng phép đo nào để quyết định chi tiếp?',
    metrics: ['Đơn quy cho chiến dịch', 'Lãi ước tính triệu'],
    options: [
      {
        label: 'Quy toàn bộ đơn đã thấy quảng cáo',
        values: [300, 25],
        reason: '300 × 0,15 − 20 = 25. Cách này tính cả khách vốn đã mua.',
      },
      {
        label: 'Trừ đơn kỳ vọng từ đối chứng ngẫu nhiên',
        values: [120, -2],
        reason: '120 × 0,15 − 20 = −2. Cần xét thêm độ bất định và mua lại trước quyết định dài hạn.',
      },
    ],
    best: 1,
    why: 'Thử nghiệm đối chứng tốt ước lượng phần tăng thêm. Đơn gắn với lần nhấp cuối có thể phản ánh nhu cầu đã có từ kênh khác.',
    intuition:
      'Các mô hình quy kết tự động dễ gán nhầm công cho quảng cáo đối với những khách vốn đã có ý định mua. Khi kéo thanh trượt đơn đối chứng tăng lên, đường lãi tăng thêm nhanh chóng tách rời lãi biểu kiến, chứng minh chỉ nhóm giữ lại ngẫu nhiên mới đo được tác động nhân quả thật.',
    mechanisms: [
      {
        heading: 'Truyền thông tích hợp (IMC) và mô hình kênh PESO',
        body: 'IMC giữ thông điệp và bằng chứng thống nhất trên bốn nhóm kênh thay vì chạy quảng cáo đơn lẻ.',
        points: [
          '**Bốn trụ PESO**: **Paid** mua độ phủ nhanh; **Earned** tạo uy tín qua báo chí, truyền miệng; **Shared** khuếch tán cộng đồng; **Owned** (web, email, app) làm chủ dữ liệu gốc.',
          '**Phối hợp công cụ**: Quảng cáo tạo nhận biết, PR xây niềm tin, khuyến mãi kích thử ngắn hạn nhưng dễ xói mòn biên giá.',
          '**Đồng thuận và quyền riêng tư**: Xây dựng dữ liệu bên thứ nhất có sự đồng ý giúp ổn định đo lường dài hạn.',
        ],
      },
      {
        heading: 'Phễu chuyển đổi số và chuẩn hóa mẫu số',
        body: 'Đọc chỉ số số học dễ sai lệch nếu trộn đơn mua lại của khách quen vào chi phí thu hút khách mới.',
        points: [
          '**Chuỗi phễu số** ($CTR \\to CVR \\to CPA$): Tỷ lệ nhấp đo sức hút; tỷ lệ chuyển đổi đo trang đích; $CPA$ chia tiền quảng cáo cho tổng đơn.',
          '**Tách CPA khỏi CAC thực sự**: $CAC$ phải lấy tổng chi tiếp thị, sáng tạo và bán hàng chia riêng cho **số khách hàng mới**.',
          '**Gắn biên đóng góp vào đo lường**: $CPA$ thấp trên đơn giá trị nhỏ hoặc hoàn trả cao vẫn gây lỗ ròng.',
        ],
      },
      {
        heading: 'Quy kết so với nhân quả tăng thêm (iROAS)',
        body: 'Thuật toán quảng cáo tự động nhắm vào người sắp mua sẵn khiến báo cáo quy kết bị thổi phồng.',
        points: [
          '**Thiên lệch Last-Click Attribution**: Gán toàn bộ đơn cho lần nhấp cuối khiến quảng cáo bám đuổi và từ khóa thương hiệu trông lời giả tạo.',
          '**Thí nghiệm giữ lại ngẫu nhiên (Holdout / Geo-lift)**: Chặn hiển thị ở nhóm đối chứng tương đương để tách lượng đơn tăng thêm thực sự ($\\Delta Q$).',
          '**ROAS tăng thêm (iROAS)**: Chỉ tính doanh thu tăng thêm trên chi quảng cáo; kỳ đầu có lãi khi $\\text{iROAS} \\ge 1 / GM\\%$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Chuỗi phễu số và Chi phí thu hút khách hàng mới (CAC)',
        math: '\\text{CTR} = \\frac{N_{\\text{nhấp}}}{N_{\\text{hiển thị}}}, \\quad \\text{CVR} = \\frac{N_{\\text{đơn}}}{N_{\\text{nhấp}}}, \\quad \\text{CAC} = \\frac{C_{\\text{MKT}} + C_{\\text{bán hàng}}}{N_{\\text{khách mới}}}',
        vars: '$N_{\\text{nhấp}}, N_{\\text{hiển thị}}, N_{\\text{đơn}}$: lượt nhấp, hiển thị và đơn; $C_{\\text{MKT}} + C_{\\text{bán hàng}}$: tổng chi truyền thông và bán hàng; $N_{\\text{khách mới}}$: khách mua lần đầu.',
        rule: 'Không lấy $CPA$ chia trên tổng đơn làm $CAC$ nếu tệp khách cũ quay lại chiếm tỷ trọng đáng kể.',
      },
      {
        name: 'ROAS tăng thêm (iROAS) và Lợi nhuận tăng thêm',
        math: '\\text{iROAS} = \\frac{\\Delta R}{C_{\\text{QC}}} = \\frac{R_{\\text{tiếp cận}} - R_{\\text{đối chứng}^*}}{C_{\\text{QC}}}, \\quad \\Delta L = \\Delta Q \\cdot cm - C_{\\text{QC}}',
        vars: '$R_{\\text{tiếp cận}}, R_{\\text{đối chứng}^*}$: doanh thu nhóm quảng cáo và đối chứng cùng quy mô; $\\Delta Q$: đơn tăng thêm; $cm$: đóng góp đơn vị trước quảng cáo; $\\Delta L$: lãi tăng thêm.',
        rule: 'Hòa vốn nhân quả ngay kỳ đầu khi $\\Delta L \\ge 0$, tức $\\text{iROAS} \\ge \\frac{1}{GM\\%}$.',
      },
    ],
    workedExample: {
      company: 'Chuỗi thời trang công sở UrbanWear',
      industry: 'Bán lẻ đa kênh',
      setup:
        'UrbanWear chi $C_{\\text{QC}} = 60$ triệu đồng cho mỗi chiến dịch trong tháng trên hai nhóm ngẫu nhiên $50.000$ người dùng (kèm nhóm đối chứng cùng quy mô). Đơn trung bình $800$ nghìn đồng, biên trước quảng cáo $GM\\% = 45\\%$ ($cm = 360$ nghìn), suy ra $\\text{ROAS}$ hòa vốn kỳ đầu là $1/0,45 = 2,22$.',
      steps: [
        {
          label: 'Bước 1 — Đọc báo cáo quy kết Last-Click',
          detail:
            'Brand Retargeting ghi nhận $600$ đơn ($480$ triệu $\\Rightarrow \\text{ROAS} = 8,00$). Prospecting Video ghi nhận $320$ đơn ($256$ triệu $\\Rightarrow \\text{ROAS} = 4,27$).',
        },
        {
          label: 'Bước 2 — Trừ đơn nền ở nhóm đối chứng ngẫu nhiên',
          detail:
            'Đối chứng Brand Retargeting tự mua $500$ đơn $\\Rightarrow \\Delta Q = 100$ đơn ($\\Delta R = 80$ triệu). Đối chứng Prospecting chỉ có $70$ đơn $\\Rightarrow \\Delta Q = 250$ đơn ($\\Delta R = 200$ triệu).',
        },
        {
          label: 'Bước 3 — Tính iROAS và lãi tăng thêm',
          detail:
            'Brand Retargeting đạt $\\text{iROAS} = 80/60 = 1,33 < 2,22$, lỗ $\\Delta L = 100 \\times 0,36 - 60 = -24,0$ triệu. Prospecting đạt $\\text{iROAS} = 200/60 = 3,33 > 2,22$, lãi $\\Delta L = 250 \\times 0,36 - 60 = +30,0$ triệu.',
        },
      ],
      table: {
        caption: 'Đối chiếu Last-Click và Thí nghiệm giữ lại UrbanWear (chi 60 triệu/chiến dịch)',
        headers: ['Chỉ tiêu', 'Brand Retargeting', 'Prospecting Video'],
        rows: [
          ['Đơn quy kết Last-Click', '600 đơn', '320 đơn'],
          ['ROAS quy kết Last-Click', '8,00', '4,27'],
          ['Đơn nền nhóm đối chứng', '500 đơn', '70 đơn'],
          ['Đơn tăng thêm ($\\Delta Q$)', '100 đơn', '250 đơn'],
          ['iROAS nhân quả (hòa vốn $= 2,22$)', '1,33', '3,33'],
          ['Lãi tăng thêm ($\\Delta L$)', '−24,0 triệu', '+30,0 triệu'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Phân bổ ngân sách theo Last-Click ROAS ($8,00$ so với $4,27$) sẽ dồn tiền vào chiến dịch lỗ ròng $24$ triệu và cắt bỏ chiến dịch thật sự tạo $+30$ triệu cùng khách mới.',
    },
    links: [
      { ch: 25, note: 'Thí nghiệm giữ lại ngẫu nhiên chính là ứng dụng trực tiếp của thiết kế thử nghiệm A/B tránh nhiễu chọn mẫu.' },
      { ch: 32, note: 'Nếu chiến dịch hòa vốn âm nhẹ ở đơn đầu, phải đối chiếu với CLV mua lại của nhóm khách mới mang về.' },
      { ch: 40, note: 'Hạ tầng dữ liệu bên thứ nhất và theo dõi đồng thuận giúp giữ chính xác tập đối chứng đa kênh.' },
    ],
    libraryLinks: [{ href: '/accounting/#ch19', label: 'Kế toán · Bài 19: Sản lượng, lợi nhuận và hòa vốn' }],
    traps: [
      {
        title: 'Tin rằng ROAS lớn hơn 1 đồng nghĩa chiến dịch có lãi',
        detail:
          'ROAS mới chia doanh thu cho tiền quảng cáo, hoàn toàn chưa trừ giá vốn, giao vận và khuyến mãi; với biên gộp $40\\%$, chiến dịch cần ROAS tối thiểu $2,50$ mới hòa vốn kỳ đầu.',
      },
      {
        title: 'Dùng Last-Click Attribution để chấm điểm kênh bám đuổi so với kênh mở rộng',
        detail:
          'Quảng cáo bám đuổi và từ khóa thương hiệu hưởng công từ những người đã biết đến doanh nghiệp từ trước, tạo ra hiệu ứng ảo trên bảng báo cáo quy kết.',
      },
      {
        title: 'Lấy CPA chia tổng đơn làm CAC cho bộ phận khách hàng mới',
        detail:
          'Khi $50\\%$ đơn hàng từ chiến dịch là khách cũ quay lại, nhầm $CPA$ thành $CAC$ làm đội tăng trưởng đánh giá thấp chi phí thu hút khách mới tới một nửa.',
      },
    ],
    miniCase: {
      company: 'Nền tảng đặt lịch y tế MedBook',
      industry: 'Dịch vụ số & Chăm sóc sức khỏe',
      scenario:
        'MedBook chi $40$ triệu đồng chạy quảng cáo đẩy lượt đặt khám trong tháng. Mỗi lượt đặt mang lại doanh thu $500$ nghìn đồng với tỷ lệ số dư đảm phí trước quảng cáo $GM\\% = 40\\%$ ($cm = 200$ nghìn đồng/lượt). Báo cáo Last-click ghi nhận $400$ lượt đặt từ quảng cáo ($\\text{ROAS} = 5,00$). Tuy nhiên, thử nghiệm nhóm giữ lại ngẫu nhiên cùng quy mô chỉ ra nhóm không thấy quảng cáo vẫn tự đặt $240$ lượt.',
      question: 'Chỉ số iROAS và lợi nhuận đóng góp tăng thêm thực sự ($\\Delta L$) của chiến dịch này là bao nhiêu?',
      options: [
        '$\\text{iROAS} = 5,00$ và $\\Delta L = +40$ triệu đồng, đủ tiêu chuẩn tăng gấp đôi ngân sách.',
        '$\\text{iROAS} = 2,00$ và $\\Delta L = -8$ triệu đồng (lỗ ròng kỳ đầu vì thấp hơn mức hòa vốn $2,50$).',
        '$\\text{iROAS} = 3,00$ và $\\Delta L = +8$ triệu đồng sau khi trừ chi phí nền tảng.',
        '$\\text{iROAS} = 2,00$ và $\\Delta L = +40$ triệu đồng vì doanh thu tăng thêm gấp đôi chi phí.',
      ],
      correct: 1,
      feedback: [
        'Sai. $5,00$ và $+40$ triệu là số liệu ảo từ Last-click khi tính gộp cả $240$ lượt đặt tự nhiên vốn đã xảy ra dù không quảng cáo.',
        'Chính xác. Chiến dịch chỉ tạo thêm $160$ lượt ($80$ triệu doanh thu tăng thêm), cho $\\text{iROAS} = 2,00$ thấp hơn ngưỡng hòa vốn $1 / 0,40 = 2,50$, dẫn tới lỗ ròng $8$ triệu đồng trong kỳ đầu.',
        'Sai ở phép trừ đơn đối chứng: $400 - 240 = 160$ lượt tăng thêm ($80$ triệu doanh thu), không phải $240$ lượt.',
        'Sai vì đã lấy doanh thu tăng thêm $80$ triệu trừ $40$ triệu mà quên nhân với biên đóng góp $40\\%$.',
      ],
      solutionSteps: [
        'Tính số lượt đặt khám tăng thêm thực sự: $\\Delta Q = 400 - 240 = 160$ lượt, tương ứng $\\Delta R = 160 \\times 0,5 = 80$ triệu đồng.',
        'Tính iROAS: $\\text{iROAS} = 80 / 40 = 2,00$, nhỏ hơn $\\text{ROAS}$ hòa vốn kỳ đầu $1 / 0,40 = 2,50$.',
        'Tính lợi nhuận tăng thêm: $\\Delta L = 160 \\times 0,20 - 40 = 32 - 40 = -8$ triệu đồng (chỉ nên giữ lại nếu giá trị mua lại các kỳ sau bù đủ phần âm kỳ đầu).',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi doanh nghiệp mở rộng chi tiêu quảng cáo, hiệu suất biên giảm dần (**diminishing returns**) làm **iROAS biên** trên từng $10$ triệu chi thêm thấp hơn nhiều so với iROAS trung bình toàn chiến dịch.',
    },
  },

  // Bài 32 — Bán hàng, CRM và giá trị vòng đời
  {
    title: 'Bán hàng, CRM và giá trị vòng đời',
    en: 'Sales management, retention & CLV',
    question:
      'Mỗi khách đóng góp 60 nghìn mỗi tháng còn hoạt động. Dùng mô hình rời bỏ cố định, không chiết khấu. Chọn nhóm có giá trị vòng đời sau chi thu hút cao hơn.',
    metrics: ['Rời bỏ tháng %', 'Giá trị ròng nghìn'],
    options: [
      {
        label: 'Khách săn ưu đãi, CAC 120 nghìn',
        values: [20, 180],
        reason: 'Thời gian kỳ vọng 5 tháng. 60 × 5 − 120 = 180 nghìn.',
      },
      {
        label: 'Khách theo hợp đồng, CAC 300 nghìn',
        values: [8, 450],
        reason: 'Thời gian kỳ vọng 12,5 tháng. 60 × 12,5 − 300 = 450 nghìn, nhưng cần ứng nhiều tiền hơn.',
      },
    ],
    best: 1,
    why: 'CAC cao có thể hợp lý nếu khách ở lại đủ lâu. So thêm thời gian hoàn vốn, rủi ro rời bỏ và khả năng tài trợ.',
    intuition:
      'Chi phí thu hút ban đầu cao vẫn rất hiệu quả nếu tỷ lệ giữ chân đủ tốt để nhân dài dòng đóng góp tương lai. Khi kéo thanh trượt rời bỏ giảm xuống trên đồ thị, vòng đời kỳ vọng tăng phi tuyến kéo giá trị ròng vượt xa CAC, miễn là vốn lưu động gánh được thời gian hoàn vốn.',
    mechanisms: [
      {
        heading: 'Quản trị phễu bán hàng và tốc độ bán hàng (Sales Velocity)',
        body: 'Quy trình bán hàng chuẩn gắn xác suất thắng thực nghiệm cho từng chặng CRM thay vì cảm tính nhân viên.',
        points: [
          '**Kỷ luật phễu CRM**: Tách rõ tìm kiếm, sàng lọc nhu cầu và người quyết định, đề xuất, xử lý phản đối, ký và chăm sóc; mọi cơ hội đều có người chịu trách nhiệm và bước tiếp theo.',
          '**Bốn đòn bẩy Sales Velocity**: Doanh thu ký mới/tháng tỷ lệ thuận với số cơ hội chuẩn ($N_{\\text{cơ hội}}$), quy mô hợp đồng ($\\bar{D}$), tỷ lệ thắng ($W$) và tỷ lệ nghịch chu kỳ bán ($T_{\\text{chu kỳ}}$).',
          '**Loại bỏ cơ hội ảo**: Lọc kỹ đầu phễu vừa nâng tỷ lệ thắng $W$ vừa rút ngắn chu kỳ $T_{\\text{chu kỳ}}$.',
        ],
      },
      {
        heading: 'Phân tích nhóm khách (Cohort) và giữ doanh thu ròng (NDR)',
        body: 'Số liệu rời bỏ gộp dễ bị che khuất khi doanh nghiệp tuyển nhiều khách mới.',
        points: [
          '**Cohort Retention**: Theo dõi khách gia nhập cùng tháng qua từng mốc để phát hiện sớm suy giảm giữ chân.',
          '**Giữ doanh thu ròng (NDR)**: Đo doanh thu còn lại từ cohort gốc sau khi cộng mở rộng gói (**Expansion**) và trừ hạ gói/rời bỏ (**Contraction + Churn**).',
          '**Ý nghĩa NDR > 100%**: Khi mua thêm từ khách cũ vượt phần rời bỏ, doanh thu tăng trưởng tự nhiên dù ngừng mở rộng tệp mới.',
        ],
      },
      {
        heading: 'Định giá vòng đời chiết khấu (Discounted CLV) và hoàn vốn CAC',
        body: 'Ngân sách thu hút phải cân bằng giữa hiện giá dòng đóng góp dài hạn và tốc độ thu hồi tiền mặt.',
        points: [
          '**Discounted CLV**: Chiết khấu dòng đóng góp cuối mỗi kỳ $m \\cdot r^t$ ở suất $d$ cho $\\text{CLV} = m \\cdot r / (1 + d - r) - \\text{CAC}$.',
          '**Hoàn vốn CAC (Payback Months)**: Đo số tháng đóng góp biên cần thiết để thu hồi khoản tiền mặt chi cho CAC.',
          '**Chuẩn LTV/CAC và thanh khoản**: Đạt $\\text{LTV}/\\text{CAC} \\ge 3,0\\times$ nhưng vẫn phải giữ thời gian hoàn vốn khớp năng lực vốn lưu động.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tốc độ bán hàng theo tháng (Sales Velocity)',
        math: 'V_{\\text{tháng}} = \\frac{N_{\\text{cơ hội}} \\times \\bar{D} \\times W}{T_{\\text{chu kỳ}}}',
        vars: '$N_{\\text{cơ hội}}$: số cơ hội đạt chuẩn; $\\bar{D}$: giá trị đơn trung bình; $W$: tỷ lệ thắng; $T_{\\text{chu kỳ}}$: chu kỳ bán trung bình (tháng).',
        rule: 'Giữ nhất quán đơn vị thời gian của $T_{\\text{chu kỳ}}$ và không tính cơ hội chưa xác nhận ngân sách.',
      },
      {
        name: 'Giữ doanh thu ròng (NDR) và Thời gian hoàn vốn CAC',
        math: '\\text{NDR} = \\frac{MRR_{\\text{đầu}} + \\text{Expansion} - \\text{Contraction} - \\text{Churn}}{MRR_{\\text{đầu}}}, \\quad T_{\\text{hoàn vốn}} = \\frac{\\text{CAC}}{m_{\\text{tháng}}}',
        vars: '$MRR_{\\text{đầu}}$: doanh thu định kỳ đầu kỳ; $\\text{Expansion}$: mở rộng gói; $\\text{Contraction}$: hạ gói; $\\text{Churn}$: rời bỏ; $m_{\\text{tháng}}$: biên đóng góp tháng.',
        rule: '$\\text{NDR} > 100\\%$ thể hiện tăng trưởng nội tại; $T_{\\text{hoàn vốn}}$ quá dài tạo áp lực dòng tiền.',
      },
      {
        name: 'Giá trị vòng đời khách hàng có chiết khấu (Discounted CLV)',
        math: '\\text{CLV} = \\frac{m \\cdot r}{1 + d - r} - \\text{CAC}',
        vars: '$m$: biên đóng góp mỗi kỳ (cuối kỳ); $r = 1 - c$: tỷ lệ giữ chân ($c$: rời bỏ); $d$: suất chiết khấu/kỳ; $\\text{CAC}$: chi phí thu hút.',
        rule: 'Áp dụng khi dòng $m$ thu ở cuối mỗi kỳ từ $t=1$; nếu thu ngay tại $t=0$ và $d=0$, giá trị trước CAC là $\\frac{m}{c} = \\frac{m}{1 - r}$.',
      },
    ],
    workedExample: {
      company: 'Nền tảng nhân sự CloudHR',
      industry: 'Phần mềm B2B SaaS',
      setup:
        'CloudHR đánh giá hai phân khúc ở suất chiết khấu $d = 10\\%$/năm: SME ($m = 12$ triệu/năm tức $1,0$ triệu/tháng, $r = 0,75$, $\\text{CAC} = 18$ triệu, NDR $88\\%$) và Mid-Market ($m = 36$ triệu/năm tức $3,0$ triệu/tháng, $r = 0,90$, $\\text{CAC} = 45$ triệu, NDR $112\\%$). Đội Mid-Market có $40$ cơ hội, hợp đồng $50$ triệu, thắng $25\\%$, chu kỳ $2,5$ tháng.',
      steps: [
        {
          label: 'Bước 1 — Discounted CLV phân khúc SME',
          detail:
            'Hệ số nhân $0,75 / (1 + 0,10 - 0,75) = 2,1429$. $\\text{LTV} = 12 \\times 2,1429 = 25,71$ triệu $\\Rightarrow \\text{CLV} = 25,71 - 18 = +7,71$ triệu ($1,43\\times$ CAC; hoàn vốn $18,0$ tháng).',
        },
        {
          label: 'Bước 2 — Discounted CLV phân khúc Mid-Market',
          detail:
            'Hệ số nhân $0,90 / (1 + 0,10 - 0,90) = 4,50$. $\\text{LTV} = 36 \\times 4,50 = 162,00$ triệu $\\Rightarrow \\text{CLV} = 162,00 - 45 = +117,00$ triệu ($3,60\\times$ CAC; hoàn vốn $15,0$ tháng).',
        },
        {
          label: 'Bước 3 — Tốc độ bán hàng đội Mid-Market',
          detail:
            '$V_{\\text{tháng}} = (40 \\times 50 \\times 0,25)/2,5 = 200$ triệu đồng/tháng; rút chu kỳ xuống $2,0$ tháng nâng tốc độ lên $250$ triệu/tháng ($+25\\%$).',
        },
      ],
      table: {
        caption: 'So sánh kinh tế đơn vị theo phân khúc của CloudHR (d = 10%/năm)',
        headers: ['Chỉ tiêu', 'SME', 'Mid-Market'],
        rows: [
          ['Biên đóng góp năm / tháng', '12 triệu / 1,0 triệu', '36 triệu / 3,0 triệu'],
          ['Giữ chân năm ($r$)', '75%', '90%'],
          ['Hệ số $\\frac{r}{1 + d - r}$', '2,1429', '4,5000'],
          ['LTV chiết khấu', '25,71 triệu', '162,00 triệu'],
          ['Chi phí thu hút (CAC)', '18,00 triệu', '45,00 triệu'],
          ['CLV ròng chiết khấu', '+7,71 triệu', '+117,00 triệu'],
          ['LTV/CAC · Hoàn vốn CAC', '1,43× · 18 tháng', '3,60× · 15 tháng'],
          ['NDR năm', '88%', '112%'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Dù CAC Mid-Market cao gấp $2,5$ lần SME, giữ chân $90\\%$ cùng $\\text{NDR} = 112\\%$ tạo $\\text{CLV} = +117,00$ triệu đồng ($3,60\\times$ CAC) và hoàn vốn nhanh hơn ($15$ tháng).',
    },
    links: [
      { ch: 31, note: 'Ngưỡng CAC tối đa chấp nhận được ở kênh truyền thông phải neo theo CLV chiết khấu và kỳ hạn hoàn vốn.' },
      { ch: 44, note: 'Hoàn vốn CAC chậm tạo ra khoảng trống vốn lưu động cần tài trợ khi quy mô tuyển khách mới tăng tốc.' },
      { ch: 46, note: 'Đầu tư thu hút khách hàng có thể xem như một dự án dòng tiền dài hạn cần chiết khấu về hiện tại.' },
    ],
    libraryLinks: [
      { href: '/accounting/#ch27', label: 'Kế toán · Bài 27: Ngân sách vốn và giá trị thời gian' },
      { href: '/accounting/#ch9', label: 'Kế toán · Bài 9: Phải thu và tổn thất tín dụng' },
    ],
    traps: [
      {
        title: 'Tính CLV bằng doanh thu thay vì biên đóng góp sau chi phục vụ',
        detail:
          'Bỏ qua giá vốn dịch vụ, chi phí hạ tầng đám mây và đội hỗ trợ khách hàng khiến giá trị vòng đời bị thổi phồng gấp nhiều lần khả năng sinh tiền thật.',
      },
      {
        title: 'Chấp nhận thời gian hoàn vốn CAC quá dài mà quên sức chịu đựng dòng tiền',
        detail:
          'Một phân khúc có $\\text{LTV}/\\text{CAC} = 4\\times$ nhưng mất tới $36$ tháng mới hoàn vốn sẽ hút cạn tiền mặt ngay khi doanh nghiệp mở rộng tốc độ bán hàng.',
      },
      {
        title: 'Dùng tỷ lệ rời bỏ gộp tháng thay cho phân tích theo cohort',
        detail:
          'Đẩy mạnh chiêu mộ khách mới làm mẫu số tổng khách phình to, che giấu việc nhóm khách gia nhập các tháng trước đang rời bỏ ngày càng nhanh.',
      },
    ],
    miniCase: {
      company: 'Phần mềm quản lý bán hàng đa kênh RetailSync',
      industry: 'Phần mềm B2B SaaS',
      scenario:
        'RetailSync thu phí theo năm. Một khách gói Pro tạo biên đóng góp ròng ở cuối mỗi năm là $m = 12$ triệu đồng ($1,0$ triệu/tháng), tỷ lệ giữ chân hàng năm $r = 0,80$ ($c = 20\\%$), suất chiết khấu $d = 10\\%$/năm và chi phí thu hút $\\text{CAC} = 24$ triệu đồng. Đồng thời trong phễu CRM đang có $N = 60$ cơ hội đạt chuẩn, giá trị hợp đồng năm $D = 20$ triệu đồng, tỷ lệ thắng $W = 30\\%$ và chu kỳ bán $T = 3$ tháng.',
      question: 'Discounted CLV, thời gian hoàn vốn CAC và tốc độ bán hàng tháng của RetailSync lần lượt bằng bao nhiêu?',
      options: [
        'CLV $= +36,0$ triệu đồng; hoàn vốn $24$ tháng; tốc độ bán $120$ triệu đồng/tháng.',
        'CLV $= +8,0$ triệu đồng; hoàn vốn $24$ tháng; tốc độ bán $120$ triệu đồng/tháng.',
        'CLV $= +8,0$ triệu đồng; hoàn vốn $12$ tháng; tốc độ bán $360$ triệu đồng/tháng.',
        'CLV $= +16,0$ triệu đồng; hoàn vốn $24$ tháng; tốc độ bán $120$ triệu đồng/tháng.',
      ],
      correct: 1,
      feedback: [
        'Sai vì đã bỏ quên suất chiết khấu $10\\%$ và dùng công thức $m/c = 60$ triệu cho dòng tiền đầu kỳ không chiết khấu thay vì $\\text{LTV} = 12 \\times 0,80 / 0,30 = 32$ triệu.',
        'Chính xác. LTV chiết khấu đạt $32,0$ triệu trừ CAC $24$ triệu còn $\\text{CLV} = +8,0$ triệu; hoàn vốn $24 / 1,0 = 24$ tháng và tốc độ bán $(60 \\times 20 \\times 0,30) / 3 = 120$ triệu đồng/tháng.',
        'Sai cả thời gian hoàn vốn ($24$ tháng chứ không phải $12$ tháng) và tốc độ bán (chưa chia cho chu kỳ $3$ tháng).',
        'Sai ở tử số hệ số CLV: dùng $1 + d$ thay vì $r$ làm LTV bị phóng đại thành $40$ triệu đồng.',
      ],
      solutionSteps: [
        'Tính LTV chiết khấu: $\\text{LTV} = 12 \\times \\frac{0,80}{1 + 0,10 - 0,80} = 12 \\times \\frac{0,80}{0,30} = 32,0$ triệu đồng $\\Rightarrow \\text{CLV} = 32,0 - 24,0 = +8,0$ triệu đồng ($\\text{LTV}/\\text{CAC} = 1,33\\times$).',
        'Tính thời gian hoàn vốn CAC: $T_{\\text{hoàn vốn}} = 24 / 1,0 = 24$ tháng — khá dài và dễ tạo áp lực vốn lưu động.',
        'Tính tốc độ bán hàng tháng: $V_{\\text{tháng}} = (60 \\times 20 \\times 0,30) / 3 = 360 / 3 = 120$ triệu đồng doanh thu ký mới/tháng.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi $\\text{LTV}/\\text{CAC}$ mới đạt $1,33\\times$ và hoàn vốn mất $24$ tháng, doanh nghiệp cần nâng giữ chân từ $80\\%$ lên $88\\%$ hoặc bán thêm mô-đun để đẩy $\\text{NDR} > 105\\%$ trước khi mở rộng đội bán hàng.',
    },
  },
]
