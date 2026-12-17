// Each stop defines a reproducible scenario. Goals are checked against the actual model output.
export const experiments = [
  [
    'Đồng tiền đi qua thời gian',
    [
      [
        'Hôm nay',
        [10, 112, 100],
        '112 tỷ năm sau chỉ đáng 101,82 tỷ hôm nay. Phần vượt vốn ban đầu là giá trị tạo thêm.',
      ],
      ['Hòa vốn', [12, 112, 100], 'Khi chi phí vốn bằng tỷ suất dự án, giá trị hiện tại vừa chạm vốn bỏ ra.'],
      [
        'Vốn đắt hơn',
        [15, 112, 100],
        'Dòng thu giữ nguyên nhưng phần bù cho thời gian tăng, khiến dự án mất giá trị.',
      ],
    ],
    'Giữ vốn 100 tỷ, k = 15%. Tăng dòng thu để NPV đạt đúng 2 tỷ.',
    ([k, , i], [v]) => k === 15 && i === 100 && near(v, 2, 0.01),
    'Dòng thu cần bằng 102 × 1,15.',
  ],
  [
    'Mua dưới mệnh giá',
    [
      ['90 ngày', [90, 6], 'Phần màu vàng là khoản chênh giữa số tiền bỏ ra và 100 nhận về.'],
      [
        '180 ngày',
        [180, 6],
        'Thời gian gấp đôi làm chênh lệch tiền tăng gấp đôi. Lợi suất năm lại đổi rất ít.',
      ],
      [
        'Một năm 360 ngày',
        [360, 6],
        'Bạn bỏ 94 để nhận 100. Tỷ suất trên giá mua lớn hơn tỷ lệ chiết khấu trên mệnh giá.',
      ],
    ],
    'Chọn kỳ hạn 180 ngày và mua đúng giá 95.',
    ([n], [, p]) => n === 180 && near(p, 95),
    'Kỳ hạn nửa năm chỉ tạo một nửa mức chiết khấu năm.',
  ],
  [
    'Khoảng đệm trước khi bị gọi ký quỹ',
    [
      ['Vay một nửa', [50, 30], 'Giá có thể giảm từ 100 xuống 71,43 trước khi chạm mức duy trì.'],
      ['Vay nhiều', [68, 30], 'Nợ lớn hơn đẩy ngưỡng sát giá mua. Một nhịp giảm nhỏ có thể xóa khoảng đệm.'],
      [
        'Siết ký quỹ',
        [68, 40],
        'Vốn ban đầu chỉ còn 32% trong khi yêu cầu là 40%. Tài khoản đã thiếu ngay lúc mở.',
      ],
    ],
    'Giữ ký quỹ duy trì 40% và đưa ngưỡng về giá 80.',
    ([, m], [p]) => m === 40 && near(p, 80),
    'Khoản vay bằng giá ngưỡng nhân phần không cần ký quỹ.',
  ],
  [
    'Phí ăn vào lãi kép',
    [
      ['5 năm', [5, 1.5, 8], 'Hai quỹ xuất phát với 100 triệu. Khoản hụt ban đầu nhỏ so với vốn.'],
      ['15 năm', [15, 1.5, 8], 'Mỗi năm, cả khoản phí cũ lẫn lợi nhuận lẽ ra sinh ra từ nó đều vắng mặt.'],
      ['30 năm', [30, 1.5, 8], 'Khoảng cách giữa hai đường đã vượt ba lần vốn đầu. Thử giảm phí xuống 0,5%.'],
    ],
    'Sau 30 năm với lãi gộp 8%, giữ lại ít nhất 900 triệu.',
    ([n, , r], [v]) => n === 30 && r === 8 && v >= 900,
    'Hạ phí về dưới 0,5% mỗi năm.',
  ],
  [
    'Lãi và lỗ không đối xứng',
    [
      ['Tăng 50%', [50, 0], 'Từ 100 lên 150. Năm sau mỗi điểm phần trăm được tính trên số vốn lớn hơn.'],
      [
        'Giảm 50%',
        [50, -50],
        'Khoản tăng 50 bị lấn át bởi khoản mất 75. Trung bình cộng bằng 0 nhưng tài sản chỉ còn 75.',
      ],
      ['Gỡ vốn', [-50, 100], 'Sau khi giảm một nửa, phần còn lại phải tăng gấp đôi mới về vạch xuất phát.'],
    ],
    'Năm đầu lỗ 20%. Chọn lợi suất năm sau để về đúng 100.',
    ([a], [v]) => a === -20 && near(v, 0),
    'Bạn cần kiếm lại 20 trên số vốn 80.',
  ],
  [
    'Chia vốn theo sức chịu rủi ro',
    [
      ['Cân bằng', [20, 8, 4], 'Lợi ích và chi phí biên cân bằng khi chia đôi tài sản.'],
      ['Sóng lớn', [40, 8, 4], 'Biến động gấp đôi khiến tỷ trọng lý thuyết chỉ còn một phần tư mức cũ.'],
      ['Giới hạn vay', [10, 8, 4], 'Mô hình muốn dùng đòn bẩy. Danh mục không được vay dừng tại 100%.'],
    ],
    'Với phần bù 8% và A = 2, tìm biến động cho tỷ trọng lý thuyết 100%.',
    ([, p, a], [w]) => p === 8 && a === 2 && near(w, 100),
    'Thử độ lệch chuẩn 20%.',
  ],
  [
    'Hai tài sản, một danh mục',
    [
      ['Cùng chiều', [50, 1], 'A dao động gấp đôi B. Hai chuyển động cùng chiều nên không bù được cho nhau.'],
      [
        'Không tương quan',
        [50, 0],
        'Hai chuỗi mẫu không tương quan. Đường danh mục bớt dao động dù tỷ trọng không đổi.',
      ],
      ['Triệt tiêu', [33.3, -1], 'Hai chuỗi ngược pha. Gần một phần ba A đủ triệt tiêu hai phần ba B.'],
    ],
    'Đặt tương quan bằng 0. Tìm tỷ trọng A để biến động xuống dưới 8,95%.',
    ([, r], [s]) => r === 0 && s < 8.95,
    'Khi không tương quan, tỷ trọng tỷ lệ nghịch với phương sai.',
  ],
  [
    'Rủi ro nào còn lại?',
    [
      ['Một mã', [1, 1], 'Rủi ro riêng chiếm phần lớn phương sai của một cổ phiếu.'],
      ['25 mã', [25, 1], 'Gộp 25 phần dư độc lập làm độ lệch chuẩn riêng giảm từ 30% còn 6%.'],
      ['100 mã', [100, 1], 'Rủi ro riêng co dần. Biến động thị trường vẫn là sàn 15% khi beta bằng 1.'],
    ],
    'Giữ 100 mã. Đưa tổng biến động xuống dưới 9%.',
    ([n], [s]) => n === 100 && s < 9,
    'Tăng số mã không làm giảm beta. Hãy hạ beta.',
  ],
  [
    'Đường thị trường chứng khoán',
    [
      ['Phòng thủ', [0.5, 6, 3], 'Kỳ vọng 12% nằm cao hơn đường yêu cầu vì độ nhạy thị trường thấp.'],
      ['Định giá vừa đủ', [1.5, 6, 3], 'Hai điểm trùng nhau. Không còn phần lợi suất dự báo vượt CAPM.'],
      ['Nhạy thị trường', [2, 6, 3], 'Cùng dự báo 12% nhưng beta cao đòi hỏi 15%. Alpha chuyển âm.'],
    ],
    'Giữ phần bù 6% và lãi an toàn 3%. Làm alpha bằng 3 điểm.',
    ([, p, f], [, a]) => p === 6 && f === 3 && near(a, 3),
    'Khi đó lợi suất yêu cầu phải là 9%.',
  ],
  [
    'Ghép hai nguồn rủi ro',
    [
      ['Hai phần bù', [0.8, 0.5], 'Lãi nền 3% cộng hai nguồn bù 4 và 1 điểm tạo mức yêu cầu 8%.'],
      ['Đổi dấu', [0.8, -1], 'Nhân tố thứ hai trở thành phần bù âm. Chênh lệch so với dự báo mở rộng.'],
      ['Sao chép', [1, 1], 'Hai nhân tố cộng lãi nền đã giải thích trọn mức dự báo 10%.'],
    ],
    'Đặt b₁ = 1,2 rồi triệt tiêu chênh với dự báo.',
    ([a], [, d]) => a === 1.2 && near(d, 0),
    'Sau khi cộng 3 và 6 còn thiếu 1 điểm từ nhân tố hai.',
  ],
  [
    'Ba phiên quanh ngày công bố',
    [
      [
        'Tin tốt?',
        [3, 2, 1.2],
        'Cổ phiếu tăng 2% nhưng đáng lẽ tăng 3,6% theo thị trường. Cột ngày tin nằm dưới 0.',
      ],
      ['Thị trường đi ngang', [0, 2, 1.2], 'Khi chỉ số đứng yên, toàn bộ 2% trở thành lợi suất bất thường.'],
      ['Thị trường giảm', [-2, 2, 1.2], 'Giá cổ phiếu vẫn tăng 2%. Phần vượt mô hình giờ lên đến 4,4 điểm.'],
    ],
    'Chọn beta 1 và thị trường 2%. Tìm lợi suất cổ phiếu cho CAR bằng 0.',
    ([m, , b], [, v]) => m === 2 && b === 1 && near(v, 0),
    'AR ngày công bố phải bù đúng 0,2 điểm âm của hai phiên còn lại.',
  ],
  [
    'Một trăm lệnh giao dịch',
    [
      [
        'Thắng 70 lệnh',
        [70, 5, 0.2],
        'Các lệnh thắng nhỏ hơn lệnh thua. Tỷ lệ thắng cao vẫn để lại kỳ vọng âm.',
      ],
      ['Giảm lỗ', [70, 3, 0.2], 'Số ô thắng không đổi. Giảm mỗi khoản lỗ hai điểm đảo dấu kỳ vọng.'],
      ['Tăng phí', [70, 3, 0.6], 'Phí trên mọi giao dịch nuốt hết lợi thế và đẩy kỳ vọng về âm.'],
    ],
    'Giữ lỗ 5% và phí 0,2%. Tìm tỷ lệ thắng nguyên nhỏ nhất cho kỳ vọng dương.',
    ([p, l, c]) => l === 5 && c === 0.2 && p === 75,
    'Làm tròn lên tỷ lệ thắng hòa vốn.',
  ],
  [
    'Tách tín hiệu khỏi nhiễu',
    [
      ['36 tháng', [36, 0.4, 2], 'Ước lượng dương, nhưng khoảng xấp xỉ hai sai số chuẩn còn chứa 0.'],
      [
        '144 tháng',
        [144, 0.4, 2],
        'Dữ liệu gấp bốn thu hẹp khoảng bất định còn một nửa nếu các tháng độc lập.',
      ],
      [
        'Nhiễu gấp đôi',
        [144, 0.4, 4],
        'Nhiễu lớn xóa lợi ích của việc tăng cỡ mẫu. Khoảng ước lượng lại cắt qua 0.',
      ],
    ],
    'Với trung bình 0,4% và độ lệch chuẩn 2%, tìm số tháng để t = 2.',
    ([, m, s], [t]) => m === 0.4 && s === 2 && near(t, 2),
    'Căn bậc hai của cỡ mẫu phải bằng 10.',
  ],
  [
    'Dòng tiền của trái phiếu',
    [
      ['Ngang giá', [5, 5, 3], 'Chiết khấu theo đúng lãi coupon đưa tổng hiện giá về 100.'],
      ['Lãi tăng', [9, 5, 3], 'Từng khoản thu hẹp khi quy về hiện tại, đặc biệt là khoản gốc nhận cuối kỳ.'],
      [
        'Kỳ hạn dài',
        [9, 5, 15],
        'Giữ nguyên lãi suất và kéo dài kỳ hạn. Giá thấp hơn vì vốn bị khóa lâu hơn ở coupon thấp.',
      ],
    ],
    'Đặt kỳ hạn 10 năm và coupon 6%. Tìm mức YTM để trái phiếu ngang giá.',
    ([, c, n], [v]) => c === 6 && n === 10 && near(v, 100),
    'Khi ngang giá, lợi suất trùng với lãi suất coupon.',
  ],
  [
    'Hai đường đến cùng số tiền',
    [
      ['Dốc lên', [4, 5], 'Tuyến dưới phải tăng tốc trong năm hai để theo kịp tuyến đầu tư thẳng.'],
      ['Đi ngang', [5, 5], 'Hai lãi giao ngay bằng nhau nên lãi kỳ hạn cũng bằng mức đó.'],
      [
        'Đảo ngược',
        [12, 5],
        'Năm đầu đã thu nhiều hơn đích hai năm. Lãi ngầm định cho năm sau trở thành âm.',
      ],
    ],
    'Giữ s₂ = 4%. Làm cho lãi kỳ hạn âm.',
    ([, b], [v]) => b === 4 && v < 0,
    'Tăng s₁ vượt tổng mức tăng hai năm 8,16%.',
  ],
  [
    'Đường cong và tiếp tuyến',
    [
      ['Lãi giảm', [-200, 6, 50], 'Độ lồi dương nâng giá ước tính cao hơn đường thẳng duration.'],
      [
        'Lãi tăng',
        [200, 6, 50],
        'Hiệu chỉnh vẫn dương. Mức giảm nhỏ hơn mức tăng khi lãi giảm cùng biên độ.',
      ],
      ['Độ lồi âm', [200, 6, -50], 'Khi độ lồi âm, đường hiệu chỉnh nằm dưới tiếp tuyến ở cả hai phía.'],
    ],
    'Chọn cú sốc +200 bp và điều chỉnh để hai ước lượng trùng nhau.',
    ([x], [a, b]) => x === 200 && near(a, b),
    'Đưa độ lồi về 0 để xóa hiệu chỉnh bậc hai.',
  ],
  [
    'Doanh thu chảy về đâu?',
    [
      ['Đơn hàng đủ', [100, 60, 32], 'Thu 100, trả 60 biến phí và 32 định phí. Phần giữ lại là 8.'],
      ['Mất 10% đơn', [90, 60, 32], 'Định phí không co lại theo doanh thu. Lợi nhuận giảm một nửa.'],
      ['Đầu vào đắt', [90, 65, 32], 'Chỉ thêm 5 điểm biến phí đã đủ đưa EBIT qua vạch 0.'],
    ],
    'Đặt định phí 35 và biến phí 65%. Tìm doanh thu hòa vốn.',
    ([, v, f], [e]) => v === 65 && f === 35 && near(e, 0),
    'Chỉ còn 35% doanh thu để bù định phí.',
  ],
  [
    'Giá trị đến từ tương lai nào?',
    [
      ['Ổn định', [4, 10, 3], 'Mỗi năm xa hơn góp ít hiện giá hơn. Phần sau năm 30 vẫn có giá trị.'],
      [
        'Tăng trưởng cao',
        [9, 10, 3],
        'Chỉ còn một điểm giữa k và g. Định giá phụ thuộc phần lớn vào tương lai rất xa.',
      ],
      [
        'Không hội tụ',
        [10, 10, 3],
        'Từng cổ tức quy đổi không còn giảm. Thêm vô hạn khoản dương sẽ không cho một giá hữu hạn.',
      ],
    ],
    'Giữ k ở 10% và D₁ ở 3 nghìn. Tìm g để giá đúng 60 nghìn.',
    ([, k, d], [v]) => k === 10 && d === 3 && v !== null && near(v, 60),
    'Chênh lệch k − g phải bằng 3 / 60.',
  ],
  [
    'Ba bánh răng DuPont',
    [
      ['Vốn tự có', [8, 1.5, 1], 'Không có đòn bẩy, ROE bằng ROA.'],
      [
        'Tăng vay',
        [8, 1.5, 2],
        'ROE tăng gấp đôi khi hệ số nhân vốn chủ tăng gấp đôi, giả sử biên ròng giữ nguyên.',
      ],
      ['Kinh doanh lỗ', [-4, 1.5, 2], 'Đòn bẩy cũng khuếch đại thua lỗ của cổ đông.'],
    ],
    'Với vòng quay 1,5 và hệ số nhân 2, tạo ROE 24%.',
    ([, t, a], [v]) => t === 1.5 && a === 2 && near(v, 24),
    'Chia 24 cho tích hai hệ số còn lại.',
  ],
  [
    'Quyền mua bắt đầu có lãi ở đâu?',
    [
      ['Dưới giá thực hiện', [85, 100, 6], 'Không thực hiện quyền. Toàn bộ phí mua mất đi.'],
      ['Có giá trị, vẫn lỗ', [104, 100, 6], 'Quyền trả 4 nhưng phí là 6. Khoản lỗ ròng còn 2.'],
      ['Vượt hòa vốn', [128, 100, 6], 'Sau mốc 106, giá tăng thêm một đơn vị thì lãi tăng một đơn vị.'],
    ],
    'Đặt K = 100, phí 6 và kéo giá đáo hạn về đúng điểm hòa vốn.',
    ([, k, c], [v]) => k === 100 && c === 6 && near(v, 0),
    'Cộng phí trả trước vào giá thực hiện.',
  ],
  [
    'Cây giá một bước',
    [
      [
        'Hai nhánh',
        [100, 120, 5],
        'Nhánh tăng trả 20, nhánh giảm không trả gì. Chiết khấu dòng tiền có trọng số về hôm nay.',
      ],
      [
        'Cả hai có lãi thực hiện',
        [70, 120, 5],
        'Cả hai nhánh đều thực hiện. Chênh tiền nhận bằng chênh giá cổ phiếu nên delta là 1.',
      ],
      [
        'Hết giá trị',
        [130, 120, 5],
        'Cả hai giá cuối đều thấp hơn K. Quyền không tạo dòng tiền trong mô hình hai trạng thái này.',
      ],
    ],
    'Giữ giá tăng 120 và tìm K sao cho delta bằng 0,75.',
    ([, u], [, d]) => u === 120 && near(d, 0.75),
    'Khoản trả nhánh trên cần hơn nhánh dưới 30.',
  ],
  [
    'Hợp đồng hội tụ về giá giao ngay',
    [
      [
        'Còn hai năm',
        [24, 5, 2],
        'Lãi tài trợ cao hơn cổ tức làm giá hợp đồng cao hơn mức giao ngay cố định 1.000.',
      ],
      ['Còn sáu tháng', [6, 5, 2], 'Thời gian tài trợ ngắn lại, chênh lệch thu hẹp.'],
      ['Đáo hạn', [0, 5, 2], 'Không còn chi phí nắm giữ tương lai. Hai mức giá trùng nhau.'],
    ],
    'Giữ kỳ hạn 12 tháng và làm giá hợp đồng thấp hơn giá giao ngay.',
    ([n], [v]) => n === 12 && v < 1000,
    'Cho cổ tức vượt lãi tài trợ.',
  ],
  [
    'Phần rủi ro được che chắn',
    [
      ['Không liên hệ', [0, 5], 'Hai chuỗi không tương quan. Vị thế tương lai không giúp giảm phương sai.'],
      ['Bù một phần', [0.8, 5], '20 hợp đồng là tỷ lệ một đổi một nhưng vẫn còn 36% phương sai ban đầu.'],
      [
        'Khớp hoàn hảo',
        [1, 5],
        'Khi tương quan hoàn hảo và tỷ lệ đúng, mô hình lý thuyết triệt tiêu biến động.',
      ],
    ],
    'Chọn tương quan để phương sai còn đúng 19%.',
    ([r], [, v]) => near(v, 19),
    'Phần được loại bỏ bằng bình phương tương quan.',
  ],
  [
    'Đặt hai quỹ lên cùng mức rủi ro',
    [
      ['Quỹ A', [25, 14], 'Quỹ A lãi cao nhưng khi hạ rủi ro về 15%, hiệu suất thấp hơn chuẩn.'],
      [
        'Quỹ B',
        [12, 11],
        'Quỹ B có lợi suất thô thấp hơn A. Tăng về cùng rủi ro chuẩn lại cho kết quả cao hơn.',
      ],
      ['Thị trường', [15, 10], 'Tại rủi ro và lợi suất thị trường, chênh M² bằng 0.'],
    ],
    'Giữ lợi suất quỹ 10% và đạt M² dương.',
    ([, r], [v]) => r === 10 && v > 0,
    'Phải dùng ít biến động hơn thị trường để kiếm cùng mức lãi.',
  ],
  [
    'Đường về đồng nội tệ',
    [
      [
        'Chưa đổi tỷ giá',
        [0, 10],
        'Khoản đầu tư tăng từ 100 lên 110. Tỷ giá giữ nguyên nên bạn hưởng đủ mức tăng.',
      ],
      ['Ngoại tệ giảm', [-12, 10], 'Cả gốc lẫn lãi đều đổi theo tỷ giá thấp. Khoản đầu tư chuyển sang lỗ.'],
      ['Bù trừ', [-20, 25], 'Lãi 25% vừa đủ bù ngoại tệ giảm 20% vì hai hệ số nhân nhau.'],
    ],
    'Cho tài sản tăng 25%. Điều chỉnh tỷ giá để hòa vốn.',
    ([, r], [v]) => r === 25 && near(v, 0),
    'Cần tìm nghịch đảo của 1,25.',
  ],
  [
    'Ngưỡng thu phí thành tích',
    [
      [
        'Dưới đỉnh',
        [10, 110, 20],
        'Sau phí quản lý còn 108. Quỹ chưa vượt đỉnh cũ nên không có phí thành tích.',
      ],
      ['Vượt đỉnh', [20, 110, 20], 'Chỉ 8 đơn vị vượt đỉnh chịu phí 20%. Nhà đầu tư giữ lại 116,4.'],
      [
        'Đỉnh cao hơn',
        [20, 120, 20],
        'Lãi gộp không đổi nhưng đỉnh cũ cao hơn. Quỹ vẫn đang phục hồi nên không thu phí thành tích.',
      ],
    ],
    'Giữ đỉnh 110 và phí 20%. Làm phí thành tích đúng 2.',
    ([, h, p], [, f]) => h === 110 && p === 20 && near(f, 2),
    'NAV trước phí thành tích phải cao hơn đỉnh 10.',
  ],
  [
    'Bao nhiêu cược thực sự độc lập?',
    [
      [
        'Một nhóm',
        [25, 0.05, 0.8],
        '25 quyết định độc lập tạo IR 0,2 với kỹ năng và mức chuyển hóa hiện tại.',
      ],
      [
        'Mở rộng',
        [100, 0.05, 0.8],
        'Bốn lần độ rộng chỉ cho hai lần IR. Mỗi ô đại diện một quyết định độc lập.',
      ],
      [
        'Giới hạn vị thế',
        [100, 0.05, 0.4],
        'Độ rộng vẫn thế nhưng hạn chế vị thế làm giảm một nửa hiệu quả chuyển tín hiệu.',
      ],
    ],
    'Giữ IC 0,05 và TC 0,8. Tìm độ rộng để IR bằng 0,6.',
    ([, i, t], [v]) => i === 0.05 && t === 0.8 && near(v, 0.6),
    'Căn bậc hai của số cơ hội phải bằng 15.',
  ],
  [
    'Chạy đua với lạm phát',
    [
      [
        'Kế hoạch gốc',
        [10, 600, 3],
        'Với lợi suất minh họa 6% mỗi năm, vốn cuối kỳ còn thiếu so với mục tiêu sức mua.',
      ],
      [
        'Sốc giảm vốn',
        [10, 450, 3],
        'Mất 25% vốn ban đầu làm khoảng thiếu hụt lớn hơn dù mục tiêu không đổi.',
      ],
      [
        'Thêm thời gian',
        [30, 450, 3],
        'Lùi hạn chi cho lãi kép thêm thời gian vượt tốc độ tăng của nghĩa vụ.',
      ],
    ],
    'Với vốn 600 triệu và lạm phát 3%, tìm kỳ hạn nguyên ngắn nhất để lợi suất 6% là đủ.',
    ([n, v, i]) => v === 600 && i === 3 && n === 18,
    'Tìm năm đầu tiên đường vốn vượt đường mục tiêu.',
  ],
]
function near(a, b, tolerance = 0.00001) {
  return Math.abs(a - b) < tolerance
}
