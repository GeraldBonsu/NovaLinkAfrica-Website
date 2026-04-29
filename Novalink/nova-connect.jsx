
// nova-connect.jsx — Location Entry, Location Details, Bundle Select, Confirm, Success

const MOCK_LOCATIONS = {
  'NOVA-UNI-001': { name: 'University of Ghana — Main Library', speed: '50 Mbps', zone: 'Academic Zone', bundles: [
    { id: '1h', label: '1 Hour', price: 2.00, desc: 'Quick browsing session' },
    { id: '1d', label: '1 Day', price: 8.00, desc: 'Full day access' },
    { id: '1w', label: '1 Week', price: 25.00, desc: 'Best value' },
  ]},
  'NOVA-UNI-002': { name: 'Legon Student Hub', speed: '30 Mbps', zone: 'Student Zone', bundles: [
    { id: '1h', label: '1 Hour', price: 1.50, desc: 'Quick browsing session' },
    { id: '1d', label: '1 Day', price: 6.00, desc: 'Full day access' },
    { id: '1w', label: '1 Week', price: 20.00, desc: 'Best value' },
  ]},
  'NOVA-CAFE-003': { name: 'The Brew Café', speed: '20 Mbps', zone: 'Hospitality', bundles: [
    { id: '1h', label: '1 Hour', price: 3.00, desc: 'Quick browsing session' },
    { id: '1d', label: '1 Day', price: 10.00, desc: 'Full day access' },
    { id: '1w', label: '1 Week', price: 30.00, desc: 'Best value' },
  ]},
};

const BUNDLE_DURATIONS = { '1h': 3600000, '1d': 86400000, '1w': 604800000 };

function LocationEntryScreen({ onBack, onFound, theme }) {
  const [code, setCode] = React.useState('');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg = isDark ? '#0a1128' : '#F0F2F8';
  const card = isDark ? '#1B2C6B' : '#FFFFFF';
  const text = isDark ? '#FFFFFF' : '#0F1729';
  const muted = isDark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const inputBg = isDark ? 'rgba(255,255,255,0.08)' : '#F3F4F6';
  const inputBorder = isDark ? 'rgba(255,255,255,0.12)' : '#E5E7EB';

  function handleSearch() {
    const upper = code.trim().toUpperCase();
    if (!upper) { setError('Please enter a location code.'); return; }
    setLoading(true); setError('');
    setTimeout(() => {
      setLoading(false);
      const loc = MOCK_LOCATIONS[upper];
      if (loc) { onFound(upper, loc); }
      else { setError('Location not found. Try NOVA-UNI-001 or NOVA-CAFE-003'); }
    }, 900);
  }

  const quickCodes = ['NOVA-UNI-001', 'NOVA-UNI-002', 'NOVA-CAFE-003'];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg }}>
      {/* Header */}
      <div style={{ background: '#1B2C6B', padding: '12px 24px 40px', borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
        <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 10, padding: '8px 12px', cursor: 'pointer', color: '#fff', fontFamily: 'DM Sans, sans-serif', fontSize: 13, marginBottom: 20 }}>← Back</button>
        <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 22, marginBottom: 4 }}>Find a Node</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'DM Sans, sans-serif', fontSize: 13 }}>Enter the location code displayed at your spot</div>
      </div>

      <div style={{ padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Code input */}
        <div style={{ background: card, borderRadius: 20, padding: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <label style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.5 }}>LOCATION CODE</label>
          <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
            <input
              value={code}
              onChange={e => { setCode(e.target.value.toUpperCase()); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="e.g. NOVA-UNI-001"
              style={{
                flex: 1, background: inputBg, border: `1.5px solid ${error ? '#EF4444' : inputBorder}`,
                borderRadius: 12, padding: '14px 16px', fontFamily: 'DM Sans, monospace',
                fontSize: 16, fontWeight: 700, color: text, outline: 'none', letterSpacing: 1,
              }}
            />
            <button onClick={handleSearch} disabled={loading} style={{
              background: '#1B2C6B', border: 'none', borderRadius: 12,
              padding: '0 18px', cursor: 'pointer', color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'DM Sans, sans-serif',
              minWidth: 64,
            }}>
              {loading ? '…' : 'Go'}
            </button>
          </div>
          {error && <div style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif', fontSize: 12, marginTop: 8 }}>{error}</div>}
        </div>

        {/* Quick select */}
        <div>
          <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginBottom: 10 }}>NEARBY NODES</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {quickCodes.map(c => {
              const loc = MOCK_LOCATIONS[c];
              return (
                <button key={c} onClick={() => { setCode(c); setTimeout(() => onFound(c, loc), 300); }} style={{
                  background: card, border: `1px solid ${inputBorder}`, borderRadius: 14,
                  padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12,
                  cursor: 'pointer', textAlign: 'left',
                }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C99519" strokeWidth="2.5"><path d="M1.42 9a16 16 0 0 1 21.16 0M5 12.55a11 11 0 0 1 14.08 0M10.54 16l1.46 2 1.46-2a4 4 0 0 0-2.92 0z"/></svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{loc.name}</div>
                    <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 11, marginTop: 2 }}>{c} · {loc.speed}</div>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={muted} strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function BundleScreen({ locationCode, location, walletBalance, onBack, onPurchase, theme }) {
  const [selected, setSelected] = React.useState(null);
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg = isDark ? '#0a1128' : '#F0F2F8';
  const card = isDark ? '#1B2C6B' : '#FFFFFF';
  const text = isDark ? '#FFFFFF' : '#0F1729';
  const muted = isDark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#E8EAF0';

  const canAfford = selected ? walletBalance >= selected.price : false;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      <div style={{ background: '#1B2C6B', padding: '12px 24px 40px', borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
        <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 10, padding: '8px 12px', cursor: 'pointer', color: '#fff', fontFamily: 'DM Sans, sans-serif', fontSize: 13, marginBottom: 16 }}>← Back</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(201,149,25,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C99519" strokeWidth="2.5"><path d="M1.42 9a16 16 0 0 1 21.16 0M5 12.55a11 11 0 0 1 14.08 0M10.54 16l1.46 2 1.46-2a4 4 0 0 0-2.92 0z"/></svg>
          </div>
          <div>
            <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 16 }}>{location.name}</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif', fontSize: 12, marginTop: 2 }}>{locationCode} · {location.speed} · {location.zone}</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.5 }}>SELECT A BUNDLE</div>
        {location.bundles.map((b, i) => {
          const isSelected = selected?.id === b.id;
          const affordable = walletBalance >= b.price;
          const isBest = b.id === '1w';
          return (
            <button key={b.id} onClick={() => affordable && setSelected(b)} style={{
              background: isSelected ? '#1B2C6B' : card,
              border: `2px solid ${isSelected ? '#C99519' : border}`,
              borderRadius: 18, padding: '16px 18px', cursor: affordable ? 'pointer' : 'not-allowed',
              display: 'flex', alignItems: 'center', gap: 14, opacity: affordable ? 1 : 0.5,
              position: 'relative', overflow: 'hidden',
            }}>
              {isBest && (
                <div style={{ position: 'absolute', top: 0, right: 0, background: '#C99519', color: '#fff', fontFamily: 'DM Sans, sans-serif', fontSize: 10, fontWeight: 700, padding: '4px 12px', borderBottomLeftRadius: 10 }}>BEST VALUE</div>
              )}
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: isSelected ? 'rgba(201,149,25,0.2)' : (isDark ? 'rgba(255,255,255,0.07)' : '#F0F2F8'),
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <span style={{ fontSize: 20 }}>{['⏱','📅','📆'][i]}</span>
              </div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ color: isSelected ? '#fff' : text, fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 16 }}>{b.label}</div>
                <div style={{ color: isSelected ? 'rgba(255,255,255,0.6)' : muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, marginTop: 2 }}>{b.desc}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: isSelected ? '#C99519' : text, fontFamily: 'DM Sans, sans-serif', fontWeight: 800, fontSize: 20 }}>GH₵{b.price.toFixed(2)}</div>
                {!affordable && <div style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif', fontSize: 10, marginTop: 2 }}>Insufficient</div>}
              </div>
            </button>
          );
        })}

        {/* Wallet row */}
        <div style={{ background: card, borderRadius: 14, padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: `1px solid ${border}` }}>
          <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 13 }}>Wallet balance</div>
          <div style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 15 }}>GH₵ {walletBalance.toFixed(2)}</div>
        </div>

        <button
          onClick={() => selected && canAfford && onPurchase(selected)}
          disabled={!selected || !canAfford}
          style={{
            background: !selected || !canAfford ? '#9CA3AF' : '#C99519',
            color: '#fff', border: 'none', borderRadius: 14,
            padding: '16px 0', fontFamily: 'DM Sans, sans-serif', fontWeight: 700,
            fontSize: 16, cursor: !selected || !canAfford ? 'not-allowed' : 'pointer',
            marginTop: 4,
          }}
        >
          {!selected ? 'Select a Bundle' : !canAfford ? 'Insufficient Balance' : `Buy ${selected.label} — GH₵${selected.price.toFixed(2)}`}
        </button>
      </div>
    </div>
  );
}

function PurchaseSuccessScreen({ bundle, location, onDone, theme }) {
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg = isDark ? '#0a1128' : '#F0F2F8';
  const text = isDark ? '#FFFFFF' : '#0F1729';
  const muted = isDark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const card = isDark ? '#1B2C6B' : '#FFFFFF';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#E8EAF0';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, alignItems: 'center', justifyContent: 'center', padding: '32px 24px', gap: 28 }}>
      {/* Success animation */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: 80, height: 80, borderRadius: 40, background: '#DCFCE7',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 16px', animation: 'successPop 0.5s cubic-bezier(0.34,1.56,0.64,1)',
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 800, fontSize: 24, marginBottom: 6 }}>You're Connected!</div>
        <div style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 14 }}>Your session is now active</div>
      </div>

      {/* Receipt card */}
      <div style={{ background: card, borderRadius: 20, padding: '20px', width: '100%', border: `1px solid ${border}`, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        {[
          { label: 'Location', value: location.name },
          { label: 'Bundle', value: bundle.label },
          { label: 'Speed', value: location.speed },
          { label: 'Amount', value: `GH₵ ${bundle.price.toFixed(2)}` },
        ].map(({ label, value }) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${border}` }}>
            <span style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 13 }}>{label}</span>
            <span style={{ color: text, fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 13 }}>{value}</span>
          </div>
        ))}
      </div>

      <button onClick={onDone} style={{
        background: '#1B2C6B', color: '#fff', border: 'none', borderRadius: 14,
        padding: '16px 0', fontFamily: 'DM Sans, sans-serif', fontWeight: 700,
        fontSize: 16, cursor: 'pointer', width: '100%',
      }}>View Session Timer</button>

      <style>{`
        @keyframes successPop { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  );
}

Object.assign(window, { LocationEntryScreen, BundleScreen, PurchaseSuccessScreen, MOCK_LOCATIONS, BUNDLE_DURATIONS });
