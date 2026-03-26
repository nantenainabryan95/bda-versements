// src/components/versements/VersementTable.jsx
import { deleteVersement } from '../../services/versementService';

function VersementTable({ versements, onEdit, onRefresh }) {

  const handleDelete = async (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce versement ?')) {
      try {
        await deleteVersement(id);
        onRefresh();
      } catch (error) {
        console.error('Erreur suppression versement :', error);
      }
    }
  };

  if (!versements.length) {
    return <p style={{ textAlign: 'center', color: '#888' }}>Aucun versement enregistré.</p>;
  }

  return (
    <table style={tableStyle}>
      <thead style={{ backgroundColor: '#f0f0f0' }}>
        <tr>
          <th style={thStyle}>N° Versement</th>
          <th style={thStyle}>Client</th>
          <th style={thStyle}>N° Chèque</th>
          <th style={thStyle}>N° Compte</th>
          <th style={thStyle}>Montant (DA)</th>
          <th style={thStyle}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {versements.map(v => (
          <tr key={v.id}>
            {/* ✅ Affiche nVersement saisi, sinon l'id en fallback */}
            <td style={tdStyle}>{v.nVersement || `#${v.id}`}</td>

            {/* ✅ Affiche nomClient sauvegardé */}
            <td style={tdStyle}>{v.nomClient || '—'}</td>

            {/* ✅ Affiche nCheque sauvegardé */}
            <td style={tdStyle}>{v.nCheque || '—'}</td>

            {/* ✅ Affiche nCompte sauvegardé automatiquement depuis le client */}
            <td style={tdStyle}>{v.nCompte || '—'}</td>

            <td style={tdStyle}>{Number(v.montant).toLocaleString('fr-FR')} DA</td>
            <td style={tdStyle}>
              <button onClick={() => onEdit(v)} style={btnEditStyle}>✏️ Modifier</button>
              <button onClick={() => handleDelete(v.id)} style={btnDelStyle}>🗑️ Supprimer</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const tableStyle   = { width: '100%', borderCollapse: 'collapse', fontSize: 14 };
const thStyle      = { padding: '10px 14px', textAlign: 'left', borderBottom: '2px solid #ddd' };
const tdStyle      = { padding: '10px 14px', borderBottom: '1px solid #eee' };
const btnEditStyle = { marginRight: 8, padding: '5px 12px', backgroundColor: '#cce5ff', color: '#004085', border: 'none', borderRadius: 6, cursor: 'pointer' };
const btnDelStyle  = { padding: '5px 12px', backgroundColor: '#f8d7da', color: '#721c24', border: 'none', borderRadius: 6, cursor: 'pointer' };

export default VersementTable;