import React, { useEffect, useRef, useState } from "react";
import { MONO, SERIF } from "../ui.js";

// "Gọi thật bằng số điện thoại của tôi" (founder 2026-10-18): beside Gọi thử, the partner gives the number they will call
// from; for a day, a call from it to Bonia's demo line is answered as the business on this page at that moment (voice
// agent src/finance-demo.js; the numbers: src/demo/phones.js, a day each, 3 per login). Calls in only: Bonia does not
// call out to a number typed here (founder: "we cannot call freely out to everyone").
// The wording is a draft for the founder.

export const PHONE_ERRORS = {
  bad_number: "Số điện thoại chưa đúng. Nhập số di động hoặc số bàn Việt Nam, ví dụ 0912 345 678.",
  our_number: "Đây là số của Bonia, không dùng để gọi thử được.",
  network: "Chưa kết nối được tới đường dây của Bonia. Thử lại sau ít phút.",
};

/** 0912 345 678 · 028 7301 7200 */
export const spaced = (n) => (n.length === 11 ? `${n.slice(0, 3)} ${n.slice(3, 7)} ${n.slice(7)}` : n.length === 10 ? `${n.slice(0, 4)} ${n.slice(4, 7)} ${n.slice(7)}` : n);

/** "21:30 ngày 19/10", Vietnam time */
function untilText(iso) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", hour12: false })
    .formatToParts(new Date(iso)).map((p) => [p.type, p.value]));
  return `${parts.hour}:${parts.minute} ngày ${parts.day}/${parts.month}`;
}

/**
 * The dialog. phones: the backend's { did, hours, max, phones: [{ number, until }] } (null while it loads). business:
 * the name on the page. outbound: a Gọi ra scenario is picked (a real call is still a call in: said so).
 */
export function PhoneCallDialog({ phones, business, outbound, onAdd, onRemove, onClose, phone }) {
  const [number, setNumber] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const box = useRef(null);
  useEffect(() => { box.current?.focus(); }, []);
  useEffect(() => {
    const key = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose]);

  const add = async (e) => {
    e.preventDefault();
    if (!number.trim() || busy) return;
    setBusy(true);
    setErr("");
    const out = await onAdd(number.trim());
    setBusy(false);
    if (out?.error) return setErr(PHONE_ERRORS[out.error] || PHONE_ERRORS.network);
    setNumber("");
    return undefined;
  };

  const list = phones?.phones || [];
  const did = phones?.did || "02873017200";
  const eyebrow = { fontFamily: MONO, fontSize: 9.5, letterSpacing: "0.18em", color: "#6E6255" };
  const body = { fontSize: phone ? 14.5 : 15, lineHeight: 1.55, color: "#1F1B16" };
  const small = { fontSize: 13, lineHeight: 1.5, color: "#4A4239" };
  return (
    <div onClick={onClose} style={{ position: "absolute", inset: 0, zIndex: 30, background: "rgba(31,27,22,0.42)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Gọi thật bằng số điện thoại của bạn" onClick={(e) => e.stopPropagation()}
        style={{ outline: "none", width: "100%", maxWidth: 500, maxHeight: "100%", overflow: "auto", padding: phone ? "24px 20px" : "30px 32px", borderRadius: 20, background: "#fff", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
          <span style={{ fontFamily: SERIF, fontSize: phone ? 24 : 27, lineHeight: 1.15 }}>Gọi thật bằng số điện thoại của bạn</span>
          <button type="button" onClick={onClose} aria-label="Đóng" className="h-line" style={{ width: 34, height: 34, borderRadius: 17, fontSize: 14, color: "#4A4239", flex: "none" }}>✕</button>
        </div>
        <span style={body}>Gọi từ điện thoại của bạn để nghe Bonia qua đường dây thật, đúng như khách hàng sẽ nghe.</span>
        {outbound && (
          <span style={{ ...small, padding: "10px 12px", borderRadius: 10, background: "#FBF5EC", border: "1px solid #E9D3BC" }}>
            Gọi thật chỉ có chiều gọi vào: theo quy định, Bonia không được tự do gọi ra cho mọi số điện thoại. Kịch bản gọi ra bạn vẫn thử được bằng nút “Bonia gọi cho bạn” trên trình duyệt. Khi bạn gọi vào, Bonia nghe máy như khách gọi tới.
          </span>
        )}

        <form onSubmit={add} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={eyebrow}>SỐ ĐIỆN THOẠI BẠN SẼ GỌI</span>
          <div style={{ display: "flex", gap: 8 }}>
            <input value={number} onChange={(e) => setNumber(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="0912 345 678" maxLength={20} aria-label="Số điện thoại bạn sẽ gọi"
              style={{ flex: 1, minWidth: 0, height: 44, border: "1px solid #D9D0BF", borderRadius: 10, padding: "0 12px", fontSize: 15.5, background: "#fff", color: "#1F1B16" }} />
            <button type="submit" className="b-primary" disabled={busy || !number.trim()} style={{ height: 44, padding: "0 18px", borderRadius: 22, fontSize: 14.5, flex: "none", opacity: busy || !number.trim() ? 0.6 : 1 }}>{busy ? "Đang thêm…" : "Thêm số"}</button>
          </div>
          {err && <span role="alert" style={{ fontSize: 13, color: "#A0412D", lineHeight: 1.5 }}>{err}</span>}
          <span style={{ fontSize: 12.5, color: "#6E6255", lineHeight: 1.5 }}>Bonia chỉ nghe máy cho các số thêm ở đây. Mỗi số dùng được {phones?.hours || 24} giờ; mỗi tài khoản tối đa {phones?.max || 3} số.</span>
        </form>

        {list.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "14px 16px", borderRadius: 14, background: "#F1F3EA", border: "1px solid #D5DEC9" }}>
            <span style={{ ...eyebrow, color: "#4A6B3A" }}>GỌI VÀO SỐ</span>
            <a href={`tel:${did}`} style={{ fontFamily: SERIF, fontSize: phone ? 30 : 34, lineHeight: 1.1, color: "#1F1B16", textDecoration: "none" }}>{spaced(did)}</a>
            <span style={body}>
              từ {list.length === 1 ? "số" : "một trong các số"} {list.map((p) => spaced(p.number)).join(", ")}. Bonia nghe máy như <b>{business || "doanh nghiệp trên trang này"}</b>, theo đúng thiết lập trên trang này lúc bạn gọi.
            </span>
            <span style={small}>Gác máy xong, kết quả hiện ở Cuộc gọi gần đây. Mỗi cuộc gọi dài tối đa 2 phút.</span>
          </div>
        )}

        {list.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={eyebrow}>SỐ ĐÃ THÊM</span>
            {list.map((p) => (
              <div key={p.number} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "9px 12px", borderRadius: 10, border: "1px solid #E4DCCB", background: "#FBF7F0" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontFamily: MONO, fontSize: 14, color: "#1F1B16" }}>{spaced(p.number)}</span>
                  <span style={{ fontSize: 12, color: "#6E6255" }}>dùng được đến {untilText(p.until)}</span>
                </span>
                <button type="button" onClick={() => onRemove(p.number)} style={{ fontSize: 13, color: "#A0412D" }}>Gỡ</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
