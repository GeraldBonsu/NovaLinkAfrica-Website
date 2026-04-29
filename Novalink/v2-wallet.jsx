
// v2-wallet.jsx — Wallet, Top-up, Transaction History (V2)

const TRANSACTIONS = [
  { id: 1, type: 'purchase', label: 'University of Ghana — 1 Day',      amount: -8.00,  date: 'Today, 9:14 AM' },
  { id: 2, type: 'topup',    label: 'Wallet Top-Up',                    amount: +50.00, date: 'Yesterday, 4:30 PM' },
  { id: 3, type: 'purchase', label: 'Legon Student Hub — 1 Hour',       amount: -1.50,  date: 'Mon, 8:02 AM' },
  { id: 4, type: 'purchase', label: 'The Brew Café — 1 Week',           amount: -30.00, date: 'Sun, 11:20 AM' },
  { id: 5, type: 'topup',    label: 'Wallet Top-Up',                    amount: +20.00, date: 'Sat, 3:45 PM' },
];

const TOPUP_AMOUNTS = [5, 10, 20, 50, 100];

// ── Wallet Screen ──────────────────────────────────────────────
function WalletScreen({ balance, onBack, onTopUp, theme }) {
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg     = isDark ? '#0a1128' : '#F0F2F8';
  const card   = isDark ? '#1B2C6B' : '#FFFFFF';
  const text   = isDark ? '#FFFFFF' : '#0F1729';
  const muted  = isDark ? 'rgba(255,255,255,0.45)' : '#6B7280';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#EAECf4';
  const shadow = isDark
    ? '0 2px 8px rgba(0,0,0,0.25), 0 8px 24px rgba(0,0,0,0.2)'
    : '0 1px 3px rgba(27,44,107,0.04), 0 4px 16px rgba(27,44,107,0.08)';
  const [hoverTopUp, setHoverTopUp] = React.useState(false);

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(160deg, #253980 0%, #1B2C6B 60%, #0E1A3E 100%)',
        padding: '12px 24px 60px',
        borderBottomLeftRadius: 36, borderBottomRightRadius: 36,
        position: 'relative', overflow: 'hidden',
      }}>
        <GrainOverlay />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <button onClick={onBack} style={{
            background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 10,
            padding: '8px 14px', cursor: 'pointer', color: '#fff',
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, marginBottom: 18,
            transition: 'background 0.15s',
          }}>← Back</button>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", fontSize: 13, marginBottom: 6 }}>
            Available Balance
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 22 }}>
            <span style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 22 }}>GH₵</span>
            <span style={{
              color: '#fff', fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
              fontWeight: 700, fontSize: 44, letterSpacing: '-0.03em', lineHeight: 1,
            }}>{balance.toFixed(2)}</span>
          </div>
          <button
            onClick={onTopUp}
            onMouseEnter={() => setHoverTopUp(true)}
            onMouseLeave={() => setHoverTopUp(false)}
            style={{
              background: hoverTopUp ? '#E8A820' : '#C99519',
              border: 'none', borderRadius: 13, padding: '11px 24px',
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#fff',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(201,149,25,0.4)',
              transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
              transform: hoverTopUp ? 'translateY(-1px)' : 'none',
            }}>+ Add Money</button>
        </div>
      </div>

      <div style={{ padding: '0 16px', marginTop: -32, display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 24 }}>
        {/* Stats row */}
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { label: 'Total Spent', value: 'GH₵ 39.50', icon: '↑', iconBg: isDark ? 'rgba(239,68,68,0.15)' : '#FEF2F2', iconColor: '#EF4444' },
            { label: 'Sessions',    value: '3 sessions', icon: '⚡', iconBg: isDark ? 'rgba(201,149,25,0.15)' : '#FEF3C7', iconColor: '#C99519' },
          ].map(s => (
            <div key={s.label} style={{
              flex: 1, background: card, borderRadius: 20, padding: '16px',
              border: `1px solid ${border}`, boxShadow: shadow,
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10, background: s.iconBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: s.iconColor, fontWeight: 700, fontSize: 15, marginBottom: 10,
              }}>{s.icon}</div>
              <div style={{ color: text, fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontWeight: 700, fontSize: 17, letterSpacing: '-0.02em' }}>{s.value}</div>
              <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Transactions */}
        <div>
          <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>
            Recent Activity
          </div>
          <div style={{ background: card, borderRadius: 22, border: `1px solid ${border}`, overflow: 'hidden', boxShadow: shadow }}>
            {TRANSACTIONS.map((t, i) => (
              <div key={t.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px',
                borderBottom: i < TRANSACTIONS.length - 1 ? `1px solid ${border}` : 'none',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 13, flexShrink: 0,
                  background: t.type === 'topup'
                    ? (isDark ? 'rgba(34,197,94,0.15)' : '#DCFCE7')
                    : (isDark ? 'rgba(201,149,25,0.12)' : '#FEF3C7'),
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 17,
                  color: t.type === 'topup' ? '#16A34A' : '#C99519',
                }}>
                  {t.type === 'topup' ? '↓' : '↑'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    color: text, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>{t.label}</div>
                  <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, marginTop: 2 }}>{t.date}</div>
                </div>
                <div style={{
                  color: t.amount > 0 ? '#16A34A' : text,
                  fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, flexShrink: 0,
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

// ── Top-Up Screen ──────────────────────────────────────────────
function TopUpScreen({ onBack, onConfirm, theme }) {
  const [amount, setAmount]   = React.useState(null);
  const [custom, setCustom]   = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [payMethod, setPayMethod] = React.useState(0);
  const [hoverPay, setHoverPay] = React.useState(false);
  const [customFocus, setCustomFocus] = React.useState(false);

  const isDark   = theme === 'dark' || theme === 'midnight';
  const bg       = isDark ? '#0a1128' : '#F0F2F8';
  const card     = isDark ? '#1B2C6B' : '#FFFFFF';
  const text     = isDark ? '#FFFFFF' : '#0F1729';
  const muted    = isDark ? 'rgba(255,255,255,0.45)' : '#6B7280';
  const border   = isDark ? 'rgba(255,255,255,0.08)' : '#EAECf4';
  const inputBg  = isDark ? 'rgba(255,255,255,0.07)' : '#F5F7FF';

  const finalAmount = amount || parseFloat(custom) || 0;
  const paymentMethods = ['Mobile Money (MTN)', 'Telecel Cash', 'AirtelTigo Money'];

  function handlePay() {
    if (!finalAmount) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onConfirm(finalAmount); }, 1200);
  }

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      <div style={{
        background: 'linear-gradient(160deg, #253980 0%, #1B2C6B 60%, #0E1A3E 100%)',
        padding: '12px 24px 40px',
        borderBottomLeftRadius: 36, borderBottomRightRadius: 36,
        position: 'relative', overflow: 'hidden',
      }}>
        <GrainOverlay />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <button onClick={onBack} style={{
            background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 10,
            padding: '8px 14px', cursor: 'pointer', color: '#fff',
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, marginBottom: 16,
          }}>← Back</button>
          <div style={{ color: '#fff', fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
            Top Up Wallet
          </div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", fontSize: 13, marginTop: 4 }}>Add funds instantly</div>
        </div>
      </div>

      <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Quick amounts */}
        <div style={{ background: card, borderRadius: 22, padding: '18px', border: `1px solid ${border}` }}>
          <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 12 }}>Quick Select</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {TOPUP_AMOUNTS.map(a => (
              <button key={a} onClick={() => { setAmount(a); setCustom(''); }} style={{
                background: amount === a ? '#1B2C6B' : (isDark ? 'rgba(255,255,255,0.06)' : '#F5F7FF'),
                border: `2px solid ${amount === a ? '#C99519' : border}`,
                borderRadius: 13, padding: '12px 0',
                fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontWeight: 700, fontSize: 15,
                color: amount === a ? '#fff' : text, cursor: 'pointer',
                boxShadow: amount === a ? '0 4px 12px rgba(27,44,107,0.25)' : 'none',
                transition: 'all 0.15s cubic-bezier(0.34,1.56,0.64,1)',
                transform: amount === a ? 'translateY(-1px) scale(1.02)' : 'none',
              }}>GH₵{a}</button>
            ))}
          </div>
        </div>

        {/* Custom amount */}
        <div style={{ background: card, borderRadius: 18, padding: '16px', border: `1px solid ${border}` }}>
          <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>Custom Amount</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 22 }}>GH₵</span>
            <input
              type="number" value={custom}
              onChange={e => { setCustom(e.target.value); setAmount(null); }}
              onFocus={() => setCustomFocus(true)}
              onBlur={() => setCustomFocus(false)}
              placeholder="0.00"
              style={{
                flex: 1, background: inputBg,
                border: `1.5px solid ${customFocus ? '#C99519' : border}`,
                borderRadius: 11, padding: '11px 12px',
                fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontSize: 18, fontWeight: 700,
                color: text, outline: 'none',
                boxShadow: customFocus ? '0 0 0 3px rgba(201,149,25,0.12)' : 'none',
                transition: 'border-color 0.15s, box-shadow 0.15s',
              }}
            />
          </div>
        </div>

        {/* Payment method */}
        <div style={{ background: card, borderRadius: 18, padding: '16px', border: `1px solid ${border}` }}>
          <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 12 }}>Pay With</div>
          {paymentMethods.map((m, i) => (
            <div key={m} onClick={() => setPayMethod(i)} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0',
              borderBottom: i < paymentMethods.length - 1 ? `1px solid ${border}` : 'none',
              cursor: 'pointer',
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: 10, flexShrink: 0,
                border: `2px solid ${payMethod === i ? '#C99519' : border}`,
                background: payMethod === i ? '#C99519' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}>
                {payMethod === i && <div style={{ width: 7, height: 7, borderRadius: 4, background: '#fff' }} />}
              </div>
              <span style={{ color: text, fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>{m}</span>
            </div>
          ))}
        </div>

        <button
          onClick={handlePay} disabled={!finalAmount || loading}
          onMouseEnter={() => setHoverPay(true)}
          onMouseLeave={() => setHoverPay(false)}
          style={{
            background: !finalAmount ? '#9CA3AF' : (loading ? '#E8A820' : (hoverPay ? '#E8A820' : '#C99519')),
            color: '#fff', border: 'none', borderRadius: 16, padding: '15px 0',
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 16,
            cursor: !finalAmount ? 'not-allowed' : 'pointer',
            boxShadow: finalAmount ? '0 4px 16px rgba(201,149,25,0.35)' : 'none',
            transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
            transform: hoverPay && finalAmount ? 'translateY(-1px)' : 'none',
          }}>
          {loading ? 'Processing…' : finalAmount ? `Pay GH₵ ${finalAmount.toFixed(2)}` : 'Select Amount'}
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { WalletScreen, TopUpScreen });
