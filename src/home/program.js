// What the hero's dot field plays, step by step. Kept apart from wall.js so the page can read the steps
// without loading three.js.
// `text` = lines on a wide screen, `phone` = lines on a narrow one; a line that starts with "✓" gets a drawn
// tick. `key` is the state the status card in the hero follows; `label` is the small caption on narrow screens.
export const PROGRAM = [
  { id: 'time', key: 'idle', label: 'Đang trực', dur: 3.6 },
  { id: 'ring', key: 'ring', label: 'Cuộc gọi đến', dur: 3.3 },
  { id: 'text', key: 'greet', text: ['Dạ, Spa Tâm An', 'xin nghe ạ'], phone: ['Spa Tâm An', 'xin nghe ạ'], label: 'Bonia bắt máy', dur: 3.9 },
  { id: 'text', key: 'msg', text: ['Đặt lịch', '3 giờ chiều mai'], phone: ['Đặt lịch', '3h chiều mai'], label: 'Khách nhắn lại', dur: 3.9 },
  { id: 'write', key: 'note', label: 'Bonia tổng hợp', dur: 4.1 },
  { id: 'tick', key: 'noted', label: 'Bonia tổng hợp', dur: 2.5 },
  { id: 'text', key: 'done', text: ['Đã báo lại'], label: 'Đã báo cho bạn', dur: 4.0, ripple: true },
  // and the other door a customer comes through: a message
  { id: 'text', key: 'ask', text: ['Mở cửa đến', 'mấy giờ ạ?'], label: 'Khách nhắn tin', dur: 3.9 },
  { id: 'text', key: 'answer', text: ['Dạ, đến 21:00'], phone: ['Dạ, đến', '21:00'], label: 'Bonia trả lời', dur: 4.2, ripple: true },
]
// the pen starts once the wipe from the last step has passed, and is done by WRITE_END
// (the status card fills its rows over the same time)
export const WRITE_START = 0.5, WRITE_END = 3.6
// the quiet field behind the last section
export const CALM = [{ id: 'calm', key: 'calm', label: '', dur: Infinity }]
