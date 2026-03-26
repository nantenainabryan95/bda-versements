// src/pages/ClientsPage.jsx
import { useState, useEffect } from 'react';
import { getAllClients } from '../services/clientService';
import ClientForm from '../components/clients/ClientForm';
import ClientTable from '../components/clients/ClientTable';

function ClientsPage() {
  const [clients, setClients]           = useState([]);
  const [clientToEdit, setClientToEdit] = useState(null);
  const [view, setView]                 = useState('list');

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await getAllClients();
        setClients(res.data);
      } catch (error) {
        console.error('Erreur chargement clients :', error);
      }
    };
    fetchClients();
  }, []);

  const loadClients = async () => {
    try {
      const res = await getAllClients();
      setClients(res.data);
    } catch (error) {
      console.error('Erreur :', error);
    }
  };

  const handleAdd = () => {
    setClientToEdit(null);
    setView('form');
  };

  const handleEdit = (client) => {
    setClientToEdit(client);
    setView('form');
  };

  const handleBack = () => {
    setClientToEdit(null);
    setView('list');
  };

  // ════════════════════════════════
  // VUE : FORMULAIRE
  // ════════════════════════════════
  if (view === 'form') {
    return (
      <div style={pageStyle}>

        {/* Fil d'Ariane */}
        <div style={breadcrumbStyle}>
          <span onClick={handleBack} style={breadcrumbLinkStyle}>
            👥 Clients
          </span>
          <span style={breadcrumbSepStyle}>›</span>
          <span style={breadcrumbActiveStyle}>
            {clientToEdit ? '✏️ Modifier' : '➕ Nouveau client'}
          </span>
        </div>

        {/* Titre */}
        <div style={formHeaderStyle}>
          <div>
            <h2 style={titleStyle}>
              {clientToEdit ? '✏️ Modifier le client' : '➕ Nouveau client'}
            </h2>
            <p style={subtitleStyle}>
              {clientToEdit
                ? `Modification du client ${clientToEdit.nomClient}`
                : 'Remplissez les informations du nouveau client'}
            </p>
          </div>
        </div>

        {/* Formulaire */}
        <ClientForm
          key={clientToEdit?.id ?? 'new'}
          clientToEdit={clientToEdit}
          onSuccess={() => {
            loadClients();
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
  // VUE : LISTE
  // ════════════════════════════════
  return (
    <div style={pageStyle}>

      <div style={listHeaderStyle}>
        <div>
          <h2 style={titleStyle}>👥 Gestion des Clients</h2>
          <p style={subtitleStyle}>{clients.length} client(s) enregistré(s)</p>
        </div>
        <button onClick={handleAdd} style={btnAddStyle}>
          <span style={btnIconStyle}>＋</span>
          Nouveau client
        </button>
      </div>

      <ClientTable
        clients={clients}
        onEdit={handleEdit}
        onRefresh={loadClients}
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

export default ClientsPage;