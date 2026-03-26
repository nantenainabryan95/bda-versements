// src/pages/VersementsPage.jsx
import { useState, useEffect } from 'react';
import { getAllVersements } from '../services/versementService';
import VersementForm from '../components/versements/VersementForm';
import VersementTable from '../components/versements/VersementTable';

function VersementsPage() {
  const [versements, setVersements]           = useState([]);
  const [versementToEdit, setVersementToEdit] = useState(null);
  const [view, setView]                       = useState('list');

  useEffect(() => {
    const fetchVersements = async () => {
      try {
        const res = await getAllVersements();
        setVersements(res.data);
      } catch (error) {
        console.error('Erreur chargement versements :', error);
      }
    };
    fetchVersements();
  }, []);

  const loadVersements = async () => {
    try {
      const res = await getAllVersements();
      setVersements(res.data);
    } catch (error) {
      console.error('Erreur :', error);
    }
  };

  const handleAdd = () => {
    setVersementToEdit(null);
    setView('form');
  };

  const handleEdit = (versement) => {
    setVersementToEdit(versement);
    setView('form');
  };

  const handleBack = () => {
    setVersementToEdit(null);
    setView('list');
  };

  // ════════════════════════════════
  // VUE : FORMULAIRE (ajout/modif)
  // ════════════════════════════════
  if (view === 'form') {
    return (
      <div style={pageStyle}>

        {/* Fil d'Ariane */}
        <div style={breadcrumbStyle}>
          <span onClick={handleBack} style={breadcrumbLinkStyle}>
            💰 Versements
          </span>
          <span style={breadcrumbSepStyle}>›</span>
          <span style={breadcrumbActiveStyle}>
            {versementToEdit ? '✏️ Modifier' : '➕ Nouveau versement'}
          </span>
        </div>

        {/* Titre */}
        <div style={formHeaderStyle}>
          <div>
            <h2 style={titleStyle}>
              {versementToEdit ? '✏️ Modifier le versement' : '➕ Nouveau versement'}
            </h2>
            <p style={subtitleStyle}>
              {versementToEdit
                ? `Modification du versement ${versementToEdit.nVersement}`
                : 'Remplissez les informations du nouveau versement'}
            </p>
          </div>
        </div>

        {/* Formulaire */}
        <VersementForm
          key={versementToEdit?.id ?? 'new'}
          versementToEdit={versementToEdit}
          onSuccess={() => {
            loadVersements();
            handleBack();
          }}
        />

        {/* ✅ Bouton Annuler — conservé */}
        <button onClick={handleBack} style={btnCancelStyle}>
          ✖ Annuler
        </button>

      </div>
    );
  }

  // ════════════════════════════════
  // VUE : LISTE des versements
  // ════════════════════════════════
  return (
    <div style={pageStyle}>

      <div style={listHeaderStyle}>
        <div>
          <h2 style={titleStyle}>💰 Gestion des Versements</h2>
          <p style={subtitleStyle}>
            {versements.length} versement(s) enregistré(s)
          </p>
        </div>
        <button onClick={handleAdd} style={btnAddStyle}>
          <span style={btnIconStyle}>＋</span>
          Nouveau versement
        </button>
      </div>

      <VersementTable
        versements={versements}
        onEdit={handleEdit}
        onRefresh={loadVersements}
      />

    </div>
  );
}

// ─── STYLES ────────────────────────────────────────────────────

const pageStyle = {
  padding: '28px 32px',
  maxWidth: 1200,
  margin: '0 auto',
};

const titleStyle = {
  fontSize: 22,
  fontWeight: 700,
  color: '#0a1628',
  marginBottom: 4,
};

const subtitleStyle = {
  fontSize: 13,
  color: '#888',
};

const listHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 24,
};

const btnAddStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '10px 22px',
  backgroundColor: '#0a1628',
  color: '#c9a84c',
  border: 'none',
  borderRadius: 10,
  fontSize: 14,
  fontWeight: 700,
  cursor: 'pointer',
  boxShadow: '0 4px 12px rgba(10,22,40,0.3)',
  transition: 'transform 0.1s',
};

const btnIconStyle = {
  fontSize: 20,
  fontWeight: 700,
  lineHeight: 1,
};

const breadcrumbStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontSize: 13,
  color: '#888',
  marginBottom: 20,
};

const breadcrumbLinkStyle = {
  color: '#0a1628',
  fontWeight: 600,
  cursor: 'pointer',
  textDecoration: 'underline',
};

const breadcrumbSepStyle = {
  color: '#ccc',
  fontSize: 16,
};

const breadcrumbActiveStyle = {
  color: '#c9a84c',
  fontWeight: 600,
};

const formHeaderStyle = {
  marginBottom: 24,
};

const btnCancelStyle = {
  marginTop: 14,
  padding: '8px 18px',
  backgroundColor: '#fff3f3',
  color: '#c0392b',
  border: '1px solid #f5c6cb',
  borderRadius: 8,
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 600,
};

export default VersementsPage;