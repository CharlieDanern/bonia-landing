// Copy for bonia.vn/retail, from the handoff prototype's DATA
// ("Bonia Retail.dc.html", which includes the founder's own edits). The old
// §01 "Ví dụ" examples were dropped from the design and are not carried over.
//
// FAQ "Tôi có cần cài thêm app gì không?" (founder 2026-10-01): "tải 1 app duy
// nhất là Bonia" (the design's "Không…" contradicted the Tải app section).

export const SPAM = [
  "Telesales bảo hiểm, bất động sản",
  "Số lạ gọi nhiều lần trong ngày",
  "Lừa đảo giả danh ngân hàng, công an",
  "Đòi nợ thay, đe doạ",
];

export const IMPORTANT = [
  "Shipper giao hàng đến nơi",
  "Nhà tuyển dụng, đối tác công việc",
  "Bệnh viện, trường học của con",
  "Người thân dùng số điện thoại lạ",
];

export const FEATURES = [
  {
    title: "Trả lời tự nhiên bằng tiếng Việt",
    body: "Bonia hiểu giọng vùng miền và các tình huống thường gặp ở Việt Nam, từ shipper, đối tác, đến số lạ.",
  },
  {
    title: "Tóm tắt gửi ngay về điện thoại",
    body: "Sau mỗi cuộc gọi, bạn nhận một thông báo ngắn gọn: ai gọi, vì việc gì, có cần gọi lại không.",
  },
  {
    title: "Nghe trực tiếp khi cần",
    body: "Khi Bonia đang xử lý một cuộc gọi quan trọng, bạn có thể theo dõi trực tiếp và nhận máy chỉ với một chạm. Bạn luôn là người quyết định.",
  },
];

export const STEPS = [
  {
    title: "Chuyển hướng cuộc gọi nhỡ",
    body: "Bật chuyển hướng cuộc gọi sang số Bonia khi bạn không bắt máy hoặc từ chối cuộc gọi.",
  },
  {
    title: "Bonia trả lời thay bạn",
    body: "Khi bạn không nghe máy, Bonia nhận cuộc gọi, hỏi tên người gọi và mục đích, ghi lại nội dung.",
  },
  {
    title: "Bạn nhận tóm tắt qua thông báo",
    body: "Mở điện thoại, bạn thấy ngay ai gọi, vì việc gì, và có thể quyết định bước tiếp theo.",
  },
];

export const FREE_POINTS = [
  "Gói Miễn phí có 20 phút nghe máy mỗi tháng, đủ để bạn thử Bonia với những cuộc gọi thật.",
  "Không quảng cáo trong app.\nKhông bán dữ liệu của bạn cho bất kỳ bên nào.",
  "Cần nhiều hơn? Bonia Pro 99.000đ/tháng có 60 phút nghe máy, 12 giọng nói tự nhiên và cách trả lời theo ý bạn. Dùng thử 7 ngày miễn phí.",
];

export const CONCERNS = [
  {
    q: "Có bất lịch sự khi để AI nghe máy thay không?",
    a: "Bonia chỉ nghe máy khi bạn nhỡ cuộc gọi hoặc đang bận. Bonia mở lời như một người thân hay thư ký đang cầm máy giùm, “Dạ alo, mình gọi có việc gì ạ?”, đúng phép xã giao tiếng Việt. Với người thân, bạn bè trong danh bạ, bạn có thể cài để Bonia trả lời theo ý bạn.",
  },
  {
    q: "Bonia nói có tự nhiên như người không?",
    a: "Bonia được huấn luyện riêng cho tiếng Việt: hiểu giọng Bắc, Nam, biết dùng “dạ”, “ạ”, xưng hô đúng vai. Không phải giọng tổng đài đọc kịch bản. Bạn có thể nghe thử trong app trước khi dùng.",
  },
  {
    q: "Nếu là cuộc gọi khẩn cấp thì sao?",
    a: "Bonia nhận diện từ khoá khẩn cấp (“tai nạn”, “bệnh viện”, “cấp cứu”…), ghi nhận thông tin, kết thúc cuộc gọi gọn gàng và lập tức báo cho bạn. Số trong danh bạ ưu tiên (bố mẹ, vợ chồng, con) cũng được xử lý như vậy.",
  },
];

export const PRIVACY = [
  {
    title: "Cuộc gọi tự động xoá sau 30 ngày",
    body: "Sau 30 ngày, bản ghi âm và nội dung cuộc gọi tự động xoá khỏi máy chủ. Bạn cũng có thể xoá bất kỳ lúc nào.",
  },
  {
    title: "Không bán dữ liệu, không quảng cáo",
    body: "Bonia không dùng dữ liệu của bạn để kinh doanh hay bán cho bên thứ ba.",
  },
];

export const FAQ = [
  {
    q: "Bonia có thay tôi nghe máy hoàn toàn không?",
    a: "Bonia nhận khi bạn không bắt máy hoặc đang bận. Bất cứ lúc nào bạn muốn, bạn có thể nhận máy trực tiếp để tự nói chuyện với người gọi.",
  },
  {
    q: "Tôi có cần cài thêm app gì không?",
    a: "Chỉ cần tải 1 app duy nhất là Bonia. Sau đó Bonia hoạt động qua tính năng chuyển hướng cuộc gọi sẵn có trên điện thoại của bạn.",
  },
  {
    q: "Bonia hoạt động trên điện thoại nào?",
    a: "iPhone và Android dùng SIM Việt Nam có dịch vụ chuyển hướng cuộc gọi: Viettel, MobiFone, VinaPhone, Vietnamobile.",
  },
  {
    q: "Có mất phí cuộc gọi không?",
    a: "Người gọi không mất thêm phí. Bạn chỉ trả phí chuyển hướng theo gói cước thông thường. Đây là phí do nhà mạng thu. Bonia có gói Miễn phí; gói trả phí là tùy chọn.",
  },
  {
    q: "Bonia có nghe lén tôi không?",
    a: "Không. Bonia chỉ kích hoạt khi có cuộc gọi đến mà bạn không bắt máy. Ngoài lúc đó, Bonia không truy cập micro.",
  },
  {
    q: "Tôi có thể nghe lại nguyên văn cuộc gọi không?",
    a: "Bạn có thể xem lại nội dung cuộc gọi dạng chữ.",
  },
  {
    q: "Bonia có chặn được lừa đảo giả danh không?",
    a: "Bonia nhận diện được nhiều mẫu lừa đảo phổ biến và cảnh báo bạn. Nhưng bạn vẫn nên cẩn trọng và xác minh thông tin.",
  },
  {
    q: "Tôi có thể tạm tắt Bonia không?",
    a: "Có. Bạn tắt chuyển hướng cuộc gọi là Bonia ngừng hoạt động. Bật lại bất cứ khi nào.",
  },
  {
    q: "Có hỗ trợ tiếng Anh không?",
    a: "Có. Khi người gọi nói tiếng Anh, Bonia trả lời bằng tiếng Anh.",
  },
  {
    q: "Làm sao bắt đầu sử dụng?",
    a: "Bạn tải Bonia trên App Store hoặc Google Play, mở app và làm theo hướng dẫn. Cài đặt mất khoảng 5–10 phút.",
  },
];

export const STATS = [
  { v: "5–10 phút", l: "Thời gian cài" },
  { v: "0đ", l: "Gói Miễn phí, 20 phút mỗi tháng" },
  { v: "4 nhà mạng", l: "Viettel, MobiFone, VinaPhone, Vietnamobile" },
];
