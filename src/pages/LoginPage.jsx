// src/pages/LoginPage.jsx
import { useState } from 'react';
import axios from 'axios';

function LoginPage({ onLogin }) {
  const [form, setForm]       = useState({ username: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(
        `http://localhost:8080/users?username=${form.username}&password=${form.password}`
      );
      if (res.data.length > 0) {
        onLogin(res.data[0]);
      } else {
        setError("Nom d'utilisateur ou mot de passe incorrect.");
      }
    } catch (_err) {
      setError('Erreur de connexion au serveur. Vérifiez que npm run api est lancé.');
    }
    setLoading(false);
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>

        {/* ── PANNEAU GAUCHE — Bienvenue ── */}
        <div style={leftPanelStyle}>
          {/* Cercle décoratif haut */}
          <div style={circleTopStyle}></div>
          {/* Cercle décoratif bas */}
          <div style={circleBottomStyle}></div>

          <div style={leftContentStyle}>
            {/* Logo */}
            <div style={logoStyle}>
              <span style={{ fontSize: 32 }}>🏦</span>
            </div>
            <p style={appNameStyle}>BDA</p>

            <h2 style={welcomeTitleStyle}>Bon retour !</h2>
            <p style={welcomeTextStyle}>
              Pour rester connecté, veuillez vous identifier avec vos informations personnelles.
            </p>

            <div style={dividerLineStyle}></div>

            {/* Comptes de test */}
            <div style={accountsStyle}>
              <p style={accountsTitleStyle}>Comptes disponibles :</p>
              {[
                { u: 'admin',     r: 'Administrateur' },
                { u: 'caisse',    r: 'Caissier'       },
                { u: 'manager',   r: 'Manager'        },
                { u: 'comptable', r: 'Comptable'      },
              ].map(item => (
                <p key={item.u} style={accountItemStyle}>
                  <strong style={{ color: '#c9a84c' }}>{item.u}</strong>
                  <span style={{ color: '#9ca3af' }}> — {item.r}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* ── PANNEAU DROIT — Formulaire ── */}
        <div style={rightPanelStyle}>
          <div style={formContainerStyle}>

            <h2 style={formTitleStyle}>Bienvenue</h2>
            <p style={formSubtitleStyle}>Connectez-vous à votre compte pour continuer</p>

            <form onSubmit={handleSubmit} style={formStyle}>

              {/* Nom d'utilisateur */}
              <div style={groupStyle}>
                <div style={inputWrapStyle}>
                  <span style={inputIconStyle}>👤</span>
                  <input
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Nom d'utilisateur..."
                    required
                    autoComplete="username"
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Mot de passe */}
              <div style={groupStyle}>
                <div style={inputWrapStyle}>
                  <span style={inputIconStyle}>🔒</span>
                  <input
                    name="password"
                    type={showPwd ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Mot de passe..."
                    required
                    autoComplete="current-password"
                    style={inputStyle}
                  />
                  <span
                    onClick={() => setShowPwd(!showPwd)}
                    style={eyeStyle}
                    title={showPwd ? 'Masquer' : 'Afficher'}
                  >
                    {showPwd ? '🙈' : '👁️'}
                  </span>
                </div>
              </div>

              {/* Erreur */}
              {error && (
                <div style={errorStyle}>⚠️ {error}</div>
              )}

              {/* Bouton */}
              <button type="submit" style={btnStyle} disabled={loading}>
                {loading ? '⏳ Vérification...' : 'SE CONNECTER'}
              </button>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}

// ─── STYLES ─────────────────────────────────────────────────────

const pageStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#e8edf5',
  padding: 20,
};

const cardStyle = {
  display: 'flex',
  width: '100%',
  maxWidth: 860,
  minHeight: 520,
  borderRadius: 24,
  overflow: 'hidden',
  boxShadow: '0 30px 80px rgba(0,0,0,0.2)',
};

// ── Panneau gauche ──
const leftPanelStyle = {
  position: 'relative',
  width: '42%',
  backgroundColor: '#0a1628',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  padding: '40px 32px',
};

// Cercles décoratifs (comme dans l'image)
const circleTopStyle = {
  position: 'absolute',
  top: -80,
  right: -80,
  width: 220,
  height: 220,
  borderRadius: '50%',
  backgroundColor: 'rgba(201,168,76,0.15)',
  border: '2px solid rgba(201,168,76,0.2)',
};

const circleBottomStyle = {
  position: 'absolute',
  bottom: -100,
  left: -60,
  width: 260,
  height: 260,
  borderRadius: '50%',
  backgroundColor: 'rgba(29,52,97,0.8)',
  border: '2px solid rgba(201,168,76,0.1)',
};

const leftContentStyle = {
  position: 'relative',
  zIndex: 2,
  textAlign: 'center',
  color: '#fff',
};

const logoStyle = {
  width: 60,
  height: 60,
  borderRadius: '50%',
  backgroundColor: 'rgba(201,168,76,0.2)',
  border: '2px solid #c9a84c',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 8px',
};

const appNameStyle = {
  fontFamily: 'Georgia, serif',
  fontSize: 22,
  fontWeight: 700,
  color: '#c9a84c',
  letterSpacing: 4,
  marginBottom: 24,
};

const welcomeTitleStyle = {
  fontSize: 24,
  fontWeight: 700,
  color: '#ffffff',
  marginBottom: 12,
};

const welcomeTextStyle = {
  fontSize: 12,
  color: '#9ca3af',
  lineHeight: 1.7,
  marginBottom: 20,
};

const dividerLineStyle = {
  height: 1,
  background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.5), transparent)',
  margin: '16px 0',
};

const accountsStyle = {
  textAlign: 'left',
};

const accountsTitleStyle = {
  fontSize: 11,
  color: '#c9a84c',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: 1,
  marginBottom: 8,
};

const accountItemStyle = {
  fontSize: 11,
  color: '#9ca3af',
  marginBottom: 4,
};

// ── Panneau droit ──
const rightPanelStyle = {
  flex: 1,
  backgroundColor: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px 44px',
};

const formContainerStyle = {
  width: '100%',
  maxWidth: 320,
};

const formTitleStyle = {
  fontFamily: 'Georgia, serif',
  fontSize: 28,
  fontWeight: 700,
  color: '#0a1628',
  marginBottom: 6,
  textAlign: 'center',
};

const formSubtitleStyle = {
  fontSize: 12,
  color: '#888',
  textAlign: 'center',
  marginBottom: 28,
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
};

const groupStyle = {
  display: 'flex',
  flexDirection: 'column',
};

const inputWrapStyle = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
};

const inputIconStyle = {
  position: 'absolute',
  left: 12,
  fontSize: 15,
  pointerEvents: 'none',
};

const inputStyle = {
  width: '100%',
  padding: '12px 40px 12px 38px',
  borderRadius: 10,
  border: '1.5px solid #e0e5ee',
  fontSize: 13,
  color: '#333',
  backgroundColor: '#f0f4fb',
  outline: 'none',
  boxSizing: 'border-box',
};

const eyeStyle = {
  position: 'absolute',
  right: 12,
  fontSize: 15,
  cursor: 'pointer',
  userSelect: 'none',
};

const errorStyle = {
  backgroundColor: '#fff3f3',
  border: '1px solid #f5c6cb',
  borderRadius: 8,
  padding: '9px 12px',
  fontSize: 12,
  color: '#c0392b',
  fontWeight: 500,
};

const btnStyle = {
  padding: '13px',
  backgroundColor: '#0a1628',
  color: '#c9a84c',
  border: 'none',
  borderRadius: 10,
  fontSize: 13,
  fontWeight: 700,
  cursor: 'pointer',
  letterSpacing: '1.5px',
  marginTop: 6,
  transition: 'opacity 0.2s',
};

export default LoginPage;