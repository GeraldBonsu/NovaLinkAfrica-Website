
// nova-auth.jsx — Splash, Login, Signup screens

function SplashScreen({ onDone }) {
  React.useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(160deg, #1B2C6B 0%, #0f1a40 100%)',
      gap: 16,
    }}>
      <div style={{ animation: 'splashPop 0.6s cubic-bezier(0.34,1.56,0.64,1) both' }}>
        <img src="uploads/logo-1777416584005.png" style={{ width: 120, height: 120, objectFit: 'contain' }} alt="Novalink" />
      </div>
      <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 26, letterSpacing: -0.5 }}>
        NOVA<span style={{ color: '#C99519' }}>LINK</span>
      </div>
      <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase' }}>
        Africa
      </div>
      <div style={{ marginTop: 40 }}>
        <div style={{
          width: 32, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.15)',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', background: '#C99519', borderRadius: 2,
            animation: 'loadBar 2s linear both',
          }} />
        </div>
      </div>
      <style>{`
        @keyframes splashPop { from { opacity:0; transform:scale(0.7); } to { opacity:1; transform:scale(1); } }
        @keyframes loadBar { from { width:0%; } to { width:100%; } }
      `}</style>
    </div>
  );
}

function LoginScreen({ onLogin, onSignup, theme }) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg = isDark ? '#0f1a40' : '#F7F8FC';
  const card = isDark ? '#1B2C6B' : '#FFFFFF';
  const text = isDark ? '#FFFFFF' : '#0F1729';
  const muted = isDark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const inputBg = isDark ? 'rgba(255,255,255,0.08)' : '#F3F4F6';
  const inputBorder = isDark ? 'rgba(255,255,255,0.12)' : '#E5E7EB';

  function handleLogin() {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: isDark ? '#1B2C6B' : '#1B2C6B',
        padding: '40px 24px 48px',
        borderBottomLeftRadius: 32, borderBottomRightRadius: 32,
      }}>
        <img src="uploads/logo-1777416584005.png" style={{ width: 52, height: 52, objectFit: 'contain', marginBottom: 16 }} alt="Novalink" />
        <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 24, marginBottom: 6 }}>
          Welcome back 👋
        </div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'DM Sans, sans-serif', fontSize: 14 }}>
          Sign in to your Novalink account
        </div>
      </div>

      <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Google */}
        <button onClick={handleLogin} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          background: card, border: `1px solid ${inputBorder}`,
          borderRadius: 14, padding: '14px 0', cursor: 'pointer',
          fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 15, color: text,
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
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
          <div style={{ flex: 1, height: 1, background: inputBorder }} />
          <span style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12 }}>or</span>
          <div style={{ flex: 1, height: 1, background: inputBorder }} />
        </div>

        {/* Email */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.4 }}>EMAIL</label>
          <input
            value={email} onChange={e => setEmail(e.target.value)}
            placeholder="you@email.com"
            style={{
              background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 12,
              padding: '14px 16px', fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: text,
              outline: 'none',
            }}
          />
        </div>

        {/* Password */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.4 }}>PASSWORD</label>
          <input
            type="password" value={password} onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{
              background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 12,
              padding: '14px 16px', fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: text,
              outline: 'none',
            }}
          />
        </div>

        <div style={{ textAlign: 'right' }}>
          <span style={{ color: '#C99519', fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            Forgot password?
          </span>
        </div>

        <button onClick={handleLogin} disabled={loading} style={{
          background: loading ? '#8B9DC8' : '#1B2C6B',
          color: '#fff', border: 'none', borderRadius: 14,
          padding: '16px 0', fontFamily: 'DM Sans, sans-serif', fontWeight: 700,
          fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s',
        }}>
          {loading ? 'Signing in…' : 'Sign In'}
        </button>

        <div style={{ textAlign: 'center', fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: muted }}>
          Don't have an account?{' '}
          <span onClick={onSignup} style={{ color: '#C99519', fontWeight: 700, cursor: 'pointer' }}>Sign up</span>
        </div>
      </div>
    </div>
  );
}

function SignupScreen({ onBack, onDone, theme }) {
  const [step, setStep] = React.useState(1);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const isDark = theme === 'dark' || theme === 'midnight';
  const bg = isDark ? '#0f1a40' : '#F7F8FC';
  const text = isDark ? '#FFFFFF' : '#0F1729';
  const muted = isDark ? 'rgba(255,255,255,0.5)' : '#6B7280';
  const inputBg = isDark ? 'rgba(255,255,255,0.08)' : '#F3F4F6';
  const inputBorder = isDark ? 'rgba(255,255,255,0.12)' : '#E5E7EB';

  function handleCreate() {
    setLoading(true);
    setTimeout(() => { setLoading(false); onDone(); }, 1200);
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: bg, overflowY: 'auto' }}>
      <div style={{
        background: '#1B2C6B', padding: '40px 24px 48px',
        borderBottomLeftRadius: 32, borderBottomRightRadius: 32,
      }}>
        <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 10, padding: '8px 12px', cursor: 'pointer', color: '#fff', fontFamily: 'DM Sans, sans-serif', fontSize: 13, marginBottom: 20 }}>
          ← Back
        </button>
        <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 24, marginBottom: 6 }}>
          Create account
        </div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'DM Sans, sans-serif', fontSize: 14 }}>
          Join the Novalink network
        </div>
        {/* Step indicator */}
        <div style={{ display: 'flex', gap: 6, marginTop: 16 }}>
          {[1,2].map(s => (
            <div key={s} style={{ flex: 1, height: 3, borderRadius: 2, background: s <= step ? '#C99519' : 'rgba(255,255,255,0.2)', transition: 'background 0.3s' }} />
          ))}
        </div>
      </div>

      <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {step === 1 ? (<>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.4 }}>FULL NAME</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Kwame Mensah"
              style={{ background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 12, padding: '14px 16px', fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: text, outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.4 }}>EMAIL</label>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com"
              style={{ background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 12, padding: '14px 16px', fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: text, outline: 'none' }} />
          </div>
          <button onClick={() => setStep(2)} style={{ background: '#1B2C6B', color: '#fff', border: 'none', borderRadius: 14, padding: '16px 0', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 16, cursor: 'pointer', marginTop: 8 }}>
            Continue
          </button>
        </>) : (<>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ color: muted, fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: 0.4 }}>PASSWORD</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
              style={{ background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 12, padding: '14px 16px', fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: text, outline: 'none' }} />
          </div>
          <div style={{ background: inputBg, borderRadius: 12, padding: '12px 14px', fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: muted, lineHeight: 1.6 }}>
            By creating an account you agree to our <span style={{ color: '#C99519' }}>Terms of Service</span> and <span style={{ color: '#C99519' }}>Privacy Policy</span>.
          </div>
          <button onClick={handleCreate} disabled={loading} style={{ background: loading ? '#8B9DC8' : '#C99519', color: '#fff', border: 'none', borderRadius: 14, padding: '16px 0', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </>)}
      </div>
    </div>
  );
}

Object.assign(window, { SplashScreen, LoginScreen, SignupScreen });
