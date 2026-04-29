
// v2-home.jsx — Dashboard & Session Countdown (V2)

function DashboardScreen({ onConnect, onWallet, onProfile, walletBalance, activeSession, theme }) {
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg     = isDark ? '#0a1128' : '#F0F2F8';
  const card   = isDark ? '#1B2C6B' : '#FFFFFF';
  const text   = isDark ? '#FFFFFF' : '#0F1729';
  const muted  = isDark ? 'rgba(255,255,255,0.45)' : '#6B7280';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#EAECf4';
  const shadow = isDark
    ? '0 2px 8px rgba(0,0,0,0.25), 0 8px 24px rgba(0,0,0,0.2)'
    : '0 1px 3px rgba(27,44,107,0.04), 0 4px 16px rgba(27,44,107,0.08)';

  const nearby = [
    { code: 'NOVA-UNI-001', name: 'University of Ghana — Main Library', speed: '50 Mbps', distance: '12m', tag: 'Popular', bars: 4 },
    { code: 'NOVA-UNI-002', name: 'Legon Student Hub',                  speed: '30 Mbps', distance: '85m', tag: null,      bars: 3 },
    { code: 'NOVA-CAFE-003', name: 'The Brew Café',                     speed: '20 Mbps', distance: '200m',tag: 'New',      bars: 2 },
  ];

  const [hoverConnect, setHoverConnect] = React.useState(false);
  const [hoverWallet,  setHoverWallet]  = React.useState(false);
  const [hoveredNode,  setHoveredNode]  = React.useState(null);

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(160deg, #253980 0%, #1B2C6B 55%, #0F1E54 100%)',
        padding: '12px 22px 60px',
        borderBottomLeftRadius: 36, borderBottomRightRadius: 36,
        position: 'relative', overflow: 'hidden',
      }}>
        <GrainOverlay />
        {/* Radial glow */}
        <div style={{
          position: 'absolute', top: -60, right: -30, width: 220, height: 220,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,149,25,0.14) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 1,
        }} />

        {/* Greeting row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22, position: 'relative', zIndex: 2 }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>Good morning,</div>
            <div style={{
              color: '#fff', fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
              fontWeight: 700, fontSize: 21, letterSpacing: '-0.02em', marginTop: 1,
            }}>Kwame 👋</div>
          </div>
          <button onClick={onProfile} style={{
            width: 44, height: 44, borderRadius: 22, background: '#C99519',
            border: '2px solid rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontWeight: 700, fontSize: 17, color: '#fff',
            cursor: 'pointer',
            boxShadow: '0 2px 12px rgba(201,149,25,0.4)',
            transition: 'transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
          }}>K</button>
        </div>

        {/* Wallet card */}
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          borderRadius: 22, padding: '20px',
          border: '1px solid rgba(255,255,255,0.14)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          position: 'relative', overflow: 'hidden', zIndex: 2,
        }}>
          {/* Gold shimmer top stripe */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 2, borderRadius: '22px 22px 0 0',
            background: 'linear-gradient(90deg, transparent 0%, #C99519 25%, #E8A820 50%, #C99519 75%, transparent 100%)',
          }} />
          <div style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 8 }}>
            Wallet Balance
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 18, verticalAlign: 'top', marginTop: 6, display: 'inline-block' }}>GH₵</span>
              <span style={{
                color: '#fff', fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
                fontWeight: 700, fontSize: 36, letterSpacing: '-0.03em', marginLeft: 4,
              }}>{walletBalance.toFixed(2)}</span>
            </div>
            <button
              onClick={onWallet}
              onMouseEnter={() => setHoverWallet(true)}
              onMouseLeave={() => setHoverWallet(false)}
              style={{
                background: hoverWallet ? '#E8A820' : '#C99519',
                border: 'none', borderRadius: 12, padding: '9px 18px',
                fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#fff',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(201,149,25,0.4)',
                transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
                transform: hoverWallet ? 'translateY(-1px)' : 'none',
              }}>+ Top Up</button>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div style={{ padding: '0 16px', marginTop: -30, display: 'flex', flexDirection: 'column', gap: 18, paddingBottom: 24 }}>

        {/* Active session OR connect CTA */}
        {activeSession ? (
          <div style={{
            background: card, borderRadius: 22, padding: '18px 20px',
            boxShadow: shadow, border: `1px solid ${border}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 9, height: 9, borderRadius: '50%', background: '#22C55E',
                  boxShadow: '0 0 0 3px rgba(34,197,94,0.2)',
                  animation: 'session-pulse 2s infinite',
                }} />
                <span style={{ color: text, fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontWeight: 700, fontSize: 15 }}>Active Session</span>
              </div>
              <span style={{
                background: '#DCFCE7', color: '#16A34A',
                fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 700,
                padding: '3px 10px', borderRadius: 99, letterSpacing: '0.05em',
              }}>LIVE</span>
            </div>
            <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 13, marginBottom: 14 }}>{activeSession.location}</div>
            <SessionCountdown endsAt={activeSession.endsAt} text={text} muted={muted} />
          </div>
        ) : (
          <div style={{
            background: card, borderRadius: 22, padding: '20px',
            boxShadow: shadow, border: `1px solid ${border}`,
            display: 'flex', flexDirection: 'column', gap: 14,
          }}>
            <div style={{
              color: text, fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
              fontWeight: 700, fontSize: 17, letterSpacing: '-0.02em',
            }}>Connect to WiFi</div>
            <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 13, lineHeight: 1.65 }}>
              Enter a location code or pick a nearby Novalink node to get online.
            </div>
            <button
              onClick={onConnect}
              onMouseEnter={() => setHoverConnect(true)}
              onMouseLeave={() => setHoverConnect(false)}
              style={{
                background: hoverConnect ? '#253980' : '#1B2C6B',
                color: '#fff', border: 'none', borderRadius: 14,
                padding: '14px 0', fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700, fontSize: 15, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: '0 4px 16px rgba(27,44,107,0.28)',
                transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
                transform: hoverConnect ? 'translateY(-1px)' : 'none',
              }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M1.42 9a16 16 0 0 1 21.16 0M5 12.55a11 11 0 0 1 14.08 0M10.54 16l1.46 2 1.46-2a4 4 0 0 0-2.92 0z"/>
              </svg>
              Enter Location Code
            </button>
          </div>
        )}

        {/* Nearby nodes */}
        <div>
          <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 12 }}>
            Nearby Nodes
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {nearby.map(n => (
              <button
                key={n.code} onClick={onConnect}
                onMouseEnter={() => setHoveredNode(n.code)}
                onMouseLeave={() => setHoveredNode(null)}
                style={{
                  background: hoveredNode === n.code ? (isDark ? '#253980' : '#F5F7FF') : card,
                  borderRadius: 18, padding: '14px 16px',
                  border: `1px solid ${hoveredNode === n.code ? 'rgba(27,44,107,0.15)' : border}`,
                  display: 'flex', alignItems: 'center', gap: 14,
                  cursor: 'pointer', textAlign: 'left', width: '100%',
                  boxShadow: hoveredNode === n.code ? shadow : '0 1px 4px rgba(27,44,107,0.04)',
                  transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s',
                  transform: hoveredNode === n.code ? 'translateY(-1px)' : 'none',
                }}>
                {/* Signal icon */}
                <div style={{
                  width: 44, height: 44, borderRadius: 13,
                  background: isDark ? 'rgba(201,149,25,0.14)' : '#FEF3C7',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C99519" strokeWidth="2.5">
                    <path d="M1.42 9a16 16 0 0 1 21.16 0M5 12.55a11 11 0 0 1 14.08 0M10.54 16l1.46 2 1.46-2a4 4 0 0 0-2.92 0z"/>
                  </svg>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    color: text, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>{n.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                    {/* Signal bars */}
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 10 }}>
                      {[1,2,3,4].map(b => (
                        <div key={b} style={{
                          width: 3, height: 4 + b * 2,
                          borderRadius: 1,
                          background: b <= n.bars ? '#C99519' : (isDark ? 'rgba(255,255,255,0.15)' : '#E5E7EB'),
                        }} />
                      ))}
                    </div>
                    <span style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11 }}>{n.speed} · {n.distance} away</span>
                  </div>
                </div>
                {n.tag && (
                  <span style={{
                    background: n.tag === 'Popular' ? '#FEF3C7' : '#DBEAFE',
                    color: n.tag === 'Popular' ? '#92400E' : '#1D4ED8',
                    fontFamily: "'DM Sans', sans-serif", fontSize: 9, fontWeight: 700,
                    padding: '3px 8px', borderRadius: 99, flexShrink: 0, letterSpacing: '0.04em',
                  }}>{n.tag}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes session-pulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(34,197,94,0.25); }
          50%       { box-shadow: 0 0 0 6px rgba(34,197,94,0.08); }
        }
      `}</style>
    </div>
  );
}

// ── Session Countdown (used in Dashboard) ─────────────────────
function SessionCountdown({ endsAt, text, muted }) {
  const [remaining, setRemaining] = React.useState(Math.max(0, endsAt - Date.now()));
  React.useEffect(() => {
    const t = setInterval(() => setRemaining(Math.max(0, endsAt - Date.now())), 1000);
    return () => clearInterval(t);
  }, [endsAt]);

  const hrs  = Math.floor(remaining / 3600000);
  const mins = Math.floor((remaining % 3600000) / 60000);
  const secs = Math.floor((remaining % 60000) / 1000);
  const pct  = Math.min(100, (remaining / 3600000) * 100);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 14 }}>
        {[{ v: hrs, l: 'HR' }, { v: mins, l: 'MIN' }, { v: secs, l: 'SEC' }].map(({ v, l }) => (
          <div key={l} style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
              fontWeight: 700, fontSize: 30, color: text, lineHeight: 1, letterSpacing: '-0.03em',
            }}>{String(v).padStart(2, '0')}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, color: muted, letterSpacing: '0.08em', marginTop: 3 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ height: 5, background: '#E5E7EB', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`,
          background: 'linear-gradient(90deg, #1B2C6B 0%, #C99519 100%)', borderRadius: 3,
          boxShadow: '0 0 8px rgba(201,149,25,0.4)',
          transition: 'width 1s linear',
        }} />
      </div>
    </div>
  );
}

Object.assign(window, { DashboardScreen, SessionCountdown });
