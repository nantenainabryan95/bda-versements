// server.js — Backend Node.js avec simulation des triggers SQL
// Compatible "type": "module" dans package.json
// Lancement : node server.js  OU  npm run api

import http from 'http';
import fs   from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const DB_FILE = path.join(__dirname, 'db.json');
const PORT    = 8080;

// ─── Lire / Écrire db.json ───────────────────────────────────────
function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// ─── Simuler le TRIGGER SQL ──────────────────────────────────────
function triggerAudit(db, typeAction, versementNew, versementOld = null) {
  const maxId = db.audit.length > 0 ? Math.max(...db.audit.map(a => Number(a.id))) : 0;
  const entry = {
    id:            String(maxId + 1),
    typeAction:    typeAction,
    nVersement:    (versementNew || versementOld)?.nVersement ?? '—',
    nCompte:       (versementNew || versementOld)?.nCompte    ?? '—',
    nomClient:     (versementNew || versementOld)?.nomClient  ?? '—',
    montantAncien: versementOld ? versementOld.montant : null,
    montantNouv:   versementNew ? versementNew.montant : null,
    dateOperation: new Date().toISOString().split('T')[0],
    utilisateur:   (versementNew || versementOld)?.utilisateur ?? 'system',
    horodatage:    new Date().toISOString(),
  };
  db.audit.unshift(entry);
}

// ─── Parser le body JSON ─────────────────────────────────────────
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch { reject(new Error('JSON invalide')); }
    });
  });
}

// ─── Headers CORS ────────────────────────────────────────────────
function setCORS(res) {
  res.setHeader('Access-Control-Allow-Origin',  '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');
}

function send(res, status, data) {
  res.writeHead(status);
  res.end(JSON.stringify(data));
}

// ─── SERVEUR PRINCIPAL ───────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  setCORS(res);

  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const url    = req.url.split('?')[0];
  const parts  = url.split('/').filter(Boolean);
  const entity = parts[0];
  const id     = parts[1] ?? null;

  const db = readDB();

  // ════════════════════════════════════════
  // USERS — pour le login
  // ════════════════════════════════════════
  if (entity === 'users') {
    if (req.method === 'GET') {
      const params  = new URLSearchParams(req.url.split('?')[1] || '');
      const username = params.get('username');
      const password = params.get('password');
      if (username && password) {
        const found = db.users.filter(u => u.username === username && u.password === password);
        return send(res, 200, found);
      }
      return send(res, 200, db.users);
    }
  }

  // ════════════════════════════════════════
  // CLIENTS
  // ════════════════════════════════════════
  if (entity === 'clients') {
    if (req.method === 'GET' && !id) return send(res, 200, db.clients);
    if (req.method === 'GET' && id) {
      const c = db.clients.find(x => String(x.id) === id);
      return c ? send(res, 200, c) : send(res, 404, { error: 'Client non trouvé' });
    }
    if (req.method === 'POST') {
      const body = await parseBody(req);
      const newClient = { id: Date.now().toString(), ...body };
      db.clients.push(newClient);
      writeDB(db);
      return send(res, 201, newClient);
    }
    if (req.method === 'PUT' && id) {
      const body = await parseBody(req);
      const idx = db.clients.findIndex(x => String(x.id) === id);
      if (idx === -1) return send(res, 404, { error: 'Client non trouvé' });
      db.clients[idx] = { ...db.clients[idx], ...body };
      writeDB(db);
      return send(res, 200, db.clients[idx]);
    }
    if (req.method === 'DELETE' && id) {
      db.clients = db.clients.filter(x => String(x.id) !== id);
      writeDB(db);
      return send(res, 200, { deleted: id });
    }
  }

  // ════════════════════════════════════════
  // VERSEMENTS — avec triggers automatiques
  // ════════════════════════════════════════
  if (entity === 'versements') {
    if (req.method === 'GET' && !id) return send(res, 200, db.versements);
    if (req.method === 'GET' && id) {
      const v = db.versements.find(x => String(x.id) === id);
      return v ? send(res, 200, v) : send(res, 404, { error: 'Versement non trouvé' });
    }
    // ✅ INSERT → TRIGGER ajout
    if (req.method === 'POST') {
      const body = await parseBody(req);
      const newVersement = { id: Date.now().toString(), ...body };
      db.versements.push(newVersement);
      triggerAudit(db, 'ajout', newVersement, null);
      writeDB(db);
      return send(res, 201, newVersement);
    }
    // ✅ UPDATE → TRIGGER modification
    if (req.method === 'PUT' && id) {
      const body = await parseBody(req);
      const idx = db.versements.findIndex(x => String(x.id) === id);
      if (idx === -1) return send(res, 404, { error: 'Versement non trouvé' });
      const oldVersement = { ...db.versements[idx] };
      db.versements[idx] = { ...db.versements[idx], ...body };
      triggerAudit(db, 'modification', db.versements[idx], oldVersement);
      writeDB(db);
      return send(res, 200, db.versements[idx]);
    }
    // ✅ DELETE → TRIGGER suppression
    if (req.method === 'DELETE' && id) {
      const oldVersement = db.versements.find(x => String(x.id) === id);
      if (!oldVersement) return send(res, 404, { error: 'Versement non trouvé' });
      db.versements = db.versements.filter(x => String(x.id) !== id);
      triggerAudit(db, 'suppression', null, oldVersement);
      writeDB(db);
      return send(res, 200, { deleted: id });
    }
  }

  // ════════════════════════════════════════
  // AUDIT — lecture seule
  // ════════════════════════════════════════
  if (entity === 'audit') {
    if (req.method === 'GET') return send(res, 200, db.audit);
  }

  send(res, 404, { error: 'Route non trouvée' });
});

server.listen(PORT, () => {
  console.log(`\n✅ Serveur BDA démarré sur http://localhost:${PORT}`);
  console.log(`\n📌 Endpoints disponibles :`);
  console.log(`   GET/POST        http://localhost:${PORT}/clients`);
  console.log(`   PUT/DELETE      http://localhost:${PORT}/clients/:id`);
  console.log(`   GET/POST        http://localhost:${PORT}/versements`);
  console.log(`   PUT/DELETE      http://localhost:${PORT}/versements/:id`);
  console.log(`   GET             http://localhost:${PORT}/audit`);
  console.log(`   GET             http://localhost:${PORT}/users`);
  console.log(`\n🔥 Triggers actifs : INSERT / UPDATE / DELETE sur versements\n`);
});