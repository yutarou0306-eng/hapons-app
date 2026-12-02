import { useState, useEffect, useRef } from "react";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://opaelfaglzewknhgqufw.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9wYWVsZmFnbHpld2tuaGdxdWZ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY4MzIxNzgsImV4cCI6MjA5MjQwODE3OH0.Gv2Udb64zcqQda85mgGOmJKumauuu89YhfHd1LW403A";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const MEMBER_ID = "hapons";
const MEMBER_PASS = "member2026";
const ADMIN_ID = "hapons";
const ADMIN_PASS = "rugby2026";
const LOGO_SRC = "/logo.jpg";

const C = {
  primary: "#CC1F1F", primaryDark: "#9B0000", accent: "#F5C800",
  sakura: "#F4A7B0", sakuraLight: "#FDE8EC",
  bg: "#FDF8F8", card: "#FFFFFF", text: "#1A0505", textMuted: "#7A5050",
  border: "#F0DADA", success: "#2E7D32", danger: "#9B0000", warning: "#D4A800",
  adminBg: "#7A0000", jr: "#1565C0", jrLight: "#E3F2FD",
};

const S = {
  app: { minHeight: "100vh", backgroundColor: C.bg, fontFamily: "'Noto Sans JP', 'Hiragino Kaku Gothic ProN', sans-serif", maxWidth: 480, margin: "0 auto", paddingBottom: 80, overflowX: "hidden" },
  header: { background: `linear-gradient(160deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" },
  nav: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: C.card, borderTop: `2px solid ${C.border}`, display: "flex", zIndex: 100, boxShadow: "0 -2px 12px rgba(204,31,31,0.08)" },
  navBtn: (active) => ({ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 4px 6px", cursor: "pointer", background: active ? C.sakuraLight : "none", border: "none", color: active ? C.primary : C.textMuted, gap: 2 }),
  content: { padding: "16px 16px 0" },
  sectionTitle: { fontSize: 17, fontWeight: 900, color: C.text, margin: "0 0 14px" },
  card: { background: C.card, borderRadius: 14, padding: "14px 16px", marginBottom: 10, boxShadow: "0 1px 6px rgba(204,31,31,0.07)", border: `1px solid ${C.border}` },
  badge: (color) => ({ display: "inline-block", padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: color + "22", color }),
  btn: (variant = "primary", size = "md") => ({
    background: variant === "primary" ? C.primary : variant === "danger" ? C.primaryDark : variant === "accent" ? C.accent : variant === "jr" ? C.jr : "transparent",
    color: variant === "accent" ? C.primaryDark : variant === "ghost" ? C.primary : variant === "ghostJr" ? C.jr : "#fff",
    border: variant === "ghost" ? `1.5px solid ${C.primary}` : variant === "ghostJr" ? `1.5px solid ${C.jr}` : "none",
    borderRadius: 8, padding: size === "sm" ? "5px 10px" : "9px 18px",
    fontSize: size === "sm" ? 12 : 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
  }),
  input: { width: "100%", padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.bg, color: C.text, boxSizing: "border-box", marginBottom: 8, outline: "none", fontFamily: "inherit" },
};

function Loading() {
  return <div style={{ textAlign: "center", color: C.textMuted, padding: 30, fontSize: 13 }}>読み込み中...</div>;
}

function RichTextEditor({ value, onChange }) {
  const editorRef = useRef(null);
  useEffect(() => { if (editorRef.current) editorRef.current.innerHTML = value || ""; }, []);
  const setFontSize = (size) => {
    editorRef.current.focus();
    document.execCommand("fontSize", false, size === "large" ? "5" : size === "medium" ? "3" : "1");
    const fonts = editorRef.current.querySelectorAll("font[size]");
    fonts.forEach((f) => { const s = f.getAttribute("size"); f.removeAttribute("size"); f.style.fontSize = s === "5" ? "20px" : s === "3" ? "15px" : "11px"; });
    onChange(editorRef.current.innerHTML);
  };
  const tb = () => ({ padding: "5px 10px", borderRadius: 6, border: `1px solid ${C.border}`, background: C.card, color: C.text, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" });
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", gap: 4, padding: "8px 10px", background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: "10px 10px 0 0", borderBottom: "none" }}>
        <button style={tb()} onClick={() => setFontSize("large")} type="button">大</button>
        <button style={tb()} onClick={() => setFontSize("medium")} type="button">中</button>
        <button style={tb()} onClick={() => setFontSize("small")} type="button">小</button>
        <div style={{ width: 1, background: C.border, margin: "0 4px" }} />
        <button style={tb()} onClick={() => { editorRef.current.focus(); document.execCommand("bold"); onChange(editorRef.current.innerHTML); }} type="button"><b>B</b></button>
      </div>
      <div ref={editorRef} contentEditable suppressContentEditableWarning onInput={() => onChange(editorRef.current.innerHTML)}
        style={{ minHeight: 100, padding: "10px 12px", border: `1.5px solid ${C.border}`, borderRadius: "0 0 10px 10px", fontSize: 14, background: C.card, color: C.text, outline: "none", lineHeight: 1.7, fontFamily: "'Noto Sans JP', sans-serif" }} />
      <p style={{ fontSize: 11, color: C.textMuted, margin: "4px 0 0" }}>文字を選択してからボタンを押すと書式が適用されます</p>
    </div>
  );
}

function DocViewer({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: C.bg, zIndex: 150, overflowY: "auto", maxWidth: 480, margin: "0 auto" }}>
      <div style={{ background: `linear-gradient(160deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 8, padding: "6px 12px", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>← 戻る</button>
        <h2 style={{ color: "#fff", fontSize: 14, fontWeight: 900, margin: 0, flex: 1 }}>{title}</h2>
      </div>
      <div style={{ padding: "16px 16px 32px" }}>{children}</div>
    </div>
  );
}

function DocSection({ num, title, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ background: C.primary, color: "#fff", padding: "8px 14px", borderRadius: "10px 10px 0 0", fontSize: 13, fontWeight: 800 }}>{num && <span style={{ marginRight: 8 }}>{num}</span>}{title}</div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderTop: "none", borderRadius: "0 0 10px 10px", padding: "12px 14px", fontSize: 13, lineHeight: 1.8, color: C.text }}>{children}</div>
    </div>
  );
}

function Item({ children }) { return <div style={{ paddingLeft: 12, borderLeft: `3px solid ${C.sakura}`, marginBottom: 8, fontSize: 13, lineHeight: 1.7, color: C.text }}>{children}</div>; }
function Bold({ children }) { return <span style={{ fontWeight: 800, color: C.primary }}>{children}</span>; }

function EditModal({ title, fields, data, onSave, onClose }) {
  const [form, setForm] = useState({ ...data });
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: C.card, borderRadius: 20, padding: "24px 20px", width: "100%", maxWidth: 480, maxHeight: "80vh", overflowY: "auto", boxShadow: "0 8px 40px rgba(0,0,0,0.3)" }}
        onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: C.text }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: C.textMuted }}>✕</button>
        </div>
        {fields.map((f) => {
          if (f.type === "checkbox") return (
            <label key={f.key} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: C.text, marginBottom: 12, cursor: "pointer" }}>
              <input type="checkbox" checked={!!form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.checked })} />{f.label}
            </label>
          );
          if (f.type === "select") return (
            <div key={f.key}>
              <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>{f.label}</label>
              <select style={S.input} value={form[f.key] || ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          );
          if (f.type === "textarea") return (
            <div key={f.key}>
              <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>{f.label}</label>
              <textarea style={{ ...S.input, minHeight: 80, resize: "vertical" }} value={form[f.key] || ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
            </div>
          );
          if (f.type === "timerange") {
            const raw = form[f.key] || "";
            const parts = raw.split(/[〜～~]/);
            const start = (parts[0] || "").trim();
            const end = (parts[1] || "").trim();
            const combine = (s, e) => (!s && !e) ? "" : `${s}〜${e}`;
            return (
              <div key={f.key}>
                <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>{f.label}</label>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <input type="time" style={{ ...S.input, flex: 1, minWidth: 0 }} value={start}
                    onChange={(e) => setForm({ ...form, [f.key]: combine(e.target.value, end) })} />
                  <span style={{ fontWeight: 800, color: C.textMuted, flexShrink: 0 }}>〜</span>
                  <input type="time" style={{ ...S.input, flex: 1, minWidth: 0 }} value={end}
                    onChange={(e) => setForm({ ...form, [f.key]: combine(start, e.target.value) })} />
                </div>
              </div>
            );
          }
          return (
            <div key={f.key}>
              <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>{f.label}</label>
              <input style={S.input} type={f.type || "text"} value={form[f.key] ?? ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
            </div>
          );
        })}
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={onClose}>キャンセル</button>
          <button style={{ ...S.btn("primary"), flex: 2 }} onClick={() => onSave(form)}>保存する</button>
        </div>
      </div>
    </div>
  );
}

// ── IMPORTANT & RULES ──
// Hapons重要事項ページの本文はSupabaseの page_content テーブル（key, date_label, html）で管理。
// レコードが無い場合は以下のデフォルト内容が使われる。

// 見出しバー＋本文の1セクション分のHTMLを組み立てる
const sectionHTML = (num, title, bodyHtml) => `
  <div style="margin-bottom:16px;">
    <div style="background:${C.primary};color:#fff;padding:8px 14px;border-radius:10px 10px 0 0;font-size:13px;font-weight:800;">${num ? `<span style="margin-right:8px;">${num}</span>` : ""}${title}</div>
    <div style="background:${C.card};border:1px solid ${C.border};border-top:none;border-radius:0 0 10px 10px;padding:12px 14px;font-size:13px;line-height:1.8;color:${C.text};">${bodyHtml}</div>
  </div>`;
// 左に線の入った箇条書き1行分
const itemHTML = (html) => `<div style="padding-left:12px;border-left:3px solid ${C.sakura};margin-bottom:8px;font-size:13px;line-height:1.7;color:${C.text};">${html}</div>`;
// 強調テキスト
const boldHTML = (text) => `<span style="font-weight:800;color:${C.primary};">${text}</span>`;

const DEFAULT_IMPORTANT_DATE = "Manila Hapons 幹事会／第四版　2026年10月1日";

const DEFAULT_IMPORTANT_HTML =
  sectionHTML("１", "MJSグラウンド利用開始の経緯",
    `<p style="margin:0 0 10px;">MJSグラウンドは従来、MJSの放課後倶楽部に限られていましたが、2023〜2024年に当時の幹事・赤星さん、小野さんが度重なる陳情と交渉を行い、日本人同好会としての利用が認められました。</p>`
    + itemHTML(`${boldHTML("利用開始日：")}2024年4月7日（日）15:00〜17:00`)
    + itemHTML(`${boldHTML("部員資格：")}日本人会会員であることが求められます`)
  ) +
  sectionHTML("２", "利用可能施設",
    itemHTML("MJS グラウンド") + itemHTML("第二体育館") + itemHTML("第二体育館隣接お手洗い")
    + `<div style="margin-top:8px;padding:6px 10px;background:#FFF3F3;border-radius:8px;font-size:12px;color:${C.danger};font-weight:700;">⚠ 対象施設以外への立ち入りは禁止</div>`
  ) +
  sectionHTML("３", "MJSグラウンド利用ルール",
    itemHTML(`MJSグラウンドを利用できるのは${boldHTML("Manila Hapons且つ日本人会会員")}に限ります`)
    + itemHTML("優先順位：学校行事 → 放課後倶楽部 → 郊外部活動")
    + itemHTML("第二体育館ではラグビー以外の行為は原則禁止（追いかけっこ程度は許容。バスケ・バドミントン等はNG）")
    + itemHTML(boldHTML("MJS SCHOOL ID の取得必須"))
    + itemHTML(`駐車する場合は${boldHTML("CAR STICKER の取得必須")}`)
    + itemHTML("雨天時は第二体育館が空いている場合に限り使用可（スパイク不可、外履きスニーカー等の運動靴は可）")
    + itemHTML("敷地内での飲食・喫煙禁止（水分補給を除く）")
    + itemHTML("施設・設備を破損した場合、当事者は原状回復及び修理費を弁済する責任を有します")
    + itemHTML(`${boldHTML("Manila Haponsに関わらない活動は禁止")}（政治・宗教活動等）`)
  ) +
  sectionHTML("４", "施設使用料",
    itemHTML(`${boldHTML("グラウンド：")}P1,000／時間`)
    + itemHTML(`${boldHTML("第二体育館：")}P500／時間＋照明P200／時間`)
  ) +
  sectionHTML("５", "部費・練習参加費",
    itemHTML(`${boldHTML("大人：")}P1,000／月（毎月25日〜月末払）`)
    + `<div style="margin:4px 0 8px 12px;padding:8px 12px;background:${C.sakuraLight};border-radius:8px;font-size:12px;line-height:1.7;">振込先：BDO Unibank<br/>Manila Hapons ${boldHTML("0000 4121 9449")}<br/>または会計担当に手渡し・GCash</div>`
    + itemHTML(`${boldHTML("子供：")}P100／回（兄弟参加の場合は1人分でOK・練習時に徴収）`)
    + itemHTML(`${boldHTML("特別練習：")}通常練習とは別に実施する希望者のみ参加の特別練習は、通常の参加費に加えP100／回`)
  ) +
  sectionHTML("６", "活動の一部停止及び退部勧告",
    `<p style="margin:0 0 8px;">以下のいずれかに該当する会員は、Manila Hapons幹事会の判断により活動の一時停止または退部を勧告することができます。</p>`
    + itemHTML("MJS施設利用に関する規則の重大な違反を犯した者")
    + itemHTML("特段の理由若しくは連絡がなく活動に参加しない者")
    + itemHTML("他の部員や関係者への迷惑行為や秩序を著しく乱す行為を犯した者")
    + itemHTML("部費の支払いや必要書類の提出など、運営上の義務を継続的に怠った者")
    + `<p style="margin:10px 0 0;font-size:12px;color:${C.textMuted};line-height:1.8;">部員管理の目的のため、LINEグループから自主退出した者、若しくは連絡も何もなく2か月以上練習参加が無いかつ部費滞納者は自動的に部員名簿から削除します（練習に参加していなくても部費の支払いがある者は継続）。長期離脱者であっても継続意思がある場合は、幹部に連絡を入れることで継続意思を確認します。</p>`
  ) +
  sectionHTML("７", "Haponsの活動理念及び基本方針",
    itemHTML("1. ラグビーを楽しむ") + itemHTML("2. 子供と大人が一緒に楽しむ") + itemHTML("3. ラグビーを広める・繋ぐ")
  ) +
  sectionHTML("８", "その他（入部にあたっての順守事項）",
    `<p style="margin:0 0 8px;">入部にあたり以下のことに同意するものとします。</p>`
    + itemHTML("1. Haponsの活動理念への同意")
    + itemHTML("2. Hapons Rules &amp; Guidelineの順守")
    + itemHTML("3. Hapons指定のポロシャツの購入（部員のみ。保護者は任意）")
    + itemHTML("4. その他クラブ及び幹事会が定めるルール、取り決めの順守")
    + itemHTML("5. クラブ活動への協力及び関与")
  ) +
  sectionHTML("９", "提出書類",
    `<div style="font-weight:800;color:${C.primary};margin-bottom:6px;">① 部員 → Manila Hapons幹事会</div>`
    + itemHTML("Manila Hapons入部届兼誓約書（Haponsのルールに同意する旨の誓約）")
    + itemHTML("参加同意書（WAIVER）（Jrのみ・子供の怪我、SNS等に関する同意書）")
    + `<div style="font-weight:800;color:${C.primary};margin:10px 0 6px;">② 部員 → MJS</div>`
    + itemHTML(`MJSパス＆スティッカー申請書（部長承認済みの申請用紙）に必要事項を記入の上、a.lecias@mjs.phへメール送信<br/><span style="font-size:12px;color:${C.textMuted};">メール本文に Club Name：Manila Hapons　Club Representative：大澤剛（Osawa Tsuyoshi）と記載</span>`)
    + itemHTML("ID SCHOOL PASS申請書（有効期限：4月〜翌年3月末・毎年度更新）※未取得の帯同者は家族であっても入校不可（未就学児除く）")
    + itemHTML("Car Sticker（有効期限：4月〜翌年3月末・毎年度更新）")
    + `<p style="margin:8px 0 0;font-size:12px;color:${C.textMuted};">申請ルート：申請者 → 部長承認 → MJS（メール申請）／毎年3月中旬を目途に申請してください</p>`
  );

function ImportantPage({ onClose, isAdmin }) {
  const [dateLabel, setDateLabel] = useState(DEFAULT_IMPORTANT_DATE);
  const [html, setHtml] = useState(DEFAULT_IMPORTANT_HTML);
  const [pdfUrl, setPdfUrl] = useState(DEFAULT_DOC_LINKS.important_pdf);
  const [editing, setEditing] = useState(false);
  const [editingPdf, setEditingPdf] = useState(false);
  const [editDateLabel, setEditDateLabel] = useState("");
  const [editHtml, setEditHtml] = useState("");
  const [editPdfUrl, setEditPdfUrl] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      const { data } = await supabase.from("page_content").select("*").eq("key", "important").maybeSingle();
      if (data) { setDateLabel(data.date_label || DEFAULT_IMPORTANT_DATE); setHtml(data.html || DEFAULT_IMPORTANT_HTML); }
      const { data: link } = await supabase.from("doc_links").select("*").eq("key", "important_pdf").maybeSingle();
      if (link) setPdfUrl(link.url);
    };
    fetchContent();
  }, []);

  const startEdit = () => { setEditDateLabel(dateLabel); setEditHtml(html); setEditing(true); };

  const saveEdit = async () => {
    setSaving(true);
    const { error } = await supabase.from("page_content").upsert({ key: "important", date_label: editDateLabel, html: editHtml });
    if (error) { alert("保存に失敗しました：" + error.message); setSaving(false); return; }
    setDateLabel(editDateLabel); setHtml(editHtml); setEditing(false); setSaving(false);
  };

  const startEditPdf = () => { setEditPdfUrl(pdfUrl); setEditingPdf(true); };

  const savePdfUrl = async () => {
    if (!editPdfUrl.trim()) { alert("URLを入力してください"); return; }
    setSaving(true);
    const { error } = await supabase.from("doc_links").upsert({ key: "important_pdf", url: editPdfUrl.trim() });
    if (error) { alert("保存に失敗しました：" + error.message); setSaving(false); return; }
    setPdfUrl(editPdfUrl.trim()); setEditingPdf(false); setSaving(false);
  };

  return (
    <DocViewer title="Hapons 重要事項" onClose={onClose}>
      {isAdmin && (
        <button onClick={startEdit} style={{ ...S.btn("accent", "sm"), width: "100%", marginBottom: 14 }}>✎ この内容を編集する</button>
      )}
      <div style={{ background: C.sakuraLight, border: `1px solid ${C.sakura}`, borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontSize: 12, color: C.textMuted, lineHeight: 1.7 }}>{dateLabel}</div>

      <div style={{ overflowWrap: "anywhere", wordBreak: "break-word" }} onClick={handleAutoLinkClick} dangerouslySetInnerHTML={{ __html: autoLink(html) }} />

      <div style={{ textAlign: "center", color: C.textMuted, fontSize: 11, marginTop: 16, marginBottom: 12 }}>ご不明な点は大澤・栗生までお問い合わせください</div>

      <a href={pdfUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "14px 16px", background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, borderRadius: 12, cursor: "pointer" }}>
          <span style={{ fontSize: 18 }}>📄</span>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>活動に関する重要事項について全文</span>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>↗</span>
        </div>
      </a>
      {isAdmin && (
        <button onClick={startEditPdf} style={{ ...S.btn("ghost", "sm"), width: "100%", marginTop: 8 }}>PDFリンクを編集</button>
      )}

      {/* 本文編集モーダル */}
      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: C.card, borderRadius: 20, padding: 24, width: "100%", maxWidth: 440, maxHeight: "85vh", overflowY: "auto" }}>
            <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 900, color: C.text }}>📝 Hapons重要事項を編集</h3>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>版・日付表示</label>
            <input style={S.input} placeholder="例：Manila Hapons 幹事会／第五版　2026年〇月〇日" value={editDateLabel} onChange={(e) => setEditDateLabel(e.target.value)} />
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>本文</label>
            <RichTextEditor value={editHtml} onChange={setEditHtml} />
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setEditing(false)}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={saveEdit} disabled={saving}>{saving ? "保存中..." : "保存する"}</button>
            </div>
          </div>
        </div>
      )}

      {/* PDFリンク編集モーダル */}
      {editingPdf && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.card, borderRadius: 20, padding: 28, width: "100%", maxWidth: 400 }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 900, color: C.text }}>📝 全文PDFのリンクを編集</h3>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>Google Drive URL</label>
            <input style={S.input} placeholder="https://drive.google.com/..." value={editPdfUrl} onChange={(e) => setEditPdfUrl(e.target.value)} />
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setEditingPdf(false)}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={savePdfUrl} disabled={saving}>{saving ? "保存中..." : "保存する"}</button>
            </div>
          </div>
        </div>
      )}
    </DocViewer>
  );
}

function RulesPage({ onClose }) {
  return (
    <DocViewer title="Rules & Guidelines" onClose={onClose}>
      <div style={{ background: C.sakuraLight, border: `1px solid ${C.sakura}`, borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontSize: 12, color: C.textMuted, lineHeight: 1.7 }}>Manila Hapons Rules and Guidelines／施行日：2026年4月1日　初版</div>
      <DocSection num="１" title="目的（Purpose）">本ルールは、Manila HaponsにおいてJr・大人・保護者を含むすべての関係者が、安全で互いを尊重し、ラグビーを楽しめる環境を維持することを目的とする。</DocSection>
      <DocSection num="２" title="適用範囲">
        <Item>「本チーム」とはManila Haponsをいう</Item>
        <Item>選手（Jr・大人）、指導者、運営スタッフ、保護者・見学者を含むすべての関係者に適用</Item>
      </DocSection>
      <DocSection num="３" title="基本方針（Team Principles）">
        <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 10, lineHeight: 1.8 }}>
          本チームは「ラグビーを楽しむこと」はもちろん、子どもと大人の交流、ラグビーの普及・継承を基本方針としています。
        </div>
        <Bold>3.1 チームの方向性</Bold>
        <Item>本チームは特にJrチームは「ラグビーを楽しむこと」を基本方針とする</Item>
        <Item>運動そのものを楽しむこと、ならびにラグビーに親しむことを最優先とし、競技力や勝敗の追求はこれを妨げない範囲で行うものとする</Item>
        <Item>より高いレベルでの技術・競技力の向上を目指すメンバーについては、その意欲を尊重しつつ、必要に応じてローカルのラグビーチーム等の活用を推奨する</Item>
        <Item>本チームは、Jr世代へラグビーの楽しさを広げ、次世代へのラグビー文化の継承及び育成に取り組むことを大切にする。チームに関わるすべての者が自らラグビーを楽しむとともに、次世代へラグビーを繋いでいく活動を尊重する</Item>
        <div style={{ marginTop: 8 }}><Bold>3.2 成長意欲への配慮</Bold></div>
        <Item>本チームは、「楽しみたい」という想いと「強くなりたい」という想いの双方が存在することを理解し、これを尊重する</Item>
        <Item>競技力向上を志向する姿勢を否定することなく、まずはラグビーに触れ、ラグビーを好きになる機会を提供することを重視する</Item>
        <div style={{ marginTop: 8 }}><Bold>3.3 チームとしての目標</Bold></div>
        <Item>本チームは、個人及びチームとして達成感を共有できる組織となることを目指す</Item>
        <div style={{ marginTop: 8 }}><Bold>3.4 行動原則</Bold></div>
        <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 6, lineHeight: 1.6 }}>チームに関わる全ての者は、以下の行動原則を共有し、実践するものとする。</div>
        {["関係者すべてに対し、感謝と敬意をもって接すること", "地域及び他チームとの交流を大切にし、積極的に関係を築くこと", "挨拶を大きな声で行うこと", "仲間を大切にし、互いを尊重すること", "良いプレーや前向きな行動に対して、積極的に声をかけること", "何よりも、ラグビーを楽しむこと"].map((item, i) => <Item key={i}>{i + 1}. {item}</Item>)}
      </DocSection>
      <DocSection num="４" title="運営体制・役割">
        {[{ role: "部長", desc: "クラブ方針・日本人学校対応・毎月の施設使用願い等" }, { role: "キャプテン", desc: "練習開催・中止連絡、コーチ・練習リード（大人）" }, { role: "副キャプテン", desc: "キャプテンサポート・試合リード（大人）" }, { role: "ジュニアコーチ", desc: "開催・中止連絡、コーチ、Jr対外試合調整" }, { role: "主務", desc: "幹事会招集・イベント設定・メンバー名簿管理" }, { role: "会計", desc: "部費徴収・グラウンド代支払・入出金管理" }, { role: "広報", desc: "日本人会・SNS・Facebook・新入部員獲得活動" }, { role: "渉外・対外", desc: "日本人会対応・対外試合・AJRC調整" }, { role: "備品", desc: "倉庫管理・備品確認・ユニフォーム管理" }, { role: "保護者窓口", desc: "議事共有・名簿管理・新入部員受け入れ対応" }].map((r) => (
          <div key={r.role} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
            <span style={{ ...S.badge(C.primary), flexShrink: 0, marginTop: 2 }}>{r.role}</span>
            <span style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>{r.desc}</span>
          </div>
        ))}
      </DocSection>
      <DocSection num="５〜１１" title="会計・運営ルール・禁止事項">
        <Item><Bold>大人部費：</Bold>月額1,000ペソ</Item>
        <Item><Bold>Jr参加費：</Bold>100ペソ／回</Item>
        <Item><Bold>部員資格：</Bold>国籍を問わず、日本人会に入会している者</Item>
        <Item>暴力・ハラスメント・差別的言動は禁止</Item>
        <Item>政治活動・宗教活動・営利目的の活動禁止</Item>
        <Item><Bold>施行日：</Bold>2026年4月1日</Item>
      </DocSection>

      <a href="https://drive.google.com/file/d/1giuEY0dfbTQlh01BfjAkb7LWGs9faGJW/preview" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block", marginTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "14px 16px", background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, borderRadius: 12, cursor: "pointer" }}>
          <span style={{ fontSize: 18 }}>📄</span>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>全文はこちら（PDF）</span>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>↗</span>
        </div>
      </a>
    </DocViewer>
  );
}

// ── LOGIN ──
function LoginScreen({ onLogin }) {
  const [id, setId] = useState(""); const [pass, setPass] = useState(""); const [error, setError] = useState("");
  const handleLogin = () => {
    if (id === ADMIN_ID && pass === ADMIN_PASS) onLogin("admin");
    else if (id === MEMBER_ID && pass === MEMBER_PASS) onLogin("member");
    else { setError("IDまたはパスワードが正しくありません"); setPass(""); }
  };
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, ${C.primary} 0%, ${C.primaryDark} 60%, #5A0000 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'Noto Sans JP', sans-serif" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}><img src={LOGO_SRC} alt="Manila Hapons Rugby" style={{ width: 180, height: "auto", filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.4))" }} /></div>
      <div style={{ background: C.card, borderRadius: 24, padding: "32px 28px", width: "100%", maxWidth: 360, boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
        <h2 style={{ fontSize: 16, fontWeight: 900, color: C.text, margin: "0 0 20px", textAlign: "center" }}>ログイン</h2>
        <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>ID</label>
        <input style={S.input} placeholder="IDを入力" value={id} onChange={(e) => setId(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
        <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>パスワード</label>
        <input style={{ ...S.input, marginBottom: 4 }} type="password" placeholder="パスワードを入力" value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
        {error && <p style={{ fontSize: 12, color: C.danger, margin: "4px 0 12px", fontWeight: 600 }}>⚠ {error}</p>}
        <button style={{ ...S.btn("primary"), width: "100%", padding: "12px", fontSize: 15, marginTop: 12, borderRadius: 12 }} onClick={handleLogin}>ログイン</button>
        <p style={{ fontSize: 11, color: C.textMuted, textAlign: "center", marginTop: 16, marginBottom: 0, lineHeight: 1.6 }}>IDとパスワードはコーチにお問い合わせください</p>
      </div>
      <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, marginTop: 32 }}>© 2026 Manila Hapons Rugby</p>
    </div>
  );
}

function AdminLoginModal({ onLogin, onClose }) {
  const [id, setId] = useState(""); const [pass, setPass] = useState(""); const [error, setError] = useState("");
  const handleLogin = () => { if (id === ADMIN_ID && pass === ADMIN_PASS) onLogin(); else { setError("IDまたはパスワードが正しくありません"); setPass(""); } };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ background: C.card, borderRadius: 20, padding: 28, width: "100%", maxWidth: 360, boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}><div style={{ fontSize: 32, marginBottom: 6 }}>🔐</div><h2 style={{ fontSize: 16, fontWeight: 900, color: C.text, margin: 0 }}>管理者ログイン</h2></div>
        <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>管理者ID</label>
        <input style={S.input} placeholder="IDを入力" value={id} onChange={(e) => setId(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
        <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>パスワード</label>
        <input style={{ ...S.input, marginBottom: 4 }} type="password" placeholder="パスワードを入力" value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
        {error && <p style={{ fontSize: 12, color: C.danger, margin: "4px 0 10px", fontWeight: 600 }}>⚠ {error}</p>}
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={onClose}>キャンセル</button>
          <button style={{ ...S.btn("primary"), flex: 2 }} onClick={handleLogin}>ログイン</button>
        </div>
      </div>
    </div>
  );
}

// ── 入部書類ページ ──
// リンク先は Supabase の doc_links テーブル（key, url）で管理。
// レコードが無い場合はここに書いたURLがデフォルトとして使われる。
const DEFAULT_DOC_LINKS = {
  entry_form: "https://drive.google.com/file/d/1LkvOidZ4mDTXZyYBiHepVfm7L32hqVvP/view?usp=drive_link",
  waiver: "https://drive.google.com/file/d/18bsXleKQziggnxu5ztoQt3mjt_SNjm3N/view?usp=sharing",
  waiver_contact: "https://drive.google.com/file/d/1Y7piP4BrCkVthSeBnox8JWbhBf7nb7_Q/view?usp=drive_link",
  important_pdf: "https://drive.google.com/file/d/1giuEY0dfbTQlh01BfjAkb7LWGs9faGJW/preview",
  rugby_tag_guide: "https://drive.google.com/file/d/1oQ54S4QO379jfWUn325ueq0bckuVJCQc/view?usp=drivesdk",
  // ラグビー初心者向けガイド：Google Drive上のファイル。管理者が「リンク編集」から差し替え可能。
  // （空のままにすると「準備中」と表示される）
  rugby_beginner_guide: "https://docs.google.com/document/d/138B7EVY1B6zF_e2DWiFBramZGrwQRGmC/edit?usp=sharing&rtpof=true&sd=true",
};

// ラグビーのルール（資料の選択ページ）
function RugbyRulesPage({ onClose, isAdmin }) {
  const [links, setLinks] = useState(DEFAULT_DOC_LINKS);
  const [editingKey, setEditingKey] = useState(null);
  const [editUrl, setEditUrl] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchLinks = async () => {
      const { data } = await supabase.from("doc_links").select("*").in("key", ["rugby_tag_guide", "rugby_beginner_guide"]);
      if (data && data.length > 0) {
        const merged = { ...DEFAULT_DOC_LINKS };
        data.forEach((d) => { merged[d.key] = d.url; });
        setLinks(merged);
      }
    };
    fetchLinks();
  }, []);

  const startEdit = (key) => { setEditingKey(key); setEditUrl(links[key]); };
  const saveLink = async () => {
    if (!editUrl.trim()) { alert("URLを入力してください"); return; }
    setSaving(true);
    const { error } = await supabase.from("doc_links").upsert({ key: editingKey, url: editUrl.trim() });
    if (error) { alert("保存に失敗しました：" + error.message); setSaving(false); return; }
    setLinks({ ...links, [editingKey]: editUrl.trim() });
    setEditingKey(null); setSaving(false);
  };

  const docs = [
    { key: "rugby_beginner_guide", icon: "🏉", title: "ラグビー初心者向けガイド", badge: "大人・Jr保護者", color: C.primary, desc: "ラグビーをはじめて観る・はじめる人向けに、得点の入り方、基本ルール、タックル、試合の流れ、用語集をまとめたガイドです。（全4ページ）", btn: "ガイドを開く" },
    { key: "rugby_tag_guide", icon: "🏷️", title: "タグラグビー保護者向けガイド", badge: "Jr保護者", color: C.jr, desc: "Jrが取り組むタグラグビーについて、ルールや活動の様子、保護者の方へのお願いをまとめたガイドです。", btn: "ガイドを開く" },
  ];

  return (
    <DocViewer title="ラグビーのルール" onClose={onClose}>
      <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.8, marginBottom: 14 }}>
        読みたい資料を選んでください。
      </div>
      {docs.map((d) => (
        <div key={d.key} style={{ ...S.card, marginBottom: 12, borderLeft: `4px solid ${d.color}` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 24 }}>{d.icon}</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 900, color: C.text }}>{d.title}</div>
                <div style={{ ...S.badge(d.color), fontSize: 11 }}>{d.badge}</div>
              </div>
            </div>
            {isAdmin && (
              <button onClick={() => startEdit(d.key)}
                style={{ padding: "4px 10px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.bg, color: C.text, fontSize: 11, cursor: "pointer", fontWeight: 700, flexShrink: 0 }}>リンク編集</button>
            )}
          </div>
          <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, marginBottom: 12 }}>{d.desc}</div>
          {links[d.key] ? (
            <a href={links[d.key]} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px", background: d.color, borderRadius: 10, cursor: "pointer" }}>
                <span style={{ fontSize: 16 }}>📖</span>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>{d.btn}</span>
              </div>
            </a>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px", background: C.border, borderRadius: 10 }}>
              <span style={{ color: C.textMuted, fontWeight: 800, fontSize: 14 }}>準備中{isAdmin ? "（右上の「リンク編集」からURLを登録）" : ""}</span>
            </div>
          )}
        </div>
      ))}

      {editingKey && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.card, borderRadius: 20, padding: 28, width: "100%", maxWidth: 400 }}>
            <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 900, color: C.text }}>リンクを編集</h3>
            <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 14 }}>{docs.find((d) => d.key === editingKey)?.title}</div>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>URL</label>
            <input style={{ ...S.input, marginBottom: 16 }} value={editUrl} onChange={(e) => setEditUrl(e.target.value)} placeholder="https://..." />
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setEditingKey(null)}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={saveLink} disabled={saving}>{saving ? "保存中..." : "保存"}</button>
            </div>
          </div>
        </div>
      )}
    </DocViewer>
  );
}

function EntryFormsPage({ onClose, isAdmin }) {
  const [links, setLinks] = useState(DEFAULT_DOC_LINKS);
  const [editingKey, setEditingKey] = useState(null); // 編集中のドキュメントkey（entry_form/waiver）
  const [editUrl, setEditUrl] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchLinks = async () => {
      const { data } = await supabase.from("doc_links").select("*").in("key", ["entry_form", "waiver", "waiver_contact"]);
      if (data && data.length > 0) {
        const merged = { ...DEFAULT_DOC_LINKS };
        data.forEach((d) => { merged[d.key] = d.url; });
        setLinks(merged);
      }
    };
    fetchLinks();
  }, []);

  const startEdit = (key) => { setEditingKey(key); setEditUrl(links[key]); };

  const saveLink = async () => {
    if (!editUrl.trim()) { alert("URLを入力してください"); return; }
    setSaving(true);
    const { error } = await supabase.from("doc_links").upsert({ key: editingKey, url: editUrl.trim() });
    if (error) { alert("保存に失敗しました：" + error.message); setSaving(false); return; }
    setLinks({ ...links, [editingKey]: editUrl.trim() });
    setEditingKey(null); setSaving(false);
  };

  return (
    <DocViewer title="入部書類" onClose={onClose}>
      <div style={{ background: C.jrLight, border: `1px solid ${C.jr}`, borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 900, color: C.jr, marginBottom: 10 }}>📌 提出方法</div>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.9 }}>
          下記より書類をダウンロードし、必要事項を記入・署名の上、以下の方法で提出してください。
        </div>
        <div style={{ marginTop: 10, fontSize: 13, lineHeight: 2 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 6 }}>
            <span style={{ ...S.badge(C.jr), flexShrink: 0, marginTop: 2 }}>①</span>
            <span>記入後の書類を<strong>写真または画像</strong>で撮影し、<br /><a href="mailto:manilahapons10@gmail.com" style={{ color: C.jr, fontWeight: 800 }}>manilahapons10@gmail.com</a> へメールで送付</span>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <span style={{ ...S.badge(C.jr), flexShrink: 0, marginTop: 2 }}>②</span>
            <span><strong>原本</strong>は主務または保護者担当に直接提出</span>
          </div>
        </div>
      </div>

      {/* 入部届兼誓約書 */}
      <div style={{ ...S.card, marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>📄</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 900, color: C.text }}>入部届兼誓約書</div>
              <div style={{ fontSize: 12, color: C.textMuted }}>大人・Jr共通</div>
            </div>
          </div>
          {isAdmin && (
            <button onClick={() => startEdit("entry_form")}
              style={{ padding: "4px 10px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.bg, color: C.text, fontSize: 11, cursor: "pointer", fontWeight: 700, flexShrink: 0 }}>リンク編集</button>
          )}
        </div>
        <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, marginBottom: 12 }}>
          入部にあたり、クラブの規則・ルールに同意する旨を記入・署名して提出してください。大人・Jr問わず全員が対象です。
        </div>
        <a href={links.entry_form} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px", background: C.jr, borderRadius: 10, cursor: "pointer" }}>
            <span style={{ fontSize: 16 }}>📥</span>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>ダウンロード（Google Drive）</span>
          </div>
        </a>
      </div>

      {/* 参加同意書 */}
      <div style={S.card}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>📄</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 900, color: C.text }}>参加同意書（WAIVER）</div>
              <div style={{ ...S.badge(C.jr), fontSize: 11 }}>Jr のみ</div>
            </div>
          </div>
          {isAdmin && (
            <button onClick={() => startEdit("waiver")}
              style={{ padding: "4px 10px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.bg, color: C.text, fontSize: 11, cursor: "pointer", fontWeight: 700, flexShrink: 0 }}>リンク編集</button>
          )}
        </div>
        <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, marginBottom: 12 }}>
          Jrメンバーの入部には、保護者による参加同意書（WAIVER）の提出が必要です。怪我・SNS等に関する同意書となります。保護者が記入・署名してください。
        </div>
        <a href={links.waiver} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px", background: C.jr, borderRadius: 10, cursor: "pointer" }}>
            <span style={{ fontSize: 16 }}>📥</span>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>ダウンロード（Google Drive）</span>
          </div>
        </a>
      </div>

      {/* コンタクトラグビー用 参加同意書 */}
      <div style={{ ...S.card, marginTop: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>📄</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 900, color: C.text }}>コンタクトラグビー用 参加同意書（WAIVER）</div>
              <div style={{ ...S.badge(C.jr), fontSize: 11 }}>Jr のみ</div>
            </div>
          </div>
          {isAdmin && (
            <button onClick={() => startEdit("waiver_contact")}
              style={{ padding: "4px 10px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.bg, color: C.text, fontSize: 11, cursor: "pointer", fontWeight: 700, flexShrink: 0 }}>リンク編集</button>
          )}
        </div>
        <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, marginBottom: 12 }}>
          Jrメンバーがコンタクトラグビー（タックルなど接触を伴うプレー）に参加する場合に必要な同意書です。保護者が記入・署名してください。
        </div>
        <a href={links.waiver_contact} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px", background: C.jr, borderRadius: 10, cursor: "pointer" }}>
            <span style={{ fontSize: 16 }}>📥</span>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>ダウンロード（Google Drive）</span>
          </div>
        </a>
      </div>

      {/* リンク編集モーダル（管理者のみ） */}
      {editingKey && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.card, borderRadius: 20, padding: 28, width: "100%", maxWidth: 400 }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 900, color: C.text }}>
              📝 {editingKey === "entry_form" ? "入部届兼誓約書" : editingKey === "waiver_contact" ? "コンタクトラグビー用 参加同意書（WAIVER）" : "参加同意書（WAIVER）"}のリンクを編集
            </h3>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>Google Drive URL</label>
            <input style={S.input} placeholder="https://drive.google.com/..." value={editUrl} onChange={(e) => setEditUrl(e.target.value)} />
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setEditingKey(null)}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={saveLink} disabled={saving}>{saving ? "保存中..." : "保存する"}</button>
            </div>
          </div>
        </div>
      )}
    </DocViewer>
  );
}

// ── MJSパス＆スティッカーページ ──
function MJSPassPage({ onClose }) {
  return (
    <DocViewer title="MJSパス＆スティッカー申請" onClose={onClose}>
      <div style={{ background: C.sakuraLight, border: `1px solid ${C.sakura}`, borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 900, color: C.primary, marginBottom: 8 }}>📌 申請について</div>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.9 }}>
          MJS（マニラ日本人学校）のグラウンドを利用するには、<strong>SCHOOL ID</strong>および<strong>CAR STICKER</strong>の取得が必要です。毎年3月中旬を目途に更新申請を行ってください。
        </div>
      </div>

      {/* 申請手順 */}
      <div style={{ ...S.card, marginBottom: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 900, color: C.text, marginBottom: 12 }}>申請手順</div>

        <div style={{ display: "flex", gap: 12, marginBottom: 14, alignItems: "flex-start" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.primary, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, flexShrink: 0 }}>1</div>
          <div style={{ fontSize: 13, color: C.text, lineHeight: 1.8 }}>
            下記より<strong>申請書をダウンロード</strong>し、必要事項を記入する
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 14, alignItems: "flex-start" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.primary, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, flexShrink: 0 }}>2</div>
          <div style={{ fontSize: 13, color: C.text, lineHeight: 1.8 }}>
            記入した申請書を<strong>部長（大澤剛）に提出</strong>し、承認サインをもらう
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.primary, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, flexShrink: 0 }}>3</div>
          <div style={{ fontSize: 13, color: C.text, lineHeight: 1.8 }}>
            部長承認済みの申請書を添付の上、以下の内容でMJSへメール送信：<br />
            <div style={{ background: C.bg, borderRadius: 8, padding: "10px 12px", marginTop: 8, border: `1px solid ${C.border}` }}>
              <div style={{ marginBottom: 4 }}>📧 送付先：<a href="mailto:a.lecias@mjs.ph" style={{ color: C.primary, fontWeight: 800 }}>a.lecias@mjs.ph</a></div>
              <div style={{ marginBottom: 4 }}>📝 メール本文に以下を記載：</div>
              <div style={{ paddingLeft: 12, color: C.textMuted }}>
                Club Name：<strong style={{ color: C.text }}>Manila Hapons</strong><br />
                Club Representative：<strong style={{ color: C.text }}>大澤剛（Osawa Tsuyoshi）</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 注意事項 */}
      <div style={{ background: "#FFF3F3", border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontSize: 12, color: C.danger, lineHeight: 1.8 }}>
        ⚠ <strong>SCHOOL IDを取得していないメンバー及び帯同者（未就学児除く）は入校不可</strong>となります。また、校内・正面玄関前路側帯に駐車する場合はCAR STICKERの取得が必須です。
      </div>

      {/* ダウンロード */}
      <div style={S.card}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <span style={{ fontSize: 24 }}>📄</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 900, color: C.text }}>MJSパス＆スティッカー申請書</div>
            <div style={{ fontSize: 12, color: C.textMuted }}>有効期限：4月〜翌年3月（毎年更新）</div>
          </div>
        </div>
        <a href="https://drive.google.com/file/d/1R3Ic4lkfKqXc7Pz2mH3hq9enNEHLlDAX/view?usp=drive_link" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px", background: C.primary, borderRadius: 10, cursor: "pointer" }}>
            <span style={{ fontSize: 16 }}>📥</span>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>ダウンロード（Google Drive）</span>
          </div>
        </a>
      </div>
    </DocViewer>
  );
}

// ── 部歌ページ ──
function ClubSongPage({ onClose }) {
  return (
    <DocViewer title="Manila Hapons 部歌" onClose={onClose}>
      <div style={{ ...S.card, background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, color: "#fff", textAlign: "center", padding: "20px 16px", marginBottom: 20 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>🎵</div>
        <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: "0.06em" }}>Manila Hapons 部歌</div>
      </div>

      <div style={{ ...S.card, padding: "24px 20px" }}>
        <div style={{ fontSize: 15, color: C.text, lineHeight: 2.4 }}>
          <div style={{ marginBottom: 16 }}>
            <span style={{ ...S.badge(C.primary), fontSize: 11, marginBottom: 8, display: "inline-block" }}>主将リード</span><br />
            フィリピンの地にのぼる　朝日をあびながら
          </div>
          <div style={{ marginBottom: 16 }}>
            <span style={{ ...S.badge(C.success), fontSize: 11, marginBottom: 8, display: "inline-block" }}>みんなで</span><br />
            熱い魂と　みなぎる闘志が<br />
            青い海を越え　戦いに挑んでゆく<br />
            愛する　ラグビーで　何かをつかむため<br />
            フィリピノ　フィリピノ　マニラ　ハポン（ズ）<br />
            フィリピノ　フィリピノ　マニラ　ハポン（ズ）<br />
            走り抜けろ　オー！<br />
            飛び込んでみろ　オー！<br />
            勝利のために　前へ！　HAPONS！
          </div>
        </div>
      </div>
    </DocViewer>
  );
}

// ── 幹事会議事録ページ ──
function MinutesPage({ onClose, isAdmin }) {
  const [minutes, setMinutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(null); // 編集中のレコード
  const [editTitle, setEditTitle] = useState("");
  const [editUrl, setEditUrl] = useState("");

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const { data } = await supabase.from("minutes").select("*").order("created_at", { ascending: false });
      if (data) setMinutes(data);
      setLoading(false);
    };
    fetch();
  }, []);

  const addMinutes = async () => {
    if (!newTitle.trim() || !newUrl.trim()) { alert("タイトルとURLを入力してください"); return; }
    setSaving(true);
    const { data, error } = await supabase.from("minutes").insert([{ title: newTitle.trim(), url: newUrl.trim() }]).select();
    if (error) { alert("保存に失敗しました：" + error.message); setSaving(false); return; }
    if (data) setMinutes([data[0], ...minutes]);
    setNewTitle(""); setNewUrl(""); setShowAdd(false); setSaving(false);
  };

  const saveEdit = async () => {
    if (!editTitle.trim() || !editUrl.trim()) { alert("タイトルとURLを入力してください"); return; }
    setSaving(true);
    const { error } = await supabase.from("minutes").update({ title: editTitle.trim(), url: editUrl.trim() }).eq("id", editing.id);
    if (error) { alert("保存に失敗しました：" + error.message); setSaving(false); return; }
    setMinutes(minutes.map((m) => m.id === editing.id ? { ...m, title: editTitle.trim(), url: editUrl.trim() } : m));
    setEditing(null); setSaving(false);
  };

  const del = async (id) => {
    if (!window.confirm("削除しますか？")) return;
    await supabase.from("minutes").delete().eq("id", id);
    setMinutes(minutes.filter((m) => m.id !== id));
  };

  return (
    <DocViewer title="幹事会議事録" onClose={onClose}>
      {isAdmin && (
        <div style={{ marginBottom: 16 }}>
          {showAdd ? (
            <div style={{ ...S.card, borderLeft: `4px solid ${C.primary}` }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 10 }}>📝 議事録を追加</div>
              <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>タイトル</label>
              <input style={S.input} placeholder="例：2026年度4月度議事録" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
              <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>Google Drive URL</label>
              <input style={S.input} placeholder="https://drive.google.com/..." value={newUrl} onChange={(e) => setNewUrl(e.target.value)} />
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => { setShowAdd(false); setNewTitle(""); setNewUrl(""); }}>キャンセル</button>
                <button style={{ ...S.btn("primary"), flex: 2 }} onClick={addMinutes} disabled={saving}>{saving ? "保存中..." : "追加する"}</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setShowAdd(true)} style={{ ...S.btn("accent", "sm"), width: "100%" }}>＋ 議事録を追加</button>
          )}
        </div>
      )}

      {loading && <Loading />}
      {!loading && minutes.length === 0 && (
        <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13, padding: 24 }}>
          議事録が登録されていません
        </div>
      )}
      {minutes.map((m) => (
        <div key={m.id} style={{ ...S.card, borderLeft: `4px solid ${C.primary}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <a href={m.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: C.primary }}>{m.title}</div>
              <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>📄 PDFを開く ↗</div>
            </a>
            {isAdmin && (
              <div style={{ display: "flex", gap: 6, marginLeft: 8 }}>
                <button onClick={() => { setEditing(m); setEditTitle(m.title); setEditUrl(m.url); }}
                  style={{ padding: "4px 10px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.bg, color: C.text, fontSize: 11, cursor: "pointer", fontWeight: 700 }}>編集</button>
                <button onClick={() => del(m.id)}
                  style={{ padding: "4px 10px", borderRadius: 8, border: "none", background: C.border, color: C.textMuted, fontSize: 11, cursor: "pointer" }}>削除</button>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* 編集モーダル */}
      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.card, borderRadius: 20, padding: 28, width: "100%", maxWidth: 400 }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 900, color: C.text }}>📝 議事録を編集</h3>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>タイトル</label>
            <input style={S.input} value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>Google Drive URL</label>
            <input style={S.input} value={editUrl} onChange={(e) => setEditUrl(e.target.value)} />
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setEditing(null)}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={saveEdit} disabled={saving}>{saving ? "保存中..." : "保存する"}</button>
            </div>
          </div>
        </div>
      )}
    </DocViewer>
  );
}

// ── 戦績ページ ──
// 試合結果（match_results）と大会成績（tournament_results）の2つの表。
// 管理者は「＋追加」と、行をタップして編集・削除ができる。
const RESULT_MARKS = [
  { v: "○", label: "勝ち" },
  { v: "●", label: "負け" },
  { v: "△", label: "引き分け" },
];
// 会計年度（10月〜翌9月）。アプリの他の画面と同じ区切りで、終了年を「◯◯年度」と呼ぶ
const fyOfDateStr = (dateStr) => {
  const [y, m] = String(dateStr).split("-").map(Number);
  return m >= 10 ? y : y - 1;
};
const fyNameOf = (fy) => `${fy + 1}年度`;

// 大人＝赤、Jr＝青で文字色を分ける（アプリ内の大人/Jrの色分けと同じ）
const teamColor = (t) => (t === "jr" ? C.jr : C.primary);

function DateCell({ date }) {
  if (!date) return <span>-</span>;
  const [y, m, d] = String(date).split("-");
  return (
    <div style={{ lineHeight: 1.3 }}>
      <div style={{ fontSize: 10, color: C.textMuted }}>{y}</div>
      <div style={{ fontWeight: 800 }}>{Number(m)}/{Number(d)}</div>
    </div>
  );
}

function ResultsPage({ onClose, isAdmin }) {
  const [matches, setMatches] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [form, setForm] = useState(null); // { kind: "match"|"tournament", id?, values }
  const [view, setView] = useState("match"); // 表示中のタブ：match=試合結果 / tournament=大会成績
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const m = await supabase.from("match_results").select("*").order("date", { ascending: false }).order("id", { ascending: false });
      const t = await supabase.from("tournament_results").select("*").order("date", { ascending: false }).order("id", { ascending: false });
      if (m.error || t.error) setLoadError((m.error || t.error).message);
      if (m.data) setMatches(m.data);
      if (t.data) setTournaments(t.data);
      setLoading(false);
    };
    load();
  }, []);

  const today = () => new Date().toISOString().slice(0, 10);
  const openNew = (kind) => setForm({
    kind,
    values: kind === "match"
      ? { date: today(), team: "adult", opponent: "", score_opp: "", score_hapons: "", result: "○", try_scorers: "", tournament: "" }
      : { date: today(), team: "adult", tournament: "", category: "", rank: "", note: "" },
  });
  const openEdit = (kind, row) => setForm({ kind, id: row.id, values: { ...row } });
  const setVal = (k, v) => setForm({ ...form, values: { ...form.values, [k]: v } });

  // スコアは数字だけを保存（空欄は未入力＝null）。区切り記号の表記ゆれが出ないようにする
  const toScore = (x) => (x === "" || x == null || isNaN(Number(x)) ? null : Math.max(0, Math.floor(Number(x))));
  const save = async () => {
    const v = form.values;
    const table = form.kind === "match" ? "match_results" : "tournament_results";
    if (!v.date) { alert("日時を入力してください"); return; }
    let payload;
    if (form.kind === "match") {
      if (!v.opponent.trim()) { alert("対戦相手を入力してください"); return; }
      payload = { date: v.date, team: v.team === "jr" ? "jr" : "adult", opponent: v.opponent.trim(), score_opp: toScore(v.score_opp), score_hapons: toScore(v.score_hapons), result: v.result, try_scorers: (v.try_scorers || "").trim(), tournament: (v.tournament || "").trim() };
    } else {
      if (!v.tournament.trim()) { alert("大会名を入力してください"); return; }
      payload = { date: v.date, team: v.team === "jr" ? "jr" : "adult", tournament: v.tournament.trim(), category: (v.category || "").trim(), rank: String(v.rank ?? "").trim(), note: (v.note || "").trim() };
    }
    setSaving(true);
    const q = form.id ? supabase.from(table).update(payload).eq("id", form.id).select() : supabase.from(table).insert([payload]).select();
    const { data, error } = await q;
    setSaving(false);
    if (error) { alert("保存に失敗しました：" + error.message); return; }
    const row = data && data[0];
    const setter = form.kind === "match" ? setMatches : setTournaments;
    const list = form.kind === "match" ? matches : tournaments;
    const next = form.id ? list.map((r) => (r.id === form.id ? row : r)) : [row, ...list];
    next.sort((a, b) => (b.date || "").localeCompare(a.date || "") || b.id - a.id);
    setter(next);
    setForm(null);
  };

  const remove = async () => {
    if (!window.confirm("この行を削除しますか？")) return;
    const table = form.kind === "match" ? "match_results" : "tournament_results";
    const { error } = await supabase.from(table).delete().eq("id", form.id);
    if (error) { alert("削除に失敗しました：" + error.message); return; }
    if (form.kind === "match") setMatches(matches.filter((r) => r.id !== form.id));
    else setTournaments(tournaments.filter((r) => r.id !== form.id));
    setForm(null);
  };

  const countMarks = (list) => RESULT_MARKS.map((m) => ({ ...m, n: list.filter((r) => r.result === m.v).length }));
  const nowD = new Date();
  const currentFy = nowD.getMonth() >= 9 ? nowD.getFullYear() : nowD.getFullYear() - 1;
  const matchFys = [...new Set([currentFy, ...matches.map((r) => fyOfDateStr(r.date))])].sort((a, b) => b - a);
  const tournamentFys = [...new Set([currentFy, ...tournaments.map((r) => fyOfDateStr(r.date))])].sort((a, b) => b - a);
  const tallyRow = (label, list) => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: C.textMuted }}>
      {label && <span style={{ fontWeight: 800, color: C.text }}>{label}</span>}
      {countMarks(list).map((t) => (<span key={t.v} style={{ fontWeight: 700 }}>{t.v} {t.n}</span>))}
    </div>
  );

  const th = { padding: "8px 4px", fontSize: 11, fontWeight: 800, color: C.textMuted, textAlign: "left", background: C.sakuraLight, borderBottom: `1px solid ${C.border}` };
  const td = { padding: "8px 4px", fontSize: 12, color: C.text, borderBottom: `1px solid ${C.border}`, verticalAlign: "middle", overflowWrap: "anywhere", wordBreak: "break-word" };
  const rowStyle = { cursor: isAdmin ? "pointer" : "default" };

  const sectionHead = (title, kind) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "4px 0 8px" }}>
      <div style={{ fontSize: 15, fontWeight: 900, color: C.text }}>{title}</div>
      {isAdmin && <button onClick={() => openNew(kind)} style={{ ...S.btn("accent", "sm") }}>＋ 追加</button>}
    </div>
  );

  const labelStyle = { fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 };

  return (
    <DocViewer title="戦績（試合結果）" onClose={onClose}>
      {loading && <Loading />}
      {loadError && (
        <div style={{ ...S.card, color: C.danger, fontSize: 12 }}>読み込みに失敗しました：{loadError}<br />（Supabaseにテーブルが未作成の可能性があります）</div>
      )}
      {isAdmin && <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 10 }}>⚙ 行をタップすると編集・削除できます</div>}

      <div style={{ display: "flex", gap: 6, marginBottom: 14, background: C.sakuraLight, borderRadius: 12, padding: 4 }}>
        {[{ id: "match", label: "🏉 試合結果" }, { id: "tournament", label: "🏆 大会成績" }].map((t) => (
          <button key={t.id} onClick={() => setView(t.id)}
            style={{ flex: 1, padding: "9px 0", borderRadius: 9, border: "none", fontSize: 13, fontWeight: 800, cursor: "pointer", fontFamily: "inherit", background: view === t.id ? C.primary : "transparent", color: view === t.id ? "#fff" : C.textMuted }}>{t.label}</button>
        ))}
      </div>

      {view === "match" && (<>
      {sectionHead("試合結果", "match")}
      <div style={{ ...S.card, padding: "10px 14px" }}>{tallyRow("通算", matches)}</div>
      <div style={{ display: "flex", gap: 14, fontSize: 12, fontWeight: 700, margin: "2px 2px 0" }}>
        <span style={{ color: teamColor("adult") }}>● 大人</span>
        <span style={{ color: teamColor("jr") }}>● Jr</span>
      </div>

      {matchFys.map((fy) => {
        const list = matches.filter((r) => fyOfDateStr(r.date) === fy);
        return (
          <div key={fy} style={{ marginTop: 16 }}>
            <div style={{ marginBottom: 6 }}>
              <div style={{ fontSize: 14, fontWeight: 900, color: C.text }}>
                {fyNameOf(fy)}<span style={{ fontSize: 11, fontWeight: 600, color: C.textMuted }}>（{fy}年10月〜{fy + 1}年9月）</span>
              </div>
              <div style={{ marginTop: 4 }}>{tallyRow("", list)}</div>
            </div>
            <div style={{ ...S.card, padding: 0, overflow: "hidden" }}>
              <table style={{ width: "100%", tableLayout: "fixed", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={{ ...th, width: "13%", paddingLeft: 8 }}>日時</th>
                    <th style={{ ...th, width: "21%" }}>対戦相手</th>
                    <th style={{ ...th, width: "14%" }}>スコア</th>
                    <th style={{ ...th, width: "10%", textAlign: "center" }}>結果</th>
                    <th style={{ ...th, width: "21%" }}>大会名</th>
                    <th style={{ ...th, width: "21%", paddingRight: 8 }}>トライ者</th>
                  </tr>
                </thead>
                <tbody>
                  {list.length === 0 && !loading && (
                    <tr><td colSpan={6} style={{ ...td, textAlign: "center", color: C.textMuted, padding: 20 }}>この年度の試合結果は登録されていません</td></tr>
                  )}
                  {list.map((r) => (
                    <tr key={r.id} onClick={isAdmin ? () => openEdit("match", r) : undefined} style={rowStyle}>
                      <td style={{ ...td, paddingLeft: 8 }}><DateCell date={r.date} /></td>
                      <td style={{ ...td, fontWeight: 700, color: teamColor(r.team) }}>{r.opponent}</td>
                      <td style={{ ...td, fontWeight: 700, color: teamColor(r.team) }}>{r.score_opp != null && r.score_hapons != null ? `${r.score_hapons} - ${r.score_opp}` : "-"}</td>
                      <td style={{ ...td, textAlign: "center", fontSize: 16, color: C.textMuted }}>{r.result}</td>
                      <td style={td}>{r.tournament || "-"}</td>
                      <td style={{ ...td, paddingRight: 8 }}>{r.try_scorers || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      </>)}

      {view === "tournament" && (<>
      {sectionHead("大会成績", "tournament")}
      <div style={{ display: "flex", gap: 14, fontSize: 12, fontWeight: 700, margin: "0 2px 2px" }}>
        <span style={{ color: teamColor("adult") }}>● 大人</span>
        <span style={{ color: teamColor("jr") }}>● Jr</span>
      </div>
      {tournamentFys.map((fy) => {
        const list = tournaments.filter((r) => fyOfDateStr(r.date) === fy);
        return (
          <div key={fy} style={{ marginTop: 12 }}>
            <div style={{ marginBottom: 6, fontSize: 14, fontWeight: 900, color: C.text }}>
              {fyNameOf(fy)}<span style={{ fontSize: 11, fontWeight: 600, color: C.textMuted }}>（{fy}年10月〜{fy + 1}年9月）</span>
            </div>
            <div style={{ ...S.card, padding: 0, overflow: "hidden" }}>
              <table style={{ width: "100%", tableLayout: "fixed", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={{ ...th, width: "14%", paddingLeft: 8 }}>日時</th>
                    <th style={{ ...th, width: "32%" }}>大会名</th>
                    <th style={{ ...th, width: "28%" }}>結果</th>
                    <th style={{ ...th, width: "26%", paddingRight: 8 }}>その他</th>
                  </tr>
                </thead>
                <tbody>
                  {list.length === 0 && !loading && (
                    <tr><td colSpan={4} style={{ ...td, textAlign: "center", color: C.textMuted, padding: 20 }}>この年度の大会成績は登録されていません</td></tr>
                  )}
                  {list.map((r) => (
                    <tr key={r.id} onClick={isAdmin ? () => openEdit("tournament", r) : undefined} style={rowStyle}>
                      <td style={{ ...td, paddingLeft: 8 }}><DateCell date={r.date} /></td>
                      <td style={{ ...td, fontWeight: 700, color: teamColor(r.team) }}>{r.tournament}</td>
                      <td style={{ ...td, fontWeight: 800, color: teamColor(r.team) }}>
                        {[r.category, r.rank ? `${r.rank}位` : ""].filter(Boolean).join(" ") || "-"}
                      </td>
                      <td style={{ ...td, paddingRight: 8 }}>{r.note || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
      </>)}

      {form && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.card, borderRadius: 20, padding: 24, width: "100%", maxWidth: 400, maxHeight: "90vh", overflowY: "auto", boxSizing: "border-box" }}>
            <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 900, color: C.text }}>
              {form.kind === "match" ? "🏉 試合結果" : "🏆 大会成績"}を{form.id ? "編集" : "追加"}
            </h3>
            <label style={labelStyle}>日時</label>
            <input type="date" style={S.input} value={form.values.date || ""} onChange={(e) => setVal("date", e.target.value)} />
        <label style={labelStyle}>区分</label>
        <div style={{ display: "flex", gap: 20, marginBottom: 12 }}>
          {[{ v: "adult", label: "大人" }, { v: "jr", label: "Jr" }].map((o) => (
            <label key={o.v} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 700, color: teamColor(o.v), cursor: "pointer" }}>
              <input type="radio" name="team" value={o.v} checked={(form.values.team || "adult") === o.v} onChange={() => setVal("team", o.v)} style={{ width: 18, height: 18, accentColor: teamColor(o.v), margin: 0 }} />
              {o.label}
            </label>
          ))}
        </div>
            {form.kind === "match" ? (
              <>
                <label style={labelStyle}>対戦相手</label>
                <input style={S.input} value={form.values.opponent} onChange={(e) => setVal("opponent", e.target.value)} />
                <label style={labelStyle}>スコア（左：Hapons　右：対戦相手）</label>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <input type="number" inputMode="numeric" min="0" style={{ ...S.input, marginBottom: 0, textAlign: "center" }} value={form.values.score_hapons ?? ""} onChange={(e) => setVal("score_hapons", e.target.value)} placeholder="Hapons" />
                  <span style={{ fontWeight: 900, color: C.textMuted }}>－</span>
                  <input type="number" inputMode="numeric" min="0" style={{ ...S.input, marginBottom: 0, textAlign: "center" }} value={form.values.score_opp ?? ""} onChange={(e) => setVal("score_opp", e.target.value)} placeholder="相手" />
                </div>
                <label style={labelStyle}>結果</label>
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  {RESULT_MARKS.map((m) => {
                    const on = form.values.result === m.v;
                    return (
                      <button key={m.v} onClick={() => setVal("result", m.v)}
                        style={{ flex: 1, padding: "8px 0", borderRadius: 10, border: `2px solid ${on ? C.primary : C.border}`, background: on ? C.primary : C.bg, color: on ? "#fff" : C.text, fontSize: 18, fontWeight: 900, cursor: "pointer", fontFamily: "inherit" }}>
                        {m.v}<div style={{ fontSize: 10, fontWeight: 700 }}>{m.label}</div>
                      </button>
                    );
                  })}
                </div>
                <label style={labelStyle}>トライ者名（複数は「、」区切り）</label>
                <input style={S.input} value={form.values.try_scorers || ""} onChange={(e) => setVal("try_scorers", e.target.value)} placeholder="例：山田、鈴木②" />
                <label style={labelStyle}>大会名</label>
                <input style={S.input} value={form.values.tournament || ""} onChange={(e) => setVal("tournament", e.target.value)} />
              </>
            ) : (
              <>
                <label style={labelStyle}>大会名</label>
                <input style={S.input} value={form.values.tournament} onChange={(e) => setVal("tournament", e.target.value)} />
                <label style={labelStyle}>カテゴリー</label>
                <input style={S.input} value={form.values.category || ""} onChange={(e) => setVal("category", e.target.value)} placeholder="例：一般の部／U12" />
                <label style={labelStyle}>順位（数字）</label>
                <input type="number" inputMode="numeric" style={S.input} value={form.values.rank ?? ""} onChange={(e) => setVal("rank", e.target.value)} placeholder="例：3" />
                <label style={labelStyle}>その他</label>
                <input style={S.input} value={form.values.note || ""} onChange={(e) => setVal("note", e.target.value)} placeholder="例：MVP受賞、全勝 など" />
              </>
            )}
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setForm(null)}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={save} disabled={saving}>{saving ? "保存中..." : "保存"}</button>
            </div>
            {form.id && (
              <button onClick={remove} style={{ marginTop: 10, width: "100%", padding: "8px", borderRadius: 8, border: "none", background: C.border, color: C.textMuted, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>この行を削除</button>
            )}
          </div>
        </div>
      )}
    </DocViewer>
  );
}

// ── Haponsオンラインストア ──
// 商品の種類・価格・画像はここで定義。在庫数は Supabase の store_stock で管理（管理者が画面から編集）。
// 注文は store_orders に保存され、管理者がこのページの下部で確認できる。
const STORE_ITEMS = [
  { id: "towel", name: "タオル", spec: "50cm × 100cm", price: 300, img: "/store/towel.webp", fit: "contain",
    variants: [{ key: "towel", label: "", stock: 0 }] },
  { id: "sticker", name: "ステッカー", spec: "6cm × 4.3cm・1枚ずつカット", price: 50, img: "/store/logo.webp",
    variants: [{ key: "sticker", label: "", stock: 46 }] },
  { id: "key_ball", name: "アクリルキーホルダー", spec: "ラグビーボール柄・約5cm × 5cm", price: 50, img: "/store/ball.webp",
    variants: [{ key: "key_ball", label: "", stock: 20 }] },
  { id: "key_uniform", name: "アクリルキーホルダー", spec: "ユニフォーム柄・約5cm × 5cm", price: 50, img: "/store/jersey.webp",
    variants: [{ key: "key_uniform", label: "", stock: 19 }] },
  { id: "bucket", name: "バケットハット", spec: "20th Anniversary", price: 850, img: "/store/bucket.webp",
    variants: [{ key: "bucket_kids", label: "Kids", stock: 15 }, { key: "bucket_l", label: "L", stock: 18 }] },
  { id: "cap", name: "メッシュキャップ", spec: "20th Anniversary", price: 850, img: "/store/cap.webp",
    variants: [{ key: "cap_kids", label: "Kids", stock: 18 }, { key: "cap_m", label: "M", stock: 10 }, { key: "cap_l", label: "L", stock: 9 }] },
];
const STORE_VARIANTS = STORE_ITEMS.flatMap((p) => p.variants.map((v) => ({ ...v, product: p })));
const peso = (n) => `P${Number(n).toLocaleString()}`;
// ホームの「ストア」ボタンを全員に表示するか。false の間は管理者にだけ表示される（動作確認用）。
// 公開する準備ができたら true に変更する。
const SHOW_STORE_BUTTON = false;
// 注文があったときに明細を送るメールアドレス（FormSubmit.co 経由・初回のみ承認が必要）
const STORE_ORDER_EMAIL = "manilahapons10@gmail.com";

function StorePage({ onClose, isAdmin }) {
  const [stock, setStock] = useState(() => Object.fromEntries(STORE_VARIANTS.map((v) => [v.key, v.stock])));
  const [sel, setSel] = useState({}); // 商品ごとに選択中のサイズ
  const [sizeWarn, setSizeWarn] = useState({}); // サイズ未選択でカートに入れようとした商品
  const [cart, setCart] = useState({}); // { variantKey: qty }
  const [showOrder, setShowOrder] = useState(false);
  const [done, setDone] = useState(null); // 送信完了した注文
  const [customer, setCustomer] = useState("");
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editStock, setEditStock] = useState({});
  const [orders, setOrders] = useState([]);
  const [showDelivered, setShowDelivered] = useState(false);

  const loadStock = async () => {
    const { data } = await supabase.from("store_stock").select("*");
    if (data && data.length > 0) {
      setStock((prev) => { const next = { ...prev }; data.forEach((r) => { next[r.item_key] = r.stock; }); return next; });
    }
  };
  const loadOrders = async () => {
    const { data } = await supabase.from("store_orders").select("*").order("created_at", { ascending: false });
    if (data) setOrders(data);
  };
  useEffect(() => { loadStock(); }, []);
  useEffect(() => { if (isAdmin) loadOrders(); }, [isAdmin]);

  const variantOf = (key) => STORE_VARIANTS.find((v) => v.key === key);
  const totalStock = (p) => p.variants.reduce((s, v) => s + (stock[v.key] || 0), 0);
  // サイズのある商品は、利用者が選ぶまで未選択（null）。サイズが1種類だけの商品は自動で決まる。
  const selectedKey = (p) => {
    if (p.variants.length === 1) return p.variants[0].key;
    const k = sel[p.id];
    return k && p.variants.some((v) => v.key === k) ? k : null;
  };
  // 在庫のある商品を先に、売り切れは最後に並べる
  const items = [...STORE_ITEMS].sort((a, b) => (totalStock(b) > 0) - (totalStock(a) > 0));

  const cartLines = Object.entries(cart).filter(([, q]) => q > 0).map(([key, qty]) => ({ key, qty, v: variantOf(key) }));
  const cartCount = cartLines.reduce((s, l) => s + l.qty, 0);
  const cartTotal = cartLines.reduce((s, l) => s + l.qty * l.v.product.price, 0);
  const lineName = (v) => v.product.name + (v.product.id.startsWith("key_") ? `（${v.product.spec.split("・")[0].replace("柄", "")}）` : "") + (v.label ? ` ${v.label}` : "");

  const changeQty = (key, delta) => {
    setCart((c) => {
      const next = Math.max(0, Math.min(stock[key] || 0, (c[key] || 0) + delta));
      const n = { ...c }; if (next === 0) delete n[key]; else n[key] = next; return n;
    });
  };

  const submitOrder = async () => {
    if (!customer.trim()) { alert("お名前を入力してください"); return; }
    if (cartLines.length === 0) return;
    setSending(true);
    const items = cartLines.map((l) => ({ key: l.key, name: lineName(l.v), qty: l.qty, price: l.v.product.price }));
    const { error } = await supabase.from("store_orders").insert([{ customer: customer.trim(), note: note.trim(), items, total: cartTotal, delivered: false }]);
    if (error) { alert("注文の送信に失敗しました：" + error.message); setSending(false); return; }
    // 最新の在庫を読み直して、注文数ぶん減らす
    const { data: latest } = await supabase.from("store_stock").select("*");
    const cur = { ...stock }; (latest || []).forEach((r) => { cur[r.item_key] = r.stock; });
    const rows = cartLines.map((l) => ({ item_key: l.key, stock: Math.max(0, (cur[l.key] ?? 0) - l.qty) }));
    await supabase.from("store_stock").upsert(rows);
    setStock((prev) => { const n = { ...prev }; rows.forEach((r) => { n[r.item_key] = r.stock; }); return n; });
    // 注文明細をメールで送る（失敗しても注文自体は完了。管理画面で必ず確認できる）
    try {
      const lines = items.map((it) => `・${it.name} × ${it.qty}　${peso(it.price * it.qty)}`).join("\n");
      await fetch(`https://formsubmit.co/ajax/${STORE_ORDER_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `【Haponsストア】注文：${customer.trim()} さん ${peso(cartTotal)}`,
          _captcha: "false",
          _template: "table",
          注文者: customer.trim(),
          注文内容: lines,
          合計金額: peso(cartTotal),
          備考: note.trim() || "（なし）",
          注文日時: new Date().toLocaleString("ja-JP"),
        }),
      });
    } catch (e) { /* メール送信に失敗しても何もしない */ }
    setDone({ customer: customer.trim(), items, total: cartTotal });
    setCart({}); setCustomer(""); setNote(""); setSending(false);
  };

  const startEditStock = () => { setEditStock({ ...stock }); setEditMode(true); };
  const saveStock = async () => {
    const rows = STORE_VARIANTS.map((v) => ({ item_key: v.key, stock: Math.max(0, parseInt(editStock[v.key], 10) || 0) }));
    const { error } = await supabase.from("store_stock").upsert(rows);
    if (error) { alert("保存に失敗しました：" + error.message); return; }
    setStock(Object.fromEntries(rows.map((r) => [r.item_key, r.stock])));
    setEditMode(false);
  };
  const setDelivered = async (id, delivered) => {
    const patch = { delivered, delivered_at: delivered ? new Date().toISOString() : null };
    const { error } = await supabase.from("store_orders").update(patch).eq("id", id);
    if (error) { alert("更新に失敗しました：" + error.message); return; }
    setOrders(orders.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  };
  // 注文の削除。未引渡の注文（＝キャンセル）なら、注文数ぶん在庫を戻す。
  // 引渡し済みの注文は商品が渡っているので、記録を消すだけで在庫は戻さない。
  const deleteOrder = async (o) => {
    const restore = !o.delivered;
    const msg = restore
      ? `「${o.customer}」さんの注文をキャンセルして削除します。\n注文されていた数ぶん、在庫を元に戻します。よろしいですか？`
      : `「${o.customer}」さんの引渡し済みの注文記録を削除します。\n（商品は渡し済みのため、在庫は変わりません）よろしいですか？`;
    if (!window.confirm(msg)) return;
    const { error } = await supabase.from("store_orders").delete().eq("id", o.id);
    if (error) { alert("削除に失敗しました：" + error.message); return; }
    if (restore) {
      const { data: latest } = await supabase.from("store_stock").select("*");
      const cur = { ...stock }; (latest || []).forEach((r) => { cur[r.item_key] = r.stock; });
      const rows = (o.items || []).filter((it) => it.key).map((it) => ({ item_key: it.key, stock: (cur[it.key] ?? 0) + it.qty }));
      if (rows.length > 0) {
        const { error: e2 } = await supabase.from("store_stock").upsert(rows);
        if (e2) alert("在庫を戻せませんでした。在庫数を手動で直してください：" + e2.message);
        else setStock((prev) => { const n = { ...prev }; rows.forEach((r) => { n[r.item_key] = r.stock; }); return n; });
      }
    }
    setOrders(orders.filter((x) => x.id !== o.id));
  };

  const closeOrder = () => { setShowOrder(false); setDone(null); };

  return (
    <DocViewer title="Haponsオンラインストア" onClose={onClose}>
      {/* ヒーロー */}
      <div style={{ background: `linear-gradient(135deg, ${C.primaryDark} 0%, ${C.primary} 70%, #E0A800 130%)`, borderRadius: 18, padding: "18px 16px", display: "flex", alignItems: "center", gap: 14, marginBottom: 14, boxShadow: "0 4px 14px rgba(155,0,0,0.25)" }}>
        <div style={{ flex: 1, color: "#fff", minWidth: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.5, color: C.accent }}>MANILA HAPONS</div>
          <div style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.25, margin: "2px 0 6px" }}>Online Store</div>
          <div style={{ fontSize: 12, opacity: 0.9, lineHeight: 1.6 }}>20周年記念グッズ<br />価格はすべてペソ（P）です</div>
        </div>
        <div style={{ width: 92, height: 92, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.25)" }}>
          <img src="/store/ball.webp" alt="Manila Hapons 20th Anniversary" style={{ width: 80, height: 80, objectFit: "contain" }} />
        </div>
      </div>

      {/* 商品一覧 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {items.map((p) => {
          const k = selectedKey(p);
          const needSize = k === null;
          const left = needSize ? 0 : stock[k] || 0;
          const soldOutAll = totalStock(p) === 0;
          const inCart = needSize ? 0 : cart[k] || 0;
          const btnDisabled = soldOutAll || (!needSize && (left === 0 || inCart >= left));
          return (
            <div key={p.id} style={{ ...S.card, padding: 0, marginBottom: 0, overflow: "hidden", display: "flex", flexDirection: "column", opacity: soldOutAll ? 0.75 : 1 }}>
              <div style={{ position: "relative", aspectRatio: "1 / 1", background: "#fff", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={p.img} alt={p.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: p.fit || "contain", display: "block", padding: p.fit === "contain" ? 0 : 6, boxSizing: "border-box" }} />
                {soldOutAll && (
                  <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ background: C.textMuted, color: "#fff", fontWeight: 900, fontSize: 12, letterSpacing: 1, padding: "5px 12px", borderRadius: 6, transform: "rotate(-8deg)" }}>SOLD OUT</span>
                  </div>
                )}
              </div>
              <div style={{ padding: "10px 10px 12px", display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 900, color: C.text, lineHeight: 1.35 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.45, minHeight: 32 }}>{p.spec}</div>
                <div style={{ fontSize: 17, fontWeight: 900, color: C.primary }}>{peso(p.price)}</div>
                {p.variants.length > 1 && (
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                    {p.variants.map((v) => {
                      const on = v.key === k; const out = (stock[v.key] || 0) === 0;
                      return (
                        <button key={v.key} disabled={out} onClick={() => { setSel({ ...sel, [p.id]: v.key }); setSizeWarn({ ...sizeWarn, [p.id]: false }); }}
                          style={{ padding: "4px 10px", borderRadius: 16, border: `1.5px solid ${on ? C.primary : C.border}`, background: on ? C.primary : C.card, color: on ? "#fff" : out ? "#C9B5B5" : C.text, fontSize: 12, fontWeight: 800, cursor: out ? "not-allowed" : "pointer", textDecoration: out ? "line-through" : "none", fontFamily: "inherit" }}>{v.label}</button>
                      );
                    })}
                  </div>
                )}
                {needSize && sizeWarn[p.id] && !soldOutAll ? (
                  <div style={{ fontSize: 12, fontWeight: 800, color: C.danger }}>⚠ サイズを選択してください</div>
                ) : (
                  <div style={{ fontSize: 11, fontWeight: 700, color: soldOutAll ? C.textMuted : needSize ? C.textMuted : left === 0 ? C.textMuted : left <= 10 ? "#B26A00" : C.success }}>
                    {soldOutAll ? "売り切れ" : needSize ? "サイズを選んでください" : left === 0 ? "売り切れ" : left <= 10 ? `残り ${left} 点` : "在庫あり"}
                  </div>
                )}
                <button disabled={btnDisabled} onClick={() => { if (needSize) setSizeWarn({ ...sizeWarn, [p.id]: true }); else changeQty(k, 1); }}
                  style={{ ...S.btn(btnDisabled ? "ghost" : "primary", "sm"), marginTop: "auto", width: "100%", padding: "8px 0", opacity: btnDisabled ? 0.45 : 1, cursor: btnDisabled ? "not-allowed" : "pointer" }}>
                  {soldOutAll || (!needSize && left === 0) ? "売り切れ" : inCart > 0 ? `カートに追加（${inCart}）` : "カートに入れる"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 管理者メニュー */}
      {isAdmin && (() => {
        const pending = orders.filter((o) => !o.delivered);
        const delivered = orders.filter((o) => o.delivered);
        const orderCard = (o) => (
          <div key={o.id} style={{ border: `1.5px solid ${o.delivered ? C.border : C.accent}`, borderRadius: 12, padding: "10px 12px", marginBottom: 8, background: o.delivered ? C.bg : "#FFFBEA" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                <span style={{ ...S.badge(o.delivered ? C.success : "#B26A00"), flexShrink: 0 }}>{o.delivered ? "引渡し済" : "未引渡"}</span>
                <span style={{ fontSize: 15, fontWeight: 900, color: C.text, overflowWrap: "anywhere" }}>{o.customer}</span>
              </div>
              <div style={{ fontSize: 11, color: C.textMuted, flexShrink: 0 }}>{o.created_at ? new Date(o.created_at).toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }) : ""}</div>
            </div>
            <div style={{ marginTop: 6 }}>
              {(o.items || []).map((it, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13, color: C.text, marginTop: 2 }}>
                  <span>{it.name} × {it.qty}</span><span style={{ color: C.textMuted }}>{peso(it.price * it.qty)}</span>
                </div>
              ))}
            </div>
            {o.note && <div style={{ fontSize: 12, color: C.textMuted, marginTop: 6, overflowWrap: "anywhere" }}>📝 {o.note}</div>}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, paddingTop: 8, borderTop: `1px dashed ${C.border}` }}>
              <div style={{ fontSize: 15, fontWeight: 900, color: C.primary }}>合計 {peso(o.total)}</div>
              <div style={{ display: "flex", gap: 6 }}>
                {o.delivered ? (
                  <button onClick={() => setDelivered(o.id, false)} style={{ padding: "6px 10px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.card, color: C.textMuted, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>取り消し</button>
                ) : (
                  <button onClick={() => setDelivered(o.id, true)} style={{ ...S.btn("primary", "sm"), padding: "7px 14px" }}>✓ 引き渡す</button>
                )}
                <button onClick={() => deleteOrder(o)} style={{ padding: "6px 10px", borderRadius: 8, border: "none", background: C.border, color: C.textMuted, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>削除</button>
              </div>
            </div>
            {o.delivered && o.delivered_at && <div style={{ fontSize: 11, color: C.textMuted, marginTop: 4 }}>引渡し日：{new Date(o.delivered_at).toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" })}</div>}
          </div>
        );
        return (
          <div style={{ ...S.card, marginTop: 18, borderLeft: `4px solid ${C.accent}` }}>
            <div style={{ fontSize: 14, fontWeight: 900, color: C.text, marginBottom: 12 }}>⚙ 管理者メニュー</div>

            {/* 在庫一覧 */}
            <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 6 }}>📦 在庫一覧</div>
            {!editMode ? (
              <div>
                <div style={{ border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden", marginBottom: 8 }}>
                  {STORE_VARIANTS.map((v, i) => {
                    const n = stock[v.key] || 0;
                    return (
                      <div key={v.key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "7px 12px", background: i % 2 ? C.bg : C.card, fontSize: 13 }}>
                        <span style={{ color: C.text }}>{lineName(v)}</span>
                        <span style={{ fontWeight: 900, color: n === 0 ? C.danger : n <= 5 ? "#B26A00" : C.text }}>{n === 0 ? "0（売り切れ）" : n}</span>
                      </div>
                    );
                  })}
                </div>
                <button style={{ ...S.btn("accent", "sm"), width: "100%" }} onClick={startEditStock}>在庫数を編集する</button>
              </div>
            ) : (
              <div>
                {STORE_VARIANTS.map((v) => (
                  <div key={v.key} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <div style={{ flex: 1, fontSize: 13, color: C.text }}>{lineName(v)}</div>
                    <input type="number" inputMode="numeric" min="0" value={editStock[v.key] ?? 0} onChange={(e) => setEditStock({ ...editStock, [v.key]: e.target.value })}
                      style={{ ...S.input, width: 80, marginBottom: 0, textAlign: "center", padding: "6px 8px" }} />
                  </div>
                ))}
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setEditMode(false)}>キャンセル</button>
                  <button style={{ ...S.btn("primary"), flex: 2 }} onClick={saveStock}>在庫を保存</button>
                </div>
              </div>
            )}

            {/* 注文一覧 */}
            <div style={{ fontSize: 13, fontWeight: 800, color: C.text, margin: "18px 0 8px" }}>📋 注文一覧　<span style={{ color: pending.length > 0 ? "#B26A00" : C.textMuted }}>未引渡 {pending.length}件</span></div>
            {pending.length === 0 && <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 8 }}>未引渡の注文はありません</div>}
            {pending.map(orderCard)}
            {delivered.length > 0 && (
              <div>
                <button onClick={() => setShowDelivered(!showDelivered)} style={{ width: "100%", padding: "8px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.card, color: C.textMuted, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", marginBottom: 8 }}>
                  {showDelivered ? "▲ 引渡し済を隠す" : `▼ 引渡し済を表示（${delivered.length}件）`}
                </button>
                {showDelivered && delivered.map(orderCard)}
              </div>
            )}
          </div>
        );
      })()}

      {/* カートバー */}
      {cartCount > 0 && !showOrder && (
        <div style={{ position: "sticky", bottom: 12, marginTop: 16 }}>
          <button onClick={() => setShowOrder(true)}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, background: C.primary, color: "#fff", border: "none", borderRadius: 14, padding: "14px 18px", boxShadow: "0 6px 18px rgba(155,0,0,0.35)", cursor: "pointer", fontFamily: "inherit" }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>🛒 カート（{cartCount}点）</span>
            <span style={{ fontSize: 15, fontWeight: 900 }}>{peso(cartTotal)}　注文へ ›</span>
          </button>
        </div>
      )}

      {/* 注文シート */}
      {(showOrder || done) && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 300, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ background: C.card, borderRadius: "20px 20px 0 0", padding: 22, width: "100%", maxWidth: 480, maxHeight: "90vh", overflowY: "auto", boxSizing: "border-box" }}>
            {done ? (
              <div>
                <div style={{ textAlign: "center", fontSize: 40 }}>🎉</div>
                <h3 style={{ margin: "6px 0 4px", fontSize: 17, fontWeight: 900, color: C.text, textAlign: "center" }}>ご注文を送信しました</h3>
                <div style={{ fontSize: 13, color: C.textMuted, textAlign: "center", lineHeight: 1.7, marginBottom: 12 }}>{done.customer} さん、ありがとうございます。<br />受け渡し方法などは幹事からご案内します。</div>
                <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 12px", marginBottom: 14 }}>
                  {done.items.map((it, i) => (<div key={i} style={{ fontSize: 13, color: C.text, marginBottom: 2 }}>・{it.name} × {it.qty}</div>))}
                  <div style={{ fontSize: 15, fontWeight: 900, color: C.primary, marginTop: 6 }}>合計 {peso(done.total)}</div>
                </div>
                <button style={{ ...S.btn("primary"), width: "100%" }} onClick={closeOrder}>閉じる</button>
              </div>
            ) : (
              <div>
                <h3 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 900, color: C.text }}>🛒 ご注文内容</h3>
                {cartLines.map((l) => (
                  <div key={l.key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
                    <img src={l.v.product.img} alt="" style={{ width: 46, height: 46, objectFit: "contain", borderRadius: 8, border: `1px solid ${C.border}`, background: "#fff", flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 800, color: C.text }}>{lineName(l.v)}</div>
                      <div style={{ fontSize: 12, color: C.textMuted }}>{peso(l.v.product.price)} × {l.qty} = <strong style={{ color: C.primary }}>{peso(l.v.product.price * l.qty)}</strong></div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <button onClick={() => changeQty(l.key, -1)} style={{ width: 28, height: 28, borderRadius: 14, border: `1.5px solid ${C.border}`, background: C.card, fontSize: 16, fontWeight: 900, cursor: "pointer", color: C.text }}>−</button>
                      <span style={{ minWidth: 18, textAlign: "center", fontWeight: 900, fontSize: 14 }}>{l.qty}</span>
                      <button onClick={() => changeQty(l.key, 1)} disabled={l.qty >= (stock[l.key] || 0)} style={{ width: 28, height: 28, borderRadius: 14, border: `1.5px solid ${C.border}`, background: C.card, fontSize: 16, fontWeight: 900, cursor: "pointer", color: C.text, opacity: l.qty >= (stock[l.key] || 0) ? 0.35 : 1 }}>＋</button>
                    </div>
                  </div>
                ))}
                {cartLines.length === 0 && <div style={{ padding: 16, textAlign: "center", color: C.textMuted, fontSize: 13 }}>カートは空です</div>}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "12px 0 14px" }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: C.text }}>合計</span>
                  <span style={{ fontSize: 20, fontWeight: 900, color: C.primary }}>{peso(cartTotal)}</span>
                </div>
                <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>お名前（必須）</label>
                <input style={S.input} value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="例：山田 太郎（お子さまの名前でも可）" />
                <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>備考（任意）</label>
                <textarea style={{ ...S.input, minHeight: 64, resize: "vertical" }} value={note} onChange={(e) => setNote(e.target.value)} placeholder="例：次の練習日に受け取り希望" />
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={closeOrder}>戻る</button>
                  <button style={{ ...S.btn("primary"), flex: 2 }} onClick={submitOrder} disabled={sending || cartLines.length === 0}>{sending ? "送信中..." : "注文を送信する"}</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </DocViewer>
  );
}

// ── DOCS TAB ──
function DocsTab({ isAdmin, onOpenImportant, onOpenRules, onOpenRugbyRules, onOpenResults, onOpenEntryForms, onOpenMJSPass, onOpenClubSong, onOpenMinutes }) {
  return (
    <div style={S.content}>
      <h2 style={S.sectionTitle}>📋 クラブ資料</h2>
      <div onClick={onOpenImportant} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", borderLeft: `4px solid ${C.primary}` }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.sakuraLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>📌</div>
        <div><div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginBottom: 2 }}>Hapons重要事項</div><div style={{ fontSize: 12, color: C.textMuted }}>チームの重要なお知らせ・決まり事</div></div>
        <div style={{ marginLeft: "auto", color: C.textMuted, fontSize: 18 }}>›</div>
      </div>
      <div onClick={onOpenRules} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", borderLeft: `4px solid ${C.sakura}` }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.sakuraLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🌸</div>
        <div><div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginBottom: 2 }}>Rules & Guidelines</div><div style={{ fontSize: 12, color: C.textMuted }}>クラブのルールとガイドライン</div></div>
        <div style={{ marginLeft: "auto", color: C.textMuted, fontSize: 18 }}>›</div>
      </div>
      <div onClick={onOpenRugbyRules} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", borderLeft: `4px solid ${C.jr}` }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.jrLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🏉</div>
        <div><div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginBottom: 2 }}>ラグビーのルール</div><div style={{ fontSize: 12, color: C.textMuted }}>初心者向けガイド・タグラグビー保護者向けガイド</div></div>
        <div style={{ marginLeft: "auto", color: C.textMuted, fontSize: 18 }}>›</div>
      </div>
      <div onClick={onOpenResults} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", borderLeft: `4px solid ${C.primary}` }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.sakuraLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🏆</div>
        <div><div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginBottom: 2 }}>戦績（試合結果）</div><div style={{ fontSize: 12, color: C.textMuted }}>試合結果・大会成績</div></div>
        <div style={{ marginLeft: "auto", color: C.textMuted, fontSize: 18 }}>›</div>
      </div>
      <div onClick={onOpenMinutes} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", borderLeft: `4px solid ${C.primary}` }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.sakuraLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>📋</div>
        <div><div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginBottom: 2 }}>幹事会議事録</div><div style={{ fontSize: 12, color: C.textMuted }}>幹事会の議事録一覧</div></div>
        <div style={{ marginLeft: "auto", color: C.textMuted, fontSize: 18 }}>›</div>
      </div>
      <div onClick={onOpenEntryForms} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", borderLeft: `4px solid ${C.jr}` }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.jrLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>📝</div>
        <div><div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginBottom: 2 }}>入部書類</div><div style={{ fontSize: 12, color: C.textMuted }}>入部届・参加同意書のダウンロード</div></div>
        <div style={{ marginLeft: "auto", color: C.textMuted, fontSize: 18 }}>›</div>
      </div>
      <div onClick={onOpenMJSPass} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", borderLeft: `4px solid ${C.primary}` }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.sakuraLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🏫</div>
        <div><div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginBottom: 2 }}>MJSパス＆スティッカー申請</div><div style={{ fontSize: 12, color: C.textMuted }}>MJS ID・CAR STICKERの申請方法</div></div>
        <div style={{ marginLeft: "auto", color: C.textMuted, fontSize: 18 }}>›</div>
      </div>
      <div onClick={onOpenClubSong} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", borderLeft: `4px solid ${C.accent}` }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.accent + "25", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🎵</div>
        <div><div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginBottom: 2 }}>部歌</div><div style={{ fontSize: 12, color: C.textMuted }}>Manila Hapons 部歌の歌詞</div></div>
        <div style={{ marginLeft: "auto", color: C.textMuted, fontSize: 18 }}>›</div>
      </div>
    </div>
  );
}

function HomeTab({ announcements, loading, isAdmin, onOpenImportant, onOpenRules, onOpenEntryForms, onOpenMJSPass, onOpenClubSong, onOpenMinutes, onOpenStore }) {
  const latest = announcements.slice(0, 3);
  const today = new Date().toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric", weekday: "long" });
  const [pendingOrders, setPendingOrders] = useState(0); // 管理者用：未引渡のストア注文数
  useEffect(() => {
    if (!isAdmin) return;
    supabase.from("store_orders").select("id", { count: "exact", head: true }).eq("delivered", false).then(({ count }) => setPendingOrders(count || 0));
  }, [isAdmin]);
  const [photos, setPhotos] = useState([]);
  const [currentPhoto, setCurrentPhoto] = useState(null);
  const [showPhotoManager, setShowPhotoManager] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    const { data } = await supabase.storage.from("hapons-photos").list("", { sortBy: { column: "created_at", order: "desc" } });
    if (data && data.length > 0) {
      setPhotos(data);
      const random = data[Math.floor(Math.random() * data.length)];
      const { data: urlData } = supabase.storage.from("hapons-photos").getPublicUrl(random.name);
      setCurrentPhoto(urlData.publicUrl);
    }
  };

  const uploadPhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const fileName = `photo_${Date.now()}_${file.name}`;
    await supabase.storage.from("hapons-photos").upload(fileName, file);
    await fetchPhotos();
    setUploading(false);
  };

  const deletePhoto = async (name) => {
    if (!window.confirm("この写真を削除しますか？")) return;
    await supabase.storage.from("hapons-photos").remove([name]);
    await fetchPhotos();
    if (photos.length <= 1) setCurrentPhoto(null);
  };

  const getPhotoUrl = (name) => {
    const { data } = supabase.storage.from("hapons-photos").getPublicUrl(name);
    return data.publicUrl;
  };

  return (
    <div style={S.content}>
      {/* ヘッダーカード（写真 or ロゴ） */}
      <div style={{ ...S.card, background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, color: "#fff", marginBottom: 16, textAlign: "center", padding: "0", overflow: "hidden", position: "relative" }}>
        {currentPhoto ? (
          <img src={currentPhoto} alt="Manila Hapons" style={{ width: "100%", height: 200, objectFit: "cover", display: "block" }} />
        ) : (
          <div style={{ padding: "20px 16px" }}>
            <img src={LOGO_SRC} alt="Manila Hapons Rugby" style={{ width: 130, height: "auto", marginBottom: 10 }} />
          </div>
        )}
        <div style={{ padding: "10px 16px", background: "rgba(0,0,0,0.3)" }}>
          <div style={{ fontSize: 11, opacity: 0.8, letterSpacing: "0.06em" }}>{today}</div>
        </div>
        {isAdmin && (
          <button onClick={() => setShowPhotoManager(true)} style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,0.5)", border: "none", borderRadius: 8, padding: "4px 10px", color: "#fff", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
            📷 写真管理
          </button>
        )}
      </div>

      {/* 写真管理モーダル */}
      {showPhotoManager && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ background: C.card, borderRadius: "20px 20px 0 0", padding: "24px 20px", width: "100%", maxWidth: 480, maxHeight: "80vh", overflowY: "auto", boxShadow: "0 -8px 40px rgba(0,0,0,0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: C.text }}>📷 ホーム写真管理</h3>
              <button onClick={() => setShowPhotoManager(false)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: C.textMuted }}>✕</button>
            </div>
            <p style={{ fontSize: 12, color: C.textMuted, marginBottom: 14, lineHeight: 1.6 }}>
              アップロードした写真がホーム画面にランダムで表示されます。
            </p>
            <input ref={fileInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={uploadPhoto} />
            <button style={{ ...S.btn("primary"), width: "100%", marginBottom: 16 }} onClick={() => fileInputRef.current.click()} disabled={uploading}>
              {uploading ? "アップロード中..." : "📤 写真をアップロード"}
            </button>
            {photos.length === 0 && <div style={{ textAlign: "center", color: C.textMuted, fontSize: 13, padding: 20 }}>写真がありません</div>}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {photos.map((p) => (
                <div key={p.name} style={{ position: "relative", borderRadius: 10, overflow: "hidden" }}>
                  <img src={getPhotoUrl(p.name)} alt={p.name} style={{ width: "100%", height: 120, objectFit: "cover", display: "block" }} />
                  <button onClick={() => deletePhoto(p.name)} style={{ position: "absolute", top: 4, right: 4, background: "rgba(155,0,0,0.85)", border: "none", borderRadius: 6, padding: "3px 8px", color: "#fff", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
                    削除
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ ...S.sectionTitle, margin: 0 }}>最新のお知らせ</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {(SHOW_STORE_BUTTON || isAdmin) && (
            <button
              onClick={onOpenStore}
              style={{ position: "relative", display: "flex", alignItems: "center", gap: 6, background: C.accent, border: "none", borderRadius: 20, padding: "7px 14px", color: C.primaryDark, fontSize: 12, fontWeight: 800, cursor: "pointer", boxShadow: "0 1px 4px rgba(155,0,0,0.2)" }}>
              🛍 ストア{!SHOW_STORE_BUTTON && <span style={{ fontSize: 9, fontWeight: 700, opacity: 0.7 }}>（管理者のみ）</span>}
              {isAdmin && pendingOrders > 0 && (
                <span style={{ position: "absolute", top: -6, right: -6, minWidth: 18, height: 18, borderRadius: 9, background: C.primary, color: "#fff", fontSize: 11, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px", boxSizing: "border-box", border: "2px solid #fff" }}>{pendingOrders}</span>
              )}
            </button>
          )}
          <button
            onClick={() => { window.location.href = "https://www.youtube.com/@ManilaHapons"; }}
            style={{ display: "flex", alignItems: "center", gap: 6, background: "#FF0000", border: "none", borderRadius: 20, padding: "7px 14px", color: "#fff", fontSize: 12, fontWeight: 800, cursor: "pointer" }}>
            ▶ YouTube
          </button>
        </div>
      </div>
      {loading && <Loading />}
      {!loading && latest.length === 0 && <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13 }}>お知らせはありません</div>}
      {latest.map((a) => (
        <div key={a.id} style={{ ...S.card, borderLeft: a.important ? `4px solid ${C.accent}` : `1px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 4 }}>
            {a.important && <span style={S.badge(C.primary)}>重要</span>}
            <span style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{a.title}</span>
          </div>
          <div style={{ fontSize: 13, color: C.textMuted, margin: "0 0 4px", lineHeight: 1.6, overflowWrap: "anywhere", wordBreak: "break-word" }} onClick={handleAutoLinkClick} dangerouslySetInnerHTML={{ __html: autoLink(a.body) }} />
          <span style={{ fontSize: 11, color: C.textMuted }}>{a.date}</span>
        </div>
      ))}

      <h2 style={{ ...S.sectionTitle, marginTop: 8 }}>Haponsの基本方針</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 8 }}>
        <div style={{ ...S.card, borderLeft: `4px solid ${C.primary}`, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 28, flexShrink: 0 }}>🏉</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 2 }}>ラグビーを楽しむ</div>
            <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>勝敗より楽しむことを最優先に。大人もJrも、ラグビーの楽しさを共有します。</div>
          </div>
        </div>
        <div style={{ ...S.card, borderLeft: `4px solid ${C.jr}`, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 28, flexShrink: 0 }}>⭐</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 2 }}>子どもと大人が一緒に楽しむ</div>
            <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>Jr・大人・保護者が交流し、世代を超えてラグビーを楽しめる場所を目指します。</div>
          </div>
        </div>
        <div style={{ ...S.card, borderLeft: `4px solid ${C.success}`, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 28, flexShrink: 0 }}>🌏</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 2 }}>ラグビーを広める・繋ぐ</div>
            <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>次世代へラグビーの楽しさを伝え、フィリピンでのラグビー文化の継承に取り組みます。</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// お知らせ本文内のリンクをタップした時の処理。
// iOS Safari/Chrome では dangerouslySetInnerHTML 等で動的に挿入した
// <a target="_blank"> が単純タップで反応しない（長押し→新しいタブでは開ける）
// という既知の癖があるため、target="_blank" には頼らず、タップ時にJSで
// 同一タブ内へ明示的に遷移させる。
const handleAutoLinkClick = (e) => {
  const anchor = e.target.closest("a");
  if (anchor && anchor.href) {
    e.preventDefault();
    window.location.href = anchor.href;
  }
};

// URLを自動リンク化（不可視文字を除去し、既存リンクにもスタイルを補う）
const autoLink = (html) => {
  if (!html) return "";
  // コピペ等で紛れ込む不可視文字（ゼロ幅スペース・BOM・語結合子など）を除去
  const cleaned = html.replace(/[\u200B\u200C\u200D\u2060\uFEFF]/g, "");
  return cleaned
    .split(/(<a\b[^>]*>.*?<\/a>)/gis)
    .map((part) => {
      if (/^<a\b/i.test(part)) {
        // 既存リンク：色を補って必ずリンクらしく見せる（targetは付けない＝同一タブ遷移）
        let a = part.replace(/\s+target\s*=\s*(["'])_blank\1/i, "");
        if (!/\bstyle\s*=/i.test(a)) a = a.replace(/^<a\b/i, '<a style="color:#1E88E5;word-break:break-all;"');
        return a;
      }
      return part.replace(
        /(https?:\/\/[^\s<>"]+)/g,
        '<a href="$1" style="color:#1E88E5;word-break:break-all;">$1</a>'
      );
    })
    .join("");
};

// ── ANNOUNCEMENTS TAB ──
function AnnouncementsTab({ isAdmin, announcements, setAnnouncements, loading }) {
  const [editing, setEditing] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formState, setFormState] = useState({ title: "", date: "", important: false });
  const [bodyValue, setBodyValue] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [expandedIds, setExpandedIds] = useState({});

  const openAdd = () => { setFormState({ title: "", date: "", important: false }); setBodyValue(""); setShowAdd(true); };
  const openEdit = (a) => { setFormState({ title: a.title, date: a.date, important: a.important }); setBodyValue(a.body || ""); setEditing(a); };

  const save = async () => {
    setSaving(true);
    const payload = { title: formState.title, body: bodyValue, date: formState.date || new Date().toISOString().slice(0, 10), important: !!formState.important };
    if (showAdd) {
      const { data } = await supabase.from("announcements").insert([payload]).select();
      if (data) setAnnouncements([data[0], ...announcements]);
    } else {
      await supabase.from("announcements").update(payload).eq("id", editing.id);
      setAnnouncements(announcements.map((i) => i.id === editing.id ? { ...i, ...payload } : i));
    }
    setSaving(false); setEditing(null); setShowAdd(false);
  };

  const del = async (id) => {
    if (!window.confirm("削除しますか？")) return;
    await supabase.from("announcements").delete().eq("id", id);
    setAnnouncements(announcements.filter((i) => i.id !== id));
  };

  const displayAnnouncements = showAll ? announcements : announcements.slice(0, 10);

  return (
    <div style={S.content}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ ...S.sectionTitle, margin: 0 }}>お知らせ</h2>
        {isAdmin && <button style={S.btn("accent", "sm")} onClick={openAdd}>＋ 投稿</button>}
      </div>
      {loading && <Loading />}
      {!loading && announcements.length === 0 && <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13 }}>お知らせはありません</div>}
      {displayAnnouncements.map((a) => (
        <div key={a.id} style={{ ...S.card, borderLeft: a.important ? `4px solid ${C.accent}` : `1px solid ${C.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: C.text, flex: 1, marginRight: 8 }}>{a.title}</span>
            {a.important && <span style={S.badge(C.primary)}>重要</span>}
          </div>
          <div style={{
            fontSize: 13, color: C.textMuted, margin: "0 0 4px", lineHeight: 1.7,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: expandedIds[a.id] ? "unset" : 4,
            WebkitBoxOrient: "vertical",
            overflowWrap: "anywhere", wordBreak: "break-word",
          }} onClick={handleAutoLinkClick} dangerouslySetInnerHTML={{ __html: autoLink(a.body) }} />
          {a.body && a.body.length > 200 && (
            <button onClick={() => setExpandedIds((prev) => ({ ...prev, [a.id]: !prev[a.id] }))}
              style={{ background: "none", border: "none", color: C.primary, fontSize: 12, fontWeight: 700, cursor: "pointer", padding: "0 0 6px" }}>
              {expandedIds[a.id] ? "▲ 閉じる" : "▼ もっと見る"}
            </button>
          )}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: C.textMuted }}>{a.date}</span>
            {isAdmin && <div style={{ display: "flex", gap: 6 }}>
              <button style={S.btn("ghost", "sm")} onClick={() => openEdit(a)}>編集</button>
              <button style={S.btn("danger", "sm")} onClick={() => del(a.id)}>削除</button>
            </div>}
          </div>
        </div>
      ))}
      {!loading && announcements.length > 10 && (
        <button onClick={() => setShowAll(!showAll)}
          style={{ width: "100%", padding: "10px", borderRadius: 10, border: `1.5px solid ${C.border}`, background: C.card, color: C.primary, fontSize: 13, fontWeight: 700, cursor: "pointer", marginTop: 4 }}>
          {showAll ? "▲ 閉じる" : `▼ 全て表示（残り${announcements.length - 10}件）`}
        </button>
      )}
      {(showAdd || editing) && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ background: C.card, borderRadius: "20px 20px 0 0", padding: "24px 20px", width: "100%", maxWidth: 480, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 -8px 40px rgba(0,0,0,0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: C.text }}>お知らせを{editing ? "編集" : "投稿"}</h3>
              <button onClick={() => { setShowAdd(false); setEditing(null); }} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: C.textMuted }}>✕</button>
            </div>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>タイトル</label>
            <input style={S.input} value={formState.title} onChange={(e) => setFormState({ ...formState, title: e.target.value })} placeholder="タイトルを入力" />
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>内容</label>
            <RichTextEditor value={bodyValue} onChange={setBodyValue} />
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: C.text, marginBottom: 16, cursor: "pointer" }}>
              <input type="checkbox" checked={!!formState.important} onChange={(e) => setFormState({ ...formState, important: e.target.checked })} />重要なお知らせとしてマーク
            </label>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => { setShowAdd(false); setEditing(null); }}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={save}>保存する</button>
            </div>
          </div>
        </div>
      )}
      {saving && <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ background: C.card, borderRadius: 12, padding: "16px 24px", fontSize: 14, fontWeight: 700 }}>保存中...</div></div>}
    </div>
  );
}

// ── MEMBERS TAB ──
function MembersTab({ isAdmin }) {
  const [activeTab, setActiveTab] = useState("adult");
  const [members, setMembers] = useState([]);
  const [jrMembers, setJrMembers] = useState([]);
  const [supporters, setSupporters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [clickY, setClickY] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const [m, j, s] = await Promise.all([
        supabase.from("members").select("*").order("created_at"),
        supabase.from("jr_members").select("*").order("created_at"),
        supabase.from("supporters").select("*").order("join_date", { ascending: false }),
      ]);
      if (m.data) setMembers(m.data);
      if (j.data) setJrMembers(j.data);
      if (s.data) setSupporters(s.data);
      setLoading(false);
    };
    fetchAll();
  }, []);

  const posColors = { PR: "#CC1F1F", HO: "#CC1F1F", LO: "#1E88E5", FL: "#2E7D32", NO8: "#2E7D32", SH: "#D4A800", SO: "#8E24AA", CTR: "#00ACC1", WTB: "#F4511E", FB: "#6D4C41" };
  const isAdult = activeTab === "adult";
  const isSupporter = activeTab === "supporter";
  const table = isAdult ? "members" : isSupporter ? "supporters" : "jr_members";
  const list = isAdult ? members : isSupporter ? supporters : jrMembers;
  const setList = isAdult ? setMembers : isSupporter ? setSupporters : setJrMembers;

  // 生年月日から年齢を自動計算
  const calcAge = (birthDate) => {
    if (!birthDate) return null;
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  };

  const adultFields = [
    { key: "position", label: "Position" },
    { key: "name_jp", label: "名前" },
    { key: "name_en", label: "Name" },
    { key: "birth_date", label: "生年月日", type: "date" },
    { key: "phone", label: "電話番号" },
    { key: "mjs_id_submitted", label: "MJS ID 提出済み", type: "checkbox" },
  ];

  const jrFields = [
    { key: "name_jp", label: "名前" },
    { key: "name_en", label: "Name" },
    { key: "grade", label: "学年" },
    { key: "is_mjs_student", label: "MJSの生徒", type: "checkbox" },
    { key: "parent_name", label: "保護者氏名" },
    { key: "phone", label: "電話番号" },
    { key: "waiver_submitted", label: "Waiver提出済み", type: "checkbox" },
  ];

  const supporterFields = [
    { key: "name_jp", label: "名前" },
    { key: "name_en", label: "Name" },
    { key: "phone", label: "電話番号" },
    { key: "join_date", label: "加入日", type: "date" },
    { key: "in_philippines", label: "在比", type: "checkbox" },
  ];

  const fields = isAdult ? adultFields : isSupporter ? supporterFields : jrFields;
  const TOP_POSITIONS = ["Club President", "Captain", "Senior Vice Captain", "Vice Captain", "Assistant Vice Captain"];
  const BOTTOM_POSITIONS = ["Jr Head Coach", "Jr Coach", "PR", "Parent Relation"];
  const posRank = (pos) => {
    const t = TOP_POSITIONS.indexOf(pos);
    if (t >= 0) return t;                 // 上位役職：定義順
    const b = BOTTOM_POSITIONS.indexOf(pos);
    if (b >= 0) return 1000 + b;          // 下位役職：定義順で末尾へ
    return 500;                            // その他（Player・一般メンバー）：中間、登録順
  };
  const sortedList = isAdult ? [...list].sort((a, b) => posRank(a.position) - posRank(b.position)) : list;
  const filtered = sortedList.filter((m) => (m.name_jp || "").includes(search) || (m.name_en || "").toLowerCase().includes(search.toLowerCase()) || (isAdult ? (m.position || "").includes(search) : (m.grade || "").includes(search)));

  const save = async (form) => {
    const { id: _id, created_at: _ca, ...rest } = form;
    const payload = { ...rest };
    // 生年月日から年齢を自動計算（大人のみ）
    if (isAdult) {
      if (form.birth_date) {
        payload.age = calcAge(form.birth_date);
        payload.birth_date = form.birth_date;
      } else {
        payload.age = null;
        payload.birth_date = null;
      }
    }

    if (showAdd) {
      const { data, error } = await supabase.from(table).insert([payload]).select();
      if (error) { alert("保存に失敗しました：" + error.message); return; }
      if (data) setList([...list, data[0]]);
    } else {
      const { error } = await supabase.from(table).update(payload).eq("id", editing.id);
      if (error) { alert("保存に失敗しました：" + error.message); return; }
      setList(list.map((m) => m.id === editing.id ? { ...m, ...payload } : m));
    }
    setEditing(null); setShowAdd(false);
  };

  const del = async (id) => {
    if (!window.confirm("このメンバーを削除しますか？")) return;
    await supabase.from(table).delete().eq("id", id);
    setList(list.filter((m) => m.id !== id));
  };

  const defaultAdult = { position: "", name_jp: "", name_en: "", birth_date: "", phone: "", mjs_id_submitted: false };
  const defaultJr = { name_jp: "", name_en: "", grade: "", is_mjs_student: false, parent_name: "", phone: "", waiver_submitted: false };
  const defaultSupporter = { name_jp: "", name_en: "", phone: "", join_date: "", in_philippines: false };

  return (
    <div style={S.content}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ ...S.sectionTitle, margin: 0 }}>メンバー名簿</h2>
        {isAdmin && <button style={S.btn(isAdult ? "accent" : isSupporter ? "ghost" : "jr", "sm")} onClick={() => setShowAdd(true)}>＋ 追加</button>}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <button onClick={() => { setActiveTab("adult"); setSearch(""); }} style={{ flex: 1, padding: "10px", borderRadius: 10, border: `2px solid ${activeTab === "adult" ? C.primary : C.border}`, background: activeTab === "adult" ? C.sakuraLight : C.card, color: activeTab === "adult" ? C.primary : C.textMuted, fontWeight: 800, fontSize: 12, cursor: "pointer" }}>
          🏉 Hapons<br />{members.length}名
        </button>
        <button onClick={() => { setActiveTab("jr"); setSearch(""); }} style={{ flex: 1, padding: "10px", borderRadius: 10, border: `2px solid ${activeTab === "jr" ? C.jr : C.border}`, background: activeTab === "jr" ? C.jrLight : C.card, color: activeTab === "jr" ? C.jr : C.textMuted, fontWeight: 800, fontSize: 12, cursor: "pointer" }}>
          ⭐ Jr<br />{jrMembers.length}名
        </button>
        <button onClick={() => { setActiveTab("supporter"); setSearch(""); }} style={{ flex: 1, padding: "10px", borderRadius: 10, border: `2px solid ${activeTab === "supporter" ? "#F57C00" : C.border}`, background: activeTab === "supporter" ? "#FFF3E0" : C.card, color: activeTab === "supporter" ? "#F57C00" : C.textMuted, fontWeight: 800, fontSize: 12, cursor: "pointer" }}>
          💛 サポーター<br />{supporters.length}名
        </button>
      </div>

      {loading && <Loading />}
      {!loading && (
        <>
          <input style={{ ...S.input, marginBottom: 10 }} placeholder="🔍 名前・ポジション・学年で検索" value={search} onChange={(e) => setSearch(e.target.value)} />
          <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 10 }}>{filtered.length}名 / 全{list.length}名</div>

          {filtered.length === 0 && <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13 }}>メンバーが登録されていません</div>}
          {filtered.map((m) => (
            <div key={m.id} style={{ ...S.card, borderLeft: `4px solid ${isAdult ? C.primary : C.jr}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 15, fontWeight: 800, color: C.text }}>{m.name_jp}</span>
                    {m.name_en && <span style={{ fontSize: 12, color: C.textMuted }}>{m.name_en}</span>}
                    {isAdult && m.position && <span style={S.badge(posColors[m.position] || C.textMuted)}>{m.position}</span>}
                    {!isAdult && m.grade && <span style={S.badge(C.jr)}>{m.grade}</span>}
                  </div>
                  <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.8 }}>
                    {isAdult && (m.age || m.birth_date) && <span>年齢：{m.birth_date ? calcAge(m.birth_date) : m.age}歳　</span>}
                    {isAdmin && m.phone && <><a href={`tel:${m.phone}`} style={{ color: C.primary, fontWeight: 700, textDecoration: "none" }}>📞 {m.phone}</a><br /></>}
                    {isAdult
                      ? <span style={{ color: m.mjs_id_submitted ? C.success : C.danger, fontWeight: 700 }}>{m.mjs_id_submitted ? "✓ MJS ID提出済" : "⚠ MJS ID未提出"}</span>
                      : isSupporter ? <>{m.join_date && <span>加入日：{m.join_date}　</span>}{m.in_philippines && <span style={{ color: C.success, fontWeight: 700 }}>🇵🇭 在比</span>}</>
                      : <>👤 {m.parent_name}　<span style={{ color: m.is_mjs_student ? C.success : C.textMuted, fontWeight: 700 }}>{m.is_mjs_student ? "🏫 MJS生徒" : "MJS以外"}</span>　<span style={{ color: m.waiver_submitted ? C.success : C.danger, fontWeight: 700 }}>{m.waiver_submitted ? "✓ Waiver提出済" : "⚠ Waiver未提出"}</span></>
                    }
                    {/* 兄弟表示（保護者名が同じJrをグループ表示） */}
                    {!isAdult && m.parent_name && (() => {
                      const siblings = jrMembers.filter((j) => j.parent_name === m.parent_name && j.id !== m.id);
                      return siblings.length > 0 ? (
                        <div style={{ marginTop: 4 }}>
                          <span style={{ ...S.badge(C.jr) }}>👨‍👩‍👧‍👦 {siblings.map((s) => s.name_jp).join("・")}と同グループ</span>
                        </div>
                      ) : null;
                    })()}
                  </div>
                </div>
                {isAdmin && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
                    <button style={S.btn("ghost", "sm")} onClick={(e) => { setEditing(m); setClickY(e.clientY); }}>編集</button>
                    <button style={S.btn("danger", "sm")} onClick={() => del(m.id)}>削除</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </>
      )}

      {editing && <EditModal title={`${isAdult ? "メンバー" : isSupporter ? "サポーター" : "Jrメンバー"}を編集`} fields={fields} data={editing} onSave={save} onClose={() => setEditing(null)} clickY={clickY} />}
      {showAdd && <EditModal title={`新規${isAdult ? "メンバー" : isSupporter ? "サポーター" : "Jrメンバー"}追加`} fields={fields} data={isAdult ? defaultAdult : isSupporter ? defaultSupporter : defaultJr} onSave={save} onClose={() => setShowAdd(false)} />}
    </div>
  );
}

// ── ATTENDANCE PANEL ──
function AttendancePanel({ event, onClose, myGroup, isAdmin }) {
  const [members, setMembers] = useState([]);
  const [jrMembers, setJrMembers] = useState([]);
  const [supporters, setSupporters] = useState([]);
  const [attendances, setAttendances] = useState([]);
  const [absences, setAbsences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("adult");
  const [showRemaining, setShowRemaining] = useState(false);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  // 片づけ＆準備当番：
  // ・通常のローテーションは名簿順に完全に一周させる（回数は見ない＝新入部員ばかりに
  //   偏らないようにする）。1回の練習につき2人。
  //   開始位置は「同じ種別のイベントを日付順に並べた中でのこの練習の順番」から機械的に
  //   計算する（＝練習日に連動して自動的に進む。パネルを開いた順番には左右されない）。
  // ・当番本人が欠席のため「次に送る」を押した時だけ、その人の名簿順の直後から
  //   順に（他方のスロットが占有中の人はスキップしつつ）候補を2人集め、その中で
  //   片づけ回数が少ない方に送る（例：3番と4番が候補なら回数の少ない方を選ぶ）。
  // 次の役職は当番対象外
  const CLEANUP_EXEMPT = ["Jr Head Coach", "Jr Coach", "PR", "Parent Relation"];
  const [dutyAssignments, setDutyAssignments] = useState([]); // この練習の duty_assignments（最大2件）
  const [reassignTarget, setReassignTarget] = useState(null); // 管理者が手動で担当者を変更中の duty_assignments 行
  const [reassignName, setReassignName] = useState("");
  const dutyEnsured = useRef(false);

  // 名簿順（役職順→登録順）での当番対象者リスト。ローテーションの基準になる並びで、
  // 回数では並べ替えない。
  const dutyRoster = () => [...members].filter((m) => !CLEANUP_EXEMPT.includes(m.position))
    .sort((a, b) => posRank(a.position) - posRank(b.position) || String(a.id).localeCompare(String(b.id)));

  // 表示用：回数が少ない順（次に回ってきやすい順の目安として）
  const dutyEligible = () => [...dutyRoster()].sort((a, b) => (a.cleanup_count || 0) - (b.cleanup_count || 0));

  // この練習の当番がまだ決まっていなければ、日付順の並びから機械的に開始位置を計算して
  // 2人を自動指名してDBに保存する。
  // （以前は「次はどこから」という共有ポインタを使っていたが、パネルを開く順番に結果が
  //   左右されてしまう問題があった。日付そのものから計算することで、練習日に正しく連動する）
  const ensureDutyAssignments = async (currentMembers, existingAssignments) => {
    if (existingAssignments.length >= 2 || dutyEnsured.current) return;
    dutyEnsured.current = true;
    const roster = [...currentMembers].filter((m) => !CLEANUP_EXEMPT.includes(m.position))
      .sort((a, b) => posRank(a.position) - posRank(b.position) || String(a.id).localeCompare(String(b.id)));
    if (roster.length === 0) return;
    // 同じ種別（練習／試合／イベント／幹事会）のイベントを日付順に並べ、その中でこのイベントが
    // 何番目か（0始まり）を求める。これが「名簿を何人分進めるか」の基準になる。
    const { data: sameTypeEvents } = await supabase.from("events")
      .select("id, date, time")
      .eq("type", event.type)
      .order("date").order("time").order("id");
    const list = sameTypeEvents && sameTypeEvents.length > 0 ? sameTypeEvents : [event];
    let rank = list.findIndex((e) => e.id === event.id);
    if (rank < 0) rank = list.length; // 念のため見つからない場合は末尾扱い
    const slotCount = Math.min(2, roster.length);
    const startIdx = (((rank * slotCount) % roster.length) + roster.length) % roster.length;
    const picked = Array.from({ length: slotCount }, (_, i) => roster[(startIdx + i) % roster.length]);
    const rows = picked.map((m, i) => ({ event_id: event.id, slot: i + 1, original_member: m.name_jp, member_name: m.name_jp, skipped_names: "", done: false }));
    const { data, error } = await supabase.from("duty_assignments").insert(rows).select();
    if (error || !data) {
      if (error) console.error("duty_assignments insert failed:", error);
      if (error && isAdmin) alert("当番の自動指名に失敗しました（管理者向け表示）：" + error.message);
      return;
    }
    setDutyAssignments(data);
  };

  // 当番本人が欠席のため、次の人に当番を渡す。
  // その人の名簿順の直後から順に（他方のスロット担当者は除く）候補を2人集め、
  // 片づけ＆準備の回数が少ない方に送る。
  const passDuty = async (assignment) => {
    const roster = dutyRoster();
    if (roster.length === 0) return;
    const otherSlotNames = new Set(dutyAssignments.filter((d) => d.id !== assignment.id).map((d) => d.member_name));
    const skipped = new Set((assignment.skipped_names || "").split(",").map((s) => s.trim()).filter(Boolean));
    const startPos = roster.findIndex((m) => m.name_jp === assignment.member_name);
    const candidates = [];
    const seen = new Set();
    for (let step = 1; step <= roster.length && candidates.length < 2; step++) {
      const cand = roster[((startPos < 0 ? 0 : startPos) + step) % roster.length];
      if (!cand || seen.has(cand.name_jp)) continue;
      seen.add(cand.name_jp);
      if (cand.name_jp === assignment.member_name) continue;
      if (otherSlotNames.has(cand.name_jp)) continue;
      if (skipped.has(cand.name_jp)) continue;
      candidates.push(cand);
    }
    if (candidates.length === 0) { alert("交代できる方が見つかりませんでした。管理者にご連絡ください。"); return; }
    // 候補の中で片づけ＆準備の回数が少ない方（同数なら名簿順が先の方）を選ぶ
    const next = candidates.reduce((best, c) => (c.cleanup_count || 0) < (best.cleanup_count || 0) ? c : best, candidates[0]);
    const newSkipped = [...skipped, assignment.member_name].join(",");
    const { data, error } = await supabase.from("duty_assignments")
      .update({ member_name: next.name_jp, skipped_names: newSkipped })
      .eq("id", assignment.id).select();
    if (error) { alert("交代の保存に失敗しました：" + error.message); return; }
    if (data) setDutyAssignments((prev) => prev.map((d) => d.id === assignment.id ? data[0] : d));
  };

  // 管理者が「完了」をON/OFFし、実際に行った人の回数をカウント
  const toggleDutyDone = async (assignment) => {
    if (!isAdmin) return;
    const newDone = !assignment.done;
    const { data, error } = await supabase.from("duty_assignments")
      .update({ done: newDone, done_at: newDone ? new Date().toISOString() : null })
      .eq("id", assignment.id).select();
    if (error) { alert("更新に失敗しました：" + error.message); return; }
    if (data) setDutyAssignments((prev) => prev.map((d) => d.id === assignment.id ? data[0] : d));
    const member = members.find((m) => m.name_jp === assignment.member_name);
    if (member) {
      const newCount = Math.max(0, (member.cleanup_count || 0) + (newDone ? 1 : -1));
      setMembers((prev) => prev.map((m) => m.id === member.id ? { ...m, cleanup_count: newCount } : m));
      await supabase.from("members").update({ cleanup_count: newCount }).eq("id", member.id);
    }
  };

  // 管理者が「当日できなかったので実際は別の人がやった」等の理由で、担当者を直接変更する
  const startReassign = (assignment) => { setReassignTarget(assignment); setReassignName(assignment.member_name); };
  const saveReassign = async () => {
    if (!reassignTarget || !reassignName) return;
    if (reassignName === reassignTarget.member_name) { setReassignTarget(null); return; }
    const skipped = [...(reassignTarget.skipped_names || "").split(",").map((s) => s.trim()).filter(Boolean), reassignTarget.member_name].join(",");
    const { data, error } = await supabase.from("duty_assignments")
      .update({ member_name: reassignName, skipped_names: skipped })
      .eq("id", reassignTarget.id).select();
    if (error) { alert("変更に失敗しました：" + error.message); return; }
    if (data) setDutyAssignments((prev) => prev.map((d) => d.id === reassignTarget.id ? data[0] : d));
    setReassignTarget(null);
  };

  // スワイプでタブ切替（右スワイプ→Jr、左スワイプ→サポーター を含む循環移動）
  const TAB_ORDER = ["adult", "jr", "supporter"];
  const handleTouchStart = (e) => {
    e.stopPropagation();
    touchStartX.current = e.changedTouches[0].clientX;
    touchStartY.current = e.changedTouches[0].clientY;
  };
  const handleTouchEnd = (e) => {
    e.stopPropagation();
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    // 横移動が縦移動より大きく、かつ一定距離を超えたときだけ反応（縦スクロールと誤認しない）
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    const idx = TAB_ORDER.indexOf(activeTab);
    if (dx > 0) {
      // 右スワイプ → 次のタブ（大人→Jr→サポーター→大人）
      setActiveTab(TAB_ORDER[(idx + 1) % TAB_ORDER.length]);
    } else {
      // 左スワイプ → 前のタブ（大人→サポーター→Jr→大人）
      setActiveTab(TAB_ORDER[(idx - 1 + TAB_ORDER.length) % TAB_ORDER.length]);
    }
  };

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const [m, j, s, a, ab, d] = await Promise.all([
        supabase.from("members").select("*").order("created_at"),
        supabase.from("jr_members").select("id, name_jp, grade, parent_name").order("created_at"),
        supabase.from("supporters").select("id, name_jp").order("join_date", { ascending: true }),
        supabase.from("attendances").select("*").eq("event_id", event.id),
        supabase.from("absences").select("*").eq("event_id", event.id),
        supabase.from("duty_assignments").select("*").eq("event_id", event.id).order("slot"),
      ]);
      if (m.data) setMembers(m.data);
      if (j.data) setJrMembers(j.data);
      if (s.data) setSupporters(s.data);
      if (a.data) setAttendances(a.data);
      if (ab.data) setAbsences(ab.data);
      if (d.data) setDutyAssignments(d.data);
      setLoading(false);
      if (m.data) await ensureDutyAssignments(m.data, d.data || []);
    };
    fetchAll();
  }, [event.id]);

  const getCommittedStatus = (name, type) => {
    if (attendances.some((a) => a.member_name === name && a.member_type === type)) return "attend";
    const ab = absences.find((a) => a.member_name === name && a.member_type === type);
    if (ab) return ab.status === "undecided" ? "undecided" : "absent";
    return "none";
  };

  const getStatus = (name, type) => getCommittedStatus(name, type);

  // Jr補助フラグ（大人の参加者のみ）: attendances.jr_helper に保存
  const isJrHelper = (name) => {
    const att = attendances.find((a) => a.member_name === name && a.member_type === "adult");
    return !!(att && att.jr_helper);
  };

  const toggleJrHelper = async (name) => {
    const att = attendances.find((a) => a.member_name === name && a.member_type === "adult");
    if (!att) return; // 参加登録済みの大人のみ対象
    const newVal = !att.jr_helper;
    // stateを即座に更新
    setAttendances((prev) => prev.map((a) =>
      (a.member_name === name && a.member_type === "adult") ? { ...a, jr_helper: newVal } : a
    ));
    // IDではなく「イベント＋名前」で更新（参加登録直後の temp_ 状態でも実レコードに届く）
    const persist = async () => await supabase
      .from("attendances")
      .update({ jr_helper: newVal })
      .eq("event_id", event.id).eq("member_name", name).eq("member_type", "adult")
      .select();
    let { data, error } = await persist();
    // 参加登録がまだDBに反映されていない場合は、少し待って一度だけ再試行
    if (!error && (!data || data.length === 0)) {
      await new Promise((r) => setTimeout(r, 600));
      ({ data, error } = await persist());
    }
    if (error) {
      alert("Jr補助の保存に失敗しました：" + error.message + "\n（attendancesテーブルに jr_helper 列があるかご確認ください）");
    }
  };

  const cycleStatus = async (name, type, forceStatus = null) => {
    const current = getCommittedStatus(name, type);
    const next = forceStatus || (current === "none" ? "attend" : current === "attend" ? "undecided" : current === "undecided" ? "absent" : "none");

    // stateを即座に更新
    if (next === "attend") {
      setAttendances((prev) => [...prev.filter((a) => !(a.member_name === name && a.member_type === type)), { event_id: event.id, member_name: name, member_type: type, id: `temp_${Date.now()}` }]);
      setAbsences((prev) => prev.filter((a) => !(a.member_name === name && a.member_type === type)));
    } else if (next === "absent" || next === "undecided") {
      setAbsences((prev) => [...prev.filter((a) => !(a.member_name === name && a.member_type === type)), { event_id: event.id, member_name: name, member_type: type, status: next, id: `temp_${Date.now()}` }]);
      setAttendances((prev) => prev.filter((a) => !(a.member_name === name && a.member_type === type)));
    } else {
      setAttendances((prev) => prev.filter((a) => !(a.member_name === name && a.member_type === type)));
      setAbsences((prev) => prev.filter((a) => !(a.member_name === name && a.member_type === type)));
    }

    // Supabaseに保存
    const att = attendances.find((a) => a.member_name === name && a.member_type === type);
    const ab = absences.find((a) => a.member_name === name && a.member_type === type);
    if (att && !String(att.id).startsWith("temp_")) await supabase.from("attendances").delete().eq("id", att.id);
    if (ab && !String(ab.id).startsWith("temp_")) await supabase.from("absences").delete().eq("id", ab.id);

    if (next === "attend") {
      const { data } = await supabase.from("attendances").insert([{ event_id: event.id, member_name: name, member_type: type }]).select();
      if (data) setAttendances((prev) => [...prev.filter((a) => !(a.member_name === name && a.member_type === type)), data[0]]);
    } else if (next === "absent" || next === "undecided") {
      const { data } = await supabase.from("absences").insert([{ event_id: event.id, member_name: name, member_type: type, status: next }]).select();
      if (data) setAbsences((prev) => [...prev.filter((a) => !(a.member_name === name && a.member_type === type)), data[0]]);
    }
  };

  const TOP_POSITIONS = ["Club President", "Captain", "Senior Vice Captain", "Vice Captain", "Assistant Vice Captain"];
  const BOTTOM_POSITIONS = ["Jr Head Coach", "Jr Coach", "PR", "Parent Relation"];
  const posRank = (pos) => {
    const t = TOP_POSITIONS.indexOf(pos);
    if (t >= 0) return t;                 // 上位役職：定義順
    const b = BOTTOM_POSITIONS.indexOf(pos);
    if (b >= 0) return 1000 + b;          // 下位役職：定義順で末尾へ
    return 500;                            // その他（Player・一般メンバー）：中間、登録順
  };
  const sortedMembers = [...members].sort((a, b) => posRank(a.position) - posRank(b.position));

  const jrUnits = jrMembers.map((m) => ({
    key: `ind_${m.id}`, label: m.name_jp,
    subLabel: m.parent_name ? `👨‍👩‍👧‍👦 ${m.parent_name}` : (m.grade || ""),
  }));

  // バナーはリアルタイム計算
  const adultAttending = sortedMembers.filter((m) => getStatus(m.name_jp, "adult") === "attend").map((m) => m.name_jp);
  const jrAttending = jrMembers.filter((m) => getStatus(m.name_jp, "jr") === "attend").map((m) => m.name_jp);
  const supporterAttending = supporters.filter((m) => getStatus(m.name_jp, "supporter") === "attend").map((m) => m.name_jp);
  const totalAttending = adultAttending.length + jrAttending.length + supporterAttending.length;
  const adultAbsent = sortedMembers.filter((m) => getStatus(m.name_jp, "adult") === "absent").length;
  const jrAbsent = jrMembers.filter((m) => getStatus(m.name_jp, "jr") === "absent").length;
  const supporterAbsent = supporters.filter((m) => getStatus(m.name_jp, "supporter") === "absent").length;
  const adultUndecided = sortedMembers.filter((m) => getStatus(m.name_jp, "adult") === "undecided").length;
  const jrUndecided = jrMembers.filter((m) => getStatus(m.name_jp, "jr") === "undecided").length;
  const supporterUndecided = supporters.filter((m) => getStatus(m.name_jp, "supporter") === "undecided").length;
  const adultUnresponded = sortedMembers.filter((m) => getStatus(m.name_jp, "adult") === "none").length;
  const jrUnresponded = jrMembers.filter((m) => getStatus(m.name_jp, "jr") === "none").length;
  const supporterUnresponded = supporters.filter((m) => getStatus(m.name_jp, "supporter") === "none").length;

  const statusBtnStyle = (status, isPend) => ({
    padding: "5px 12px", borderRadius: 20, border: "none", fontWeight: 700, fontSize: 12, cursor: "pointer", flexShrink: 0,
    background: status === "attend" ? (isPend ? C.success : "#2E7D3220") : status === "absent" ? (isPend ? C.danger : "#CC1F1F15") : status === "undecided" ? (isPend ? "#E65100" : "#E6510015") : C.border,
    color: status === "attend" ? (isPend ? "#fff" : C.success) : status === "absent" ? (isPend ? "#fff" : C.danger) : status === "undecided" ? (isPend ? "#fff" : "#E65100") : C.textMuted,
  });

  const cardStyle = (status) => ({
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "12px 14px", borderRadius: 10, marginBottom: 6,
    background: status === "attend" ? "#2E7D3210" : status === "absent" ? "#CC1F1F08" : status === "undecided" ? "#E6510008" : C.card,
    border: status === "attend" ? `2px solid ${C.success}` : status === "absent" ? `2px solid ${C.danger}` : status === "undecided" ? `2px solid #E65100` : `1.5px solid ${C.border}`,
  });

  const statusText = (status) => status === "attend" ? "✓ 参加" : status === "absent" ? "✗ 欠席" : status === "undecided" ? "？ 未定" : "未登録";

  const jrHelperBtnStyle = (on) => ({
    padding: "5px 10px", borderRadius: 20, border: `1.5px solid ${on ? C.jr : C.border}`,
    fontWeight: 700, fontSize: 12, cursor: "pointer", flexShrink: 0, minWidth: 40,
    background: on ? C.jrLight : C.card, color: on ? C.jr : C.textMuted, fontFamily: "inherit",
  });

  const renderMember = (name, subLabel, type, key) => {
    const status = getStatus(name, type);
    const isPend = false;
    return (
      <div key={key} style={cardStyle(status)}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{name}</div>
          <div style={{ fontSize: 11, color: status === "attend" ? C.success : status === "absent" ? C.danger : C.textMuted, fontWeight: status !== "none" ? 700 : 400 }}>
            {subLabel}
          </div>
          {type === "adult" && (() => {
            const duty = dutyAssignments.find((d) => d.member_name === name);
            if (!duty) return null;
            return (
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 5, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: "#fff", background: C.jr, borderRadius: 20, padding: "2px 9px" }}>🧹準備＆片づけ</span>
                {isAdmin && (
                  <button onClick={() => toggleDutyDone(duty)}
                    style={{ padding: "2px 9px", borderRadius: 20, border: `1.5px solid ${duty.done ? C.success : C.border}`, background: duty.done ? C.success : "#fff", color: duty.done ? "#fff" : C.textMuted, fontSize: 10, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>
                    {duty.done ? "✓ 完了済" : "完了にする"}
                  </button>
                )}
                {status === "absent" && !duty.done && (
                  <button onClick={() => passDuty(duty)}
                    style={{ padding: "2px 9px", borderRadius: 20, border: "none", background: C.danger, color: "#fff", fontSize: 10, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>
                    欠席のため次に送る →
                  </button>
                )}
                {isAdmin && !duty.done && (
                  <button onClick={() => startReassign(duty)}
                    style={{ padding: "2px 9px", borderRadius: 20, border: `1.5px solid ${C.border}`, background: "#fff", color: C.textMuted, fontSize: 10, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>
                    ✎ 担当者を変更
                  </button>
                )}
              </div>
            );
          })()}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <button onClick={() => cycleStatus(name, type)} style={{ ...statusBtnStyle(status, isPend), width: 76, boxSizing: "border-box", textAlign: "center" }}>
            {statusText(status)}
          </button>
          {type === "adult" && (
            status === "attend" ? (
              <button onClick={() => toggleJrHelper(name)} style={{ ...jrHelperBtnStyle(isJrHelper(name)), width: 60, boxSizing: "border-box", textAlign: "center" }} title="Jrの練習を見てもよい方はタップ">
                {isJrHelper(name) ? "Jr補助" : "-"}
              </button>
            ) : (
              <div style={{ width: 60, flexShrink: 0 }} />
            )
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div style={{ background: C.bg, borderRadius: "20px 20px 0 0", width: "100%", maxWidth: 480, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 -8px 40px rgba(0,0,0,0.2)" }}>
        <div style={{ background: `linear-gradient(160deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, padding: "14px 20px", borderRadius: "20px 20px 0 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ flex: 1, marginRight: 10 }}>
            <div style={{ color: "#fff", fontSize: 15, fontWeight: 900, marginBottom: 2 }}>{event.title}</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginBottom: 4 }}>{event.date}　{event.time}　参加{totalAttending}名</div>
            <div style={{ marginBottom: 3 }}>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, marginBottom: 2 }}>🏉 大人　出席{adultAttending.length} 欠席{adultAbsent} 未定{adultUndecided} 未回答{adultUnresponded}{adultAttending.some((n) => isJrHelper(n)) ? "　※網掛け＝Jr補助OK" : ""}</div>
              {adultAttending.length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>{adultAttending.map((n) => {
                const helper = isJrHelper(n);
                return (
                  <span key={n} title={helper ? "Jr補助OK" : undefined} style={{
                    background: "rgba(255,255,255,0.2)",
                    backgroundImage: helper ? "repeating-linear-gradient(45deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1.5px, transparent 1.5px, transparent 5px)" : "none",
                    border: helper ? "1px solid rgba(255,255,255,0.85)" : "1px solid transparent",
                    borderRadius: 20, padding: "1px 7px", fontSize: 10, color: "#fff", fontWeight: helper ? 800 : 400,
                  }}>{n}</span>
                );
              })}</div>}
            </div>
            <div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, marginBottom: 2 }}>⭐ Jr　出席{jrAttending.length} 欠席{jrAbsent} 未定{jrUndecided} 未回答{jrUnresponded}</div>
              {jrAttending.length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>{jrAttending.map((n) => <span key={n} style={{ background: "rgba(245,200,0,0.25)", borderRadius: 20, padding: "1px 7px", fontSize: 10, color: "#fff" }}>{n}</span>)}</div>}
            </div>
            {(supporterAttending.length > 0 || supporterAbsent > 0 || supporterUnresponded > 0) && (
            <div style={{ marginTop: 3 }}>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, marginBottom: 2 }}>💛 SP　出席{supporterAttending.length} 欠席{supporterAbsent} 未定{supporterUndecided} 未回答{supporterUnresponded}</div>
              {supporterAttending.length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>{supporterAttending.map((n) => <span key={n} style={{ background: "rgba(255,200,0,0.25)", borderRadius: 20, padding: "1px 7px", fontSize: 10, color: "#fff" }}>{n}</span>)}</div>}
            </div>
            )}
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 8, padding: "6px 12px", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", flexShrink: 0 }}>✕</button>
        </div>

        <div style={{ padding: "16px 16px 32px" }} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          {loading && <Loading />}
          {!loading && (
            <>
              {/* まとめて参加登録 */}
              {myGroup.length > 0 && (() => {
                const STATUS_META = {
                  attend: { label: "参加", color: C.success, bg: "#E8F5E9" },
                  undecided: { label: "未定", color: "#E65100", bg: "#FFF3E0" },
                  absent: { label: "欠席", color: C.danger, bg: "#FFEBEE" },
                  none: { label: "未登録", color: C.textMuted, bg: C.bg },
                };
                const memberStatuses = myGroup.map((name) => {
                  const type = members.find((m) => m.name_jp === name) ? "adult" : "jr";
                  return { name, type, status: getCommittedStatus(name, type) };
                });
                const groupStatuses = memberStatuses.map((m) => m.status);
                const allSame = groupStatuses.every((s) => s === groupStatuses[0]);
                const currentStatus = allSame ? groupStatuses[0] : "none";
                const nextStatus = currentStatus === "none" ? "attend" : currentStatus === "attend" ? "undecided" : currentStatus === "undecided" ? "absent" : "none";
                const btnConfig = {
                  attend: { label: `👨‍👩‍👧‍👦 ${myGroup.join("・")} を全員参加登録`, bg: C.success },
                  undecided: { label: `👨‍👩‍👧‍👦 ${myGroup.join("・")} を全員未定登録`, bg: "#E65100" },
                  absent: { label: `👨‍👩‍👧‍👦 ${myGroup.join("・")} を全員欠席登録`, bg: C.danger },
                  none: { label: `👨‍👩‍👧‍👦 ${myGroup.join("・")} を全員未登録に戻す`, bg: C.textMuted },
                };
                const cfg = btnConfig[nextStatus];
                return (
                  <>
                    {/* グループの現在の登録状況（各メンバーを個別にタップで変更可） */}
                    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 12px", marginBottom: 10 }}>
                      <div style={{ fontSize: 11, fontWeight: 800, color: C.textMuted, marginBottom: 8 }}>
                        👨‍👩‍👧‍👦 グループの登録状況（各ボタンをタップで個別に変更）
                      </div>
                      {allSame && currentStatus !== "none" && (
                        <div style={{ fontSize: 12, fontWeight: 700, color: STATUS_META[currentStatus].color, marginBottom: 8 }}>
                          ✓ 全員 {STATUS_META[currentStatus].label}で登録済み
                        </div>
                      )}
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {memberStatuses.map((m) => (
                          <div key={m.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                            <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{m.name}</span>
                            <button onClick={() => cycleStatus(m.name, m.type)} style={statusBtnStyle(m.status, false)}>
                              {statusText(m.status)}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button onClick={async () => {
                      for (const name of myGroup) {
                        const type = members.find((m) => m.name_jp === name) ? "adult" : "jr";
                        await cycleStatus(name, type, nextStatus);
                      }
                    }}
                      style={{ width: "100%", padding: "12px", borderRadius: 12, border: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: 900, fontSize: 14, color: "#fff", background: cfg.bg, marginBottom: 14 }}>
                      {cfg.label}
                    </button>
                  </>
                );
              })()}
              <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 12 }}>タップ：未登録 → 参加 → 未定 → 欠席 → 未登録　（タップで即時保存）</div>

              {/* 片づけ＆準備当番：名簿順・回数の少ない人から自動で2人指名。
                  欠席登録した本人が「次に送る」を押した時だけ次の人へ交代する。
                  当番本人の表示（タグ・完了ボタン・次に送るボタン）は下の大人一覧の
                  各本人の行に表示される。ここでは今回の当番の名前の要約と、
                  全員の回数一覧だけを示す。 */}
              {dutyAssignments.length > 0 && (
                <div style={{ border: `1.5px solid ${C.jr}`, borderRadius: 12, marginBottom: 14, overflow: "hidden", background: C.jrLight }}>
                  <div style={{ padding: "9px 12px", fontSize: 12, fontWeight: 800, color: C.text }}>
                    🧹 今回の片づけ＆準備当番：{dutyAssignments.map((d) => d.member_name).join("・")}
                  </div>
                  <div onClick={() => setShowRemaining((v) => !v)} style={{ padding: "0 12px 9px", cursor: "pointer", fontSize: 11, color: C.text, fontWeight: 700 }}>
                    👥 全員の当番回数を見る　{showRemaining ? "▲" : "▼"}
                  </div>
                  {showRemaining && (
                    <div style={{ padding: "0 12px 10px", display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {dutyEligible().map((m) => (
                        <span key={m.id} style={{ fontSize: 12, fontWeight: 700, color: C.text, background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: "3px 10px" }}>
                          {m.name_jp}　{m.cleanup_count || 0}回
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                <button onClick={() => setActiveTab("adult")} style={{ flex: 1, padding: "10px", borderRadius: 10, border: `2px solid ${activeTab === "adult" ? C.primary : C.border}`, background: activeTab === "adult" ? C.sakuraLight : C.card, color: activeTab === "adult" ? C.primary : C.textMuted, fontWeight: 800, fontSize: 11, cursor: "pointer" }}>
                  🏉 大人
                </button>
                <button onClick={() => setActiveTab("jr")} style={{ flex: 1, padding: "10px", borderRadius: 10, border: `2px solid ${activeTab === "jr" ? C.jr : C.border}`, background: activeTab === "jr" ? C.jrLight : C.card, color: activeTab === "jr" ? C.jr : C.textMuted, fontWeight: 800, fontSize: 11, cursor: "pointer" }}>
                  ⭐ Jr
                </button>
                <button onClick={() => setActiveTab("supporter")} style={{ flex: 1, padding: "10px", borderRadius: 10, border: `2px solid ${activeTab === "supporter" ? "#F57C00" : C.border}`, background: activeTab === "supporter" ? "#FFF3E0" : C.card, color: activeTab === "supporter" ? "#F57C00" : C.textMuted, fontWeight: 800, fontSize: 11, cursor: "pointer" }}>
                  💛 サポーター
                </button>
              </div>
              {activeTab === "adult" && members.length > 0 && (
                <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 6, padding: "0 14px 6px" }}>
                  <span style={{ width: 76, textAlign: "center", fontSize: 10, fontWeight: 800, color: C.textMuted }}>出欠</span>
                  <span style={{ width: 60, textAlign: "center", fontSize: 10, fontWeight: 800, color: C.jr }}>Jr補助</span>
                </div>
              )}
              {activeTab === "adult" && (members.length === 0
                ? <div style={{ textAlign: "center", color: C.textMuted, fontSize: 13 }}>メンバーが登録されていません</div>
                : sortedMembers.map((m) => renderMember(m.name_jp, (m.position || "") + (!CLEANUP_EXEMPT.includes(m.position) ? `　🧹${m.cleanup_count || 0}回` : ""), "adult", m.id))
              )}
              {activeTab === "jr" && jrUnits.length > 0 && (
                <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", padding: "0 14px 6px" }}>
                  <span style={{ width: 76, textAlign: "center", fontSize: 10, fontWeight: 800, color: C.textMuted }}>出欠</span>
                </div>
              )}
              {activeTab === "jr" && (jrUnits.length === 0
                ? <div style={{ textAlign: "center", color: C.textMuted, fontSize: 13 }}>Jrメンバーが登録されていません</div>
                : jrUnits.map((u) => renderMember(u.label, u.subLabel, "jr", u.key))
              )}
              {activeTab === "supporter" && supporters.length > 0 && (
                <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", padding: "0 14px 6px" }}>
                  <span style={{ width: 76, textAlign: "center", fontSize: 10, fontWeight: 800, color: C.textMuted }}>出欠</span>
                </div>
              )}
              {activeTab === "supporter" && (supporters.length === 0
                ? <div style={{ textAlign: "center", color: C.textMuted, fontSize: 13 }}>サポーターが登録されていません</div>
                : supporters.map((m) => renderMember(m.name_jp, "Supporter", "supporter", m.id))
              )}
            </>
          )}
        </div>
      </div>

      {/* 管理者による当番の担当者変更（当日やむを得ず別の人が対応した場合など） */}
      {reassignTarget && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.card, borderRadius: 20, padding: 28, width: "100%", maxWidth: 380 }}>
            <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 900, color: C.text }}>✎ 担当者を変更</h3>
            <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 14 }}>元の当番：{reassignTarget.member_name}さん</div>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>実際に担当する人</label>
            <select value={reassignName} onChange={(e) => setReassignName(e.target.value)} style={{ ...S.input, marginBottom: 16 }}>
              {dutyRoster().map((m) => <option key={m.id} value={m.name_jp}>{m.name_jp}</option>)}
            </select>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setReassignTarget(null)}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={saveReassign}>この人に変更する</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── SCHEDULE TAB ──
function ScheduleTab({ isAdmin, myGroup = [] }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [showRepeat, setShowRepeat] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [saving, setSaving] = useState(false);

  // 繰り返し登録フォーム
  const [repeatForm, setRepeatForm] = useState({
    title: "通常練習", type: "practice", time: "15:00〜17:00",
    location: "MJS", startDate: "", endDate: "",
    weekdays: [0], // 0=日, 1=月, ..., 6=土
  });

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const { data } = await supabase.from("events").select("*").order("date");
      if (data) setEvents(data.sort((a, b) => {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return (a.time || "").localeCompare(b.time || "");
      }));
      setLoading(false);
    };
    fetch();
  }, []);

  const typeConfig = { practice: { label: "練習", color: "#1E88E5" }, game: { label: "試合", color: C.primary }, event: { label: "イベント", color: "#2E7D32" }, committee: { label: "幹事会", color: "#8E24AA" } };
  const fields = [
    { key: "title", label: "タイトル" },
    { key: "date", label: "日付", type: "date" },
    { key: "time", label: "時間（開始〜終了）", type: "timerange" },
    { key: "location", label: "場所" },
    { key: "type", label: "種別", type: "select", options: Object.entries(typeConfig).map(([v, c]) => ({ value: v, label: c.label })) },
  ];

  const save = async (form) => {
    const { id: _id, created_at: _ca, ...payload } = form;
    if (showAdd) {
      const { data, error } = await supabase.from("events").insert([payload]).select();
      if (error) { alert("保存に失敗しました：" + error.message); return; }
      if (data) setEvents([...events, data[0]].sort((a, b) => a.date !== b.date ? a.date.localeCompare(b.date) : (a.time || '').localeCompare(b.time || '')));
    } else {
      const { error } = await supabase.from("events").update(payload).eq("id", editing.id);
      if (error) { alert("保存に失敗しました：" + error.message); return; }
      setEvents(events.map((e) => e.id === editing.id ? { ...e, ...payload } : e).sort((a, b) => a.date !== b.date ? a.date.localeCompare(b.date) : (a.time || '').localeCompare(b.time || '')));
    }
    setEditing(null); setShowAdd(false);
  };

  // 繰り返し一括登録
  const saveRepeat = async () => {
    if (!repeatForm.startDate || !repeatForm.endDate) { alert("開始日と終了日を入力してください"); return; }
    setSaving(true);
    const start = new Date(repeatForm.startDate);
    const end = new Date(repeatForm.endDate);
    const records = [];
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      if (repeatForm.weekdays.includes(d.getDay())) {
        records.push({
          title: repeatForm.title, type: repeatForm.type,
          time: repeatForm.time, location: repeatForm.location,
          date: d.toISOString().slice(0, 10),
        });
      }
    }
    if (records.length === 0) { alert("指定した期間に該当する曜日がありません"); setSaving(false); return; }
    if (!window.confirm(`${records.length}件のイベントを登録します。よろしいですか？`)) { setSaving(false); return; }
    const { data, error } = await supabase.from("events").insert(records).select();
    if (error) { alert("登録に失敗しました：" + error.message); setSaving(false); return; }
    if (data) setEvents([...events, ...data].sort((a, b) => a.date !== b.date ? a.date.localeCompare(b.date) : (a.time || '').localeCompare(b.time || '')));
    setShowRepeat(false);
    setSaving(false);
  };

  const toggleWeekday = (day) => {
    setRepeatForm((prev) => ({
      ...prev,
      weekdays: prev.weekdays.includes(day) ? prev.weekdays.filter((d) => d !== day) : [...prev.weekdays, day],
    }));
  };

  const del = async (id) => {
    if (!window.confirm("削除しますか？")) return;
    await supabase.from("events").delete().eq("id", id);
    setEvents(events.filter((e) => e.id !== id));
  };

  const [showAll, setShowAll] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((e) => String(e.date).slice(0, 10) >= today);

  // 月別グループ化
  const groupByMonth = (evs) => {
    const groups = {};
    evs.forEach((e) => {
      const key = e.date.slice(0, 7);
      if (!groups[key]) groups[key] = [];
      groups[key].push(e);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  };

  // 日付別グループ化
  const groupByDate = (evs) => {
    const groups = {};
    evs.forEach((e) => {
      const dateKey = String(e.date).slice(0, 10);
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(e);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  };

  const upcomingGrouped = groupByDate(upcoming);
  const displayGroups = showAll ? upcomingGrouped : upcomingGrouped.slice(0, 5);

  const wdays = ["日", "月", "火", "水", "木", "金", "土"];
  const wdayColors = [C.primary, C.text, C.text, C.text, C.text, C.text, "#1565C0"];

  const typeColors = {
    practice: { bg: "#EBF5FF", dateBg: "#DBEAFE", dateColor: "#1E88E5", border: "#1E88E5" },
    game:     { bg: "#FFF0F0", dateBg: C.sakuraLight, dateColor: C.primary, border: C.primary },
    event:    { bg: "#F0FFF4", dateBg: "#DCFCE7", dateColor: "#2E7D32", border: "#2E7D32" },
    committee:{ bg: "#FAF0FF", dateBg: "#F3E8FF", dateColor: "#8E24AA", border: "#8E24AA" },
  };

  const renderEventGroup = (date, evs) => {
    const d = new Date(date);
    const firstTc = typeColors[evs[0].type] || typeColors.practice;
    return (
      <div key={date} style={{ background: C.card, borderRadius: 14, marginBottom: 10, boxShadow: "0 1px 6px rgba(204,31,31,0.07)", border: `1px solid ${C.border}`, display: "flex", overflow: "hidden" }}>
        {/* 日付部分 */}
        <div style={{ minWidth: 54, textAlign: "center", background: firstTc.dateBg, padding: "14px 4px", display: "flex", flexDirection: "column", justifyContent: "center", flexShrink: 0 }}>
          <div style={{ fontSize: 11, color: firstTc.dateColor }}>{d.getMonth() + 1}月</div>
          <div style={{ fontSize: 24, fontWeight: 900, color: firstTc.dateColor, lineHeight: 1 }}>{d.getDate()}</div>
          <div style={{ fontSize: 11, color: firstTc.dateColor }}>({wdays[d.getDay()]})</div>
        </div>
        {/* イベント一覧：複数あれば横並び */}
        <div style={{ flex: 1, display: "flex", flexDirection: evs.length > 1 ? "row" : "column" }}>
          {evs.map((e, idx) => {
            const cfg = typeConfig[e.type] || typeConfig.practice;
            const tc = typeColors[e.type] || typeColors.practice;
            return (
              <div key={e.id} style={{
                flex: 1, padding: "12px 12px 12px 14px",
                borderLeft: "none",
                background: tc.bg,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4, flexWrap: "wrap" }}>
                    <span style={{ ...S.badge(cfg.color) }}>{cfg.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: C.text }}>{e.title}</span>
                  </div>
                  {e.time && <div style={{ fontSize: 11, color: C.textMuted }}>🕐 {e.time}</div>}
                  {e.location && <div style={{ fontSize: 11, color: C.textMuted }}>📍 {e.location}</div>}
                </div>
                <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
                  <button style={{ ...S.btn("primary", "sm"), background: C.success, fontSize: 11, padding: "4px 8px" }} onClick={() => setSelectedEvent(e)}>
                    ✋ 出席登録
                  </button>
                  {isAdmin && <>
                    <button style={{ ...S.btn("ghost", "sm"), fontSize: 11, padding: "4px 8px" }} onClick={() => setEditing(e)}>編集</button>
                    <button style={{ ...S.btn("danger", "sm"), fontSize: 11, padding: "4px 8px" }} onClick={() => del(e.id)}>削除</button>
                  </>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div style={S.content}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ ...S.sectionTitle, margin: 0 }}>スケジュール</h2>
        <div style={{ display: "flex", gap: 6 }}>
          <a href="https://chosei-app.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            <button style={S.btn("ghost", "sm")}>📅 調整くん</button>
          </a>
          {isAdmin && <>
            <button style={S.btn("ghost", "sm")} onClick={() => setShowRepeat(true)}>🔁 繰り返し</button>
            <button style={S.btn("accent", "sm")} onClick={() => setShowAdd(true)}>＋ 追加</button>
          </>}
        </div>
      </div>
      {loading && <Loading />}
      {!loading && upcoming.length === 0 && <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13 }}>予定はありません</div>}

      {!loading && !showAll && (
        <>
          {displayGroups.map(([date, evs]) => renderEventGroup(date, evs))}
          {upcomingGrouped.length > 5 && (
            <button onClick={() => setShowAll(true)}
              style={{ width: "100%", padding: "10px", borderRadius: 10, border: `1.5px solid ${C.border}`, background: C.card, color: C.primary, fontSize: 13, fontWeight: 700, cursor: "pointer", marginTop: 4 }}>
              すべて表示（残り{upcomingGrouped.length - 5}日分）→
            </button>
          )}
        </>
      )}

      {!loading && showAll && (
        <>
          <button onClick={() => setShowAll(false)}
            style={{ width: "100%", padding: "8px", borderRadius: 10, border: `1.5px solid ${C.border}`, background: C.card, color: C.textMuted, fontSize: 12, fontWeight: 700, cursor: "pointer", marginBottom: 12 }}>
            ← 直近5日分のみ表示
          </button>
          {groupByMonth(upcoming).map(([month, evs]) => (
            <div key={month}>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, margin: "12px 0 8px", padding: "6px 12px", background: C.sakuraLight, borderRadius: 8 }}>
                📅 {parseInt(month.slice(5))}月
              </div>
              {groupByDate(evs).map(([date, devs]) => renderEventGroup(date, devs))}
            </div>
          ))}
        </>
      )}

      {editing && <EditModal title="イベントを編集" fields={fields} data={editing} onSave={save} onClose={() => setEditing(null)} />}
      {showAdd && <EditModal title="イベントを追加" fields={fields} data={{ title: "", date: "", time: "", location: "", type: "practice" }} onSave={save} onClose={() => setShowAdd(false)} />}
      {selectedEvent && <AttendancePanel event={selectedEvent} onClose={() => setSelectedEvent(null)} myGroup={myGroup} isAdmin={isAdmin} />}

      {/* 繰り返し登録モーダル */}
      {showRepeat && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ background: C.card, borderRadius: "20px 20px 0 0", padding: "24px 20px", width: "100%", maxWidth: 480, maxHeight: "85vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: C.text }}>🔁 繰り返し登録</h3>
              <button onClick={() => setShowRepeat(false)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: C.textMuted }}>✕</button>
            </div>

            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>タイトル</label>
            <input style={S.input} value={repeatForm.title} onChange={(e) => setRepeatForm({ ...repeatForm, title: e.target.value })} />

            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>種別</label>
            <select style={S.input} value={repeatForm.type} onChange={(e) => setRepeatForm({ ...repeatForm, type: e.target.value })}>
              {Object.entries(typeConfig).map(([v, c]) => <option key={v} value={v}>{c.label}</option>)}
            </select>

            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>時間</label>
            <input style={S.input} value={repeatForm.time} onChange={(e) => setRepeatForm({ ...repeatForm, time: e.target.value })} placeholder="例：15:00〜17:00" />

            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>場所</label>
            <input style={S.input} value={repeatForm.location} onChange={(e) => setRepeatForm({ ...repeatForm, location: e.target.value })} />

            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 8 }}>繰り返す曜日</label>
            <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
              {wdays.map((w, i) => (
                <button key={i} onClick={() => toggleWeekday(i)}
                  style={{ flex: 1, padding: "8px 4px", borderRadius: 8, border: `2px solid ${repeatForm.weekdays.includes(i) ? wdayColors[i] : C.border}`, background: repeatForm.weekdays.includes(i) ? (i === 0 ? C.sakuraLight : i === 6 ? C.jrLight : C.bg) : C.card, color: repeatForm.weekdays.includes(i) ? wdayColors[i] : C.textMuted, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
                  {w}
                </button>
              ))}
            </div>

            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>開始日</label>
            <input style={S.input} type="date" value={repeatForm.startDate} onChange={(e) => setRepeatForm({ ...repeatForm, startDate: e.target.value })} />

            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>終了日</label>
            <input style={S.input} type="date" value={repeatForm.endDate} onChange={(e) => setRepeatForm({ ...repeatForm, endDate: e.target.value })} />

            {repeatForm.startDate && repeatForm.endDate && repeatForm.weekdays.length > 0 && (() => {
              const start = new Date(repeatForm.startDate);
              const end = new Date(repeatForm.endDate);
              let count = 0;
              for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
                if (repeatForm.weekdays.includes(d.getDay())) count++;
              }
              return <div style={{ fontSize: 13, color: C.primary, fontWeight: 700, marginBottom: 12 }}>→ {count}件のイベントが登録されます</div>;
            })()}

            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setShowRepeat(false)}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={saveRepeat} disabled={saving}>
                {saving ? "登録中..." : "一括登録する"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── FEES TAB ──
function FeesTab({ isAdmin }) {
  const [members, setMembers] = useState([]);
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [showMonthModal, setShowMonthModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedFy, setSelectedFy] = useState(null); // 選択中の会計年度（nullなら現年度）
  const [newMonth, setNewMonth] = useState("");
  const [newAmount, setNewAmount] = useState(1000);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [saving, setSaving] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [addTarget, setAddTarget] = useState("");

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const [m, f] = await Promise.all([
        supabase.from("members").select("id, name_jp, position").order("created_at"),
        supabase.from("fees").select("*").order("created_at"),
      ]);
      if (m.data) setMembers(m.data);
      if (f.data) setFees(f.data);
      setLoading(false);
    };
    fetchAll();
  }, []);

  const today = new Date();
  // 部費を徴収しない役職（最初から対象外）
  const FEE_EXEMPT_POSITIONS = ["Jr Head Coach", "Jr Coach", "PR", "Parent Relation"];
  const feeMembers = members.filter((m) => !FEE_EXEMPT_POSITIONS.includes(m.position));
  // 月文字列を数値キーに（"2026年10月" が "2026年9月" より新しく並ぶよう数値比較）
  const monthKey = (monthStr) => {
    const m = monthStr.match(/(\d+)年(\d+)月/);
    return m ? parseInt(m[1]) * 100 + parseInt(m[2]) : 0;
  };
  const allMonths = [...new Set(fees.map((f) => f.month))].sort((a, b) => monthKey(b) - monthKey(a)); // 新しい順

  // 会計年度（9月決算：10月〜翌9月）。月がどの年度に属するかを返す
  const fiscalYearOf = (monthStr) => {
    const m = monthStr.match(/(\d+)年(\d+)月/);
    if (!m) return null;
    const y = parseInt(m[1]), mo = parseInt(m[2]);
    return mo >= 10 ? y : y - 1;
  };
  const fyLabel = (fy) => `${fy}年10月〜${fy + 1}年9月`;
  const fyName = (fy) => `${fy + 1}年度`; // 9月決算：終了年で「◯◯年度」と呼ぶ
  const currentFiscalYear = today.getMonth() >= 9 ? today.getFullYear() : today.getFullYear() - 1;

  // 表示する年度：データにある年度＋現年度のうち、新しい順に直近3年度だけ。それより古い年度は表示しない
  const visibleFiscalYears = [...new Set([currentFiscalYear, ...allMonths.map(fiscalYearOf).filter((v) => v != null)])]
    .sort((a, b) => b - a)
    .slice(0, 3);

  // 直近3年度分の月だけを表示対象にする（それ以前の年度は消える）
  const months = allMonths.filter((mo) => visibleFiscalYears.includes(fiscalYearOf(mo)));

  // 選択中の年度（初期値＝現年度）と、その年度に属する月
  const activeFy = selectedFy != null && visibleFiscalYears.includes(selectedFy) ? selectedFy : currentFiscalYear;
  const fyMonths = months.filter((mo) => fiscalYearOf(mo) === activeFy);

  // 年度ごとの納入済み合計
  const fyTotal = (fy) => fees.filter((f) => f.paid && fiscalYearOf(f.month) === fy).reduce((sum, f) => sum + (f.amount || 0), 0);
  // 現年度（既存表示との互換用）
  const fiscalLabel = fyLabel(currentFiscalYear);
  const yearTotal = fyTotal(currentFiscalYear);

  const getMonthFees = (month) => fees.filter((f) => f.month === month);
  const getMonthSummary = (month) => {
    const mf = getMonthFees(month);
    const paid = mf.filter((f) => f.paid).length;
    const total = mf.length;
    const amount = mf.filter((f) => f.paid).reduce((sum, f) => sum + (f.amount || 0), 0);
    const unitAmount = mf.length > 0 ? mf[0].amount : 0;
    return { paid, total, amount, unitAmount, pct: total > 0 ? Math.round((paid / total) * 100) : 0 };
  };

  const monthFees = selectedMonth ? getMonthFees(selectedMonth) : [];
  const monthAmount = monthFees.length > 0 ? monthFees[0].amount : 0;
  const getRecord = (name) => monthFees.find((f) => f.member_name === name);
  const notInMonth = feeMembers.filter((m) => !monthFees.some((f) => f.member_name === m.name_jp));

  const toggleSelectMember = (name) => setSelectedMembers((prev) =>
    prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
  );
  const selectAll = () => setSelectedMembers(feeMembers.map((m) => m.name_jp));
  const clearAll = () => setSelectedMembers([]);

  const createMonth = async () => {
    if (!newMonth.trim() || selectedMembers.length === 0) { alert("月と対象メンバーを選択してください"); return; }
    setSaving(true);
    const records = selectedMembers.map((name) => ({
      month: newMonth.trim(), amount: Number(newAmount), member_name: name, member_type: "adult", paid: false, paid_date: null,
    }));
    const { data, error } = await supabase.from("fees").insert(records).select();
    if (error) { alert("作成に失敗しました：" + error.message); setSaving(false); return; }
    if (data) { setFees([...fees, ...data]); setSelectedMonth(newMonth.trim()); }
    setShowMonthModal(false); setNewMonth(""); setSelectedMembers([]); setSaving(false);
  };

  const addMemberToMonth = async () => {
    if (!addTarget) return;
    setSaving(true);
    const { data, error } = await supabase.from("fees").insert([{
      month: selectedMonth, amount: monthAmount, member_name: addTarget, member_type: "adult", paid: false, paid_date: null,
    }]).select();
    if (error) { alert("追加に失敗しました：" + error.message); setSaving(false); return; }
    if (data) setFees([...fees, data[0]]);
    setShowAddMember(false); setAddTarget(""); setSaving(false);
  };

  const removeMemberFromMonth = async (name) => {
    if (!window.confirm(`${name} をこの月の部費対象から除外しますか？`)) return;
    const record = getRecord(name);
    if (!record) return;
    await supabase.from("fees").delete().eq("id", record.id);
    setFees(fees.filter((f) => f.id !== record.id));
  };

  const [showPayModal, setShowPayModal] = useState(null); // member_name or null

  const PAYMENT_METHODS = ["現金", "口座振込", "GCash"];
  const METHOD_ICONS = { "現金": "💴", "口座振込": "🏦", "GCash": "📱" };

  const registerPaid = async (name, method) => {
    const record = getRecord(name);
    if (!record) return;
    const newDate = new Date().toISOString().slice(0, 10);
    const { error } = await supabase.from("fees").update({ paid: true, paid_date: newDate, payment_method: method }).eq("id", record.id);
    if (error) { alert("更新に失敗しました：" + error.message); return; }
    setFees(fees.map((f) => f.id === record.id ? { ...f, paid: true, paid_date: newDate, payment_method: method } : f));
    setShowPayModal(null);
  };

  const cancelPaid = async (name) => {
    if (!window.confirm("納入済みを取り消しますか？")) return;
    const record = getRecord(name);
    if (!record) return;
    const { error } = await supabase.from("fees").update({ paid: false, paid_date: null, payment_method: null }).eq("id", record.id);
    if (error) { alert("更新に失敗しました：" + error.message); return; }
    setFees(fees.map((f) => f.id === record.id ? { ...f, paid: false, paid_date: null, payment_method: null } : f));
  };

  const deleteMonth = async (month) => {
    if (!window.confirm(`「${month}」の部費ページを削除しますか？\n\nこの月の全メンバーの納入記録がすべて削除されます。\nこの操作は元に戻せません。`)) return;
    const { error } = await supabase.from("fees").delete().eq("month", month);
    if (error) { alert("削除に失敗しました：" + error.message); return; }
    setFees(fees.filter((f) => f.month !== month));
    if (selectedMonth === month) setSelectedMonth(null);
  };

  const MonthCard = ({ month, onClick }) => {
    const s = getMonthSummary(month);
    return (
      <div onClick={onClick} style={{ ...S.card, cursor: "pointer", borderLeft: `4px solid ${s.pct === 100 ? C.success : C.primary}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: C.text }}>{month}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ fontSize: 15, fontWeight: 900, color: C.primary }}>P{s.amount.toLocaleString()}</div>
            {isAdmin && (
              <button onClick={(e) => { e.stopPropagation(); deleteMonth(month); }}
                style={{ padding: "3px 8px", borderRadius: 6, border: "none", background: "#CC1F1F15", color: C.danger, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>削除</button>
            )}
          </div>
        </div>
        <div style={{ background: C.border, borderRadius: 99, height: 6, overflow: "hidden", marginBottom: 6 }}>
          <div style={{ height: "100%", width: `${s.pct}%`, background: s.pct === 100 ? C.success : C.primary, borderRadius: 99 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.textMuted }}>
          <span>{s.paid}/{s.total}名 納入済　月額P{s.unitAmount.toLocaleString()}</span>
          <span style={{ color: s.pct === 100 ? C.success : C.textMuted, fontWeight: 700 }}>{s.pct}%</span>
        </div>
      </div>
    );
  };

  // 月詳細ページ
  if (selectedMonth) {
    const mf = getMonthFees(selectedMonth);
    const paid = mf.filter((f) => f.paid).length;
    const pct = mf.length > 0 ? Math.round((paid / mf.length) * 100) : 0;
    const totalAmt = mf.filter((f) => f.paid).reduce((sum, f) => sum + (f.amount || 0), 0);

    // 前月・翌月ナビゲーション
    const currentIdx = months.indexOf(selectedMonth);
    const prevMonth = currentIdx < months.length - 1 ? months[currentIdx + 1] : null; // monthsは降順なので+1が前月
    const nextMonth = currentIdx > 0 ? months[currentIdx - 1] : null; // -1が翌月

    return (
      <div style={S.content}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <button onClick={() => setSelectedMonth(null)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: C.primary, padding: 0 }}>←</button>
          <h2 style={{ ...S.sectionTitle, margin: 0, flex: 1 }}>{selectedMonth}</h2>
          {isAdmin && notInMonth.length > 0 && (
            <button style={{ ...S.btn("ghost", "sm") }} onClick={() => setShowAddMember(true)}>＋ 追加</button>
          )}
          {isAdmin && (
            <button style={{ ...S.btn("danger", "sm") }} onClick={() => deleteMonth(selectedMonth)}>削除</button>
          )}
        </div>

        {/* 前月・翌月ナビ */}
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          <button
            onClick={() => setSelectedMonth(nextMonth)}
            disabled={!nextMonth}
            style={{ flex: 1, padding: "8px", borderRadius: 10, border: `1.5px solid ${nextMonth ? C.border : C.border}`, background: nextMonth ? C.card : C.bg, color: nextMonth ? C.primary : C.textMuted, fontSize: 12, fontWeight: 700, cursor: nextMonth ? "pointer" : "default" }}>
            ← {nextMonth || ""}
          </button>
          <button
            onClick={() => setSelectedMonth(prevMonth)}
            disabled={!prevMonth}
            style={{ flex: 1, padding: "8px", borderRadius: 10, border: `1.5px solid ${prevMonth ? C.border : C.border}`, background: prevMonth ? C.card : C.bg, color: prevMonth ? C.primary : C.textMuted, fontSize: 12, fontWeight: 700, cursor: prevMonth ? "pointer" : "default" }}>
            {prevMonth || ""} →
          </button>
        </div>
        <div style={{ ...S.card, background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, color: "#fff", marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 2 }}>納入済み合計</div>
              <div style={{ fontSize: 26, fontWeight: 900 }}>P{totalAmt.toLocaleString()}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>月額 P{monthAmount.toLocaleString()}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 24, fontWeight: 900 }}>{pct}%</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{paid}/{mf.length}名</div>
            </div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 99, height: 8, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: C.accent, borderRadius: 99 }} />
          </div>
          <div style={{ marginTop: 8, fontSize: 12, opacity: 0.8 }}>未納：{mf.length - paid}名</div>
        </div>
        {mf.length === 0 && <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13 }}>対象メンバーがいません</div>}
        {mf.map((f) => (
          <div key={f.id} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: `4px solid ${f.paid ? C.success : C.border}` }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{f.member_name}</div>
              {f.paid
                ? <div style={{ fontSize: 11, color: C.success }}>
                    支払日：{f.paid_date}　{f.payment_method ? `${METHOD_ICONS[f.payment_method] || ""}${f.payment_method}` : ""}
                  </div>
                : <div style={{ fontSize: 11, color: C.textMuted }}>未納入</div>
              }
            </div>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              {isAdmin ? (
                f.paid ? (
                  <button onClick={() => cancelPaid(f.member_name)}
                    style={{ padding: "6px 14px", borderRadius: 20, border: "none", fontWeight: 700, fontSize: 12, cursor: "pointer", background: "#2E7D3220", color: C.success }}>
                    ✓ 納入済
                  </button>
                ) : (
                  <button onClick={() => setShowPayModal(f.member_name)}
                    style={{ padding: "6px 14px", borderRadius: 20, border: "none", fontWeight: 700, fontSize: 12, cursor: "pointer", background: "#CC1F1F20", color: C.danger }}>
                    未納入
                  </button>
                )
              ) : (
                <span style={{ padding: "6px 14px", borderRadius: 20, fontWeight: 700, fontSize: 12, background: f.paid ? "#2E7D3220" : "#CC1F1F20", color: f.paid ? C.success : C.danger }}>
                  {f.paid ? "✓ 納入済" : "未納入"}
                </span>
              )}
              {isAdmin && <button onClick={() => removeMemberFromMonth(f.member_name)} style={{ padding: "4px 8px", borderRadius: 6, border: "none", background: C.border, color: C.textMuted, fontSize: 11, cursor: "pointer" }}>除外</button>}
            </div>
          </div>
        ))}

        {/* 支払方法選択モーダル */}
        {showPayModal && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
            <div style={{ background: C.card, borderRadius: 20, padding: 28, width: "100%", maxWidth: 360 }}>
              <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 900, color: C.text }}>支払方法を選択</h3>
              <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 16 }}>{showPayModal}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                {PAYMENT_METHODS.map((method) => (
                  <button key={method} onClick={() => registerPaid(showPayModal, method)}
                    style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 12, border: `1.5px solid ${C.border}`, background: C.bg, cursor: "pointer", fontFamily: "inherit", fontSize: 15, fontWeight: 700, color: C.text }}>
                    <span style={{ fontSize: 22 }}>{METHOD_ICONS[method]}</span>
                    {method}
                  </button>
                ))}
              </div>
              <button style={{ ...S.btn("ghost"), width: "100%" }} onClick={() => setShowPayModal(null)}>キャンセル</button>
            </div>
          </div>
        )}
        {showAddMember && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <div style={{ background: C.card, borderRadius: "20px 20px 0 0", padding: "24px 20px", width: "100%", maxWidth: 480, maxHeight: "80vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: C.text }}>メンバーを追加</h3>
                <button onClick={() => { setShowAddMember(false); setAddTarget(""); }} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: C.textMuted }}>✕</button>
              </div>

              {/* 名前を直接入力 */}
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>名前を直接入力（退部済みメンバー等）</label>
                <div style={{ display: "flex", gap: 8 }}>
                  <input style={{ ...S.input, marginBottom: 0, flex: 1 }} placeholder="例：橋本 太郎"
                    value={addTarget && !members.some((m) => m.name_jp === addTarget) ? addTarget : ""}
                    onChange={(e) => setAddTarget(e.target.value)} />
                </div>
              </div>

              {/* 区切り */}
              {notInMonth.length > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                  <div style={{ flex: 1, height: 1, background: C.border }} />
                  <span style={{ fontSize: 11, color: C.textMuted, whiteSpace: "nowrap" }}>または名簿から選択</span>
                  <div style={{ flex: 1, height: 1, background: C.border }} />
                </div>
              )}

              {/* 名簿から選択 */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
                {notInMonth.map((m) => (
                  <button key={m.id} onClick={() => setAddTarget(m.name_jp)}
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${addTarget === m.name_jp ? C.primary : C.border}`, background: addTarget === m.name_jp ? C.sakuraLight : C.card, cursor: "pointer", fontFamily: "inherit" }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{m.name_jp}</span>
                    {addTarget === m.name_jp && <span style={{ color: C.primary, fontWeight: 900 }}>✓</span>}
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => { setShowAddMember(false); setAddTarget(""); }}>キャンセル</button>
                <button style={{ ...S.btn("primary"), flex: 2 }} onClick={addMemberToMonth} disabled={!addTarget.trim() || saving}>追加する</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 全履歴ページ
  if (showHistory) {
    return (
      <div style={S.content}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <button onClick={() => setShowHistory(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: C.primary, padding: 0 }}>←</button>
          <h2 style={{ ...S.sectionTitle, margin: 0 }}>支払い履歴（{fyName(activeFy)}）</h2>
        </div>
        {visibleFiscalYears.length >= 2 && (
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {visibleFiscalYears.map((fy) => (
              <button key={fy} onClick={() => setSelectedFy(fy)}
                style={{ padding: "8px 16px", borderRadius: 20, border: `2px solid ${activeFy === fy ? C.primary : C.border}`, background: activeFy === fy ? C.sakuraLight : C.card, color: activeFy === fy ? C.primary : C.textMuted, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
                {fyName(fy)}{fy === currentFiscalYear ? "（今年度）" : ""}
              </button>
            ))}
          </div>
        )}
        <div style={{ ...S.card, background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, color: "#fff", marginBottom: 16 }}>
          <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>年間累計納入額　{fyName(activeFy)}（{fyLabel(activeFy)}）</div>
          <div style={{ fontSize: 28, fontWeight: 900 }}>P{fyTotal(activeFy).toLocaleString()}</div>
          <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>{fyMonths.length}か月分</div>
        </div>
        {fyMonths.length === 0 && <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13 }}>この年度のデータがありません</div>}
        {fyMonths.map((month) => (
          <MonthCard key={month} month={month} onClick={() => { setShowHistory(false); setSelectedMonth(month); }} />
        ))}
      </div>
    );
  }

  // メインページ
  return (
    <div style={S.content}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ ...S.sectionTitle, margin: 0 }}>部費管理</h2>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <a href="https://kanjiro.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            <button style={S.btn("ghost", "sm")}>🎉 幹事郎</button>
          </a>
          {isAdmin && <button style={S.btn("accent", "sm")} onClick={() => { setSelectedMembers(feeMembers.map((m) => m.name_jp)); setShowMonthModal(true); }}>＋ 月を追加</button>}
        </div>
      </div>
      {loading && <Loading />}
      {!loading && (
        <>
          {/* 年度切替ボタン（翌年度以降の月ページが作られると自動で増える） */}
          {visibleFiscalYears.length >= 2 && (
            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
              {visibleFiscalYears.map((fy) => (
                <button key={fy} onClick={() => setSelectedFy(fy)}
                  style={{ padding: "8px 16px", borderRadius: 20, border: `2px solid ${activeFy === fy ? C.primary : C.border}`, background: activeFy === fy ? C.sakuraLight : C.card, color: activeFy === fy ? C.primary : C.textMuted, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
                  {fyName(fy)}{fy === currentFiscalYear ? "（今年度）" : ""}
                </button>
              ))}
            </div>
          )}
          <div style={{ ...S.card, background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`, color: "#fff", marginBottom: 16 }}>
            <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>年間累計納入額　{fyName(activeFy)}（{fyLabel(activeFy)}）</div>
            <div style={{ fontSize: 32, fontWeight: 900, marginBottom: 4 }}>P{fyTotal(activeFy).toLocaleString()}</div>
            <div style={{ fontSize: 12, opacity: 0.7 }}>{fyMonths.length}か月分の記録</div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: C.text }}>月別一覧（{fyName(activeFy)}）</div>
          </div>

          {fyMonths.length === 0 ? (
            <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13, padding: 24 }}>
              {isAdmin ? "「＋ 月を追加」から月を作成してください" : "この年度の部費データがありません"}
            </div>
          ) : (
            fyMonths.map((month) => (
              <MonthCard key={month} month={month} onClick={() => setSelectedMonth(month)} />
            ))
          )}
        </>
      )}

      {showMonthModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ background: C.card, borderRadius: "20px 20px 0 0", padding: "24px 20px", width: "100%", maxWidth: 480, maxHeight: "85vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: C.text }}>月を追加</h3>
              <button onClick={() => setShowMonthModal(false)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: C.textMuted }}>✕</button>
            </div>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>月（例：2026年5月）</label>
            <input style={S.input} placeholder="2026年5月" value={newMonth} onChange={(e) => setNewMonth(e.target.value)} />
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, display: "block", marginBottom: 4 }}>月額（ペソ）</label>
            <input style={S.input} type="number" value={newAmount} onChange={(e) => setNewAmount(e.target.value)} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>対象メンバー（{selectedMembers.length}名）</div>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={selectAll} style={{ fontSize: 11, color: C.primary, background: "none", border: "none", cursor: "pointer", fontWeight: 700 }}>全選択</button>
                <button onClick={clearAll} style={{ fontSize: 11, color: C.textMuted, background: "none", border: "none", cursor: "pointer", fontWeight: 700 }}>クリア</button>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
              {feeMembers.map((m) => (
                <button key={m.id} onClick={() => toggleSelectMember(m.name_jp)}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${selectedMembers.includes(m.name_jp) ? C.primary : C.border}`, background: selectedMembers.includes(m.name_jp) ? C.sakuraLight : C.card, cursor: "pointer", fontFamily: "inherit" }}>
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{m.name_jp}</span>
                    {m.position && <span style={{ fontSize: 11, color: C.textMuted, marginLeft: 8 }}>{m.position}</span>}
                  </div>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${selectedMembers.includes(m.name_jp) ? C.primary : C.border}`, background: selectedMembers.includes(m.name_jp) ? C.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {selectedMembers.includes(m.name_jp) && <span style={{ color: "#fff", fontSize: 12, fontWeight: 900 }}>✓</span>}
                  </div>
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => setShowMonthModal(false)}>キャンセル</button>
              <button style={{ ...S.btn("primary"), flex: 2 }} onClick={createMonth} disabled={saving}>
                {saving ? "作成中..." : `${selectedMembers.length}名で作成する`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── FEES WRAPPER ──
function FeesWrapper({ isAdmin }) {
  const [activeTab, setActiveTab] = useState("adult");
  return (
    <div>
      <div style={{ display: "flex", gap: 0, margin: "12px 16px 0", borderRadius: 12, overflow: "hidden", border: `1.5px solid ${C.border}` }}>
        <button onClick={() => setActiveTab("adult")} style={{ flex: 1, padding: "10px", border: "none", background: activeTab === "adult" ? C.primary : C.card, color: activeTab === "adult" ? "#fff" : C.textMuted, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
          💴 部費
        </button>
        <button onClick={() => setActiveTab("jr")} style={{ flex: 1, padding: "10px", border: "none", borderLeft: `1.5px solid ${C.border}`, background: activeTab === "jr" ? C.jr : C.card, color: activeTab === "jr" ? "#fff" : C.textMuted, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
          ⭐ Jr参加費
        </button>
      </div>
      {activeTab === "adult" && <FeesTab isAdmin={isAdmin} />}
      {activeTab === "jr" && <JrFeesTab isAdmin={isAdmin} />}
    </div>
  );
}

// ── JR FEES TAB ──
function JrFeesTab({ isAdmin }) {
  const [jrMembers, setJrMembers] = useState([]);
  const [events, setEvents] = useState([]);
  const [jrFees, setJrFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [unitFee, setUnitFee] = useState(100); // デフォルトP100
  const [editingFee, setEditingFee] = useState(false);
  const [tempFee, setTempFee] = useState(100);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const [j, e, jf] = await Promise.all([
        supabase.from("jr_members").select("*").order("created_at"),
        supabase.from("events").select("*").eq("type", "practice").order("date", { ascending: false }),
        supabase.from("jr_fees").select("*"),
      ]);
      if (j.data) setJrMembers(j.data);
      if (e.data) setEvents(e.data.filter((ev) => !ev.jr_fee_hidden)); // 参加費一覧から除外された練習は表示しない
      if (jf.data) setJrFees(jf.data);
      setLoading(false);
    };
    fetchAll();
  }, []);

  const [showHistory, setShowHistory] = useState(false);
  const [expandedMonth, setExpandedMonth] = useState(null);
  const [selectedFy, setSelectedFy] = useState(null); // 選択中の会計年度（nullなら現年度）
  const today = new Date().toISOString().slice(0, 10);

  // 会計年度（9月決算：10月〜翌9月）。年度は終了年で「◯◯年度」と呼ぶ
  const fyOfDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.getMonth() >= 9 ? d.getFullYear() : d.getFullYear() - 1;
  };
  const fyLabel = (fy) => `${fy}年10月〜${fy + 1}年9月`;
  const fyName = (fy) => `${fy + 1}年度`;
  const currentFiscalYear = (() => { const t = new Date(); return t.getMonth() >= 9 ? t.getFullYear() : t.getFullYear() - 1; })();
  const visibleFiscalYears = [...new Set([currentFiscalYear, ...events.map((e) => fyOfDate(e.date))])].sort((a, b) => b - a).slice(0, 3);
  const activeFy = selectedFy != null && visibleFiscalYears.includes(selectedFy) ? selectedFy : currentFiscalYear;
  const fyEvents = events.filter((e) => fyOfDate(e.date) === activeFy);

  // 選択年度の練習（今年度＝今日以降4回／他年度＝直近4回）
  const topEvents = activeFy === currentFiscalYear
    ? fyEvents.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4)
    : [...fyEvents].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);

  // 保護者名が同じ → 家族グループ、それ以外は個人
  const getFeeUnits = () => {
    const units = [];
    const processed = new Set();
    jrMembers.forEach((m) => {
      if (processed.has(m.id)) return;
      const siblings = jrMembers.filter((j) => j.parent_name && j.parent_name === m.parent_name && j.id !== m.id);
      if (siblings.length > 0 && m.parent_name) {
        const group = [m, ...siblings];
        group.forEach((g) => processed.add(g.id));
        units.push({ key: `grp_${m.parent_name}`, label: m.parent_name, members: group });
      } else {
        processed.add(m.id);
        units.push({ key: `ind_${m.id}`, label: m.name_jp, members: [m] });
      }
    });
    return units;
  };

  const feeUnits = getFeeUnits();

  // jr_feesの family_id には「その時点でのグループ名（保護者名、または単独のJr本人の名前）」が保存される。
  // 兄弟姉妹を追加すると、それまで単独だった家族が「保護者名のグループ」に変わり、
  // 表示名（label）が変わってしまう。すると過去の支払い記録（旧い名前で保存済み）が
  // 見つからなくなり、全部「不参加」に見えてしまっていた。
  // そこで、1つのグループに対応しうる名前（保護者名・各Jr本人の名前）をまとめて「別名」として扱い、
  // どの名前で保存された記録でも同じグループの支払いとして扱う。
  const aliasesOf = (unit) => new Set([unit.label, ...unit.members.flatMap((m) => [m.name_jp, m.parent_name])].filter(Boolean));
  const unitOfFamilyId = (familyId) => feeUnits.find((u) => aliasesOf(u).has(familyId));
  const recordsOf = (eventId, unit) => {
    const aliases = aliasesOf(unit);
    return jrFees.filter((f) => f.event_id === eventId && aliases.has(f.family_id));
  };
  const isPaid = (eventId, unit) => recordsOf(eventId, unit).length > 0;

  // 保存中の (event_id + label) を記録し、連打による二重登録を防ぐ
  const savingKeys = useRef(new Set());

  const togglePaid = async (eventId, unit) => {
    if (!isAdmin) return;
    const label = unit.label;
    const key = `${eventId}__${label}`;
    if (savingKeys.current.has(key)) return; // 保存中は無視
    savingKeys.current.add(key);
    try {
      const existingRecords = recordsOf(eventId, unit);
      if (existingRecords.length > 0) {
        // 旧い名前で保存された記録や重複があっても、このグループの記録を全て削除して確実に「不参加」に戻す
        const ids = existingRecords.map((f) => f.id);
        await supabase.from("jr_fees").delete().in("id", ids);
        setJrFees((prev) => prev.filter((f) => !ids.includes(f.id)));
      } else {
        const { data } = await supabase.from("jr_fees").insert([{ event_id: eventId, family_id: label, paid: true }]).select();
        if (data) setJrFees((prev) => [...prev, data[0]]);
      }
    } finally {
      savingKeys.current.delete(key);
    }
  };

  // 支払い済みグループ数。同じグループに旧い名前・新しい名前の記録が両方あっても1グループとして数える
  // （どのグループにも対応しない記録＝退会済み・その他/体験 などは、従来どおり1件ずつ数える）
  const getEventPaidCount = (eventId) => new Set(
    jrFees.filter((f) => f.event_id === eventId).map((f) => { const u = unitOfFamilyId(f.family_id); return u ? `unit_${u.key}` : `rec_${f.id}`; })
  ).size;
  const getEventTotal = (eventId) => getEventPaidCount(eventId) * unitFee;
  const wdays = ["日", "月", "火", "水", "木", "金", "土"];

  const [trialName, setTrialName] = useState("");
  const [showTrialInput, setShowTrialInput] = useState(false);

  const removeTrial = async (feeId) => {
    await supabase.from("jr_fees").delete().eq("id", feeId);
    setJrFees(jrFees.filter((f) => f.id !== feeId));
  };

  // この練習を参加費一覧から削除（参加費記録は消すが、日程・出欠には残す）
  const deletePractice = async (eventId) => {
    if (!window.confirm(`この練習を参加費一覧から削除しますか？\n\n・この練習の参加費記録が削除されます\n・参加費一覧から見えなくなります\n（「日程」タブと出欠登録には残ります）\n\nこの操作は元に戻せません。`)) return;
    await supabase.from("jr_fees").delete().eq("event_id", eventId);
    const { error } = await supabase.from("events").update({ jr_fee_hidden: true }).eq("id", eventId);
    if (error) { alert("削除に失敗しました：" + error.message); return; }
    setJrFees(jrFees.filter((f) => f.event_id !== eventId));
    setEvents(events.filter((e) => e.id !== eventId));
    setSelectedEvent(null);
  };

  // その他（体験:も含む両方の形式に対応）
  const getTrialUnits = (eventId) =>
    jrFees.filter((f) => f.event_id === eventId && (String(f.family_id).startsWith("その他:") || String(f.family_id).startsWith("体験:")))
      .map((f) => ({ label: String(f.family_id).replace(/^(その他:|体験:)/, ""), key: f.id }));

  const addTrial = async () => {
    if (!trialName.trim()) return;
    const label = `その他:${trialName.trim()}`;
    const key = `${selectedEvent}__${label}`;
    if (savingKeys.current.has(key)) return; // 連打による二重登録を防ぐ
    savingKeys.current.add(key);
    try {
      const { data } = await supabase.from("jr_fees").insert([{ event_id: selectedEvent, family_id: label, paid: true }]).select();
      if (data) setJrFees((prev) => [...prev, data[0]]);
      setTrialName(""); setShowTrialInput(false);
    } finally {
      savingKeys.current.delete(key);
    }
  };

  // 練習詳細ページ
  if (selectedEvent) {
    const ev = events.find((e) => e.id === selectedEvent);
    const trialUnits = getTrialUnits(selectedEvent);
    const paidCount = getEventPaidCount(selectedEvent);

    // 前回・翌回ナビゲーション（eventsは降順なのでindexが大きい方が古い）
    const currentIdx = events.findIndex((e) => e.id === selectedEvent);
    const prevEvent = currentIdx < events.length - 1 ? events[currentIdx + 1] : null; // 古い
    const nextEvent = currentIdx > 0 ? events[currentIdx - 1] : null; // 新しい

    return (
      <div style={S.content}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <button onClick={() => { setSelectedEvent(null); setShowTrialInput(false); }} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer", color: C.jr, padding: 0 }}>← 参加費管理に戻る</button>
          <h2 style={{ ...S.sectionTitle, margin: 0, color: C.jr, flex: 1 }}>{ev?.title}</h2>
          {isAdmin && (
            <button style={{ ...S.btn("accent", "sm") }} onClick={() => setShowTrialInput(true)}>＋ 追加</button>
          )}
          {isAdmin && (
            <button style={{ ...S.btn("danger", "sm") }} onClick={() => deletePractice(selectedEvent)}>一覧から削除</button>
          )}
        </div>

        {/* 前回・翌回ナビ */}
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          <button onClick={() => { setSelectedEvent(nextEvent?.id); setShowTrialInput(false); }} disabled={!nextEvent}
            style={{ flex: 1, padding: "8px", borderRadius: 10, border: `1.5px solid ${C.border}`, background: nextEvent ? C.card : C.bg, color: nextEvent ? C.jr : C.textMuted, fontSize: 11, fontWeight: 700, cursor: nextEvent ? "pointer" : "default" }}>
            ← {nextEvent ? nextEvent.date.slice(5) : ""}
          </button>
          <button onClick={() => { setSelectedEvent(prevEvent?.id); setShowTrialInput(false); }} disabled={!prevEvent}
            style={{ flex: 1, padding: "8px", borderRadius: 10, border: `1.5px solid ${C.border}`, background: prevEvent ? C.card : C.bg, color: prevEvent ? C.jr : C.textMuted, fontSize: 11, fontWeight: 700, cursor: prevEvent ? "pointer" : "default" }}>
            {prevEvent ? prevEvent.date.slice(5) : ""} →
          </button>
        </div>
        <div style={{ ...S.card, background: `linear-gradient(135deg, ${C.jr} 0%, #0D47A1 100%)`, color: "#fff", marginBottom: 16 }}>
          <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>{ev?.date}（{wdays[new Date(ev?.date).getDay()]}）</div>
          <div style={{ fontSize: 26, fontWeight: 900 }}>P{getEventTotal(selectedEvent).toLocaleString()}</div>
          <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>{paidCount}/{feeUnits.length + trialUnits.length}グループ参加　P{unitFee}×{paidCount}グループ</div>
        </div>

        {/* 登録メンバー */}
        {feeUnits.length === 0 && trialUnits.length === 0 && (
          <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13 }}>Jrメンバーが登録されていません</div>
        )}
        {feeUnits.map((unit) => {
          const paid = isPaid(selectedEvent, unit);
          const feeRecords = recordsOf(selectedEvent, unit);
          return (
            <div key={unit.key} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: `4px solid ${paid ? C.success : C.border}` }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: C.text }}>
                  {unit.members.length > 1 ? `👨‍👩‍👧‍👦 ${unit.label}` : unit.label}
                </div>
                <div style={{ fontSize: 11, color: C.textMuted }}>
                  {unit.members.map((m) => m.name_jp).join("・")}　P{unitFee}
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                {isAdmin ? (
                  <button onClick={() => togglePaid(selectedEvent, unit)}
                    style={{ padding: "6px 14px", borderRadius: 20, border: "none", fontWeight: 700, fontSize: 12, cursor: "pointer", background: paid ? "#2E7D3220" : "#1565C020", color: paid ? C.success : C.jr }}>
                    {paid ? "✓ 参加" : "不参加"}
                  </button>
                ) : (
                  <span style={{ padding: "6px 14px", borderRadius: 20, fontWeight: 700, fontSize: 12, background: paid ? "#2E7D3220" : "#1565C020", color: paid ? C.success : C.jr }}>
                    {paid ? "✓ 参加" : "不参加"}
                  </span>
                )}
                {isAdmin && paid && feeRecords.length > 0 && (
                  <button onClick={async () => {
                    if (!window.confirm(`${unit.label}の参加記録を削除しますか？`)) return;
                    const ids = feeRecords.map((f) => f.id);
                    await supabase.from("jr_fees").delete().in("id", ids);
                    setJrFees((prev) => prev.filter((f) => !ids.includes(f.id)));
                  }}
                    style={{ padding: "4px 8px", borderRadius: 6, border: "none", background: C.border, color: C.textMuted, fontSize: 11, cursor: "pointer" }}>
                    削除
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* その他 */}
        {trialUnits.length > 0 && (
          <div style={{ fontSize: 13, fontWeight: 800, color: C.textMuted, margin: "12px 0 8px" }}>🌟 仮入部/その他</div>
        )}
        {trialUnits.map((t) => (
          <div key={t.key} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: `4px solid ${C.accent}` }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: C.text }}>🌟 {t.label}</div>
              <div style={{ fontSize: 11, color: C.textMuted }}>仮入部/その他　P{unitFee}</div>
            </div>
            {isAdmin && (
              <button onClick={() => removeTrial(t.key)}
                style={{ padding: "4px 10px", borderRadius: 8, border: "none", background: C.border, color: C.textMuted, fontSize: 11, cursor: "pointer" }}>
                削除
              </button>
            )}
          </div>
        ))}

        {isAdmin && showTrialInput && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
            <div style={{ background: C.card, borderRadius: 20, padding: 28, width: "100%", maxWidth: 360 }}>
              <h3 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 900, color: C.text }}>🌟 仮入部/その他を追加</h3>
              <input style={S.input} placeholder="例：田中 花子" value={trialName} onChange={(e) => setTrialName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTrial()} autoFocus />
              <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                <button style={{ ...S.btn("ghost"), flex: 1 }} onClick={() => { setShowTrialInput(false); setTrialName(""); }}>キャンセル</button>
                <button style={{ ...S.btn("primary"), flex: 2 }} onClick={addTrial} disabled={!trialName.trim()}>追加する</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 年間合計（選択年度）
  const getYearTotal = (fy) => {
    const ids = events.filter((e) => fyOfDate(e.date) === fy).map((e) => e.id);
    return ids.reduce((sum, id) => sum + getEventPaidCount(id), 0) * unitFee;
  };

  // 全履歴ページ
  if (showHistory) {
    // 月別グループ化（古い順・選択年度のみ）
    const sortedEvents = [...fyEvents].sort((a, b) => a.date.localeCompare(b.date));
    const monthGroups = {};
    sortedEvents.forEach((e) => {
      const month = e.date.slice(0, 7);
      if (!monthGroups[month]) monthGroups[month] = [];
      monthGroups[month].push(e);
    });
    const monthEntries = Object.entries(monthGroups).sort(([a], [b]) => a.localeCompare(b));

    // 選択中の月
    const selectedHistoryMonth = expandedMonth;
    const historyMonths = monthEntries.map(([m]) => m);
    const currentHistoryIdx = historyMonths.indexOf(selectedHistoryMonth);
    const prevHistoryMonth = currentHistoryIdx > 0 ? historyMonths[currentHistoryIdx - 1] : null;
    const nextHistoryMonth = currentHistoryIdx < historyMonths.length - 1 ? historyMonths[currentHistoryIdx + 1] : null;

    // 月詳細ページ
    if (selectedHistoryMonth && monthGroups[selectedHistoryMonth]) {
      const monthEvs = monthGroups[selectedHistoryMonth];
      const monthTotal = monthEvs.reduce((sum, e) => sum + getEventTotal(e.id), 0);
      const [y, m] = selectedHistoryMonth.split("-");
      return (
        <div style={S.content}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <button onClick={() => setExpandedMonth(null)} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer", color: C.jr, padding: 0 }}>← 全履歴に戻る</button>
          </div>
          {/* 前月・翌月ナビ */}
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <button onClick={() => setExpandedMonth(nextHistoryMonth)} disabled={!nextHistoryMonth}
              style={{ flex: 1, padding: "8px", borderRadius: 10, border: `1.5px solid ${C.border}`, background: nextHistoryMonth ? C.card : C.bg, color: nextHistoryMonth ? C.jr : C.textMuted, fontSize: 12, fontWeight: 700, cursor: nextHistoryMonth ? "pointer" : "default" }}>
              ← {nextHistoryMonth ? nextHistoryMonth.replace("-", "年") + "月" : ""}
            </button>
            <button onClick={() => setExpandedMonth(prevHistoryMonth)} disabled={!prevHistoryMonth}
              style={{ flex: 1, padding: "8px", borderRadius: 10, border: `1.5px solid ${C.border}`, background: prevHistoryMonth ? C.card : C.bg, color: prevHistoryMonth ? C.jr : C.textMuted, fontSize: 12, fontWeight: 700, cursor: prevHistoryMonth ? "pointer" : "default" }}>
              {prevHistoryMonth ? prevHistoryMonth.replace("-", "年") + "月" : ""} →
            </button>
          </div>
          <div style={{ ...S.card, background: `linear-gradient(135deg, ${C.jr} 0%, #0D47A1 100%)`, color: "#fff", marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>{parseInt(y)}年{parseInt(m)}月</div>
                <div style={{ fontSize: 26, fontWeight: 900 }}>P{monthTotal.toLocaleString()}</div>
              </div>
              <div style={{ fontSize: 13, opacity: 0.8 }}>{monthEvs.length}回の練習</div>
            </div>
          </div>
          {monthEvs.map((e) => {
            const d = new Date(e.date);
            const paidCount = getEventPaidCount(e.id);
            const total = getEventTotal(e.id);
            const totalUnits = feeUnits.length + getTrialUnits(e.id).length;
            const pct = totalUnits > 0 ? Math.round((paidCount / totalUnits) * 100) : 0;
            return (
              <div key={e.id} onClick={() => setSelectedEvent(e.id)}
                style={{ ...S.card, cursor: "pointer", borderLeft: `4px solid ${pct === 100 ? C.success : C.jr}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 900, color: C.text }}>{e.date}（{wdays[d.getDay()]}）{e.title}</div>
                    <div style={{ fontSize: 11, color: C.textMuted }}>{e.time}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 900, color: C.jr }}>P{total.toLocaleString()}</div>
                </div>
                <div style={{ background: C.border, borderRadius: 99, height: 6, overflow: "hidden", marginBottom: 4 }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: pct === 100 ? C.success : C.jr, borderRadius: 99 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.textMuted }}>
                  <span>{paidCount}/{totalUnits}グループ 参加</span>
                  <span style={{ fontWeight: 700, color: pct === 100 ? C.success : C.textMuted }}>{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    // 月一覧ページ
    return (
      <div style={S.content}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <button onClick={() => setShowHistory(false)} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer", color: C.jr, padding: 0 }}>← 参加費管理に戻る</button>
        </div>
        {visibleFiscalYears.length >= 2 && (
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {visibleFiscalYears.map((fy) => (
              <button key={fy} onClick={() => { setSelectedFy(fy); setExpandedMonth(null); }}
                style={{ padding: "8px 16px", borderRadius: 20, border: `2px solid ${activeFy === fy ? C.jr : C.border}`, background: activeFy === fy ? C.jrLight : C.card, color: activeFy === fy ? C.jr : C.textMuted, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
                {fyName(fy)}{fy === currentFiscalYear ? "（今年度）" : ""}
              </button>
            ))}
          </div>
        )}
        <div style={{ ...S.card, background: `linear-gradient(135deg, ${C.jr} 0%, #0D47A1 100%)`, color: "#fff", marginBottom: 16 }}>
          <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>年間累計参加費　{fyName(activeFy)}（{fyLabel(activeFy)}）</div>
          <div style={{ fontSize: 28, fontWeight: 900 }}>P{getYearTotal(activeFy).toLocaleString()}</div>
          <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>全{fyEvents.length}回分の記録</div>
        </div>
        {fyEvents.length === 0 && <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13 }}>この年度の練習記録がありません</div>}
        {monthEntries.map(([month, monthEvs]) => {
          const monthTotal = monthEvs.reduce((sum, e) => sum + getEventTotal(e.id), 0);
          const [y, m] = month.split("-");
          return (
            <div key={month} onClick={() => setExpandedMonth(month)}
              style={{ ...S.card, cursor: "pointer", borderLeft: `4px solid ${C.jr}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 900, color: C.text }}>{parseInt(y)}年{parseInt(m)}月</div>
                  <div style={{ fontSize: 12, color: C.textMuted }}>{monthEvs.length}回の練習</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ fontSize: 17, fontWeight: 900, color: C.jr }}>P{monthTotal.toLocaleString()}</div>
                  <span style={{ fontSize: 14, color: C.textMuted }}>›</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // メインページ
  return (
    <div style={S.content}>
      <h2 style={{ ...S.sectionTitle, color: C.jr }}>⭐ Jr 参加費管理</h2>
      {loading && <Loading />}
      {!loading && (
        <>
          {/* 年度切替ボタン（翌年度以降の練習が登録されると自動で増える） */}
          {visibleFiscalYears.length >= 2 && (
            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
              {visibleFiscalYears.map((fy) => (
                <button key={fy} onClick={() => setSelectedFy(fy)}
                  style={{ padding: "8px 16px", borderRadius: 20, border: `2px solid ${activeFy === fy ? C.jr : C.border}`, background: activeFy === fy ? C.jrLight : C.card, color: activeFy === fy ? C.jr : C.textMuted, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
                  {fyName(fy)}{fy === currentFiscalYear ? "（今年度）" : ""}
                </button>
              ))}
            </div>
          )}
          {/* 年間合計 */}
          <div style={{ ...S.card, background: `linear-gradient(135deg, ${C.jr} 0%, #0D47A1 100%)`, color: "#fff", marginBottom: 16 }}>
            <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>年間累計参加費　{fyName(activeFy)}（{fyLabel(activeFy)}）</div>
            <div style={{ fontSize: 32, fontWeight: 900, marginBottom: 4 }}>P{getYearTotal(activeFy).toLocaleString()}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {editingFee ? (
                <>
                  <span style={{ fontSize: 12, opacity: 0.8 }}>参加費：P</span>
                  <input type="number" value={tempFee} onChange={(e) => setTempFee(Number(e.target.value))}
                    style={{ width: 70, padding: "2px 6px", borderRadius: 6, border: "none", fontSize: 13, fontWeight: 700, color: C.text }} />
                  <button onClick={() => { setUnitFee(tempFee); setEditingFee(false); }}
                    style={{ padding: "3px 10px", borderRadius: 6, border: "none", background: "#fff", color: C.jr, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>確定</button>
                  <button onClick={() => setEditingFee(false)}
                    style={{ padding: "3px 8px", borderRadius: 6, border: "none", background: "rgba(255,255,255,0.2)", color: "#fff", fontSize: 12, cursor: "pointer" }}>✕</button>
                </>
              ) : (
                <>
                  <span style={{ fontSize: 12, opacity: 0.8 }}>参加費：P{unitFee}/グループ・回</span>
                  {isAdmin && (
                    <button onClick={() => { setTempFee(unitFee); setEditingFee(true); }}
                      style={{ padding: "2px 8px", borderRadius: 6, border: "none", background: "rgba(255,255,255,0.2)", color: "#fff", fontSize: 11, cursor: "pointer" }}>変更</button>
                  )}
                </>
              )}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: C.text }}>{activeFy === currentFiscalYear ? "直近4回の練習" : `${fyName(activeFy)}の直近4回`}</div>
          </div>
          {topEvents.length === 0 && (
            <div style={{ ...S.card, textAlign: "center", color: C.textMuted, fontSize: 13 }}>この年度の練習記録がありません</div>
          )}
          {topEvents.map((e) => {
            const d = new Date(e.date);
            const paidCount = getEventPaidCount(e.id);
            const total = getEventTotal(e.id);
            const totalUnits = feeUnits.length + getTrialUnits(e.id).length;
            const pct = totalUnits > 0 ? Math.round((paidCount / totalUnits) * 100) : 0;
            return (
              <div key={e.id} onClick={() => setSelectedEvent(e.id)}
                style={{ ...S.card, cursor: "pointer", borderLeft: `4px solid ${pct === 100 ? C.success : C.jr}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 900, color: C.text }}>{e.date}（{wdays[d.getDay()]}）</div>
                    <div style={{ fontSize: 12, color: C.textMuted }}>{e.title}　{e.time}</div>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 900, color: C.jr }}>P{total.toLocaleString()}</div>
                </div>
                <div style={{ background: C.border, borderRadius: 99, height: 6, overflow: "hidden", marginBottom: 6 }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: pct === 100 ? C.success : C.jr, borderRadius: 99 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.textMuted }}>
                  <span>{paidCount}/{totalUnits}グループ 参加</span>
                  <span style={{ fontWeight: 700, color: pct === 100 ? C.success : C.textMuted }}>{pct}%</span>
                </div>
              </div>
            );
          })}

          {fyEvents.length > 0 && (
            <button onClick={() => setShowHistory(true)}
              style={{ width: "100%", padding: "12px", borderRadius: 10, border: `1.5px solid ${C.jr}`, background: C.jrLight, color: C.jr, fontSize: 13, fontWeight: 700, cursor: "pointer", marginTop: 8 }}>
              📋 {fyName(activeFy)}の全履歴を見る（{fyEvents.length}回分）
            </button>
          )}
        </>
      )}
    </div>
  );
}

// ── MAIN APP ──
// ── マイグループ設定 ──
function MyGroupSetup({ onSave, onClose, currentGroup }) {
  const [members, setMembers] = useState([]);
  const [jrMembers, setJrMembers] = useState([]);
  const [selected, setSelected] = useState(currentGroup || []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [m, j] = await Promise.all([
        supabase.from("members").select("id, name_jp, position").order("created_at"),
        supabase.from("jr_members").select("id, name_jp, parent_name").order("created_at"),
      ]);
      if (m.data) setMembers(m.data);
      if (j.data) setJrMembers(j.data);
      setLoading(false);
    };
    fetch();
  }, []);

  const toggle = (name) => {
    setSelected((prev) => prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: C.card, borderRadius: 20, padding: "24px 20px", width: "100%", maxWidth: 480, maxHeight: "80vh", overflowY: "auto" }}
        onClick={(e) => e.stopPropagation()}>
        <h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 900, color: C.text }}>👨‍👩‍👧‍👦 マイグループ設定</h3>
        <p style={{ fontSize: 12, color: C.textMuted, marginBottom: 16, lineHeight: 1.6 }}>
          出欠登録をまとめて行うメンバーを選択してください。お一人の場合もご自身を選択してください。練習前に未登録の場合は通知されます。
        </p>
        {loading && <Loading />}
        {!loading && (
          <>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.primary, marginBottom: 8 }}>🏉 大人</div>
            {members.map((m) => (
              <div key={m.id} onClick={() => toggle(m.name_jp)}
                style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 10, marginBottom: 6, cursor: "pointer", background: selected.includes(m.name_jp) ? C.sakuraLight : C.bg, border: `2px solid ${selected.includes(m.name_jp) ? C.primary : C.border}` }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${selected.includes(m.name_jp) ? C.primary : C.border}`, background: selected.includes(m.name_jp) ? C.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {selected.includes(m.name_jp) && <span style={{ color: "#fff", fontSize: 13, fontWeight: 900 }}>✓</span>}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{m.name_jp}</div>
                  <div style={{ fontSize: 11, color: C.textMuted }}>{m.position}</div>
                </div>
              </div>
            ))}
            <div style={{ fontSize: 12, fontWeight: 800, color: C.jr, margin: "12px 0 8px" }}>⭐ Jr</div>
            {jrMembers.map((m) => (
              <div key={m.id} onClick={() => toggle(m.name_jp)}
                style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 10, marginBottom: 6, cursor: "pointer", background: selected.includes(m.name_jp) ? C.jrLight : C.bg, border: `2px solid ${selected.includes(m.name_jp) ? C.jr : C.border}` }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${selected.includes(m.name_jp) ? C.jr : C.border}`, background: selected.includes(m.name_jp) ? C.jr : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {selected.includes(m.name_jp) && <span style={{ color: "#fff", fontSize: 13, fontWeight: 900 }}>✓</span>}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{m.name_jp}</div>
                  <div style={{ fontSize: 11, color: C.textMuted }}>{m.parent_name && `👨‍👩‍👧‍👦 ${m.parent_name}`}</div>
                </div>
              </div>
            ))}
          </>
        )}
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button onClick={() => { localStorage.setItem("hapons_group_skipped", "1"); onClose(); }} style={{ ...S.btn("ghost"), flex: 1 }}>後で設定</button>
          <button onClick={() => onSave(selected)} style={{ ...S.btn("primary"), flex: 2 }}>
            {selected.length}名を登録する
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HaponsApp() {
  const [role, setRole] = useState(() => localStorage.getItem("hapons_role") || null);
  const [tab, setTab] = useState("home");
  const [announcements, setAnnouncements] = useState([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = useState(true);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showImportant, setShowImportant] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showRugbyRules, setShowRugbyRules] = useState(false);
  const [showEntryForms, setShowEntryForms] = useState(false);
  const [showMJSPass, setShowMJSPass] = useState(false);
  const [showClubSong, setShowClubSong] = useState(false);
  const [showMinutes, setShowMinutes] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showStore, setShowStore] = useState(false);
  const [showTranslateGuide, setShowTranslateGuide] = useState(false);
  // タブ切替スワイプ：指の動きに追従して画面をドラッグし、離した時の移動量／勢いで
  // 次へ進むか・元に戻るかを決める（画面幅の0.25以上動かすか、素早く払えば切り替わる）
  const [dragX, setDragX] = useState(0); // 現在のドラッグ量（px）。アニメーション中もこの値を変化させる
  const [dragging, setDragging] = useState(false); // 指で操作中かどうか（隣の画面を覗かせるかの判定にも使う）
  const [isAnimating, setIsAnimating] = useState(false); // 指を離した後のスナップ/確定アニメーション中か
  const [settleAnim, setSettleAnim] = useState(false); // trueの間だけCSS transitionを効かせる
  // アプリ本体は S.app の maxWidth:480 で中央寄せの「スマホ幅」に固定されているため、
  // スワイプの基準幅もウィンドウ全体の幅ではなく、実際に表示されている幅
  // （PCなら480、それより狭いスマホならその画面幅）に合わせる。
  // ここをwindow.innerWidthのままにすると、PC（横幅の広いブラウザ）で
  // 当り判定・描画幅が実際の表示枠より大幅に広くなり、表示が崩れてしまう。
  const getViewportW = () => (typeof window !== "undefined" ? Math.min(window.innerWidth, 480) : 375);
  const [viewportW, setViewportW] = useState(getViewportW);
  const dragInfo = useRef({ startX: 0, startY: 0, startT: 0, locked: null });
  useEffect(() => {
    const onResize = () => setViewportW(getViewportW());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // iOSのSafariは、ページ側でピンチズームを禁止する指定（user-scalable=no）を
  // 端末のアクセシビリティ上の理由で無視してしまうことがある。スワイプ操作中に
  // 誤って2本指で触れるなどしてズームされてしまうと、画面の内容が全体的に
  // ズレて表示される（今回起きていた不具合）。ここでピンチズーム自体を
  // JavaScript側でも明示的に無効化しておく。
  useEffect(() => {
    const preventGesture = (e) => e.preventDefault();
    const preventMultiTouchMove = (e) => { if (e.touches && e.touches.length > 1) e.preventDefault(); };
    document.addEventListener("gesturestart", preventGesture);
    document.addEventListener("gesturechange", preventGesture);
    document.addEventListener("gestureend", preventGesture);
    document.addEventListener("touchmove", preventMultiTouchMove, { passive: false });
    return () => {
      document.removeEventListener("gesturestart", preventGesture);
      document.removeEventListener("gesturechange", preventGesture);
      document.removeEventListener("gestureend", preventGesture);
      document.removeEventListener("touchmove", preventMultiTouchMove);
    };
  }, []);

  // マイグループ機能
  const [myGroup, setMyGroup] = useState(() => {
    try { return JSON.parse(localStorage.getItem("hapons_my_group") || "[]"); } catch { return []; }
  });
  const [showGroupSetup, setShowGroupSetup] = useState(false);
  const [showUnregisteredAlert, setShowUnregisteredAlert] = useState(false);
  const [unregisteredEvent, setUnregisteredEvent] = useState(null);
  const [unregisteredMembers, setUnregisteredMembers] = useState([]);
  const [alertIsUrgent, setAlertIsUrgent] = useState(false); // 1日前はスキップ不可

  const saveMyGroup = (group) => {
    localStorage.setItem("hapons_my_group", JSON.stringify(group));
    localStorage.removeItem("hapons_group_skipped");
    setMyGroup(group);
    setShowGroupSetup(false);
  };

  // グループ未設定なら初回表示（スキップ済みでなければ）
  useEffect(() => {
    if (role && myGroup.length === 0 && !localStorage.getItem("hapons_group_skipped")) {
      setShowGroupSetup(true);
    }
  }, [role]);

  // アプリ起動時に未登録チェック（7日前・3日前・1日前）
  useEffect(() => {
    if (myGroup.length === 0 || !role) return;
    const checkUnregistered = async () => {
      const today = new Date().toISOString().slice(0, 10);
      const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      const { data: events } = await supabase.from("events")
        .select("*").gte("date", today).lte("date", nextWeek).eq("type", "practice").order("date");
      if (!events || events.length === 0) return;

      // 直近の練習日を特定し、その日の全イベントを対象にする
      const nextDate = String(events[0].date).slice(0, 10);
      const sameDayEvents = events.filter((e) => String(e.date).slice(0, 10) === nextDate);
      const nextEvent = sameDayEvents[0];
      const daysUntil = Math.ceil((new Date(nextDate) - new Date(today)) / (24 * 60 * 60 * 1000));

      // スキップ状態を確認（同一日のイベント群をまとめて1つのキーで管理）
      const alertKey = `hapons_alert_${nextDate}`;
      const dismissedPhase = localStorage.getItem(alertKey);

      // 表示条件：7日前（未スキップ）、3日前（7日前スキップ済みでも再表示）、1日前（常に表示）
      let shouldShow = false;
      if (daysUntil <= 1) {
        shouldShow = true; // 1日前は常に表示
      } else if (daysUntil <= 3 && dismissedPhase !== "3") {
        shouldShow = true;
      } else if (daysUntil <= 7 && !dismissedPhase) {
        shouldShow = true;
      }

      if (!shouldShow) return;

      // 同一日の全イベントについて出欠登録状況を取得
      const eventIds = sameDayEvents.map((e) => e.id);
      const { data: attendances } = await supabase.from("attendances").select("*").in("event_id", eventIds);
      const { data: absences } = await supabase.from("absences").select("*").in("event_id", eventIds);

      // 「全イベントで登録済み」のメンバーのみ登録完了とみなす
      // = どれか1つでも未登録のイベントがあれば、そのメンバーは未登録扱い
      const unregistered = myGroup.filter((name) => {
        return sameDayEvents.some((ev) => {
          const registeredForThisEvent = [
            ...(attendances || []).filter((a) => a.event_id === ev.id).map((a) => a.member_name),
            ...(absences || []).filter((a) => a.event_id === ev.id).map((a) => a.member_name),
          ];
          return !registeredForThisEvent.includes(name);
        });
      });

      if (unregistered.length > 0) {
        setUnregisteredEvent(nextEvent);
        setUnregisteredMembers(unregistered);
        setAlertIsUrgent(daysUntil <= 1);
        setShowUnregisteredAlert(true);
      }
    };
    checkUnregistered();
  }, [myGroup, role]);

  const isAdmin = role === "admin";

  const handleLogin = (newRole) => {
    localStorage.setItem("hapons_role", newRole);
    setRole(newRole);
  };

  const handleLogout = () => {
    if (window.confirm("ログアウトしますか？")) {
      localStorage.removeItem("hapons_role");
      setRole(null);
      setTab("home");
    }
  };

  const handleAdminExit = () => {
    if (window.confirm("管理者モードを終了しますか？")) {
      localStorage.setItem("hapons_role", "member");
      setRole("member");
    }
  };

  const handleAdminLogin = () => {
    localStorage.setItem("hapons_role", "admin");
    setRole("admin");
    setShowAdminLogin(false);
  };

  const fetchAnnouncements = async () => {
    const { data } = await supabase.from("announcements").select("*").order("created_at", { ascending: false });
    if (data) setAnnouncements(data);
  };

  useEffect(() => {
    setLoadingAnnouncements(true);
    fetchAnnouncements().then(() => setLoadingAnnouncements(false));

    // 5分おきに自動更新
    const interval = setInterval(() => {
      fetchAnnouncements();
    }, 5 * 60 * 1000);

    // アプリを再度開いた時に更新（スマホ対応）
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchAnnouncements();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Androidの戻るジェスチャー対応
  useEffect(() => {
    const handlePopState = () => {
      // サブページが開いている場合は閉じる
      if (showImportant) { setShowImportant(false); history.pushState(null, "", window.location.href); return; }
      if (showRules) { setShowRules(false); history.pushState(null, "", window.location.href); return; }
      if (showRugbyRules) { setShowRugbyRules(false); history.pushState(null, "", window.location.href); return; }
      if (showEntryForms) { setShowEntryForms(false); history.pushState(null, "", window.location.href); return; }
      if (showMJSPass) { setShowMJSPass(false); history.pushState(null, "", window.location.href); return; }
      if (showClubSong) { setShowClubSong(false); history.pushState(null, "", window.location.href); return; }
      if (showStore) { setShowStore(false); history.pushState(null, "", window.location.href); return; }
      if (showResults) { setShowResults(false); history.pushState(null, "", window.location.href); return; }
      if (showMinutes) { setShowMinutes(false); history.pushState(null, "", window.location.href); return; }
      if (showAdminLogin) { setShowAdminLogin(false); history.pushState(null, "", window.location.href); return; }
      // メイン画面ではhomeに戻る（アプリ終了を防ぐ）
      if (tab !== "home") { setTab("home"); history.pushState(null, "", window.location.href); return; }
      // ホームでは履歴を維持してアプリ終了を防ぐ
      history.pushState(null, "", window.location.href);
    };

    // 初回に履歴スタックを追加
    history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [showImportant, showRules, showRugbyRules, showEntryForms, showMJSPass, showClubSong, showMinutes, showResults, showStore, showAdminLogin, tab]);

  if (!role) return <LoginScreen onLogin={handleLogin} />;
  if (showImportant) return <ImportantPage onClose={() => setShowImportant(false)} isAdmin={isAdmin} />;
  if (showRules) return <RulesPage onClose={() => setShowRules(false)} />;
  if (showRugbyRules) return <RugbyRulesPage onClose={() => setShowRugbyRules(false)} isAdmin={isAdmin} />;
  if (showEntryForms) return <EntryFormsPage onClose={() => setShowEntryForms(false)} isAdmin={isAdmin} />;
  if (showMJSPass) return <MJSPassPage onClose={() => setShowMJSPass(false)} />;
  if (showClubSong) return <ClubSongPage onClose={() => setShowClubSong(false)} />;
  if (showStore) return <StorePage onClose={() => setShowStore(false)} isAdmin={isAdmin} />;
  if (showResults) return <ResultsPage onClose={() => setShowResults(false)} isAdmin={isAdmin} />;
  if (showMinutes) return <MinutesPage onClose={() => setShowMinutes(false)} isAdmin={isAdmin} />;

  const tabs = [
    { id: "home", label: "ホーム", icon: "🏠" },
    { id: "announcements", label: "お知らせ", icon: "📢" },
    { id: "schedule", label: "日程", icon: "📅" },
    { id: "members", label: "メンバー", icon: "🏉" },
    { id: "fees", label: "部費", icon: "💴" },
    { id: "docs", label: "資料", icon: "📋" },
  ];

  const tabIds = tabs.map((t) => t.id);
  const currentTabIdx = tabIds.indexOf(tab);
  const nextTabId = tabIds[(currentTabIdx + 1) % tabIds.length];
  const prevTabId = tabIds[(currentTabIdx - 1 + tabIds.length) % tabIds.length];

  // 各タブのコンテンツ本体（ドラッグ中に隣の画面を覗かせるため、3枠ぶん同じ描画を使い回す）
  const renderTabContent = (id) => {
    switch (id) {
      case "home": return <HomeTab onOpenStore={() => setShowStore(true)} announcements={announcements} loading={loadingAnnouncements} isAdmin={isAdmin} onOpenImportant={() => setShowImportant(true)} onOpenRules={() => setShowRules(true)} onOpenEntryForms={() => setShowEntryForms(true)} onOpenMJSPass={() => setShowMJSPass(true)} onOpenClubSong={() => setShowClubSong(true)} onOpenMinutes={() => setShowMinutes(true)} />;
      case "members": return <MembersTab isAdmin={isAdmin} />;
      case "announcements": return <AnnouncementsTab isAdmin={isAdmin} announcements={announcements} setAnnouncements={setAnnouncements} loading={loadingAnnouncements} />;
      case "schedule": return <ScheduleTab isAdmin={isAdmin} myGroup={myGroup} />;
      case "fees": return <FeesWrapper isAdmin={isAdmin} />;
      case "docs": return <DocsTab isAdmin={isAdmin} onOpenImportant={() => setShowImportant(true)} onOpenRules={() => setShowRules(true)} onOpenRugbyRules={() => setShowRugbyRules(true)} onOpenResults={() => setShowResults(true)} onOpenEntryForms={() => setShowEntryForms(true)} onOpenMJSPass={() => setShowMJSPass(true)} onOpenClubSong={() => setShowClubSong(true)} onOpenMinutes={() => setShowMinutes(true)} />;
      default: return null;
    }
  };

  const goToTab = (id) => {
    if (isAnimating) return;
    setTab(id);
  };

  const handleTouchStart = (e) => {
    if (isAnimating) return;
    // 前回のジェスチャーがtouchendを受け取れずに終わっていた場合の保険（画面がズレたまま
    // 固まるのを防ぐ）。新しい操作を始める前に必ず原点に戻しておく。
    if (dragX !== 0) { setDragX(0); setSettleAnim(false); }
    setDragging(false);
    dragInfo.current = { startX: e.touches[0].clientX, startY: e.touches[0].clientY, startT: Date.now(), locked: null };
  };
  const handleTouchMove = (e) => {
    if (isAnimating) return;
    const info = dragInfo.current;
    if (info.startT === 0) return;
    const dx = e.touches[0].clientX - info.startX;
    const dy = e.touches[0].clientY - info.startY;
    if (info.locked === null) {
      // 最初の一定量の動きで、横スワイプか縦スクロールかを判定して以後固定する
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      info.locked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (info.locked === "x") setDragging(true);
    }
    if (info.locked !== "x") return; // 縦スクロールはブラウザ標準の動きに任せる
    // 指の動きにそのまま追従。画面幅を超えて引っ張った分はゴムのように抵抗をかける
    let clamped = dx;
    const max = viewportW;
    if (clamped > max) clamped = max + (clamped - max) * 0.25;
    if (clamped < -max) clamped = -max + (clamped + max) * 0.25;
    setDragX(clamped);
  };
  const handleTouchEnd = () => {
    const info = dragInfo.current;
    if (info.locked !== "x") {
      dragInfo.current = { startX: 0, startY: 0, startT: 0, locked: null };
      setDragging(false);
      return;
    }
    const dt = Math.max(Date.now() - info.startT, 1);
    const velocity = dragX / dt; // px / ms（マイナス＝左へ払った＝次へ）
    const distanceThreshold = viewportW * 0.25;
    const flickVelocity = 0.5;
    let commit = 0; // 1=次のタブへ、-1=前のタブへ
    if (dragX <= -distanceThreshold || velocity <= -flickVelocity) commit = 1;
    else if (dragX >= distanceThreshold || velocity >= flickVelocity) commit = -1;
    dragInfo.current = { startX: 0, startY: 0, startT: 0, locked: null };
    setDragging(false);
    setIsAnimating(true);
    setSettleAnim(true);
    if (commit === 1) {
      setDragX(-viewportW);
      setTimeout(() => { setTab(nextTabId); setDragX(0); setSettleAnim(false); setIsAnimating(false); }, 260);
    } else if (commit === -1) {
      setDragX(viewportW);
      setTimeout(() => { setTab(prevTabId); setDragX(0); setSettleAnim(false); setIsAnimating(false); }, 260);
    } else {
      setDragX(0);
      setTimeout(() => { setSettleAnim(false); setIsAnimating(false); }, 260);
    }
  };
  // iOSの端スワイプ（戻る操作）やマルチタッチなど、システム側にジェスチャーを奪われて
  // touchendが発火しないままになるケースがある。その場合に画面がズレた位置で固まって
  // しまわないよう、touchcancelでも必ず原点に戻す。
  const handleTouchCancel = () => {
    dragInfo.current = { startX: 0, startY: 0, startT: 0, locked: null };
    setDragging(false);
    setIsAnimating(true);
    setSettleAnim(true);
    setDragX(0);
    setTimeout(() => { setSettleAnim(false); setIsAnimating(false); }, 260);
  };
  const showNeighbors = dragging || isAnimating;

  return (
    <div style={S.app}>
      <div style={S.header}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src={LOGO_SRC} alt="Manila Hapons Rugby" style={{ height: 38, width: "auto" }} />
          <div>
            <h1 style={{ color: "#fff", fontSize: 15, fontWeight: 900, margin: 0, letterSpacing: "0.04em" }}>Manila Hapons</h1>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 9, marginTop: 1, letterSpacing: "0.06em" }}>RUGBY FOOTBALL CLUB · PHILIPPINES</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <button onClick={() => setShowGroupSetup(true)} style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "5px 10px", color: "#fff", fontSize: 10, fontWeight: 700, cursor: "pointer" }}>
            👨‍👩‍👧‍👦 {myGroup.length > 0 ? `${myGroup.length}名` : "設定"}
          </button>
          {isAdmin ? (
            <button onClick={handleAdminExit} style={{ background: C.accent, border: "none", borderRadius: 8, padding: "5px 10px", color: C.primaryDark, fontSize: 10, fontWeight: 800, cursor: "pointer" }}>管理者 ✕</button>
          ) : (
            <button onClick={() => setShowAdminLogin(true)} style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "5px 10px", color: "#fff", fontSize: 10, fontWeight: 600, cursor: "pointer" }}>管理者</button>
          )}
          <button onClick={handleLogout} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "5px 10px", color: "rgba(255,255,255,0.8)", fontSize: 10, fontWeight: 600, cursor: "pointer" }}>ログアウト</button>
        </div>
      </div>

      {isAdmin && (
        <div style={{ background: C.adminBg, padding: "6px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: C.accent, fontSize: 11, fontWeight: 700, letterSpacing: "0.06em" }}>⚙ 管理者モード — 全コンテンツの編集が可能です</span>
          <span style={{ background: C.accent, color: C.primaryDark, fontSize: 10, fontWeight: 900, padding: "2px 8px", borderRadius: 20 }}>ADMIN</span>
        </div>
      )}

      <div
        onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} onTouchCancel={handleTouchCancel}
        style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        <div style={{
          display: "flex", height: "100%", width: viewportW * 3,
          // 注意：ここは意図的に transform ではなく position+left でスライドさせている。
          // 祖先要素に transform を付けると、その内部にある position:"fixed" な
          // モーダル（出席登録パネルなど）の基準位置が「画面」ではなくこの
          // 要素自身（3画面分の幅で、しかも横にズレている）に変わってしまい、
          // モーダルの表示が丸ごと崩れる（実際に発生した不具合）。left指定なら
          // この問題が起きない。
          position: "relative",
          left: `${-viewportW + dragX}px`,
          transition: settleAnim ? "left 0.26s cubic-bezier(0.22,0.61,0.36,1)" : "none",
        }}>
          <div style={{ width: viewportW, height: "100%", flexShrink: 0, overflowY: "auto", overflowX: "hidden" }}>
            {showNeighbors && renderTabContent(prevTabId)}
          </div>
          <div style={{ width: viewportW, height: "100%", flexShrink: 0, overflowY: "auto", overflowX: "hidden" }}>
            {renderTabContent(tab)}
          </div>
          <div style={{ width: viewportW, height: "100%", flexShrink: 0, overflowY: "auto", overflowX: "hidden" }}>
            {showNeighbors && renderTabContent(nextTabId)}
          </div>
        </div>
      </div>

      <nav style={S.nav}>
        {tabs.map((t) => (
          <button key={t.id} style={S.navBtn(tab === t.id)} onClick={() => goToTab(t.id)}>
            <span style={{ fontSize: 18 }}>{t.icon}</span>
            <span style={{ fontSize: 9, fontWeight: tab === t.id ? 800 : 400 }}>{t.label}</span>
          </button>
        ))}
      </nav>

      {showAdminLogin && <AdminLoginModal onLogin={handleAdminLogin} onClose={() => setShowAdminLogin(false)} />}
      {showGroupSetup && <MyGroupSetup onSave={saveMyGroup} onClose={() => setShowGroupSetup(false)} currentGroup={myGroup} />}

      {/* 未登録アラート */}
      {showUnregisteredAlert && unregisteredEvent && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 400, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.card, borderRadius: 20, padding: 24, width: "100%", maxWidth: 380 }}>
            <div style={{ fontSize: 24, textAlign: "center", marginBottom: 8 }}>📢</div>
            <h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 900, color: C.text, textAlign: "center" }}>出欠登録をお願いします！</h3>
            <div style={{ ...S.card, borderLeft: `4px solid ${C.primary}`, marginBottom: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text }}>{unregisteredEvent.title}</div>
              <div style={{ fontSize: 12, color: C.textMuted }}>{unregisteredEvent.date}　{unregisteredEvent.time}</div>
            </div>
            <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 16 }}>
              以下のメンバーがまだ未登録です：
              <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 6 }}>
                {unregisteredMembers.map((name) => (
                  <span key={name} style={{ background: C.sakuraLight, color: C.primary, borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 700 }}>{name}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {!alertIsUrgent && (
                <button onClick={() => {
                  if (unregisteredEvent) {
                    const today = new Date().toISOString().slice(0, 10);
                    const nextDate = String(unregisteredEvent.date).slice(0, 10);
                    const daysUntil = Math.ceil((new Date(nextDate) - new Date(today)) / (24 * 60 * 60 * 1000));
                    localStorage.setItem(`hapons_alert_${nextDate}`, daysUntil <= 3 ? "3" : "7");
                  }
                  setShowUnregisteredAlert(false);
                }}
                  style={{ ...S.btn("ghost"), flex: 1 }}>後で</button>
              )}
              <button onClick={() => { setShowUnregisteredAlert(false); setTab("schedule"); }}
                style={{ ...S.btn("primary"), flex: 2 }}>📅 日程を開く</button>
            </div>
          </div>
        </div>
      )}

      {/* Translation Guide Modal */}
      {showTranslateGuide && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.card, borderRadius: 20, padding: 28, width: "100%", maxWidth: 380 }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 900, color: C.text }}>🌐 How to Translate</h3>
            <p style={{ fontSize: 13, color: C.textMuted, marginBottom: 16, lineHeight: 1.6 }}>
              This app is in Japanese. You can translate it using your browser's built-in translation feature:
            </p>
            <div style={{ ...S.card, marginBottom: 10, borderLeft: `4px solid #1E88E5` }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 4 }}>📱 iPhone (Safari)</div>
              <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>
                Tap <strong>"AA"</strong> in the address bar → Select <strong>"Translate to English"</strong>
              </div>
            </div>
            <div style={{ ...S.card, marginBottom: 16, borderLeft: `4px solid #2E7D32` }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 4 }}>📱 Android (Chrome)</div>
              <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>
                Tap <strong>"⋮"</strong> (top right) → Select <strong>"Translate"</strong>
              </div>
            </div>
            <button onClick={() => setShowTranslateGuide(false)}
              style={{ width: "100%", padding: "12px", borderRadius: 10, border: "none", background: C.primary, color: "#fff", fontSize: 14, fontWeight: 800, cursor: "pointer" }}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
