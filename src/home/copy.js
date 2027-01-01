// Copy for the homepage (bonia.vn/), which sells Bonia Pro and Bonia Pro+ (2026-12-10; two plans since 1.0.8; the founder edits the copy).
// Every fact here is checked against BONIA.md §2 and the store plans: no invented numbers, features,
// testimonials or statistics. It came from the design templates, so it also holds wording the page does not use.
//
// Wording rules that come from earlier founder rulings (do not break them):
//   - Messages: only the channels that are open (Zalo OA and WhatsApp; Messenger and Instagram once Meta has approved them).
//   - Bonia never confirms a booking or an order and never promises for the owner: it asks, notes and "báo lại".
//   - No "miễn phí trọn đời", no "cài đặt 1 phút". Setup is the founder's "Cài đặt 5–10 phút" (turning on call forwarding).
//   - The notification's real actions are "Gọi lại" and "Bỏ qua".

export const LINKS = {
  appStore: 'https://apps.apple.com/vn/app/bonia/id6761518423',
  playStore: 'https://play.google.com/store/apps/details?id=net.bonia.app',
  terms: '/terms.html',
  privacy: '/privacy.html',
  support: '/support.html',
  about: '/about.html',
}

export const BRAND = {
  name: 'Bonia',
  product: 'Bonia Pro',
  descriptor: 'Trợ lý nghe điện thoại Bonia',
  logo: '/bonia-mark.png', // 512×512, transparent: dots falling into a navy funnel, one mint dot out
}

export const NAV = [
  { label: 'Thử ngay', href: '#thu' },
  { label: 'Điện thoại', href: '#tinh-nang' },
  { label: 'Tin nhắn', href: '#tin-nhan' },
  { label: 'Cách hoạt động', href: '#cach-hoat-dong' },
  { label: 'Bảng giá', href: '#bang-gia' },
  { label: 'Câu hỏi', href: '#cau-hoi' },
]

export const HERO = {
  eyebrow: 'Trợ lý AI nghe điện thoại',
  status: 'Đang trực 24/7',
  // Three headline options; each template uses the one its layout was designed around.
  headlines: {
    threeBeat: ['Nghe máy.', 'Ghi việc.', 'Báo lại.'],
    busy: ['Bạn bận.', 'Bonia nghe máy.'],
    hands: ['Bận tay?', 'Để Bonia nghe thay.'],
    allDay: ['Có người nghe máy,', '24 giờ mỗi ngày.'],
    assistant: ['Trợ lý AI nghe điện thoại', 'cho công việc của bạn.'], // the founder's own ad headline
  },
  sub: 'Trợ lý AI nghe điện thoại cho công việc của bạn. Khi bạn bận hoặc không kịp nghe máy, Bonia nghe thay, hỏi khách cần gì và báo lại cho bạn ngay sau cuộc gọi.',
  subShort: 'Khi bạn bận hoặc không kịp nghe máy, Bonia nghe thay, hỏi khách cần gì và báo lại cho bạn.',
  points: ['Giữ nguyên số điện thoại đang dùng', 'Dùng thử 7 ngày miễn phí', 'iPhone và Android'],
  cta: 'Dùng thử 7 ngày miễn phí',
  ctaNote: 'Sau đó từ 99.000đ/tháng',
  // The two small text blocks the reference layout pins at the top left and the bottom right.
  noteLeft: 'Trợ lý AI nghe điện thoại cho công việc của bạn',
  noteRight: 'Mọi cuộc gọi đến đều có người nghe. Việc cần biết được báo lại cho bạn, ngay trên số điện thoại đang dùng.',
}

// One sample call, used wherever a template shows Bonia at work (live transcript, phone screen, captions).
export const CALL = {
  business: 'Spa Tâm An',
  time: '14:32',
  caller: { name: 'Chị Lan', number: '0903 ••• 218' },
  turns: [
    { who: 'bonia', text: 'Dạ, Spa Tâm An xin nghe ạ.' },
    { who: 'caller', text: 'Em ơi, chị muốn đặt lịch gội đầu chiều mai, tầm ba giờ.' },
    { who: 'bonia', text: 'Dạ, chị cho em xin tên với ạ?' },
    { who: 'caller', text: 'Chị Lan nha em.' },
    { who: 'bonia', text: 'Dạ em ghi lại rồi ạ: chị Lan, gội đầu ba giờ chiều mai. Em báo lại để bên em gọi xác nhận với chị nha.' },
  ],
  // What lands on the owner's phone after the call.
  summary: {
    app: 'Bonia',
    title: 'Chị Lan muốn đặt lịch',
    body: 'Gội đầu, 15:00 ngày mai. Cần gọi lại để xác nhận.',
    actions: ['Gọi lại', 'Bỏ qua'],
  },
}

// A day of calls, for anything that shows "around the clock" (dial, log, ticker). hour is 0–24 decimal.
export const DAY_LOG = [
  { time: '02:14', hour: 2.23, who: 'Homestay', note: 'Khách hỏi phòng đôi cuối tuần. Đã ghi số để gọi lại.', tag: 'Lời nhắn' },
  { time: '07:05', hour: 7.08, who: 'Sửa điện lạnh', note: 'Máy lạnh không mát, ở quận 7. Cần gọi lại báo giá.', tag: 'Cần gọi lại' },
  { time: '09:40', hour: 9.67, who: 'Shipper', note: 'Giao hàng. Đã dặn để ở phòng bảo vệ như bạn ghi.', tag: 'Đã dặn' },
  { time: '12:30', hour: 12.5, who: 'Tiệm hoa', note: 'Đặt bó hoa sinh nhật, ghé lấy lúc 17:00.', tag: 'Cần gọi lại' },
  { time: '14:32', hour: 14.53, who: 'Spa', note: 'Chị Lan muốn đặt lịch gội đầu 15:00 ngày mai.', tag: 'Cần gọi lại' },
  { time: '19:05', hour: 19.08, who: 'Quán ăn', note: 'Hỏi đặt bàn 6 người, 19:00 thứ Bảy.', tag: 'Cần gọi lại' },
  { time: '22:48', hour: 22.8, who: 'Số lạ', note: 'Mời vay tiêu dùng. Đã đánh dấu làm phiền, không tính phút.', tag: 'Làm phiền' },
]

// What Bonia Pro adds. `key` lets a template pick icons or order; keep the wording.
export const FEATURES = [
  { key: 'voice', title: 'Giọng nói tự nhiên', body: '12 giọng Việt, nam và nữ, nói chuyện như người thật. Bạn chọn giọng hợp với công việc của mình.' },
  { key: 'custom', title: 'Kho kiến thức', body: 'Bạn có thể thêm mọi thông tin về cơ sở của mình bằng cách nhập trực tiếp, chụp ảnh hoặc tải lên. Bonia tự sắp xếp, hỏi lại nếu có chỗ chưa rõ và chỉ dùng sau khi bạn phê duyệt.' },
  { key: 'prices', title: 'Bảng giá', body: 'Chụp hoặc tải bảng giá lên. Khách hỏi giá, Bonia trả lời theo đúng bảng giá của bạn.' },
  { key: 'today', title: 'Ngoại lệ hôm nay', body: 'Hôm nay giảm 10%? Hôm nay nghỉ? Ghi một dòng, Bonia nói với khách ngay trong ngày.' },
  { key: 'summary', title: 'Tóm tắt sau mỗi cuộc gọi', body: 'Ai gọi, cần gì, có cần gọi lại không. Bạn xem lại được toàn bộ nội dung cuộc gọi.' },
  { key: 'live', title: 'Nghe trực tiếp, nhận máy khi cần', body: 'Theo dõi cuộc gọi Bonia đang nghe và nhận máy chỉ với một chạm. Bạn luôn là người quyết định.' },
  { key: 'spam', title: 'Cuộc gọi làm phiền không tính phút', body: 'Telesales, số lạ gọi nhiều lần: Bonia nghe giúp, và phút của bạn chỉ dành cho khách thật.' },
  { key: 'shipper', title: 'Dặn shipper theo ý bạn', body: 'Shipper gọi lúc bạn bận? Bonia dặn đúng lời bạn ghi: để hàng ở phòng bảo vệ, cổng sau…' },
]

// The 12 Pro voices as the app names them. Each has a real sample on the site (the same file the app plays
// when a voice is tapped): `/app/voices/<id>.mp3`, about 3 s, saying VOICE_SAMPLE_LINE. A template may let
// the visitor tap a name to hear it (only ever on a tap, never autoplay).
export const VOICES = [
  { id: 'huyen', name: 'Huyền', gender: 'nữ' }, { id: 'giang', name: 'Giang', gender: 'nữ' },
  { id: 'ngoc', name: 'Ngọc', gender: 'nữ' }, { id: 'oanh', name: 'Oanh', gender: 'nữ' },
  { id: 'tram', name: 'Trâm', gender: 'nữ' }, { id: 'thu', name: 'Thu', gender: 'nữ' },
  { id: 'tuyet', name: 'Tuyết', gender: 'nữ' }, { id: 'toan', name: 'Toàn', gender: 'nam' },
  { id: 'lam', name: 'Lâm', gender: 'nam' }, { id: 'do', name: 'Đô', gender: 'nam' },
  { id: 'tuan', name: 'Tuấn', gender: 'nam' }, { id: 'hoang', name: 'Hoàng', gender: 'nam' },
]
export const voiceSample = (id) => `/app/voices/${id}.mp3`
export const VOICE_SAMPLE_LINE = 'Xin chào, em có thể giúp gì cho mình ngày hôm nay ạ?'
export const VOICE_TRY_LABEL = 'Nghe thử giọng'

export const PRICING = {
  title: 'Bảng giá',
  lead: 'Bắt đầu miễn phí. Nâng cấp khi sẵn sàng.',
  plans: [
    {
      id: 'free', name: 'Miễn phí', price: '0đ', per: '', minutes: '20 phút mỗi tháng',
      points: ['Bonia nghe thay khi bạn bận hoặc không kịp nghe máy', 'Tóm tắt và nội dung cuộc gọi', 'Giọng nói cơ bản'],
      cta: 'Tải Bonia',
    },
    // Two plans for two kinds of owners (founder 2026-12-30); the words are the app's (Gói Bonia). This page speaks to shops: Pro+ stands out.
    {
      id: 'pro', name: 'Bonia Pro', who: 'Cho cá nhân, chỉ nghe điện thoại', price: '99.000đ', per: '/tháng', minutes: '60 phút mỗi tháng',
      badge: 'Dùng thử 7 ngày miễn phí',
      points: ['12 giọng nói tự nhiên', 'Chọn cách Bonia trả lời khi shipper, ngân hàng hoặc người chào hàng gọi', 'Bonia dùng thông tin về công việc của bạn để trả lời người gọi', 'Cuộc gọi rác không tính vào số phút'],
      cta: 'Dùng thử 7 ngày miễn phí',
    },
    {
      id: 'proplus', name: 'Bonia Pro+', who: 'Cho cơ sở kinh doanh, nghe điện thoại và trả lời tin nhắn', price: '499.000đ', per: '/tháng', minutes: '200 phút mỗi tháng', featured: true,
      badge: 'Dùng thử 7 ngày miễn phí',
      points: ['Trả lời khách hàng theo bảng giá và thông tin của cơ sở', 'Nhận đặt lịch, đặt phòng, đặt hàng theo ý bạn', 'Chuyển máy cho nhân viên khi khách hàng cần', 'Gom tin nhắn Zalo OA và WhatsApp về một nơi', 'Tự động trả lời tin nhắn 24/7, tối đa 500 khách mỗi tháng', 'Cuộc gọi rác không tính vào số phút'],
      cta: 'Dùng thử 7 ngày miễn phí',
    },
  ],
  fine: 'Mua trong ứng dụng qua App Store hoặc Google Play. Hủy ít nhất 24 giờ trước khi hết 7 ngày dùng thử để tránh phát sinh phí. Nhà mạng có thể tính phí chuyển hướng cuộc gọi theo gói cước của bạn.',
}

// The conversations the messages section shows: the same as on the store pictures of app 1.0.8 (Spa Tâm An, made up).
export const CHAT = {
  who: 'Lan Nguyễn', via: 'Zalo OA', day: 'Hôm nay, 14:31', state: 'Bonia tự động trả lời',
  turns: [
    { who: 'guest', text: 'Massage 90 phút bên mình bao nhiêu vậy em?' },
    { who: 'bonia', text: 'Dạ, massage body 90 phút là 480.000 ₫ ạ. Chị muốn đặt lịch hôm nào ạ?' },
    { who: 'guest', text: 'Chiều mai tầm 3 giờ được không em' },
    { who: 'bonia', text: 'Dạ, em ghi lại 3 giờ chiều mai, massage body 90 phút. Chị cho em xin tên và số điện thoại để nhân viên xác nhận với mình nhé.' },
  ],
  list: [
    { who: 'Lan Nguyễn', via: 'Zalo OA', time: '14:35', text: 'Dạ, em cảm ơn chị Lan. Nhân viên bên em sẽ…' },
    { who: 'Michael', via: 'WhatsApp', time: '13:52', text: 'Yes, we’re open every day from 9:00 to 21:00…' },
    { who: 'Ngọc Trâm', via: 'Zalo OA', time: '13:20', text: 'Khách hỏi có xuất hóa đơn công ty không', tag: 'Quan trọng' },
  ],
}

// "Thử Bonia" (founder 2027-01-01): a visitor writes or calls and Bonia answers as the receptionist of a made-up business of the
// trade they pick. The shops are in tryout-sectors.json, the same list the server has (bonia-ai src/tryout/sectors.json): change it there.
export const TRY = {
  phone: { text: '024 6688 8448', href: 'tel:02466888448' },
  api: 'https://api.bonia.net/tryout/chat',
}

export const FAQ = [
  { q: 'Bonia là gì?', a: 'Bonia là ứng dụng trợ lý AI nghe điện thoại và trả lời tin nhắn khách hàng bằng tiếng Việt, 24/7. Bonia làm việc trên chính số điện thoại, Zalo OA và WhatsApp bạn đang dùng. Ứng dụng có trên iPhone và Android, do Công ty TNHH Duy Nhiên Investment tại TP.HCM phát triển.' },
  { q: 'Bonia phù hợp với ai?', a: 'Những cơ sở có khách hàng gọi hoặc nhắn tin cả ngày nhưng không phải lúc nào cũng có người trực, như khách sạn, homestay, spa, tiệm tóc, phòng khám, quán ăn, cửa hàng, thợ sửa chữa. Cá nhân có thể dùng Bonia Pro khi không tiện nghe máy hoặc không muốn nghe số lạ.' },
  { q: 'Tôi có thể nghe thử Bonia trước khi cài không?', a: 'Có. Bạn gọi 024 6688 8448 và nói ngành muốn thử, Bonia sẽ làm lễ tân cho một cơ sở mẫu của ngành đó. Bạn cũng có thể nhắn tin thử ngay trên trang này. Không cần đăng ký.' },
  { q: 'Tôi có phải đổi số điện thoại không?', a: 'Không. Bonia hoạt động qua tính năng chuyển hướng cuộc gọi có sẵn của nhà mạng, bạn giữ nguyên số đang dùng.' },
  { q: 'Bonia khác tổng đài ảo thế nào?', a: 'Tổng đài ảo chia cuộc gọi cho nhân viên nên vẫn cần người nghe máy. Bonia nghe máy thay bạn, trả lời khách hàng và ghi lại yêu cầu; với Bonia Pro+, Bonia có thể chuyển máy cho nhân viên khi cần. Bạn không phải mua đầu số mới. Tổng đài vẫn phù hợp hơn nếu cơ sở có nhiều nhân viên cùng trực trên nhiều máy lẻ.' },
  { q: 'Bonia trả lời tin nhắn trên những kênh nào?', a: 'Zalo OA và WhatsApp, trong gói Bonia Pro+, cho tối đa 500 khách mỗi tháng. Bonia trả lời theo thông tin về cơ sở mà bạn đã phê duyệt. Để dùng với Zalo OA, tài khoản OA phải được xác thực và dùng gói Tăng trưởng trở lên. Phí gói OA do Zalo thu.' },
  { q: 'Bonia nghe máy lúc nào?', a: 'Khi bạn không bắt máy hoặc từ chối cuộc gọi. Lúc rảnh, bạn vẫn nghe máy như bình thường.' },
  { q: 'Tôi nên chọn Bonia Pro hay Bonia Pro+?', a: 'Bonia Pro dành cho cá nhân: Bonia nghe máy thay bạn và trả lời theo cách bạn chọn khi shipper, ngân hàng hoặc người chào hàng gọi. Bonia Pro+ dành cho cửa hàng, cơ sở kinh doanh: Bonia trả lời khách hàng theo bảng giá và thông tin của cơ sở, nhận đặt lịch và trả lời tin nhắn.' },
  { q: 'Bonia có tự nhận lịch, chốt đơn thay tôi không?', a: 'Bạn chọn. Thông thường, Bonia ghi lại yêu cầu của khách hàng rồi báo để bạn xác nhận. Với Bonia Pro+, bạn có thể cho phép Bonia xác nhận ngay với khách hàng.' },
  { q: 'Bonia có chặn cuộc gọi từ người lạ không?', a: 'Bonia không chặn cuộc gọi. Khi bạn từ chối hoặc không nghe số lạ, Bonia nghe máy thay bạn, hỏi người gọi cần gì rồi báo lại. Nhờ vậy, bạn không phải nghe telesales mà vẫn biết khi shipper hoặc khách hàng gọi từ số lạ.' },
  { q: 'Dùng được trên điện thoại và nhà mạng nào?', a: 'iPhone và Android dùng SIM Việt Nam có dịch vụ chuyển hướng cuộc gọi: Viettel, MobiFone, VinaPhone, Vietnamobile.' },
  { q: 'Hết 7 ngày dùng thử thì sao?', a: 'Gói bạn chọn tự gia hạn qua App Store hoặc Google Play: Bonia Pro 99.000đ/tháng, Bonia Pro+ 499.000đ/tháng. Hủy ít nhất 24 giờ trước khi hết dùng thử thì không phát sinh phí, và bạn tiếp tục dùng gói Miễn phí.' },
]

export const FINAL = {
  title: 'Để Bonia nghe máy từ hôm nay.',
  lines: ['Dùng thử 7 ngày miễn phí.', 'Giữ nguyên số điện thoại đang sử dụng.'],
}
