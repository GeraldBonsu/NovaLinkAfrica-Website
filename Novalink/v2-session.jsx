
// v2-session.jsx — Active Session Screen (V2)

function SessionScreen({ session, location, onEnd, theme }) {
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg     = isDark ? '#0a1128' : '#F0F2F8';
  const card   = isDark ? '#1B2C6B' : '#FFFFFF';
  const text   = isDark ? '#FFFFFF' : '#0F1729';
  const muted  = isDark ? 'rgba(255,255,255,0.45)' : '#6B7280';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#EAECf4';
  const shadow = isDark
    ? '0 2px 8px rgba(0,0,0,0.25), 0 8px 24px rgba(0,0,0,0.2)'
    : '0 1px 3px rgba(27,44,107,0.04), 0 4px 16px rgba(27,44,107,0.08)';

  const [remaining, setRemaining] = React.useState(Math.max(0, session.endsAt - Date.now()));
  const [hoverExtend, setHoverExtend] = React.useState(false);
  const [hoverEnd,    setHoverEnd]    = React.useState(false);
  const totalDuration = session.duration;

  React.useEffect(() => {
    const t = setInterval(() => {
      const r = Math.max(0, session.endsAt - Date.now());
      setRemaining(r);
      if (r === 0) { clearInterval(t); setTimeout(onEnd, 1500); }
    }, 1000);
    return () => clearInterval(t);
  }, [session.endsAt]);

  const pct  = (remaining / totalDuration) * 100;
  const hrs  = Math.floor(remaining / 3600000);
  const mins = Math.floor((remaining % 3600000) / 60000);
  const secs = Math.floor((remaining % 60000) / 1000);

  const R             = 56;
  const circumference = 2 * Math.PI * R;
  const dashOffset    = circumference * (1 - pct / 100);

  // Mock network bar heights
  const dlBars = [0.35, 0.65, 0.90, 1.00, 0.75];
  const ulBars = [0.25, 0.45, 0.60, 0.40, 0.30];

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(160deg, #253980 0%, #1B2C6B 60%, #0E1A3E 100%)',
        padding: '12px 24px 40px',
        borderBottomLeftRadius: 36, borderBottomRightRadius: 36,
        position: 'relative', overflow: 'hidden',
      }}>
        <GrainOverlay />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <div style={{
              width: 9, height: 9, borderRadius: '50%', background: '#22C55E',
              boxShadow: '0 0 0 3px rgba(34,197,94,0.3)',
              animation: 'session-dot 2s infinite',
            }} />
            <span style={{ color: 'rgba(255,255,255,0.6)', fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Active Session
            </span>
          </div>
          <div style={{ color: '#fff', fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em', marginBottom: 3 }}>
            {location.name}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>
            {location.speed} · Connected
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 16px', display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 24 }}>
        {/* Timer card */}
        <div style={{ background: card, borderRadius: 24, padding: '22px 18px', boxShadow: shadow, border: `1px solid ${border}` }}>
          {/* Circular timer */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
            <div style={{ position: 'relative', width: 188, height: 188 }}>
              <svg width="188" height="188" viewBox="0 0 124 124" style={{ transform: 'rotate(-90deg)' }}>
                <defs>
                  <linearGradient id="timerV2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%"   stopColor="#1B2C6B" />
                    <stop offset="45%"  stopColor="#3352B0" />
                    <stop offset="100%" stopColor="#C99519" />
                  </linearGradient>
                  <filter id="timerGlow">
                    <feGaussianBlur stdDeviation="1.5" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                </defs>
                {/* Track */}
                <circle cx="62" cy="62" r={R} fill="none"
                  stroke={isDark ? 'rgba(255,255,255,0.07)' : '#EEF0F8'}
                  strokeWidth="9" />
                {/* Progress */}
                <circle cx="62" cy="62" r={R} fill="none"
                  stroke="url(#timerV2)" strokeWidth="9"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  filter="url(#timerGlow)"
                  style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
              </svg>
              {/* Center */}
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 2,
              }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                  {hrs > 0 && <>
                    <span style={{ color: text, fontFamily: "'Space Grotesk','DM Sans',sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: '-0.03em', lineHeight: 1 }}>{String(hrs).padStart(2,'0')}</span>
                    <span style={{ color: 'rgba(201,149,25,0.7)', fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 16 }}>h</span>
                  </>}
                  <span style={{ color: text, fontFamily: "'Space Grotesk','DM Sans',sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: '-0.03em', lineHeight: 1, marginLeft: hrs > 0 ? 4 : 0 }}>{String(mins).padStart(2,'0')}</span>
                  <span style={{ color: 'rgba(201,149,25,0.7)', fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 16 }}>m</span>
                  <span style={{ color: '#C99519', fontFamily: "'Space Grotesk','DM Sans',sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em', marginLeft: 4 }}>{String(secs).padStart(2,'0')}</span>
                  <span style={{ color: 'rgba(201,149,25,0.5)', fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13 }}>s</span>
                </div>
                <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 9, letterSpacing: '0.07em', textTransform: 'uppercase' }}>Remaining</div>
              </div>
            </div>
          </div>

          {/* Info pills */}
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { label: 'Bundle', value: session.bundleLabel },
              { label: 'Speed',  value: location.speed },
              { label: 'Status', value: remaining > 0 ? 'Online' : 'Ended', accent: true },
            ].map(s => (
              <div key={s.label} style={{
                flex: 1, background: isDark ? 'rgba(255,255,255,0.06)' : '#F5F7FF',
                borderRadius: 13, padding: '10px 8px', textAlign: 'center',
                border: `1px solid ${border}`,
              }}>
                <div style={{
                  color: s.accent ? '#22C55E' : text,
                  fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 11,
                }}>{s.value}</div>
                <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 9, marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Network usage */}
        <div style={{ background: card, borderRadius: 20, padding: '16px 18px', border: `1px solid ${border}`, boxShadow: shadow }}>
          <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 14 }}>
            Network
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            {[
              { label: '↓ Download', value: '4.2 MB/s', bars: dlBars, color: '#1B2C6B' },
              { label: '↑ Upload',   value: '1.1 MB/s', bars: ulBars, color: '#C99519' },
            ].map(n => (
              <div key={n.label} style={{ flex: 1 }}>
                <div style={{
                  color: n.color, fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em',
                }}>{n.value}</div>
                <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, marginBottom: 8 }}>{n.label}</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 26 }}>
                  {n.bars.map((h, i) => (
                    <div key={i} style={{
                      flex: 1, borderRadius: 3,
                      height: `${h * 100}%`,
                      background: n.color,
                      opacity: 0.25 + h * 0.75,
                    }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onMouseEnter={() => setHoverExtend(true)}
            onMouseLeave={() => setHoverExtend(false)}
            style={{
              flex: 1,
              background: hoverExtend ? (isDark ? '#253980' : '#EEF1FF') : card,
              border: `2px solid #1B2C6B`,
              borderRadius: 16, padding: '14px 0',
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14,
              color: isDark ? '#fff' : '#1B2C6B', cursor: 'pointer',
              transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
              transform: hoverExtend ? 'translateY(-1px)' : 'none',
              boxShadow: hoverExtend ? '0 4px 12px rgba(27,44,107,0.15)' : 'none',
            }}>Extend</button>
          <button
            onClick={onEnd}
            onMouseEnter={() => setHoverEnd(true)}
            onMouseLeave={() => setHoverEnd(false)}
            style={{
              flex: 1,
              background: hoverEnd ? '#FECACA' : '#FEF2F2',
              border: '2px solid #FECACA', borderRadius: 16,
              padding: '14px 0', fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14,
              color: '#DC2626', cursor: 'pointer',
              transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
              transform: hoverEnd ? 'translateY(-1px)' : 'none',
            }}>End Session</button>
        </div>
      </div>

      <style>{`
        @keyframes session-dot {
          0%, 100% { box-shadow: 0 0 0 3px rgba(34,197,94,0.3); }
          50%       { box-shadow: 0 0 0 7px rgba(34,197,94,0.08); }
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { SessionScreen });
