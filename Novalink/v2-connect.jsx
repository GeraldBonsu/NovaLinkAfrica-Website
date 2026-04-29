
// v2-connect.jsx — Location Entry, Bundle Select, Success (V2)

const MOCK_LOCATIONS = {
  'NOVA-UNI-001': { name: 'University of Ghana — Main Library', speed: '50 Mbps', zone: 'Academic Zone', bundles: [
    { id: '1h', label: '1 Hour',  price: 2.00, perHour: 2.00, desc: 'Quick browsing' },
    { id: '1d', label: '1 Day',   price: 8.00, perHour: 0.33, desc: 'Full day access' },
    { id: '1w', label: '1 Week',  price: 25.00,perHour: 0.15, desc: 'Best value' },
  ]},
  'NOVA-UNI-002': { name: 'Legon Student Hub', speed: '30 Mbps', zone: 'Student Zone', bundles: [
    { id: '1h', label: '1 Hour',  price: 1.50, perHour: 1.50, desc: 'Quick browsing' },
    { id: '1d', label: '1 Day',   price: 6.00, perHour: 0.25, desc: 'Full day access' },
    { id: '1w', label: '1 Week',  price: 20.00,perHour: 0.12, desc: 'Best value' },
  ]},
  'NOVA-CAFE-003': { name: 'The Brew Café', speed: '20 Mbps', zone: 'Hospitality', bundles: [
    { id: '1h', label: '1 Hour',  price: 3.00, perHour: 3.00, desc: 'Quick browsing' },
    { id: '1d', label: '1 Day',   price: 10.00,perHour: 0.42, desc: 'Full day access' },
    { id: '1w', label: '1 Week',  price: 30.00,perHour: 0.18, desc: 'Best value' },
  ]},
};

const BUNDLE_DURATIONS = { '1h': 3600000, '1d': 86400000, '1w': 604800000 };

// ── Location Entry Screen ──────────────────────────────────────
function LocationEntryScreen({ onBack, onFound, theme }) {
  const [code, setCode]       = React.useState('');
  const [error, setError]     = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);
  const [hoverGo, setHoverGo] = React.useState(false);
  const [hoveredCode, setHoveredCode] = React.useState(null);

  const isDark   = theme === 'dark' || theme === 'midnight';
  const bg       = isDark ? '#0a1128' : '#F0F2F8';
  const card     = isDark ? '#1B2C6B' : '#FFFFFF';
  const text     = isDark ? '#FFFFFF' : '#0F1729';
  const muted    = isDark ? 'rgba(255,255,255,0.45)' : '#6B7280';
  const border   = isDark ? 'rgba(255,255,255,0.10)' : '#E5E7EB';
  const shadow   = isDark
    ? '0 4px 24px rgba(0,0,0,0.3)'
    : '0 2px 8px rgba(27,44,107,0.06), 0 8px 24px rgba(27,44,107,0.08)';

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
  const zoneColors = {
    'Academic Zone': { bg: '#DBEAFE', text: '#1D4ED8' },
    'Student Zone':  { bg: '#EDE9FE', text: '#6D28D9' },
    'Hospitality':   { bg: '#FEF3C7', text: '#92400E' },
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg }}>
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
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, marginBottom: 20,
            transition: 'background 0.15s',
          }}>← Back</button>
          <div style={{
            color: '#fff', fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', marginBottom: 4,
          }}>Find a Node</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>
            Enter the code displayed at your location
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Code input card */}
        <div style={{ background: card, borderRadius: 22, padding: '20px', boxShadow: shadow, border: `1px solid ${border}` }}>
          <label style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Location Code
          </label>
          <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
            <input
              value={code}
              onChange={e => { setCode(e.target.value.toUpperCase()); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="NOVA-UNI-001"
              style={{
                flex: 1,
                background: isDark ? 'rgba(255,255,255,0.07)' : '#F5F7FF',
                border: `2px solid ${error ? '#EF4444' : (isFocused ? '#C99519' : border)}`,
                borderRadius: 13, padding: '13px 16px',
                fontFamily: "'DM Sans', monospace",
                fontSize: 15, fontWeight: 700, color: text, outline: 'none', letterSpacing: '0.05em',
                boxShadow: isFocused ? '0 0 0 3px rgba(201,149,25,0.12)' : 'none',
                transition: 'border-color 0.15s, box-shadow 0.15s',
              }}
            />
            <button
              onClick={handleSearch} disabled={loading}
              onMouseEnter={() => setHoverGo(true)}
              onMouseLeave={() => setHoverGo(false)}
              style={{
                background: hoverGo ? '#253980' : '#1B2C6B',
                border: 'none', borderRadius: 13, padding: '0 20px',
                cursor: 'pointer', color: '#fff', fontWeight: 700, fontSize: 14,
                fontFamily: "'DM Sans', sans-serif", minWidth: 60,
                boxShadow: '0 4px 12px rgba(27,44,107,0.3)',
                transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
                transform: hoverGo ? 'translateY(-1px)' : 'none',
              }}>
              {loading ? '…' : 'Go'}
            </button>
          </div>
          {error && (
            <div style={{
              color: '#EF4444', fontFamily: "'DM Sans', sans-serif", fontSize: 12,
              marginTop: 8, display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <span>⚠</span> {error}
            </div>
          )}
        </div>

        {/* Quick codes */}
        <div>
          <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>
            Nearby Nodes
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {quickCodes.map(c => {
              const loc = MOCK_LOCATIONS[c];
              const zc  = zoneColors[loc.zone] || { bg: '#F3F4F6', text: '#6B7280' };
              return (
                <button
                  key={c}
                  onClick={() => { setCode(c); setTimeout(() => onFound(c, loc), 300); }}
                  onMouseEnter={() => setHoveredCode(c)}
                  onMouseLeave={() => setHoveredCode(null)}
                  style={{
                    background: hoveredCode === c ? (isDark ? '#253980' : '#F5F7FF') : card,
                    border: `1px solid ${hoveredCode === c ? 'rgba(27,44,107,0.15)' : border}`,
                    borderRadius: 16, padding: '14px 16px',
                    display: 'flex', alignItems: 'center', gap: 12,
                    cursor: 'pointer', textAlign: 'left',
                    transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
                    transform: hoveredCode === c ? 'translateY(-1px)' : 'none',
                    boxShadow: hoveredCode === c ? '0 4px 16px rgba(27,44,107,0.1)' : 'none',
                  }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 11, background: '#FEF3C7',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C99519" strokeWidth="2.5">
                      <path d="M1.42 9a16 16 0 0 1 21.16 0M5 12.55a11 11 0 0 1 14.08 0M10.54 16l1.46 2 1.46-2a4 4 0 0 0-2.92 0z"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      color: text, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13,
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    }}>{loc.name}</div>
                    <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, marginTop: 2 }}>{c} · {loc.speed}</div>
                  </div>
                  <span style={{
                    background: zc.bg, color: zc.text, borderRadius: 99,
                    fontFamily: "'DM Sans', sans-serif", fontSize: 9, fontWeight: 700,
                    padding: '3px 8px', flexShrink: 0, letterSpacing: '0.03em',
                  }}>{loc.zone}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Bundle Select Screen ───────────────────────────────────────
function BundleScreen({ locationCode, location, walletBalance, onBack, onPurchase, theme }) {
  const [selected, setSelected] = React.useState(null);
  const [hoverBuy, setHoverBuy] = React.useState(false);
  const isDark   = theme === 'dark' || theme === 'midnight';
  const bg       = isDark ? '#0a1128' : '#F0F2F8';
  const card     = isDark ? '#1B2C6B' : '#FFFFFF';
  const text     = isDark ? '#FFFFFF' : '#0F1729';
  const muted    = isDark ? 'rgba(255,255,255,0.45)' : '#6B7280';
  const border   = isDark ? 'rgba(255,255,255,0.08)' : '#EAECf4';
  const shadow   = isDark
    ? '0 4px 20px rgba(0,0,0,0.3)'
    : '0 2px 8px rgba(27,44,107,0.06), 0 8px 24px rgba(27,44,107,0.08)';

  const canAfford = selected ? walletBalance >= selected.price : false;
  const bundleIcons = ['⏱', '📅', '📆'];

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
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 13,
              background: 'rgba(201,149,25,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C99519" strokeWidth="2.5">
                <path d="M1.42 9a16 16 0 0 1 21.16 0M5 12.55a11 11 0 0 1 14.08 0M10.54 16l1.46 2 1.46-2a4 4 0 0 0-2.92 0z"/>
              </svg>
            </div>
            <div>
              <div style={{ color: '#fff', fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: '-0.01em' }}>{location.name}</div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif", fontSize: 11, marginTop: 2 }}>
                {locationCode} · {location.speed} · {location.zone}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
          Select a Bundle
        </div>

        {location.bundles.map((b, i) => {
          const isSelected = selected?.id === b.id;
          const affordable = walletBalance >= b.price;
          const isBest = b.id === '1w';
          return (
            <button
              key={b.id}
              onClick={() => affordable && setSelected(b)}
              style={{
                background: isSelected
                  ? (isDark ? '#253980' : '#EEF1FF')
                  : card,
                border: `2px solid ${isSelected ? '#C99519' : border}`,
                borderRadius: 20, padding: '16px 18px', cursor: affordable ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', gap: 14, opacity: affordable ? 1 : 0.45,
                position: 'relative', overflow: 'hidden', textAlign: 'left',
                boxShadow: isSelected
                  ? '0 0 0 3px rgba(201,149,25,0.18), 0 4px 20px rgba(27,44,107,0.15)'
                  : shadow,
                transition: 'border-color 0.15s, background 0.15s, box-shadow 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
                transform: isSelected ? 'translateY(-1px)' : 'none',
              }}>
              {isBest && (
                <div style={{
                  position: 'absolute', top: 0, right: 0,
                  background: '#C99519', color: '#fff',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 9, fontWeight: 700,
                  padding: '4px 12px', borderBottomLeftRadius: 12,
                  letterSpacing: '0.05em',
                }}>BEST VALUE</div>
              )}
              <div style={{
                width: 50, height: 50, borderRadius: 15,
                background: isSelected ? 'rgba(201,149,25,0.2)' : (isDark ? 'rgba(255,255,255,0.07)' : '#F0F2F8'),
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 22,
              }}>
                {bundleIcons[i]}
              </div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{
                  color: isSelected ? (isDark ? '#fff' : '#1B2C6B') : text,
                  fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: 16, letterSpacing: '-0.01em',
                }}>{b.label}</div>
                <div style={{ color: isSelected ? (isDark ? 'rgba(255,255,255,0.55)' : '#6B7280') : muted, fontFamily: "'DM Sans', sans-serif", fontSize: 12, marginTop: 2 }}>{b.desc}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{
                  color: isSelected ? '#C99519' : text,
                  fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em',
                }}>GH₵{b.price.toFixed(2)}</div>
                <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 10, marginTop: 1 }}>
                  {!affordable ? <span style={{ color: '#EF4444' }}>Insufficient</span> : `GH₵${b.perHour.toFixed(2)}/hr`}
                </div>
              </div>
            </button>
          );
        })}

        {/* Wallet row */}
        <div style={{
          background: isDark ? 'rgba(255,255,255,0.05)' : '#F5F7FF',
          borderRadius: 14, padding: '13px 16px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          border: `1px solid ${border}`,
        }}>
          <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>Wallet balance</div>
          <div style={{ color: text, fontFamily: "'Space Grotesk', 'DM Sans', sans-serif", fontWeight: 700, fontSize: 15 }}>
            GH₵ {walletBalance.toFixed(2)}
          </div>
        </div>

        <button
          onClick={() => selected && canAfford && onPurchase(selected)}
          disabled={!selected || !canAfford}
          onMouseEnter={() => setHoverBuy(true)}
          onMouseLeave={() => setHoverBuy(false)}
          style={{
            background: !selected || !canAfford ? '#9CA3AF' : (hoverBuy ? '#E8A820' : '#C99519'),
            color: '#fff', border: 'none', borderRadius: 16,
            padding: '15px 0', fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
            fontSize: 16, cursor: !selected || !canAfford ? 'not-allowed' : 'pointer',
            boxShadow: selected && canAfford ? '0 4px 16px rgba(201,149,25,0.35)' : 'none',
            transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
            transform: hoverBuy && selected && canAfford ? 'translateY(-1px)' : 'none',
            marginTop: 4,
          }}>
          {!selected ? 'Select a Bundle' : !canAfford ? 'Insufficient Balance' : `Buy ${selected.label} — GH₵${selected.price.toFixed(2)}`}
        </button>
      </div>
    </div>
  );
}

// ── Purchase Success Screen ────────────────────────────────────
function PurchaseSuccessScreen({ bundle, location, onDone, theme }) {
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg     = isDark ? '#0a1128' : '#F0F2F8';
  const card   = isDark ? '#1B2C6B' : '#FFFFFF';
  const text   = isDark ? '#FFFFFF' : '#0F1729';
  const muted  = isDark ? 'rgba(255,255,255,0.45)' : '#6B7280';
  const border = isDark ? 'rgba(255,255,255,0.08)' : '#EAECf4';
  const [hoverDone, setHoverDone] = React.useState(false);

  return (
    <div className="screen-enter" style={{
      flex: 1, display: 'flex', flexDirection: 'column', background: bg,
      alignItems: 'center', justifyContent: 'center', padding: '32px 20px', gap: 26,
    }}>
      {/* Success badge */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: 88, height: 88, borderRadius: 44,
          background: isDark ? 'rgba(34,197,94,0.15)' : '#DCFCE7',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 18px',
          animation: 'success-pop 0.6s cubic-bezier(0.34,1.56,0.64,1)',
          boxShadow: '0 0 0 8px rgba(34,197,94,0.08)',
        }}>
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <div style={{
          color: text, fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
          fontWeight: 700, fontSize: 24, letterSpacing: '-0.03em', marginBottom: 6,
        }}>You're Connected!</div>
        <div style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>Your session is now active</div>
      </div>

      {/* Receipt */}
      <div style={{
        background: card, borderRadius: 22, padding: '20px', width: '100%',
        border: `1px solid ${border}`,
        boxShadow: isDark
          ? '0 4px 24px rgba(0,0,0,0.3)'
          : '0 2px 8px rgba(27,44,107,0.06), 0 8px 24px rgba(27,44,107,0.08)',
      }}>
        {[
          { label: 'Location', value: location.name },
          { label: 'Bundle',   value: bundle.label },
          { label: 'Speed',    value: location.speed },
          { label: 'Amount',   value: `GH₵ ${bundle.price.toFixed(2)}` },
        ].map(({ label, value }, i, arr) => (
          <div key={label} style={{
            display: 'flex', justifyContent: 'space-between',
            padding: '11px 0',
            borderBottom: i < arr.length - 1 ? `1px solid ${border}` : 'none',
          }}>
            <span style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>{label}</span>
            <span style={{ color: text, fontFamily: label === 'Amount' ? "'Space Grotesk', 'DM Sans', sans-serif" : "'DM Sans', sans-serif", fontWeight: label === 'Amount' ? 700 : 600, fontSize: 13 }}>{value}</span>
          </div>
        ))}
      </div>

      <button
        onClick={onDone}
        onMouseEnter={() => setHoverDone(true)}
        onMouseLeave={() => setHoverDone(false)}
        style={{
          background: hoverDone ? '#253980' : '#1B2C6B',
          color: '#fff', border: 'none', borderRadius: 16,
          padding: '15px 0', fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700, fontSize: 16, cursor: 'pointer', width: '100%',
          boxShadow: '0 4px 16px rgba(27,44,107,0.3)',
          transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
          transform: hoverDone ? 'translateY(-1px)' : 'none',
        }}>View Session Timer</button>

      <style>{`
        @keyframes success-pop {
          from { transform: scale(0); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { LocationEntryScreen, BundleScreen, PurchaseSuccessScreen, MOCK_LOCATIONS, BUNDLE_DURATIONS });
