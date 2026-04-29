
// nova-wallet.jsx — Wallet, Top-up, Transaction History

const TRANSACTIONS = [
  { id: 1, type: 'purchase', label: 'University of Ghana — 1 Day', amount: -8.00, date: 'Today, 9:14 AM' },
  { id: 2, type: 'topup', label: 'Wallet Top-Up', amount: +50.00, date: 'Yesterday, 4:30 PM' },
  { id: 3, type: 'purchase', label: 'Legon Student Hub — 1 Hour', amount: -1.50, date: 'Mon, 8:02 AM' },
  { id: 4, type: 'purchase', label: 'The Brew Café — 1 Week', amount: -30.00, date: 'Sun, 11:20 AM' },
  { id: 5, type: 'topup', label: 'Wallet Top-Up', amount: +20.00, date: 'Sat, 3:45 PM' },
];

const TOPUP_AMOUNTS = [5, 10, 20, 50, 100];

function WalletScreen({ balance, onBack, onTopUp, theme }) {
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg = isDark ? '#0a1128' : '#F0F2F8';
  const card = isDark ? '#1B2C6B' : '#FFFFFF';
  const text = isDark ? '#FFFFFF' : '#0F1729';
  const muted = isDark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#E8EAF0';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ background: '#1B2C6B', padding: '12px 24px 48px', borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
        <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 10, padding: '8px 12px', cursor: 'pointer', color: '#fff', fontFamily: 'DM Sans, sans-serif', fontSize: 13, marginBottom: 16 }}>← Back</button>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'DM Sans, sans-serif', fontSize: 13, marginBottom: 6 }}>Available Balance</div>
        <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 800, fontSize: 40, letterSpacing: -2, marginBottom: 20 }}>
          GH₵ <span>{balance.toFixed(2)}</span>
        </div>
        <button onClick={onTopUp} style={{
          background: '#C99519', border: 'none', borderRadius: 12, padding: '12px 28px',
          fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 15, color: '#fff', cursor: 'pointer',
        }}>+ Add Money</button>
      </div>

      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 24 }}>
        {/* Stats row */}
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { label: 'Total Spent', value: 'GH₵ 39.50', icon: '📤' },
            { label: 'Sessions', value: '3', icon: '🌐' },
          ].map(s => (
            <div key={s.label} style={{ flex: 1, background: card, borderRadius: 16, padding: '14px', border: `1px solid ${border}`, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 18 }}>{s.value}</div>
              <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 11, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Transaction history */}
        <div>
          <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginBottom: 10 }}>RECENT ACTIVITY</div>
          <div style={{ background: card, borderRadius: 18, border: `1px solid ${border}`, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
            {TRANSACTIONS.map((t, i) => (
              <div key={t.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                borderBottom: i < TRANSACTIONS.length - 1 ? `1px solid ${border}` : 'none',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 12, flexShrink: 0,
                  background: t.type === 'topup' ? '#DCFCE7' : '#FEF3C7',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
                }}>
                  {t.type === 'topup' ? '↓' : '↑'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.label}</div>
                  <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 11, marginTop: 2 }}>{t.date}</div>
                </div>
                <div style={{
                  color: t.amount > 0 ? '#16A34A' : text,
                  fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 14, flexShrink: 0,
                }}>
                  {t.amount > 0 ? '+' : ''}GH₵{Math.abs(t.amount).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TopUpScreen({ onBack, onConfirm, theme }) {
  const [amount, setAmount] = React.useState(null);
  const [custom, setCustom] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg = isDark ? '#0a1128' : '#F0F2F8';
  const card = isDark ? '#1B2C6B' : '#FFFFFF';
  const text = isDark ? '#FFFFFF' : '#0F1729';
  const muted = isDark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#E8EAF0';
  const inputBg = isDark ? 'rgba(255,255,255,0.08)' : '#F3F4F6';

  const finalAmount = amount || parseFloat(custom) || 0;

  function handlePay() {
    if (!finalAmount) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onConfirm(finalAmount); }, 1200);
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      <div style={{ background: '#1B2C6B', padding: '12px 24px 40px', borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
        <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 10, padding: '8px 12px', cursor: 'pointer', color: '#fff', fontFamily: 'DM Sans, sans-serif', fontSize: 13, marginBottom: 16 }}>← Back</button>
        <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 22 }}>Top Up Wallet</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif', fontSize: 13, marginTop: 4 }}>Add funds instantly</div>
      </div>

      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Quick amounts */}
        <div>
          <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginBottom: 10 }}>QUICK SELECT</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {TOPUP_AMOUNTS.map(a => (
              <button key={a} onClick={() => { setAmount(a); setCustom(''); }} style={{
                background: amount === a ? '#1B2C6B' : card,
                border: `2px solid ${amount === a ? '#C99519' : border}`,
                borderRadius: 12, padding: '14px 0',
                fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 16,
                color: amount === a ? '#fff' : text, cursor: 'pointer',
              }}>
                GH₵{a}
              </button>
            ))}
          </div>
        </div>

        {/* Custom amount */}
        <div style={{ background: card, borderRadius: 16, padding: '16px', border: `1px solid ${border}` }}>
          <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginBottom: 10 }}>CUSTOM AMOUNT</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 18 }}>GH₵</span>
            <input
              type="number" value={custom}
              onChange={e => { setCustom(e.target.value); setAmount(null); }}
              placeholder="0.00"
              style={{ flex: 1, background: inputBg, border: `1px solid ${border}`, borderRadius: 10, padding: '12px', fontFamily: 'DM Sans, sans-serif', fontSize: 18, fontWeight: 700, color: text, outline: 'none' }}
            />
          </div>
        </div>

        {/* Payment method */}
        <div style={{ background: card, borderRadius: 16, padding: '16px', border: `1px solid ${border}` }}>
          <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginBottom: 10 }}>PAY WITH</div>
          {['Mobile Money (MTN)', 'Telecel Cash', 'AirtelTigo Money'].map((m, i) => (
            <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < 2 ? `1px solid ${border}` : 'none', cursor: 'pointer' }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: i === 0 ? '#C99519' : border, border: `2px solid ${i === 0 ? '#C99519' : border}` }} />
              <span style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontSize: 14 }}>{m}</span>
            </div>
          ))}
        </div>

        <button onClick={handlePay} disabled={!finalAmount || loading} style={{
          background: !finalAmount ? '#9CA3AF' : '#C99519',
          color: '#fff', border: 'none', borderRadius: 14, padding: '16px 0',
          fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 16, cursor: !finalAmount ? 'not-allowed' : 'pointer',
        }}>
          {loading ? 'Processing…' : finalAmount ? `Pay GH₵ ${finalAmount.toFixed(2)}` : 'Select Amount'}
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { WalletScreen, TopUpScreen });
