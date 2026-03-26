// src/components/versements/VersementForm.jsx
import { useState, useEffect } from 'react';
import { createVersement, updateVersement } from '../../services/versementService';
import { getAllClients } from '../../services/clientService';

function VersementForm({ versementToEdit, onSuccess }) {
  const [form, setForm] = useState({
    nVersement:  versementToEdit?.nVersement  ?? '',
    nCheque:     versementToEdit?.nCheque     ?? '',
    clientId:    versementToEdit?.clientId    ?? '',
    nomClient:   versementToEdit?.nomClient   ?? '',
    nCompte:     versementToEdit?.nCompte     ?? '',
    montant:     versementToEdit?.montant     ?? '',
  });

  const [clients, setClients] = useState([]);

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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Quand on choisit un client → nCompte ET nomClient se remplissent automatiquement
  const handleClientChange = (e) => {
    const selectedId = e.target.value;
    const selectedClient = clients.find(c => String(c.id) === String(selectedId));
    setForm({
      ...form,
      clientId:  selectedId,
      nCompte:   selectedClient ? selectedClient.nCompte   : '',
      nomClient: selectedClient ? selectedClient.nomClient : '',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ form contient déjà nCompte et nomClient, ils seront bien sauvegardés
      if (versementToEdit?.id) {
        await updateVersement(versementToEdit.id, form);
      } else {
        await createVersement(form);
      }
      onSuccess();
    } catch (error) {
      console.error('Erreur sauvegarde versement :', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420 }}>

      {/* N° VERSEMENT */}
      <div>
        <label>N° Versement</label><br />
        <input
          name="nVersement"
          value={form.nVersement}
          onChange={handleChange}
          placeholder="ex: VRS-001"
          required
          style={inputStyle}
        />
      </div>

      {/* CLIENT */}
      <div>
        <label>Client</label><br />
        <select
          name="clientId"
          value={form.clientId}
          onChange={handleClientChange}
          required
          style={inputStyle}
        >
          <option value="">-- Choisir un client --</option>
          {clients.map(c => (
            <option key={c.id} value={c.id}>
              {c.nCompte} — {c.nomClient}
            </option>
          ))}
        </select>
      </div>

      {/* N° COMPTE — rempli automatiquement, affiché en lecture seule */}
      <div>
        <label>N° Compte</label><br />
        <input
          name="nCompte"
          value={form.nCompte}
          readOnly
          placeholder="Sélectionnez un client d'abord"
          style={{ ...inputStyle, backgroundColor: '#f0f0f0', color: '#444', cursor: 'not-allowed' }}
        />
      </div>

      {/* N° CHEQUE */}
      <div>
        <label>N° Chèque</label><br />
        <input
          name="nCheque"
          value={form.nCheque}
          onChange={handleChange}
          placeholder="ex: CHQ-101"
          style={inputStyle}
        />
      </div>

      {/* MONTANT */}
      <div>
        <label>Montant (DA)</label><br />
        <input
          name="montant"
          type="number"
          value={form.montant}
          onChange={handleChange}
          placeholder="0"
          required
          style={inputStyle}
        />
      </div>

      <button type="submit" style={btnStyle}>
        {versementToEdit ? '✏️ Modifier le versement' : '➕ Ajouter le versement'}
      </button>
    </form>
  );
}

const inputStyle = { padding: '8px 12px', width: '100%', borderRadius: 6, border: '1px solid #ccc' };
const btnStyle   = { padding: 10, backgroundColor: '#0a1628', color: '#c9a84c', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 };

export default VersementForm;