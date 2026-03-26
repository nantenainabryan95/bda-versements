// src/components/clients/ClientTable.jsx
import { deleteClient } from '../../services/clientService';

function ClientTable({ clients, onEdit, onRefresh }) {

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce client ?')) {
      try {
        await deleteClient(id);
        onRefresh();
      } catch (error) {
        console.error('Erreur suppression :', error);
      }
    }
  };

  if (!clients.length) {
    return (
      <div style={emptyStyle}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>🏦</div>
        <p>Aucun client enregistré.</p>
      </div>
    );
  }

  return (
    <div style={wrapperStyle}>
      <table style={tableStyle}>
        <thead>
          <tr style={{ backgroundColor: '#f0f2f5' }}>
            <th style={thStyle}>N° Compte</th>
            <th style={thStyle}>Nom Client</th>
            <th style={thStyle}>Solde</th>       {/* ✅ espace via padding */}
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.id} style={trHoverStyle}>
              <td style={tdStyle}>{c.nCompte}</td>
              <td style={tdStyle}>{c.nomClient}</td>
              <td style={tdStyle}>{Number(c.solde).toLocaleString('fr-FR')} Ar</td>
              <td style={tdStyle}>
                {/* ✅ espace entre les deux boutons via gap */}
                <div style={actionStyle}>
                  <button onClick={() => onEdit(c)} style={btnEditStyle}>✏️ Modifier</button>
                  <button onClick={() => handleDelete(c.id)} style={btnDelStyle}>🗑️ Supprimer</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const wrapperStyle = {
  backgroundColor: '#fff',
  borderRadius: 12,
  border: '1px solid #e0e0e0',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  overflow: 'hidden',
  width: '100%',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: 14,
};

const thStyle = {
  padding: '14px 20px',        // ✅ padding généreux pour espacer les colonnes
  textAlign: 'left',
  fontSize: 11,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.8px',
  color: '#555',
  borderBottom: '2px solid #ddd',
};

const tdStyle = {
  padding: '14px 20px',        // ✅ même padding que th pour aligner
  borderBottom: '1px solid #f0f0f0',
  color: '#333',
  verticalAlign: 'middle',
};

const trHoverStyle = {
  transition: 'background 0.15s',
};

const actionStyle = {
  display: 'flex',
  gap: '10px',                 // ✅ espace entre les boutons Modifier et Supprimer
  alignItems: 'center',
};

const emptyStyle = {
  textAlign: 'center',
  padding: '40px 20px',
  color: '#aaa',
  backgroundColor: '#fff',
  borderRadius: 12,
  border: '1px solid #e0e0e0',
};

const btnEditStyle = {
  padding: '6px 14px',
  backgroundColor: '#cce5ff',
  color: '#004085',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: 12,
  whiteSpace: 'nowrap',
};

const btnDelStyle = {
  padding: '6px 14px',
  backgroundColor: '#f8d7da',
  color: '#721c24',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: 12,
  whiteSpace: 'nowrap',
};

export default ClientTable;