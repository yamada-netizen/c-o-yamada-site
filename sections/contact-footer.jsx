/* CONTACT + FOOTER */

function ContactForm() {
  const [name, setName] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [topic, setTopic] = React.useState('経営伴走');
  const [message, setMessage] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);

  // Web3Forms (https://web3forms.com) のアクセスキー
  // 送信内容は yamada@os-coy.com に転送される
  const WEB3FORMS_ACCESS_KEY = 'fa9a1b36-2f25-4967-86a0-790a068fe911';
  const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `[HP問い合わせ] ${topic} - ${company || name}`,
      from_name: `${company ? company + ' ' : ''}${name}`,
      replyto: email,
      // フィールドは Web3Forms の管理画面でも一覧できるよう個別 key で送信
      お名前: name,
      会社名: company,
      メール: email,
      電話番号: phone,
      ご相談内容: topic,
      ご相談内容詳細: message,
    };

    try {
      await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.warn('contact form submit failed:', err);
    }

    window.location.href = '/thanks.html';
  }

  const labelStyle = {
    display: 'block', fontSize: 13, letterSpacing: '.1em',
    color: 'var(--gold-500)', marginBottom: 8, fontWeight: 500,
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 8 }} className="contact-form">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label style={labelStyle}>お名前 <span style={{ color: '#f08' }}>*</span></label>
          <input required type="text" value={name} onChange={(e) => setName(e.target.value)}/>
        </div>
        <div>
          <label style={labelStyle}>会社名</label>
          <input type="text" value={company} onChange={(e) => setCompany(e.target.value)}/>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label style={labelStyle}>メールアドレス <span style={{ color: '#f08' }}>*</span></label>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        </div>
        <div>
          <label style={labelStyle}>電話番号 <span style={{ color: '#f08' }}>*</span></label>
          <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
            placeholder="例: 090-1234-5678"/>
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>ご相談内容</label>
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>経営伴走</option>
          <option>405事業(経営改善計画)</option>
          <option>補助金(事業計画書の作成支援)</option>
          <option>AI活用支援</option>
          <option>財務研修</option>
          <option>その他</option>
        </select>
      </div>

      <div style={{ marginBottom: 24 }}>
        <label style={labelStyle}>ご相談内容(自由記述)</label>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5}
          placeholder="現状の課題や、検討中のテーマがあればご記入ください"/>
      </div>

      <button type="submit" disabled={submitting} className="btn btn-gold"
        style={{ border: 'none', cursor: submitting ? 'wait' : 'pointer', opacity: submitting ? 0.6 : 1 }}>
        {submitting ? '送信中…' : 'お問い合わせを送信する'} <span className="arrow"></span>
      </button>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,.5)', marginTop: 12, lineHeight: 1.7 }}>
        ※ 送信ボタンを押すと、お問い合わせ完了ページへ遷移します。
        2〜3営業日以内に折返しご連絡いたします。
      </div>
    </form>
  );
}

function Contact() {
  return (
    <section className="section dark" id="contact" style={{ padding: '160px 48px 120px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1640, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 96, alignItems: 'start' }}>
          <div>
            <Reveal>
              <div className="section-num" style={{ marginBottom: 28 }}>
                <span className="gold-mark"></span>§ 12 — Contact
              </div>
            </Reveal>

            <KineticMixed
              tag="h2"
              phrases
              parts={[
                { text: 'まずは\n' },
                { text: '無料相談', accent: true },
                { text: 'から。' },
              ]}
              style={{
                fontFamily: 'Noto Serif JP, serif',
                fontWeight: 600,
                fontSize: 'clamp(48px, 5vw, 80px)',
                lineHeight: 1.25,
                letterSpacing: '-0.01em',
                color: 'var(--paper)',
                marginBottom: 36,
              }}
            />

            <Reveal delay={800}>
              <p style={{ fontSize: 17, lineHeight: 2.1, color: 'rgba(255,255,255,.75)', maxWidth: 480, marginBottom: 36 }}>
                経営課題は一社一社異なります。<br/>
                現状をお聞かせいただき、最適な支援の形をご提案します。
              </p>
            </Reveal>

            {/* 連絡先一覧(Email/LINE/Office) */}
            <Reveal delay={1000}>
              <div style={{ marginBottom: 24 }}>
                <div style={{
                  display: 'grid', gridTemplateColumns: '110px 1fr',
                  padding: '20px 0',
                  borderTop: '1px solid rgba(255,255,255,.18)',
                  borderBottom: '1px solid rgba(255,255,255,.18)',
                  alignItems: 'baseline',
                }}>
                  <div className="seq-num" style={{ color: 'var(--gold-500)' }}>— Email</div>
                  <div>
                    <a href="mailto:yamada@os-coy.com" className="link-underline serif" style={{
                      fontSize: 22, fontWeight: 500, color: 'var(--paper)',
                    }}>
                      yamada@os-coy.com
                    </a>
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,.55)', marginTop: 6 }}>
                      24時間受付・原則翌営業日までに返信
                    </div>
                  </div>
                </div>
                {/* 公式LINE（友だち追加ボタンはLINE公式の画像をそのまま使う） */}
                <div style={{
                  display: 'grid', gridTemplateColumns: '110px 1fr',
                  padding: '20px 0',
                  borderBottom: '1px solid rgba(255,255,255,.18)',
                  alignItems: 'center',
                }}>
                  <div className="seq-num" style={{ color: 'var(--gold-500)' }}>— LINE</div>
                  <div>
                    <a href="https://lin.ee/RNEUsQ2" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', lineHeight: 0 }}>
                      <img src="https://scdn.line-apps.com/n/line_add_friends/btn/ja.png" alt="友だち追加" height="36" style={{ height: 36, width: 'auto', border: 0 }}/>
                    </a>
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,.55)', marginTop: 8, lineHeight: 1.8 }}>
                      公式LINEでもご相談・日程のご連絡を受け付けています。<br/>
                      友だち追加のあと、会社名とお名前をお送りください。
                    </div>
                  </div>
                </div>
                <div style={{
                  display: 'grid', gridTemplateColumns: '110px 1fr',
                  padding: '20px 0',
                  borderBottom: '1px solid rgba(255,255,255,.18)',
                  alignItems: 'baseline',
                }}>
                  <div className="seq-num" style={{ color: 'var(--gold-500)' }}>— Office</div>
                  <div>
                    <div className="serif" style={{ fontSize: 18, fontWeight: 500, color: 'var(--paper)' }}>
                      コンサルティングオフィス山田
                    </div>
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,.55)', marginTop: 6 }}>
                      群馬県高崎市 — オンライン対応可
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={300}>
              <div className="seq-num" style={{ color: 'var(--gold-500)', marginBottom: 22, fontSize: 14 }}>
                — Form / お問い合わせフォーム
              </div>
              <ContactForm/>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div style={{ maxWidth: 1640, margin: '0 auto' }}>
        <div className="display">CONSULTING OFFICE YAMADA</div>

        <div style={{
          marginTop: 48, paddingTop: 56,
          borderTop: '1px solid rgba(255,255,255,.18)',
          display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 56,
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
              <img src="logo.png" alt="" style={{ width: 40, height: 40, objectFit: 'contain', filter: 'brightness(1.1)' }}/>
              <div className="serif" style={{ fontWeight: 600, fontSize: 17, color: 'var(--paper)' }}>
                Consulting Office YAMADA
              </div>
            </div>
            <p style={{ fontSize: 15, lineHeight: 2, color: 'rgba(255,255,255,.6)', maxWidth: 380 }}>
              財務×心理で中小企業の意思決定を支援。
              群馬県高崎市を拠点に、経営の本質に向き合う伴走型コンサルティングを提供しています。
            </p>
          </div>

          {[
            { h: 'Menu', items: [['強み', '#features'], ['経営改善計画', '#business-405'], ['補助金', '#subsidy'], ['AI活用', '#ai-support'], ['財務研修', '#seminar'], ['代表紹介', '#about']] },
            { h: 'Service', items: [['サービス', '#service'], ['支援実績', '#cases'], ['流れ', '#flow'], ['お問い合わせ', '#contact']] },
            { h: 'Contact', items: [['yamada@os-coy.com', 'mailto:yamada@os-coy.com'], ['群馬県高崎市', null], ['オンライン対応可', null]] },
          ].map((col, ci) => (
            <div key={ci}>
              <div className="seq-num" style={{ color: 'var(--gold-500)', marginBottom: 22, fontSize: 13 }}>
                — {col.h}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {col.items.map(([t, h], i) => (
                  <li key={i} style={{ fontSize: 15, lineHeight: 2.4, color: 'rgba(255,255,255,.78)' }}>
                    {h ? (
                      <a href={h} className="link-underline" style={{ color: 'inherit' }}>{t}</a>
                    ) : t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 80, paddingTop: 28,
          borderTop: '1px solid rgba(255,255,255,.18)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: 13, color: 'rgba(255,255,255,.45)', letterSpacing: '.06em',
        }}>
          <span>© 2026 Consulting Office YAMADA. All rights reserved.</span>
          <span>認定経営革新等支援機関 · 中小企業診断士 · REBT心理士</span>
        </div>
      </div>
    </footer>
  );
}

window.ContactForm = ContactForm;
window.Contact = Contact;
window.Footer = Footer;
