/* 小規模企業のAI活用支援 — 業務フローの分析から、AI活用による生産性の向上まで */

function AiSupport() {
  const steps = [
    { n: '01', t: '業務フローの分析', d: '今の仕事の流れを書き出し、時間がかかっている作業や、人によってやり方が違う作業を見つけます。' },
    { n: '02', t: 'AI活用の設計', d: 'AIに任せる作業と人が担う作業を切り分け、会社の規模に合った道具と手順を選びます。' },
    { n: '03', t: '定着と生産性の向上', d: '現場で使い続けられる形に整え、効果を確かめながら、浮いた時間を本来の仕事に回します。' },
  ];
  // 小規模企業で取り組みやすい活用の例（実績の数字ではなく、例として示す）
  const examples = [
    '電話・打合せの内容の記録と予定登録',
    '見積書・請求書の作成',
    'お問い合わせへの返信の下書き',
    '会議資料・報告書の作成',
    'データの集計・月次の数字のまとめ',
  ];
  const forWhom = [
    'AIを使ってみたいが、何から始めればよいか分からない',
    '人手が足りず、事務作業に追われている',
    'ツールを入れたが、現場で使われていない',
  ];
  return (
    <section className="section dark" id="ai-support" style={{ padding: '150px 48px 140px' }}>
      <div style={{ maxWidth: 1640, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 80, alignItems: 'end', marginBottom: 72 }}>
          <div>
            <Reveal>
              <div className="section-num" style={{ marginBottom: 28 }}>
                <span className="gold-mark"></span>§ 03 — AI for Small Business
              </div>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="section-title">
                小規模企業の<br/><span style={{ color: 'var(--gold-500)' }}>AI活用支援</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <div style={{ maxWidth: 580 }}>
              <p className="serif ai-message" style={{ fontSize: 23, lineHeight: 1.75, fontWeight: 600, color: 'var(--paper)', marginBottom: 20 }}>
                人手の限られた小規模な会社こそ、<br className="pc-only"/>AIの活用が大切です。<br/>
                <span style={{ color: 'var(--gold-500)' }}>AIは、決して難しいものではありません。</span>
              </p>
              <p style={{ fontSize: 17, lineHeight: 2.1, color: 'rgba(255,255,255,.82)' }}>
                業務フローの分析から、AIの活用による生産性の向上まで、現場に合わせて一緒に進めます。
                少ない人数でも、本来の仕事に時間を使える会社をつくります。
              </p>
            </div>
          </Reveal>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: '1px solid rgba(255,255,255,.18)' }}>
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="ai-step" style={{
                padding: '36px 36px 40px', height: '100%',
                borderRight: i < 2 ? '1px solid rgba(255,255,255,.18)' : 'none',
                borderBottom: '1px solid rgba(255,255,255,.18)',
              }}>
                <div className="seq-num" style={{ color: 'var(--gold-500)', marginBottom: 18 }}>— Step {s.n}</div>
                <div className="serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 16 }}>{s.t}</div>
                <div style={{ fontSize: 15, lineHeight: 1.95, color: 'rgba(255,255,255,.75)' }}>{s.d}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 支援事例（社名は出さない） */}
        <Reveal>
          <div className="ai-case" style={{
            display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48, alignItems: 'center',
            marginTop: 64, padding: '44px 48px',
            border: '1px solid rgba(255,255,255,.22)', borderLeft: '3px solid var(--gold-500)',
            background: 'rgba(255,255,255,.04)',
          }}>
            <div>
              <div className="seq-num" style={{ color: 'var(--gold-500)', marginBottom: 16 }}>— Case Study</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 18 }}>
                <span style={{ fontSize: 14, color: 'var(--paper)', border: '1px solid rgba(255,255,255,.35)', padding: '4px 12px' }}>製造業</span>
                <span className="serif" style={{ fontSize: 15, color: 'rgba(255,255,255,.7)' }}>支援事例</span>
              </div>
              <div className="serif" style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.6 }}>
                事務作業をAIに置き換え、<br className="pc-only"/>1週間かかっていた作業を半日に。
              </div>
            </div>
            <div className="ai-case-figure" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 18, flexWrap: 'wrap' }}>
              <span className="serif" style={{ fontSize: 34, fontWeight: 500, color: 'rgba(255,255,255,.6)' }}>1週間</span>
              <span style={{ fontSize: 28, color: 'var(--gold-500)' }}>→</span>
              <span className="serif" style={{ fontSize: 56, fontWeight: 600, color: 'var(--gold-500)' }}>半日</span>
            </div>
          </div>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, marginTop: 64 }}>
          <Reveal>
            <div>
              <div className="serif" style={{ fontSize: 18, fontWeight: 600, letterSpacing: '.08em', color: 'var(--gold-500)', marginBottom: 18 }}>
                活用の例
              </div>
              <ul className="ai-examples">
                {examples.map(x => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <div className="serif" style={{ fontSize: 18, fontWeight: 600, letterSpacing: '.08em', color: 'var(--gold-500)', marginBottom: 18 }}>
                こんな方に
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {forWhom.map((t, i) => (
                  <li key={t} className="serif" style={{
                    fontSize: 17, lineHeight: 1.75, fontWeight: 500, padding: '14px 0',
                    borderBottom: i < forWhom.length - 1 ? '1px solid rgba(255,255,255,.18)' : 'none',
                  }}>
                    <span style={{ color: 'var(--gold-500)', marginRight: 12 }}>—</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, flexWrap: 'wrap', marginTop: 56 }}>
          <a className="btn btn-gold" href="#contact">AI活用について相談する <span className="arrow"></span></a>
          <a className="btn" href="https://lin.ee/RNEUsQ2" target="_blank" rel="noopener noreferrer"
            style={{ background: '#06C755', color: '#fff' }}>LINEで相談</a>
        </div>
      </div>
    </section>
  );
}

window.AiSupport = AiSupport;
