// src/components/audit/AuditTable.jsx

function AuditTable({ audits }) {

  // ✅ Calcul automatique des compteurs depuis les données reçues
  const nbInsertions    = audits.filter(a => a.typeAction === 'ajout').length;
  const nbModifications = audits.filter(a => a.typeAction === 'modification').length;
  const nbSuppressions  = audits.filter(a => a.typeAction === 'suppression').length;
  const nbTotal         = audits.length;

  const badgeStyle = (type) => {
    const base = { padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600 };
    if (type === 'ajout')        return { ...base, background: '#d4edda', color: '#155724' };
    if (type === 'suppression')  return { ...base, background: '#f8d7da', color: '#721c24' };
    if (type === 'modification') return { ...base, background: '#cce5ff', color: '#004085' };
    return base;
  };

  if (!audits.length) {
    return (
      <div style={emptyStyle}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>📋</div>
        <p>Aucune opération dans l'audit.</p>
        <p style={{ fontSize: 12, color: '#bbb', marginTop: 6 }}>
          Les opérations s'enregistrent automatiquement via les triggers MySQL.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* ─── TABLEAU AUDIT ─── */}
      <div style={wrapperStyle}>
        <table style={tableStyle}>
          <thead>
            <tr style={{ backgroundColor: '#f0f2f5' }}>
              <th style={thStyle}>#</th>
              <th style={thStyle}>Type Action</th>
              <th style={thStyle}>N° Versement</th>
              <th style={thStyle}>N° Compte</th>
              <th style={thStyle}>Nom Client</th>
              <th style={thStyle}>Ancien Montant</th>
              <th style={thStyle}>Nouveau Montant</th>
              <th style={thStyle}>Date Opération</th>
              <th style={thStyle}>Utilisateur</th>
              <th style={thStyle}>Horodatage</th>
            </tr>
          </thead>
          <tbody>
            {audits.map(a => (
              <tr key={a.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={tdStyle}>{a.id}</td>
                <td style={tdStyle}>
                  <span style={badgeStyle(a.typeAction)}>
                    {a.typeAction?.toUpperCase()}
                  </span>
                </td>
                <td style={tdStyle}>{a.nVersement ?? '—'}</td>
                <td style={tdStyle}>{a.nCompte ?? '—'}</td>
                <td style={tdStyle}>{a.nomClient ?? '—'}</td>
                <td style={tdStyle}>
                  {a.montantAncien != null
                    ? Number(a.montantAncien).toLocaleString('fr-FR') + ' Ar'
                    : '—'}
                </td>
                <td style={tdStyle}>
                  {a.montantNouv != null
                    ? Number(a.montantNouv).toLocaleString('fr-FR') + ' Ar'
                    : '—'}
                </td>
                <td style={tdStyle}>
                  {a.dateOperation
                    ? new Date(a.dateOperation).toLocaleDateString('fr-FR')
                    : '—'}
                </td>
                <td style={tdStyle}>{a.utilisateur}</td>
                <td style={{ ...tdStyle, fontSize: 11, color: '#888' }}>
                  {a.horodatage
                    ? new Date(a.horodatage).toLocaleString('fr-FR')
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ─── COMPTEUR EN BAS — requis par le sujet ─── */}
      <div style={counterWrapperStyle}>
        <div style={counterTitleStyle}>
          📊 Résumé des opérations — Total : <strong>{nbTotal}</strong>
        </div>
        <div style={counterRowStyle}>

          {/* INSERTIONS */}
          <div style={counterCardStyle('#d4edda', '#155724')}>
            <div style={counterIconStyle}>➕</div>
            <div style={counterValueStyle}>{nbInsertions}</div>
            <div style={counterLabelStyle}>Insertion(s)</div>
          </div>

          {/* MODIFICATIONS */}
          <div style={counterCardStyle('#cce5ff', '#004085')}>
            <div style={counterIconStyle}>✏️</div>
            <div style={counterValueStyle}>{nbModifications}</div>
            <div style={counterLabelStyle}>Modification(s)</div>
          </div>

          {/* SUPPRESSIONS */}
          <div style={counterCardStyle('#f8d7da', '#721c24')}>
            <div style={counterIconStyle}>🗑️</div>
            <div style={counterValueStyle}>{nbSuppressions}</div>
            <div style={counterLabelStyle}>Suppression(s)</div>
          </div>

        </div>
      </div>
    </div>
  );
}

// ─── STYLES ───

const wrapperStyle = {
  backgroundColor: '#fff',
  borderRadius: 12,
  border: '1px solid #e0e0e0',
  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  overflow: 'auto',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: 13,
};

const thStyle = {
  padding: '12px 16px',
  textAlign: 'left',
  fontSize: 11,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.8px',
  color: '#555',
  borderBottom: '2px solid #ddd',
  whiteSpace: 'nowrap',
};

const tdStyle = {
  padding: '12px 16px',
  color: '#333',
  verticalAlign: 'middle',
  whiteSpace: 'nowrap',
};

const emptyStyle = {
  textAlign: 'center',
  padding: '40px 20px',
  color: '#aaa',
  backgroundColor: '#fff',
  borderRadius: 12,
  border: '1px solid #e0e0e0',
};

// ─── COMPTEUR STYLES ───

const counterWrapperStyle = {
  marginTop: 20,
  padding: '20px 24px',
  backgroundColor: '#fff',
  borderRadius: 12,
  border: '1px solid #e0e0e0',
  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
};

const counterTitleStyle = {
  fontSize: 14,
  color: '#444',
  marginBottom: 16,
  fontWeight: 600,
};

const counterRowStyle = {
  display: 'flex',
  gap: '16px',
};

const counterCardStyle = (bg, color) => ({
  flex: 1,
  backgroundColor: bg,
  borderRadius: 10,
  padding: '16px 20px',
  textAlign: 'center',
  color: color,
});

const counterIconStyle = {
  fontSize: 22,
  marginBottom: 6,
};

const counterValueStyle = {
  fontSize: 32,
  fontWeight: 700,
  lineHeight: 1,
  marginBottom: 4,
};

const counterLabelStyle = {
  fontSize: 12,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.8px',
};

export default AuditTable;