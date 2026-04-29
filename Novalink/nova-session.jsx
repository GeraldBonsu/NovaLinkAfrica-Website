
// nova-session.jsx — Active Session screen

function SessionScreen({ session, location, onEnd, theme }) {
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg = isDark ? '#0a1128' : '#F0F2F8';
  const card = isDark ? '#1B2C6B' : '#FFFFFF';
  const text = isDark ? '#FFFFFF' : '#0F1729';
  const muted = isDark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#E8EAF0';

  const [remaining, setRemaining] = React.useState(Math.max(0, session.endsAt - Date.now()));
  const totalDuration = session.duration;

  React.useEffect(() => {
    const t = setInterval(() => {
      const r = Math.max(0, session.endsAt - Date.now());
      setRemaining(r);
      if (r === 0) { clearInterval(t); setTimeout(onEnd, 1500); }
    }, 1000);
    return () => clearInterval(t);
  }, [session.endsAt]);

  const pct = (remaining / totalDuration) * 100;
  const hrs = Math.floor(remaining / 3600000);
  const mins = Math.floor((remaining % 3600000) / 60000);
  const secs = Math.floor((remaining % 60000) / 1000);

  const circumference = 2 * Math.PI * 52;
  const dashOffset = circumference * (1 - pct / 100);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ background: '#1B2C6B', padding: '12px 24px 40px', borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: '#22C55E', boxShadow: '0 0 0 3px rgba(34,197,94,0.3)', animation: 'pulse 2s infinite' }} />
          <span style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600 }}>ACTIVE SESSION</span>
        </div>
        <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{location.name}</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif', fontSize: 13 }}>{location.speed} · Connected</div>
      </div>

      <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center' }}>
        {/* Circular timer */}
        <div style={{ position: 'relative', width: 160, height: 160 }}>
          <svg width="160" height="160" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="60" cy="60" r="52" fill="none" stroke={isDark ? 'rgba(255,255,255,0.08)' : '#E8EAF0'} strokeWidth="8" />
            <circle cx="60" cy="60" r="52" fill="none"
              stroke="url(#timerGrad)" strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1s linear' }}
            />
            <defs>
              <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1B2C6B" />
                <stop offset="100%" stopColor="#C99519" />
              </linearGradient>
            </defs>
          </svg>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 800, fontSize: 28, letterSpacing: -1, lineHeight: 1 }}>
              {String(hrs).padStart(2,'0')}:{String(mins).padStart(2,'0')}
            </div>
            <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, marginTop: 2 }}>:{String(secs).padStart(2,'0')} left</div>
          </div>
        </div>

        {/* Info cards row */}
        <div style={{ display: 'flex', gap: 10, width: '100%' }}>
          {[
            { label: 'Bundle', value: session.bundleLabel },
            { label: 'Speed', value: location.speed },
            { label: 'Status', value: remaining > 0 ? 'Online' : 'Ended' },
          ].map(s => (
            <div key={s.label} style={{ flex: 1, background: card, borderRadius: 14, padding: '12px', textAlign: 'center', border: `1px solid ${border}` }}>
              <div style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 13 }}>{s.value}</div>
              <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 10, marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Network usage mock */}
        <div style={{ background: card, borderRadius: 18, padding: '18px', width: '100%', border: `1px solid ${border}` }}>
          <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginBottom: 14 }}>NETWORK USAGE</div>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            {[{ label: '↓ Download', value: '4.2 MB/s', color: '#1B2C6B' }, { label: '↑ Upload', value: '1.1 MB/s', color: '#C99519' }].map(n => (
              <div key={n.label} style={{ textAlign: 'center' }}>
                <div style={{ color: n.color, fontFamily: 'DM Sans, sans-serif', fontWeight: 800, fontSize: 20 }}>{n.value}</div>
                <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 11, marginTop: 2 }}>{n.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Extend or end */}
        <div style={{ display: 'flex', gap: 10, width: '100%' }}>
          <button style={{
            flex: 1, background: card, border: `2px solid #1B2C6B`, borderRadius: 14,
            padding: '14px 0', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 14,
            color: isDark ? '#fff' : '#1B2C6B', cursor: 'pointer',
          }}>Extend Session</button>
          <button onClick={onEnd} style={{
            flex: 1, background: '#FEF2F2', border: '2px solid #FECACA', borderRadius: 14,
            padding: '14px 0', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 14,
            color: '#DC2626', cursor: 'pointer',
          }}>End Session</button>
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100% { box-shadow: 0 0 0 3px rgba(34,197,94,0.3); } 50% { box-shadow: 0 0 0 6px rgba(34,197,94,0.1); } }
      `}</style>
    </div>
  );
}

Object.assign(window, { SessionScreen });
