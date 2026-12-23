/* 補助金支援の採択実績 — 採択率は名刺の裏面と同じ（2026年12月時点） */

function Subsidy() {
  // 補助金の事業計画書の作成を支援した業種（製造 → 建設 → 卸・小売 → サービスの順）
  const industries = [
    '食品製造業', '半導体製造業', '金属切削加工業', '鉄骨製造業', '建具製造業',
    '住宅建築業', '服飾卸売業', '自動車小売業',
    '飲食業', '倉庫業', '設備修理業', 'ライブ映像撮影業',
  ];
  return (
    <section className="section" id="subsidy" style={{ padding: '150px 48px 140px' }}>
      <div style={{ maxWidth: 1640, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 80, alignItems: 'end', marginBottom: 72 }}>
          <div>
            <Reveal>
              <div className="section-num" style={{ marginBottom: 28 }}>
                <span className="gold-mark"></span>§ 04 — Subsidy
              </div>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="section-title">
                補助金支援の<br/><span style={{ color: 'var(--green-700)' }}>採択実績</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p style={{ fontSize: 17, lineHeight: 2.1, color: 'var(--ink-700)', maxWidth: 560 }}>
              補助金の事業計画書の作成を、財務の視点で支援しています。
              数字の裏付けがある計画で、採択とその後の実行につなげます。
            </p>
          </Reveal>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 56, alignItems: 'stretch' }}>
          <Reveal>
            <div style={{
              background: 'var(--white)', border: '1px solid var(--rule)',
              borderTop: '3px solid var(--gold-500)', padding: '40px 40px 36px', height: '100%',
            }}>
              <div className="serif" style={{ fontSize: 20, fontWeight: 600, color: 'var(--ink-900)', marginBottom: 26 }}>
                補助金採択率
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                <Counter to={90}/>
                <span className="serif" style={{ fontSize: 34, fontWeight: 600, color: 'var(--green-900)' }}>%</span>
                <span className="serif" style={{ fontSize: 22, fontWeight: 500, color: 'var(--gold-600)' }}>以上</span>
              </div>
              <div style={{ fontSize: 15, color: 'var(--ink-500)', marginTop: 18 }}>当事務所が事業計画書の作成を支援した案件</div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 20 }}>
                補助金の支援実績がある業種 — <span style={{ fontWeight: 600 }}>{industries.length}</span>+ Industries
              </div>
              <ul className="subsidy-industries">
                {industries.map(x => <li key={x}>{x}</li>)}
                <li className="more">ほか</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, flexWrap: 'wrap', marginTop: 40 }}>
          <div style={{ fontSize: 14, color: 'var(--ink-500)' }}>
            ※2026年12月時点。採択率は、当事務所が事業計画書の作成を支援した案件の実績です。
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a className="btn btn-dark" href="#contact">補助金について相談する <span className="arrow"></span></a>
            <a className="btn" href="https://lin.ee/RNEUsQ2" target="_blank" rel="noopener noreferrer"
              style={{ background: '#06C755', color: '#fff' }}>LINEで相談</a>
          </div>
        </div>
      </div>
    </section>
  );
}

window.Subsidy = Subsidy;
