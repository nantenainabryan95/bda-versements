// src/components/layout/Header.jsx
import { Link, useLocation } from 'react-router-dom';

function Header({ user, onLogout }) {
  const location = useLocation();

  const navLinks = [
    { to: '/',           label: '👥 Clients'    },
    { to: '/versements', label: '💰 Versements' },
    { to: '/audit',      label: '🔍 Audit'      },
  ];

  return (
    <header style={headerStyle}>

      {/* Logo */}
      <div style={logoStyle}>
        <div style={{ fontSize: 28 }}>🏦</div>
        <div>
          <div style={logoTitleStyle}>BDA — Versements</div>
          <div style={logoSubStyle}>Gestion Bancaire</div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={navStyle}>
        {navLinks.map(link => (
          <Link
            key={link.to}
            to={link.to}
            style={{
              ...linkStyle,
              ...(location.pathname === link.to ? activeLinkStyle : {}),
            }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Utilisateur + Déconnexion */}
      <div style={userAreaStyle}>
        <div style={userInfoStyle}>
          <div style={userAvatarStyle}>
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={userNameStyle}>{user?.username}</div>
            <div style={userRoleStyle}>{user?.role}</div>
          </div>
        </div>
        <button onClick={onLogout} style={logoutBtnStyle}>
          🚪 Déconnexion
        </button>
      </div>

    </header>
  );
}

const headerStyle     = { backgroundColor: '#0a1628', borderBottom: '2px solid #c9a84c', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,0.3)' };
const logoStyle       = { display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 };
const logoTitleStyle  = { color: '#c9a84c', fontFamily: 'Georgia, serif', fontSize: 16, fontWeight: 700, letterSpacing: 1 };
const logoSubStyle    = { color: '#6b7280', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase' };
const navStyle        = { display: 'flex', gap: 6 };
const linkStyle       = { color: '#9ca3af', textDecoration: 'none', padding: '6px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500 };
const activeLinkStyle = { color: '#c9a84c', backgroundColor: 'rgba(201,168,76,0.12)' };
const userAreaStyle   = { display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 };
const userInfoStyle   = { display: 'flex', alignItems: 'center', gap: 10 };
const userAvatarStyle = { width: 34, height: 34, borderRadius: '50%', backgroundColor: '#c9a84c', color: '#0a1628', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 15 };
const userNameStyle   = { color: '#f5f0e8', fontSize: 13, fontWeight: 600 };
const userRoleStyle   = { color: '#6b7280', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.8 };
const logoutBtnStyle  = { padding: '6px 14px', backgroundColor: 'rgba(231,76,60,0.15)', color: '#e74c3c', border: '1px solid rgba(231,76,60,0.3)', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 600 };

export default Header;