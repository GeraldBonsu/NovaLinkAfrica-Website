
// nova-home.jsx — Dashboard & Active Session screens

function DashboardScreen({ onConnect, onWallet, onProfile, walletBalance, activeSession, theme }) {
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg = isDark ? '#0a1128' : '#F0F2F8';
  const card = isDark ? '#1B2C6B' : '#FFFFFF';
  const text = isDark ? '#FFFFFF' : '#0F1729';
  const muted = isDark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const subCard = isDark ? 'rgba(255,255,255,0.07)' : '#F7F8FC';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#E8EAF0';

  const nearby = [
    { code: 'NOVA-UNI-001', name: 'University of Ghana — Main Library', speed: '50 Mbps', distance: '12m away', tag: 'Popular' },
    { code: 'NOVA-UNI-002', name: 'Legon Student Hub', speed: '30 Mbps', distance: '85m away', tag: null },
    { code: 'NOVA-CAFE-003', name: 'The Brew Café', speed: '20 Mbps', distance: '200m away', tag: 'New' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: '#1B2C6B', padding: '12px 24px 56px',
        borderBottomLeftRadius: 32, borderBottomRightRadius: 32,
        position: 'relative',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'DM Sans, sans-serif', fontSize: 13 }}>Good morning,</div>
            <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 20 }}>Kwame 👋</div>
          </div>
          <button onClick={onProfile} style={{
            width: 42, height: 42, borderRadius: 21, background: '#C99519',
            border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 16, color: '#fff',
          }}>K</button>
        </div>

        {/* Wallet card */}
        <div style={{
          background: 'rgba(255,255,255,0.1)', borderRadius: 20,
          padding: '20px', border: '1px solid rgba(255,255,255,0.12)',
          backdropFilter: 'blur(8px)',
        }}>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: 0.5, marginBottom: 6 }}>WALLET BALANCE</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 800, fontSize: 34, letterSpacing: -1 }}>
              GH₵ {walletBalance.toFixed(2)}
            </div>
            <button onClick={onWallet} style={{
              background: '#C99519', border: 'none', borderRadius: 10, padding: '8px 16px',
              fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 13, color: '#fff', cursor: 'pointer',
            }}>+ Top Up</button>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 20px', marginTop: -28, display: 'flex', flexDirection: 'column', gap: 20, paddingBottom: 24 }}>
        {/* Active session card */}
        {activeSession ? (
          <div style={{
            background: card, borderRadius: 20, padding: '18px 20px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: `1px solid ${border}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, background: '#22C55E', boxShadow: '0 0 0 3px rgba(34,197,94,0.2)' }} />
                <span style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 15 }}>Active Session</span>
              </div>
              <span style={{ background: '#DCFCE7', color: '#16A34A', fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 99 }}>LIVE</span>
            </div>
            <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 13, marginBottom: 12 }}>{activeSession.location}</div>
            <SessionCountdown endsAt={activeSession.endsAt} text={text} muted={muted} />
          </div>
        ) : (
          /* Connect CTA */
          <div style={{
            background: card, borderRadius: 20, padding: '20px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: `1px solid ${border}`,
            display: 'flex', flexDirection: 'column', gap: 14,
          }}>
            <div style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 16 }}>Connect to WiFi</div>
            <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 13, lineHeight: 1.5 }}>Enter a location code or select a nearby Novalink node to get online.</div>
            <button onClick={onConnect} style={{
              background: '#1B2C6B', color: '#fff', border: 'none', borderRadius: 12,
              padding: '14px 0', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 15, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M1.42 9a16 16 0 0 1 21.16 0M5 12.55a11 11 0 0 1 14.08 0M10.54 16l1.46 2 1.46-2a4 4 0 0 0-2.92 0z"/></svg>
              Enter Location Code
            </button>
          </div>
        )}

        {/* Nearby nodes */}
        <div>
          <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginBottom: 12 }}>NEARBY NODES</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {nearby.map(n => (
              <button key={n.code} onClick={onConnect} style={{
                background: card, borderRadius: 16, padding: '14px 16px',
                border: `1px solid ${border}`, display: 'flex', alignItems: 'center', gap: 14,
                cursor: 'pointer', textAlign: 'left', width: '100%',
                boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
              }}>
                <div style={{
                  width: 42, height: 42, borderRadius: 12, background: isDark ? 'rgba(201,149,25,0.15)' : '#FEF3C7',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C99519" strokeWidth="2.5"><path d="M1.42 9a16 16 0 0 1 21.16 0M5 12.55a11 11 0 0 1 14.08 0M10.54 16l1.46 2 1.46-2a4 4 0 0 0-2.92 0z"/></svg>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{n.name}</div>
                  <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, marginTop: 2 }}>{n.speed} · {n.distance}</div>
                </div>
                {n.tag && (
                  <span style={{
                    background: n.tag === 'Popular' ? '#FEF3C7' : '#DBEAFE',
                    color: n.tag === 'Popular' ? '#92400E' : '#1D4ED8',
                    fontFamily: 'DM Sans, sans-serif', fontSize: 10, fontWeight: 700,
                    padding: '3px 8px', borderRadius: 99, flexShrink: 0,
                  }}>{n.tag}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SessionCountdown({ endsAt, text, muted }) {
  const [remaining, setRemaining] = React.useState(Math.max(0, endsAt - Date.now()));
  React.useEffect(() => {
    const t = setInterval(() => setRemaining(Math.max(0, endsAt - Date.now())), 1000);
    return () => clearInterval(t);
  }, [endsAt]);
  const hrs = Math.floor(remaining / 3600000);
  const mins = Math.floor((remaining % 3600000) / 60000);
  const secs = Math.floor((remaining % 60000) / 1000);
  const total = endsAt - (endsAt - remaining) < 1 ? 1 : 1;
  const pct = Math.min(100, (remaining / (3600000)) * 100);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
        {[
          { v: hrs, l: 'HR' }, { v: mins, l: 'MIN' }, { v: secs, l: 'SEC' }
        ].map(({ v, l }) => (
          <div key={l} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 800, fontSize: 32, color: text, lineHeight: 1, letterSpacing: -1 }}>
              {String(v).padStart(2, '0')}
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: muted, letterSpacing: 1 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ height: 6, background: '#E5E7EB', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, #1B2C6B, #C99519)', borderRadius: 3, transition: 'width 1s linear' }} />
      </div>
    </div>
  );
}

Object.assign(window, { DashboardScreen, SessionCountdown });
