// src/components/clients/ClientForm.jsx
import { useState } from 'react';
import { createClient, updateClient } from '../../services/clientService';

function ClientForm({ clientToEdit, onSuccess }) {
  const [form, setForm] = useState({
    nCompte:   clientToEdit?.nCompte   ?? '',
    nomClient: clientToEdit?.nomClient ?? '',
    solde:     clientToEdit?.solde     ?? ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (clientToEdit?.id) {
        await updateClient(clientToEdit.id, form);
      } else {
        await createClient(form);
      }
      onSuccess();
    } catch (error) {
      console.error('Erreur :', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>

      <div style={groupStyle}>
        <label style={labelStyle}>N° Compte</label>
        <input
          name="nCompte"
          value={form.nCompte}
          onChange={handleChange}
          placeholder="ex: CPT-001"
          required
          style={inputStyle}
        />
      </div>

      <div style={groupStyle}>
        <label style={labelStyle}>Nom du Client</label>
        <input
          name="nomClient"
          value={form.nomClient}
          onChange={handleChange}
          placeholder="ex: Ahmed Benali"
          required
          style={inputStyle}
        />
      </div>

      <div style={groupStyle}>
        <label style={labelStyle}>Solde (AR)</label>
        <input
          name="solde"
          type="number"
          value={form.solde}
          onChange={handleChange}
          placeholder="0"
          required
          style={inputStyle}
        />
      </div>

      <button type="submit" style={btnStyle}>
        {clientToEdit ? '✏️ Modifier' : '➕ Ajouter'}
      </button>

    </form>
  );
}

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',           // ✅ espace entre chaque champ
  maxWidth: 420,
  padding: '24px',
  backgroundColor: '#fff',
  borderRadius: 12,
  border: '1px solid #e0e0e0',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
};

const groupStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',            // ✅ espace entre le label et l'input
};

const labelStyle = {
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: '0.8px',
  textTransform: 'uppercase',
  color: '#555',
  marginBottom: 0,       // ✅ pas de margin supplémentaire, géré par gap
};

const inputStyle = {
  padding: '10px 14px',
  borderRadius: 7,
  border: '1px solid #ccc',
  fontSize: 14,
  color: '#333',
  backgroundColor: '#fafafa',
  outline: 'none',
  transition: 'border-color 0.2s',
  width: '100%',
};

const btnStyle = {
  marginTop: '6px',
  padding: '11px',
  backgroundColor: '#0a1628',
  color: '#c9a84c',
  border: 'none',
  borderRadius: 8,
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: 14,
  letterSpacing: '0.5px',
};

export default ClientForm;