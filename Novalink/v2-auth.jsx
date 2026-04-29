
// v2-auth.jsx — Splash, Login, Signup (V2)
// Defines GrainOverlay (shared by all V2 screens — loaded first)

const GRAIN_URL = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")";

function GrainOverlay({ opacity = 0.035 }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
      backgroundImage: GRAIN_URL,
      opacity,
    }} />
  );
}

// ── Shared input style helper ──────────────────────────────────
function useInputFocus() {
  const [focused, setFocused] = React.useState(false);
  return { focused, handlers: { onFocus: () => setFocused(true), onBlur: () => setFocused(false) } };
}

// ── Splash Screen ──────────────────────────────────────────────
function SplashScreen({ onDone }) {
  React.useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(160deg, #0E1A3E 0%, #1B2C6B 55%, #0E1A3E 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      <GrainOverlay opacity={0.04} />

      {/* Radial pulse rings */}
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          position: 'absolute',
          width: 180 + i * 100, height: 180 + i * 100,
          borderRadius: '50%',
          border: `1px solid rgba(201,149,25,${0.18 - i * 0.04})`,
          animation: `splash-ring 3s ${i * 0.65}s infinite ease-out`,
          pointerEvents: 'none',
        }} />
      ))}

      {/* Logo */}
      <div style={{
        position: 'relative', zIndex: 2,
        animation: 'splash-pop 0.8s 0.15s cubic-bezier(0.34,1.56,0.64,1) both',
      }}>
        <img
          src="uploads/logo-1777416584005.png"
          style={{ width: 96, height: 96, objectFit: 'contain' }}
          alt="Novalink"
        />
      </div>

      {/* Wordmark */}
      <div style={{
        position: 'relative', zIndex: 2, marginTop: 18,
        color: '#fff',
        fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
        fontWeight: 700, fontSize: 26, letterSpacing: '-0.03em',
        animation: 'splash-up 0.6s 0.55s cubic-bezier(0.22,1,0.36,1) both',
      }}>
        NOVA<span style={{ color: '#C99519' }}>LINK</span>
      </div>
      <div style={{
        position: 'relative', zIndex: 2, marginTop: 5,
        color: 'rgba(255,255,255,0.38)',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 10, letterSpacing: '0.32em', textTransform: 'uppercase',
        animation: 'splash-up 0.6s 0.72s cubic-bezier(0.22,1,0.36,1) both',
      }}>Africa</div>

      {/* Loading bar */}
      <div style={{
        position: 'relative', zIndex: 2, marginTop: 52,
        width: 48, height: 3, borderRadius: 2,
        background: 'rgba(255,255,255,0.1)', overflow: 'hidden',
        animation: 'splash-up 0.5s 0.85s ease both',
      }}>
        <div style={{
          height: '100%', background: '#C99519', borderRadius: 2,
          boxShadow: '0 0 10px rgba(201,149,25,0.7)',
          animation: 'splash-bar 2.1s 0.5s linear both',
        }} />
      </div>

      <style>{`
        @keyframes splash-ring {
          0%   { transform: scale(0.85); opacity: 0.7; }
          100% { transform: scale(1.6);  opacity: 0;   }
        }
        @keyframes splash-pop {
          from { opacity: 0; transform: scale(0.6);  }
          to   { opacity: 1; transform: scale(1);    }
        }
        @keyframes splash-up {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes splash-bar {
          from { width: 0%;   }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}

// ── Login Screen ───────────────────────────────────────────────
function LoginScreen({ onLogin, onSignup, theme }) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [hoverGoogle, setHoverGoogle] = React.useState(false);
  const [hoverSignIn, setHoverSignIn] = React.useState(false);
  const emailFocus = useInputFocus();
  const passFocus  = useInputFocus();

  const isDark   = theme === 'dark' || theme === 'midnight';
  const bg       = isDark ? '#0a1128' : '#F5F6FA';
  const card     = isDark ? 'rgba(255,255,255,0.06)' : '#FFFFFF';
  const text     = isDark ? '#FFFFFF' : '#0F1729';
  const muted    = isDark ? 'rgba(255,255,255,0.45)' : '#6B7280';
  const inputBg  = isDark ? 'rgba(255,255,255,0.07)' : '#F3F4F6';
  const border   = isDark ? 'rgba(255,255,255,0.10)' : '#E5E7EB';

  function handleLogin() {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  }

  const inputStyle = (focus) => ({
    background: inputBg,
    border: `1.5px solid ${focus ? '#C99519' : border}`,
    borderRadius: 14, padding: '14px 16px',
    fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: text,
    outline: 'none', width: '100%',
    boxShadow: focus ? '0 0 0 3px rgba(201,149,25,0.12)' : 'none',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
  });

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(160deg, #253980 0%, #1B2C6B 60%, #0E1A3E 100%)',
        padding: '36px 24px 52px',
        borderBottomLeftRadius: 36, borderBottomRightRadius: 36,
        position: 'relative', overflow: 'hidden',
      }}>
        <GrainOverlay />
        {/* Subtle radial highlight */}
        <div style={{
          position: 'absolute', top: -40, right: -40, width: 200, height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,149,25,0.12) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 1,
        }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <img src="uploads/logo-1777416584005.png" style={{ width: 48, height: 48, objectFit: 'contain', marginBottom: 18 }} alt="Novalink" />
          <div style={{
            color: '#fff', fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            fontWeight: 700, fontSize: 26, letterSpacing: '-0.03em', marginBottom: 6, lineHeight: 1.15,
          }}>Welcome back</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", fontSize: 14, lineHeight: 1.5 }}>
            Sign in to your Novalink account
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Google */}
        <button
          onClick={handleLogin}
          onMouseEnter={() => setHoverGoogle(true)}
          onMouseLeave={() => setHoverGoogle(false)}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            background: hoverGoogle ? (isDark ? 'rgba(255,255,255,0.1)' : '#F5F6FF') : card,
            border: `1.5px solid ${border}`,
            borderRadius: 16, padding: '14px 0', cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 15, color: text,
            boxShadow: hoverGoogle ? '0 4px 16px rgba(27,44,107,0.12)' : '0 1px 4px rgba(0,0,0,0.04)',
            transition: 'background 0.15s ease, box-shadow 0.2s ease, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
            transform: hoverGoogle ? 'translateY(-1px)' : 'none',
          }}>
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1, height: 1, background: border }} />
          <span style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 12, padding: '0 4px' }}>or</span>
          <div style={{ flex: 1, height: 1, background: border }} />
        </div>

        {/* Email */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Email</label>
          <input
            value={email} onChange={e => setEmail(e.target.value)}
            placeholder="you@email.com"
            {...emailFocus.handlers}
            style={inputStyle(emailFocus.focused)}
          />
        </div>

        {/* Password */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Password</label>
          <input
            type="password" value={password} onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            {...passFocus.handlers}
            style={inputStyle(passFocus.focused)}
          />
        </div>

        <div style={{ textAlign: 'right', marginTop: -4 }}>
          <span style={{ color: '#C99519', fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            Forgot password?
          </span>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          onMouseEnter={() => setHoverSignIn(true)}
          onMouseLeave={() => setHoverSignIn(false)}
          style={{
            background: loading ? '#8B9DC8' : (hoverSignIn ? '#253980' : '#1B2C6B'),
            color: '#fff', border: 'none', borderRadius: 16,
            padding: '15px 0', fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
            fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: loading ? 'none' : '0 4px 16px rgba(27,44,107,0.3), 0 1px 4px rgba(27,44,107,0.2)',
            transition: 'background 0.15s ease, box-shadow 0.2s ease, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
            transform: hoverSignIn && !loading ? 'translateY(-1px)' : 'none',
          }}>
          {loading ? 'Signing in…' : 'Sign In'}
        </button>

        <div style={{ textAlign: 'center', fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: muted, lineHeight: 1.6 }}>
          Don't have an account?{' '}
          <span onClick={onSignup} style={{ color: '#C99519', fontWeight: 700, cursor: 'pointer' }}>Sign up</span>
        </div>
      </div>
    </div>
  );
}

// ── Sign-up Screen ─────────────────────────────────────────────
function SignupScreen({ onBack, onDone, theme }) {
  const [step, setStep]       = React.useState(1);
  const [name, setName]       = React.useState('');
  const [email, setEmail]     = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [hoverCta, setHoverCta] = React.useState(false);
  const nameFocus  = useInputFocus();
  const emailFocus = useInputFocus();
  const passFocus  = useInputFocus();

  const isDark   = theme === 'dark' || theme === 'midnight';
  const bg       = isDark ? '#0a1128' : '#F5F6FA';
  const text     = isDark ? '#FFFFFF' : '#0F1729';
  const muted    = isDark ? 'rgba(255,255,255,0.45)' : '#6B7280';
  const inputBg  = isDark ? 'rgba(255,255,255,0.07)' : '#F3F4F6';
  const border   = isDark ? 'rgba(255,255,255,0.10)' : '#E5E7EB';

  function handleCreate() {
    setLoading(true);
    setTimeout(() => { setLoading(false); onDone(); }, 1200);
  }

  const inputStyle = (focus) => ({
    background: inputBg,
    border: `1.5px solid ${focus ? '#C99519' : border}`,
    borderRadius: 14, padding: '14px 16px',
    fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: text,
    outline: 'none', width: '100%',
    boxShadow: focus ? '0 0 0 3px rgba(201,149,25,0.12)' : 'none',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
  });

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      <div style={{
        background: 'linear-gradient(160deg, #253980 0%, #1B2C6B 60%, #0E1A3E 100%)',
        padding: '36px 24px 52px',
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
            fontWeight: 700, fontSize: 26, letterSpacing: '-0.03em', marginBottom: 6,
          }}>Create account</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>
            Join the Novalink network
          </div>
          {/* Step indicator */}
          <div style={{ display: 'flex', gap: 6, marginTop: 18 }}>
            {[1, 2].map(s => (
              <div key={s} style={{
                flex: 1, height: 4, borderRadius: 3,
                background: s <= step ? '#C99519' : 'rgba(255,255,255,0.15)',
                boxShadow: s <= step ? '0 0 8px rgba(201,149,25,0.5)' : 'none',
                transition: 'background 0.3s ease, box-shadow 0.3s ease',
              }} />
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {step === 1 ? (<>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Kwame Mensah"
              {...nameFocus.handlers} style={inputStyle(nameFocus.focused)} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com"
              {...emailFocus.handlers} style={inputStyle(emailFocus.focused)} />
          </div>
          <button
            onClick={() => setStep(2)}
            onMouseEnter={() => setHoverCta(true)}
            onMouseLeave={() => setHoverCta(false)}
            style={{
              background: hoverCta ? '#253980' : '#1B2C6B', color: '#fff', border: 'none',
              borderRadius: 16, padding: '15px 0', fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700, fontSize: 16, cursor: 'pointer', marginTop: 4,
              boxShadow: '0 4px 16px rgba(27,44,107,0.3)',
              transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
              transform: hoverCta ? 'translateY(-1px)' : 'none',
            }}>Continue</button>
        </>) : (<>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ color: muted, fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
              {...passFocus.handlers} style={inputStyle(passFocus.focused)} />
          </div>
          <div style={{
            background: isDark ? 'rgba(255,255,255,0.05)' : '#F5F7FF',
            borderRadius: 12, padding: '12px 14px',
            fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: muted, lineHeight: 1.7,
            border: `1px solid ${border}`,
          }}>
            By creating an account you agree to our{' '}
            <span style={{ color: '#C99519' }}>Terms of Service</span> and{' '}
            <span style={{ color: '#C99519' }}>Privacy Policy</span>.
          </div>
          <button
            onClick={handleCreate} disabled={loading}
            onMouseEnter={() => setHoverCta(true)}
            onMouseLeave={() => setHoverCta(false)}
            style={{
              background: loading ? '#E8A820' : (hoverCta ? '#E8A820' : '#C99519'),
              color: '#fff', border: 'none', borderRadius: 16, padding: '15px 0',
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 16, cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(201,149,25,0.35)',
              transition: 'background 0.15s, transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
              transform: hoverCta && !loading ? 'translateY(-1px)' : 'none',
            }}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </>)}
      </div>
    </div>
  );
}

Object.assign(window, { GrainOverlay, SplashScreen, LoginScreen, SignupScreen });
