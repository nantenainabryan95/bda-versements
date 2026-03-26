// src/pages/AuditPage.jsx
import { useState, useEffect } from 'react';
import { getAllAudit } from '../services/auditService';
import AuditTable from '../components/audit/AuditTable';

function AuditPage() {
  const [audits, setAudits] = useState([]);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const loadAudit = async () => {
    try {
      const res = await getAllAudit();
      setAudits(res.data);
      setLastRefresh(new Date());
    } catch (error) {
      console.error('Erreur chargement audit :', error);
    }
  };

  // ✅ Chargement initial
  useEffect(() => {
    const fetchAudit = async () => {
      await loadAudit();
    };
    fetchAudit();
  }, []);

  // ✅ Rafraîchissement automatique toutes les 3 secondes
  // Simule le comportement d'un trigger : dès qu'une opération est faite
  // sur versement, l'audit se met à jour automatiquement
  useEffect(() => {
    const interval = setInterval(() => {
      loadAudit();
    }, 3000);
    return () => clearInterval(interval); // nettoyage
  }, []);

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <div>
          <h2 style={titleStyle}>🔍 Journal d'Audit — audit_versement</h2>
          <p style={subTextStyle}>
            🔥 Table remplie <strong>automatiquement</strong> par les triggers
            à chaque INSERT / UPDATE / DELETE sur la table versement.
          </p>
        </div>
        <div style={refreshInfoStyle}>
          <span style={dotStyle}></span>
          Mis à jour : {lastRefresh.toLocaleTimeString('fr-FR')}
          <button onClick={loadAudit} style={btnRefreshStyle}>
            🔄 Rafraîchir
          </button>
        </div>
      </div>

      <AuditTable audits={audits} />
    </div>
  );
}

const pageStyle = {
  padding: '28px 32px',
  maxWidth: 1400,
  margin: '0 auto',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: 24,
  flexWrap: 'wrap',
  gap: 12,
};

const titleStyle = {
  fontSize: 22,
  fontWeight: 700,
  color: '#0a1628',
  marginBottom: 6,
};

const subTextStyle = {
  fontSize: 13,
  color: '#666',
};

const refreshInfoStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  fontSize: 12,
  color: '#888',
  backgroundColor: '#f8f9fa',
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid #e0e0e0',
};

const dotStyle = {
  display: 'inline-block',
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: '#2ecc71',
  boxShadow: '0 0 6px #2ecc71',
};

const btnRefreshStyle = {
  padding: '5px 12px',
  backgroundColor: '#0a1628',
  color: '#c9a84c',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: 600,
};

export default AuditPage;