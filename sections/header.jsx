/* Top utility bar — corporate authority signals */

// 公式LINEの友だち追加URL
const LINE_URL = 'https://lin.ee/RNEUsQ2';

function TopBar() {
  return (
    <div className="top-bar">
      <div className="badges">
        <span>認定経営革新等支援機関</span>
        <span>中小企業診断士登録</span>
        <span>REBT心理士</span>
        <span>群馬県高崎市</span>
      </div>
      <div className="meta">
        <a href="mailto:yamada@os-coy.com">✉ yamada@os-coy.com</a>
        <a href={LINE_URL} className="tb-line" target="_blank" rel="noopener noreferrer">LINEで相談</a>
      </div>
    </div>
  );
}

function Header() {
  return (
    <StickyHeader>
      <div className="inner">
        <a href="#top" className="brand" style={{ textDecoration: 'none', color: 'inherit' }}>
          <img src="logo.png" alt="" />
          <div className="wordmark">
            Consulting Office YAMADA
            <small>Est. — Takasaki, Gunma</small>
          </div>
        </a>
        <nav className="nav-links">
          <a href="#features">強み</a>
          <a href="#ai-support">AI活用</a>
          <a href="#subsidy">補助金</a>
          <a href="#seminar">財務研修</a>
          <a href="#business-405">経営改善計画</a>
          <a href="#about">代表紹介</a>
          <a href="#cases">支援実績</a>
          <a href="#journal">記事</a>
          <a href="#service">サービス</a>
        </nav>
        <div className="header-actions">
          <a href={LINE_URL} className="header-line" target="_blank" rel="noopener noreferrer">LINEで相談</a>
          <a href="#contact" className="header-cta">
            無料相談
            <span style={{ width: 14, height: 1, background: 'currentColor', display: 'inline-block' }}/>
          </a>
        </div>
      </div>
    </StickyHeader>
  );
}

/* スマホ・タブレットだけ、画面の下にいつも出す相談ボタン（表示はstyles.cssの .mobile-contact） */
function MobileContact() {
  return (
    <div className="mobile-contact">
      <a href={LINE_URL} className="mc-line" target="_blank" rel="noopener noreferrer">LINEで相談</a>
      <a href="mailto:yamada@os-coy.com" className="mc-mail">✉ メールで相談</a>
    </div>
  );
}

window.TopBar = TopBar;
window.Header = Header;
window.MobileContact = MobileContact;
