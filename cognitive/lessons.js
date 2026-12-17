export const lessons = [
  {
    id: 'stroop',
    name: 'Chú ý chọn lọc',
    english: 'Selective attention',
    lab: 'Hiệu ứng Stroop',
    intro:
      'Bạn đang trò chuyện giữa một quán cà phê ồn ào. Dù tiếng nhạc và những giọng nói khác vẫn lọt vào tai, bạn có thể tập trung vào lời người đối diện.',
    definition:
      'Chú ý chọn lọc là khả năng ưu tiên thông tin liên quan đến mục tiêu hiện tại và hạn chế ảnh hưởng của thông tin gây nhiễu.',
    try: 'Thử gọi tên màu mực. Khi nghĩa của từ khác với màu bạn thấy, bạn có chậm lại không?',
    deeper: [
      [
        'Bộ lọc nằm ở đâu?',
        'Trong thí nghiệm nghe hai tai, người nghe lặp lại thông điệp ở một tai và thường nhớ rất ít nội dung ở tai kia. Broadbent đề xuất một bộ lọc sớm dựa trên đặc tính vật lý như vị trí nguồn âm. Nhưng đôi khi tên riêng ở kênh bị bỏ qua vẫn thu hút ta. Mô hình suy giảm của Treisman cho rằng tín hiệu ngoài tiêu điểm bị giảm cường độ và từ quen thuộc có thể vượt ngưỡng nhận diện thấp hơn.',
      ],
      [
        'Điều gì cạnh tranh trong phép thử Stroop?',
        'Với người đọc thành thạo, chữ “XANH” kích hoạt đáp án xanh dù mục tiêu chỉ là chọn màu mực đỏ. Hai đáp án cạnh tranh. Ta phải duy trì quy tắc về màu và giải quyết xung đột trước khi bấm. Trong lượt trùng khớp, cả hai đường xử lý cùng ủng hộ một nút. Đây là ví dụ về kiểm soát chú ý trước một kỹ năng đã tự động hóa.',
      ],
      [
        'Đọc chênh lệch thời gian',
        'Lấy trung vị thời gian đúng ở lượt xung đột trừ trung vị ở lượt trùng khớp. Số dương cho thấy bạn chậm hơn khi có xung đột. Trung vị ít bị chi phối bởi một lượt ngập ngừng lâu. Hãy kiểm tra cả số lỗi, vì tăng tốc có thể đánh đổi độ chính xác.',
      ],
      [
        'Thêm một điều kiện đối chứng',
        'Giả sử bạn mất 540 ms với từ trùng màu và 670 ms với từ khác màu. Nếu một chuỗi ký tự trung tính mất 580 ms thì 130 ms chênh lệch gồm 90 ms chậm đi và 40 ms nhanh lên so với mốc đó. Bài thử hai điều kiện ở đây chưa tách được hai thành phần. Bấm nút cũng khác với gọi tên màu thành tiếng trong nghiên cứu gốc.',
      ],
    ],
    source: ['Stroop (1935) · Studies of interference in serial verbal reactions', '10.1037/h0054651'],
  },
  {
    id: 'search',
    name: 'Tìm kiếm thị giác',
    english: 'Visual search',
    lab: 'Tìm chữ T màu đỏ',
    intro:
      'Một chiếc ô đỏ nổi bật giữa những chiếc ô xanh. Nếu đám đông có cả áo đỏ lẫn ô xanh, tìm đúng chiếc ô đỏ sẽ khó hơn.',
    definition:
      'Tìm kiếm theo đặc trưng dựa vào một thuộc tính nổi bật. Tìm kiếm kết hợp đòi hỏi xác định những thuộc tính nào cùng thuộc về một vật.',
    try: 'Tìm chữ T đỏ trong cả hai chế độ. Thêm phần tử gây nhiễu rồi so sánh mức tăng thời gian.',
    deeper: [
      [
        'Từ bản đồ đặc trưng đến vật thể',
        'Trong lý thuyết tích hợp đặc trưng, màu và hướng được mã hóa trên những bản đồ riêng. Chú ý không gian giúp gắn đặc trưng ở cùng vị trí thành một vật thể. Khi chỉ một chữ đỏ, bản đồ màu đã gợi ý đích. Khi còn có L đỏ và T xanh, chỉ biết vị trí màu đỏ là chưa đủ.',
      ],
      [
        'Đo chi phí của một phần tử',
        'Độ dốc tìm kiếm ≈ (thời gian ở 32 phần tử − thời gian ở 8 phần tử) / 24. Ví dụ 1.200 ms và 600 ms cho độ dốc 25 ms mỗi phần tử. Độ dốc lớn gợi ý chi phí tăng theo số vật cần kiểm tra. Độ dốc gần 0 thường xuất hiện khi đích nổi bật.',
      ],
      [
        'Giới hạn của suy luận',
        'Độ dốc dương không chứng minh mắt lần lượt quét từng vật. Màu có thể hướng ưu tiên đến một tập nhỏ, như chỉ kiểm tra chữ đỏ. Khoảng cách đến đích, tốc độ trỏ và vị trí ngẫu nhiên cũng ảnh hưởng. Bài này luôn có đích, nên không đo chi phí quyết định dừng khi đích vắng mặt.',
      ],
    ],
    source: [
      'Treisman & Gelade (1980) · A feature-integration theory of attention',
      '10.1016/0010-0285(80)90005-5',
    ],
  },
  {
    id: 'signal',
    name: 'Phát hiện tín hiệu',
    english: 'Signal detection',
    lab: 'Tín hiệu trong nhiễu',
    intro:
      'Bạn đợi một cuộc gọi quan trọng và tưởng điện thoại rung trong túi. Có phải giác quan của bạn nhạy hơn, hay bạn dễ quyết định rằng có cuộc gọi hơn?',
    definition:
      'Lý thuyết phát hiện tín hiệu tách độ nhạy cảm giác (d′) khỏi tiêu chuẩn dùng để quyết định “có” hay “không”.',
    try: 'Giữ d′ cố định và hạ ngưỡng. Bạn phát hiện thêm bao nhiêu tín hiệu? Đổi lại, bao nhiêu báo động giả xuất hiện?',
    deeper: [
      [
        'Đọc hai phân bố',
        'Mỗi lần quan sát cho một giá trị bằng chứng trên trục ngang. Đường thứ nhất mô tả các lượt chỉ có nhiễu, đường thứ hai mô tả lượt có cả tín hiệu và nhiễu. Độ cao là mật độ. Diện tích của từng đường bên phải ngưỡng là xác suất trả lời “có” trong điều kiện tương ứng.',
      ],
      [
        'Bốn kết cục, hai mẫu số',
        'Khi tín hiệu có thật, ta phát hiện đúng hoặc bỏ sót. Khi chỉ có nhiễu, ta báo động giả hoặc từ chối đúng. Tỷ lệ phát hiện đúng tính trên các lượt có tín hiệu, tỷ lệ báo động giả tính trên các lượt không có tín hiệu. Không thể lấy tổng số lần nói “có” làm độ nhạy.',
      ],
      [
        'Mô hình chuẩn phương sai bằng nhau',
        'Giả sử nhiễu có trung bình 0, tín hiệu cộng nhiễu có trung bình d′, cả hai có độ lệch chuẩn 1. Với ngưỡng k, H = 1 − Φ(k − d′) và F = 1 − Φ(k), trong đó Φ là hàm phân phối tích lũy chuẩn. Suy ra d′ = Φ⁻¹(H) − Φ⁻¹(F). Độ lệch tiêu chuẩn quyết định so với trung điểm là c = k − d′/2.',
      ],
      [
        'Khi nào nên đổi ngưỡng?',
        'Nếu hai loại lượt xuất hiện ngang nhau và hai loại lỗi có chi phí bằng nhau, ngưỡng ở trung điểm tối thiểu hóa số lỗi kỳ vọng khi d′ > 0. Nếu bỏ sót cháy gây hậu quả nặng, hạ ngưỡng có thể hợp lý. Nếu tín hiệu rất hiếm, ngay cả tỷ lệ báo động giả nhỏ cũng có thể tạo ra phần lớn cảnh báo.',
      ],
    ],
    source: [
      'Stanislaw & Todorov (1999) · Calculation of signal detection theory measures',
      '10.3758/BF03207704',
    ],
  },
  {
    id: 'change',
    name: 'Mù thay đổi',
    english: 'Change blindness',
    lab: 'Điều gì đã thay đổi?',
    intro:
      'Trong hai cảnh quay liên tiếp, một chiếc cốc trên bàn đổi vị trí. Bạn vẫn theo dõi được câu chuyện nhưng không hề nhận ra sự thay đổi ấy.',
    definition:
      'Mù thay đổi là hiện tượng người quan sát bỏ lỡ một khác biệt giữa hai cảnh, ngay cả khi khác biệt khá rõ nếu nhìn đúng chỗ.',
    try: 'Quan sát hai khung hình luân phiên. Nếu khó tìm, hãy bỏ khoảng trống giữa chúng và để ý điều gì dẫn mắt bạn.',
    deeper: [
      [
        'Vì sao chèn một màn trống?',
        'Khi hai hình nối trực tiếp, biến đổi cục bộ tạo tín hiệu chuyển tiếp thu hút chú ý. Một màn trống làm cả cảnh biến mất rồi trở lại. Nhiều vùng cùng tạo tín hiệu chuyển tiếp, khiến vị trí thật sự thay đổi khó nổi bật. Đây là nguyên lý của phương pháp flicker.',
      ],
      [
        'Chú ý, trí nhớ và ý thức',
        'Báo cáo đúng đòi hỏi chọn vị trí, lưu đủ thông tin từ khung A, đối chiếu với khung B và đưa ra đáp án. Thất bại ở bất kỳ bước nào đều có thể gây bỏ sót. Vì thế việc không báo cáo được thay đổi chưa đủ để kết luận rằng người xem hoàn toàn không có trải nghiệm thị giác về vật đó.',
      ],
      [
        'Đừng nhầm với mù do thiếu chú ý',
        'Mù do thiếu chú ý thường được khảo sát bằng một vật bất ngờ khi người xem bận nhiệm vụ khác. Ở đây bạn chủ động tìm một khác biệt qua thời gian. Muốn so sánh hai chế độ, hãy dùng nhiều cảnh mới và đảo thứ tự chế độ. Biết trước vị trí làm lần sau dễ hơn.',
      ],
    ],
    source: ['Rensink, O’Regan & Clark (1997) · To see or not to see', '10.1111/j.1467-9280.1997.tb00427.x'],
  },
  {
    id: 'review',
    name: 'Ôn tập',
    english: 'Retrieval practice',
    lab: 'Kiểm tra nhanh',
    intro:
      'Hãy thử giải thích lựa chọn của mình trước khi xem đáp án. Mỗi tình huống kiểm tra một suy luận bạn có thể rút ra từ các thí nghiệm.',
    definition:
      'Chú ý ưu tiên một phần thông tin. Việc ta có thể báo cáo thông tin ấy còn phụ thuộc vào trí nhớ, tiêu chuẩn quyết định và yêu cầu của nhiệm vụ.',
    try: 'Sau một ngày, thử nhớ lại điều kiện đối chứng của từng thí nghiệm mà không nhìn ghi chú.',
  },
]

export const questions = [
  [
    'Trung vị lượt đúng là 680 ms khi khác màu và 510 ms khi trùng màu. Bạn kết luận gì?',
    [
      'Nhiễu thuần túy là 170 ms',
      'Chênh lệch là 170 ms, chưa tách được nhiễu và thuận lợi',
      'Chênh lệch là −170 ms',
    ],
    1,
    'Cần thêm mốc trung tính để biết mức chậm đi và mức nhanh lên riêng rẽ.',
  ],
  [
    'Tìm T đỏ giữa T xanh và L đỏ cần thông tin gì?',
    ['Chỉ màu đỏ', 'Chỉ hình chữ T', 'Màu và hình tại cùng vị trí'],
    2,
    'Mỗi đặc trưng riêng cũng xuất hiện ở vật gây nhiễu.',
  ],
  [
    'Ở độ nhạy cố định, hạ ngưỡng quyết định có tác dụng gì?',
    ['Tăng cả phát hiện đúng và báo động giả', 'Chỉ tăng phát hiện đúng', 'Làm hai phân bố xa nhau hơn'],
    0,
    'Diện tích bên phải ngưỡng tăng trong cả hai phân bố.',
  ],
  [
    'Vì sao màn trống có thể khiến thay đổi khó thấy hơn?',
    ['Mọi ký ức đều bị xóa', 'Nhiều vùng cùng tạo tín hiệu chuyển tiếp', 'Mắt ngừng nhận màu'],
    1,
    'Biến đổi cục bộ mất lợi thế thu hút chú ý giữa các biến đổi toàn cảnh.',
  ],
  [
    'Một người không báo cáo được vật đã đổi. Điều gì có thể khẳng định?',
    [
      'Họ chưa từng thấy vật',
      'Họ bị suy giảm thị lực',
      'Câu trả lời chưa xác định được bước xử lý nào thất bại',
    ],
    2,
    'Chọn lọc, lưu giữ, so sánh và báo cáo đều có thể góp phần vào sai sót.',
  ],
]
