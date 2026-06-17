const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

// ── Seed data ──────────────────────────────────────────────────────────────

const ADJUDICATORS = [
  { adjudicatorId: 'df166300-5a78-3502-a46a-832842197811', name: 'Alice Johnson', email: 'alice.johnson@contoso.com', role: 'Adjudicator' },
  { adjudicatorId: 'a735bf55-83e9-331a-899d-a82a60b9f60c', name: 'Robert Chen',   email: 'robert.chen@contoso.com',   role: 'Manager' },
  { adjudicatorId: 'b2c4e6a8-1234-5678-abcd-ef0123456789', name: 'Maria Garcia',  email: 'maria.garcia@contoso.com',  role: 'Adjudicator' },
  { adjudicatorId: 'c3d5f7b9-2345-6789-bcde-f01234567890', name: 'James Wilson',  email: 'james.wilson@contoso.com',  role: 'Adjudicator' },
];

const PAYERS = [
  { payerId: 'payer-001', name: 'BlueCross BlueShield', email: 'claims@bcbs.com', phoneNumber: '800-555-0101', address: '225 N Michigan Ave', city: 'Chicago', state: 'IL', country: 'USA' },
  { payerId: 'payer-002', name: 'Aetna Health',         email: 'claims@aetna.com', phoneNumber: '800-555-0102', address: '151 Farmington Ave',  city: 'Hartford', state: 'CT', country: 'USA' },
  { payerId: 'payer-003', name: 'UnitedHealthcare',     email: 'claims@uhc.com',   phoneNumber: '800-555-0103', address: '9900 Bren Rd E',       city: 'Minnetonka', state: 'MN', country: 'USA' },
  { payerId: 'payer-004', name: 'Cigna Corporation',    email: 'claims@cigna.com', phoneNumber: '800-555-0104', address: '900 Cottage Grove Rd', city: 'Bloomfield', state: 'CT', country: 'USA' },
  { payerId: 'payer-005', name: 'Humana Inc',           email: 'claims@humana.com',phoneNumber: '800-555-0105', address: '500 W Main St',        city: 'Louisville', state: 'KY', country: 'USA' },
  { payerId: 'payer-006', name: 'Kaiser Permanente',    email: 'claims@kp.com',    phoneNumber: '800-555-0106', address: '1 Kaiser Plaza',       city: 'Oakland', state: 'CA', country: 'USA' },
  { payerId: 'payer-007', name: 'Anthem Inc',           email: 'claims@anthem.com',phoneNumber: '800-555-0107', address: '220 Virginia Ave',     city: 'Indianapolis', state: 'IN', country: 'USA' },
  { payerId: 'payer-008', name: 'Centene Corporation',  email: 'claims@centene.com',phoneNumber: '800-555-0108', address: '7700 Forsyth Blvd',   city: 'Clayton', state: 'MO', country: 'USA' },
  { payerId: 'payer-009', name: 'WellCare Health',      email: 'claims@wellcare.com',phoneNumber: '800-555-0109', address: '8735 Henderson Rd',  city: 'Tampa', state: 'FL', country: 'USA' },
  { payerId: 'payer-010', name: 'Molina Healthcare',    email: 'claims@molina.com', phoneNumber: '800-555-0110', address: '200 Oceangate',       city: 'Long Beach', state: 'CA', country: 'USA' },
];

const PROVIDERS = [
  { providerId: 'prov-001', name: 'Contoso General Hospital',    email: 'billing@cgh.com',   phoneNumber: '555-100-0001', address: '1 Hospital Dr',      city: 'Seattle',      state: 'WA', country: 'USA' },
  { providerId: 'prov-002', name: 'Northside Medical Center',    email: 'billing@nmc.com',   phoneNumber: '555-100-0002', address: '123 Northside Ave',  city: 'Atlanta',      state: 'GA', country: 'USA' },
  { providerId: 'prov-003', name: 'Riverside Clinic',            email: 'billing@rvc.com',   phoneNumber: '555-100-0003', address: '456 River Rd',       city: 'Austin',       state: 'TX', country: 'USA' },
  { providerId: 'prov-004', name: 'Lakeside Orthopedics',        email: 'billing@lake.com',  phoneNumber: '555-100-0004', address: '789 Lake View Dr',   city: 'Denver',       state: 'CO', country: 'USA' },
  { providerId: 'prov-005', name: 'Summit Cardiology Group',     email: 'billing@scg.com',   phoneNumber: '555-100-0005', address: '321 Summit Blvd',    city: 'Boston',       state: 'MA', country: 'USA' },
  { providerId: 'prov-006', name: 'Valley Radiology Associates', email: 'billing@vra.com',   phoneNumber: '555-100-0006', address: '654 Valley Pkwy',    city: 'Phoenix',      state: 'AZ', country: 'USA' },
  { providerId: 'prov-007', name: 'Metro Urgent Care',           email: 'billing@muc.com',   phoneNumber: '555-100-0007', address: '987 Metro Plaza',    city: 'Chicago',      state: 'IL', country: 'USA' },
  { providerId: 'prov-008', name: 'Sunrise Pediatrics',          email: 'billing@sp.com',    phoneNumber: '555-100-0008', address: '111 Sunrise Ln',     city: 'Miami',        state: 'FL', country: 'USA' },
  { providerId: 'prov-009', name: 'Harbor Dermatology',          email: 'billing@hd.com',    phoneNumber: '555-100-0009', address: '222 Harbor View',    city: 'San Diego',    state: 'CA', country: 'USA' },
  { providerId: 'prov-010', name: 'Pinecrest Family Medicine',   email: 'billing@pfm.com',   phoneNumber: '555-100-0010', address: '333 Pinecrest Dr',   city: 'Nashville',    state: 'TN', country: 'USA' },
];

const STATUSES = ['Pending', 'Assigned', 'Approved', 'Denied', 'ApprovalRequired'];

const MEMBERS = Array.from({ length: 35 }, (_, i) => {
  const id = String(i + 1).padStart(4, '0');
  const firstNames = ['James','Mary','John','Patricia','Robert','Jennifer','Michael','Linda','William','Barbara','David','Susan','Richard','Jessica','Joseph','Sarah','Thomas','Karen','Charles','Lisa'];
  const lastNames  = ['Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Wilson','Anderson','Taylor','Moore','Jackson','Martin','Lee','Thompson','White','Harris','Clark','Lewis'];
  return {
    memberId:      `member-${id}`,
    memberType:    i % 3 === 0 ? 'Primary' : 'Dependent',
    title:         i % 2 === 0 ? 'Mr.' : 'Ms.',
    firstName:     firstNames[i % firstNames.length],
    lastName:      lastNames[i % lastNames.length],
    email:         `${firstNames[i % firstNames.length].toLowerCase()}.${lastNames[i % lastNames.length].toLowerCase()}@email.com`,
    phoneNumber:   `555-${String(200 + i).padStart(3,'0')}-${String(1000 + i).padStart(4,'0')}`,
    address:       `${100 + i * 7} Main St`,
    city:          ['Seattle','Austin','Denver','Boston','Chicago','Miami','Phoenix','Nashville'][i % 8],
    state:         ['WA','TX','CO','MA','IL','FL','AZ','TN'][i % 8],
    country:       'USA',
    approvedCount: Math.floor(Math.random() * 20),
    approvedTotal: parseFloat((Math.random() * 50000).toFixed(2)),
  };
});

const CLAIMS = Array.from({ length: 40 }, (_, i) => {
  const claimId = `claim-${String(i + 1).padStart(4, '0')}`;
  const member   = MEMBERS[i % MEMBERS.length];
  const payer    = PAYERS[i % PAYERS.length];
  const provider = PROVIDERS[i % PROVIDERS.length];
  const adj      = ADJUDICATORS[i % ADJUDICATORS.length];
  const status   = STATUSES[i % STATUSES.length];
  const total    = parseFloat((50 + Math.random() * 2000).toFixed(2));
  const filing   = new Date(2025, i % 12, (i % 28) + 1);
  return {
    claimId,
    memberId:      member.memberId,
    payerId:       payer.payerId,
    payerName:     payer.name,
    providerId:    provider.providerId,
    providerName:  provider.name,
    adjudicatorId: adj.adjudicatorId,
    claimStatus:   status,
    adjustmentId:  1,
    totalAmount:   total,
    filingDate:    filing.toISOString(),
    lastAdjudicatedDate: status !== 'Pending' ? new Date(filing.getTime() + 86400000 * 3).toISOString() : null,
    lastAmount:    status === 'ApprovalRequired' ? parseFloat((total * 0.8).toFixed(2)) : null,
    comment:       status === 'Approved' ? '[Automatic] Approved: Below threshold' :
                   status === 'Denied'   ? '[Automatic] Denied: Coverage expired' : null,
    previousAdjudicatorId: null,
    lineItems: [
      { code: 'CPT-99213', description: 'Office Visit', amount: parseFloat((total * 0.6).toFixed(2)), discount: parseFloat((total * 0.1).toFixed(2)) },
      { code: 'CPT-85025', description: 'Blood Panel',  amount: parseFloat((total * 0.4).toFixed(2)), discount: parseFloat((total * 0.05).toFixed(2)) },
    ],
  };
});

// ── Helpers ────────────────────────────────────────────────────────────────

function paginate(array, req) {
  const offset     = parseInt(req.query.offset) || 0;
  const limit      = parseInt(req.query.limit)  || 10;
  const totalPages = Math.ceil(array.length / limit);
  const items      = array.slice(offset, offset + limit);
  return { items, totalPages };
}

// ── Routes ─────────────────────────────────────────────────────────────────

app.get('/api/business-rules', (req, res) => {
  res.json({ autoApproveThreshold: 200, requireManagerApproval: 500, demoMode: true,
    demoAdjudicatorId: 'df166300-5a78-3502-a46a-832842197811',
    demoManagerAdjudicatorId: 'a735bf55-83e9-331a-899d-a82a60b9f60c' });
});

app.get('/api/members', (req, res) => res.json(paginate(MEMBERS, req)));

app.get('/api/member/:memberId', (req, res) => {
  const m = MEMBERS.find(m => m.memberId === req.params.memberId);
  return m ? res.json(m) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/member/:memberId/coverage', (req, res) => {
  res.json({
    coverageId: `cov-${req.params.memberId}`,
    memberId:   req.params.memberId,
    startDate:  '2024-01-01T00:00:00Z',
    endDate:    '2026-12-31T00:00:00Z',
    payerId:    PAYERS[0].payerId,
  });
});

app.get('/api/member/:memberId/claims', (req, res) => {
  const memberClaims = CLAIMS.filter(c => c.memberId === req.params.memberId);
  res.json(paginate(memberClaims.length ? memberClaims : CLAIMS.slice(0, 5), req));
});

app.get('/api/adjudicator/:adjudicatorId', (req, res) => {
  const a = ADJUDICATORS.find(a => a.adjudicatorId === req.params.adjudicatorId);
  return a ? res.json(a) : res.json(ADJUDICATORS[0]);
});

app.get('/api/adjudicator/:adjudicatorId/claims', (req, res) => {
  const adjClaims = CLAIMS.filter(c => c.adjudicatorId === req.params.adjudicatorId);
  res.json(paginate(adjClaims.length ? adjClaims : CLAIMS.slice(0, 8), req));
});

app.get('/api/providers', (req, res) => res.json(paginate(PROVIDERS, req)));
app.get('/api/payers',    (req, res) => res.json(paginate(PAYERS,    req)));

app.get('/api/claim/:claimId', (req, res) => {
  const c = CLAIMS.find(c => c.claimId === req.params.claimId);
  return c ? res.json(c) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/claim/:claimId/history', (req, res) => {
  const c = CLAIMS.find(c => c.claimId === req.params.claimId) || CLAIMS[0];
  res.json({
    header:  c,
    history: [
      { ...c, adjustmentId: 1, claimStatus: 'Pending',  comment: 'Initial submission', modifiedOn: c.filingDate },
      { ...c, adjustmentId: 2, claimStatus: c.claimStatus, comment: c.comment || 'Under review', modifiedOn: c.lastAdjudicatedDate || c.filingDate },
    ],
  });
});

app.post('/api/claim/:claimId/recommendation', (req, res) => {
  res.json({ recommendation: 'Based on the claim details and member history, this claim appears valid. The procedures billed are consistent with the diagnosis codes. Recommend approval subject to standard review.' });
});

app.put('/api/claim/:claimId', (req, res) => {
  const idx = CLAIMS.findIndex(c => c.claimId === req.params.claimId);
  if (idx !== -1) Object.assign(CLAIMS[idx], req.body);
  res.json(CLAIMS[idx] || CLAIMS[0]);
});

app.post('/api/claim/:claimId/acknowledge', (req, res) => {
  const c = CLAIMS.find(c => c.claimId === req.params.claimId);
  res.json({ ...c, claimStatus: 'Assigned' });
});

// ── Start ──────────────────────────────────────────────────────────────────

const PORT = 5154;
app.listen(PORT, () => console.log(`Mock API running at http://localhost:${PORT}`));
