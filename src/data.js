// All facts below come from Rohaya's résumé. Sequence messages are illustrative
// walk-throughs of how each system works, not captured traffic.

export const PROFILE = {
  name: 'Rohaya Mohd Noor',
  title: 'Senior Software Engineer',
  tagline: 'ERP platforms, government & accounting integrations, and cloud delivery pipelines',
  summary:
    'I design, build and run business systems end to end: multi-client ERP, HR and payroll, POS data, and the integrations that connect them to LHDN e-Invoice, AutoCount and banks. I lead a unit of two teams with Kanban and ship through GitLab CI/CD, Docker and Kubernetes.',
  email: 'rohayamnx@gmail.com',
  phone: '+60 17 800 8823',
  phoneHref: '+60178008823',
  location: 'Kemaman, Terengganu, Malaysia',
  languages: 'Malay (fluent) · English (proficient)',
  availability: '2 months notice',
  careerStart: new Date(2012, 8, 1),
}

export const KINDS = {
  req: { label: 'Request', c: 'var(--blue)' },
  auth: { label: 'Auth', c: 'var(--amber)' },
  data: { label: 'Data', c: 'var(--green)' },
  api: { label: 'API call', c: 'var(--teal)' },
  resp: { label: 'Response', c: 'var(--purple)' },
  ops: { label: 'Ops', c: 'var(--rose)' },
}

export const LAYERS = [
  { n: 7, name: 'Leadership', short: 'LEAD', items: ['Unit team lead (2 teams)', 'Agile · Kanban', 'Project management', 'Stakeholder management', 'Requirements gathering'] },
  { n: 6, name: 'Front end', short: 'UI', items: ['React.js', 'JavaScript', 'HTML / CSS', 'WordPress', 'Adobe Photoshop'] },
  { n: 5, name: 'Back end', short: 'APP', items: ['PHP 5 → 7', 'Laravel', 'Yii2', 'ERP solutioning', 'HR & payroll logic'] },
  { n: 4, name: 'Integration', short: 'API', items: ['RESTful APIs', 'LHDN e-Invoice', 'AutoCount', 'Biometric devices', 'Bank bulk files', 'Postman'] },
  { n: 3, name: 'Data', short: 'DB', items: ['MySQL', 'Query optimisation', 'Multi-tenant schema', 'Daily backups to NAS'] },
  { n: 2, name: 'Delivery', short: 'CI/CD', items: ['GitLab CI/CD', 'Docker', 'Kubernetes', 'Git · GitHub', 'SIT & UAT'] },
  { n: 1, name: 'Infrastructure', short: 'INFRA', items: ['Linux Ubuntu', 'Apache', 'Nginx', 'Alibaba Cloud', 'Shell scripting', 'Cron jobs'] },
]

export const CATS = ['ALL', 'ERP', 'INTEGRATION', 'DEVOPS', 'WEB']

export const PROJECTS = [
  {
    id: 'einvoice', cat: 'INTEGRATION', layers: [6, 5, 4, 2],
    name: 'e-Invoice Gateway', sub: 'POS receipts → LHDN e-Invoice',
    org: 'Allied Protocol', period: '2024', role: 'Front-end build + PHP integration',
    summary: 'Lets a buyer turn a POS receipt into a validated e-Invoice on Malaysia’s LHDN platform. I built the React front end and the PHP back-end integration with LHDN’s RESTful APIs, deployed on Docker and Kubernetes.',
    impact: { value: 'LHDN', label: 'compliant e-Invoice from any POS receipt' },
    stack: ['React.js', 'PHP', 'REST', 'Docker', 'Kubernetes'],
    actors: [
      { id: 'b', name: 'Buyer', sub: 'browser' },
      { id: 'p', name: 'e-Invoice Portal', sub: 'React' },
      { id: 'a', name: 'Middleware', sub: 'PHP API' },
      { id: 'l', name: 'LHDN', sub: 'e-Invoice API' },
    ],
    kv: [['Front end', 'React.js'], ['Back end', 'PHP · REST'], ['Runtime', 'Docker → Kubernetes']],
    steps: [
      { title: 'Receipt lookup', sub: 'Buyer finds their POS receipt', desc: 'The buyer keys in the receipt number printed at the counter. The portal asks the middleware for the receipt and its line items.',
        msgs: [
          { f: 'b', t: 'p', label: 'Enter receipt no.', kind: 'req', info: 'Receipt number + outlet' },
          { f: 'p', t: 'a', label: 'GET /receipts/:no', kind: 'req', info: 'Look up POS transaction' },
          { f: 'a', t: 'p', label: '200 receipt', kind: 'resp', info: 'Items, tax, totals' },
        ] },
      { title: 'Buyer details', sub: 'Who the invoice is for', desc: 'The buyer adds their tax and company details. The portal validates the form and sends a draft to the middleware.',
        msgs: [
          { f: 'b', t: 'p', label: 'TIN + company info', kind: 'data', info: 'Buyer identity fields' },
          { f: 'p', t: 'a', label: 'POST /einvoice', kind: 'data', info: 'Draft e-Invoice payload' },
        ] },
      { title: 'Authenticate', sub: 'Middleware gets a token', desc: 'Before calling LHDN, the PHP middleware obtains an access token as the taxpayer system.',
        msgs: [
          { f: 'a', t: 'l', label: 'Token request', kind: 'auth', info: 'Client credentials' },
          { f: 'l', t: 'a', label: 'access_token', kind: 'auth', info: 'Short-lived bearer token' },
        ] },
      { title: 'Submit document', sub: 'Invoice goes to LHDN', desc: 'The middleware maps the receipt into LHDN’s document format and submits it through the RESTful API.',
        msgs: [
          { f: 'a', t: 'l', label: 'Submit document', kind: 'api', info: 'e-Invoice document' },
          { f: 'l', t: 'a', label: 'Submission accepted', kind: 'api', info: 'Submission reference' },
        ] },
      { title: 'Validate & deliver', sub: 'Buyer gets the e-Invoice', desc: 'Once LHDN validates the document, the middleware tells the portal and the buyer can download the validated e-Invoice.',
        msgs: [
          { f: 'a', t: 'l', label: 'Get status', kind: 'api', info: 'Poll validation result' },
          { f: 'l', t: 'a', label: 'Valid', kind: 'resp', info: 'Validated document' },
          { f: 'a', t: 'p', label: 'e-Invoice ready', kind: 'resp', info: 'Status → portal' },
          { f: 'p', t: 'b', label: 'Download e-Invoice', kind: 'resp', info: 'Buyer receives invoice' },
        ] },
    ],
  },
  {
    id: 'erp', cat: 'ERP', layers: [7, 6, 5, 3],
    name: 'Multi-client ERP', sub: 'Rebuilt from a single-client design',
    org: 'Allied Protocol', period: '2017 – present', role: 'Team lead · architecture',
    summary: 'The old ERP could only serve one client (TMG). I led the team that rebuilt it from scratch to serve many clients from a shared database, with user account control (UAC) and a new database architecture.',
    impact: { value: '+80%', label: 'efficiency versus the old system' },
    stack: ['PHP', 'MySQL', 'UAC', 'Kanban'],
    actors: [
      { id: 'u', name: 'User', sub: 'any client' },
      { id: 'e', name: 'ERP App', sub: 'PHP' },
      { id: 'c', name: 'UAC', sub: 'roles & rights' },
      { id: 'd', name: 'Shared DB', sub: 'MySQL' },
    ],
    kv: [['Tenancy', 'Shared database'], ['Access', 'User account control'], ['Team', 'Led from scratch']],
    steps: [
      { title: 'Sign in', sub: 'Resolve who and which client', desc: 'Every request carries the user’s client and role. UAC returns exactly which modules and actions they may use.',
        msgs: [
          { f: 'u', t: 'e', label: 'Login', kind: 'req', info: 'Credentials' },
          { f: 'e', t: 'c', label: 'Resolve role + client', kind: 'auth', info: 'User → client, role' },
          { f: 'c', t: 'e', label: 'Permission set', kind: 'auth', info: 'Allowed modules/actions' },
        ] },
      { title: 'Scoped read', sub: 'Only this client’s rows', desc: 'All queries are scoped to the client, so many companies share one database without seeing each other’s data.',
        msgs: [
          { f: 'e', t: 'd', label: 'SELECT … client_id=?', kind: 'data', info: 'Client-scoped query' },
          { f: 'd', t: 'e', label: 'Rows', kind: 'data', info: 'Filtered result set' },
          { f: 'e', t: 'u', label: 'Module view', kind: 'resp', info: 'Rendered per UAC' },
        ] },
      { title: 'Guarded write', sub: 'Check, then commit', desc: 'Posting a transaction is checked against UAC first, then written together with an audit trail.',
        msgs: [
          { f: 'u', t: 'e', label: 'Post transaction', kind: 'req', info: 'New document' },
          { f: 'e', t: 'c', label: 'can(post)?', kind: 'auth', info: 'Action check' },
          { f: 'e', t: 'd', label: 'INSERT + audit', kind: 'data', info: 'Transaction + log' },
          { f: 'd', t: 'e', label: 'OK', kind: 'resp', info: 'Committed' },
        ] },
    ],
  },
  {
    id: 'autocount', cat: 'INTEGRATION', layers: [5, 4, 1],
    name: 'ERP → AutoCount Sync', sub: 'Accounting without re-keying',
    org: 'Allied Protocol', period: '2017 – present', role: 'Integration design',
    summary: 'Prepared the integration that sends data transactions from the TMG ERP into the AutoCount accounting system through APIs, removing manual entry and speeding up month-end work.',
    impact: { value: '0', label: 'manual re-keying into accounting' },
    stack: ['PHP', 'REST APIs', 'Cron jobs'],
    actors: [
      { id: 'e', name: 'TMG ERP', sub: 'source' },
      { id: 's', name: 'Sync job', sub: 'scheduled' },
      { id: 'k', name: 'AutoCount', sub: 'accounting API' },
    ],
    kv: [['Trigger', 'Scheduled job'], ['Target', 'AutoCount'], ['Win', 'No manual entry']],
    steps: [
      { title: 'Collect', sub: 'Find unposted transactions', desc: 'A scheduled job picks up ERP transactions that have not yet reached accounting.',
        msgs: [
          { f: 's', t: 'e', label: 'Fetch unposted', kind: 'ops', info: 'Scheduled run' },
          { f: 'e', t: 's', label: 'Transaction batch', kind: 'data', info: 'Sales, purchases' },
        ] },
      { title: 'Post', sub: 'Push into AutoCount', desc: 'Each transaction is mapped to AutoCount’s format and posted through its API.',
        msgs: [
          { f: 's', t: 'k', label: 'Post documents', kind: 'api', info: 'Mapped entries' },
          { f: 'k', t: 's', label: 'Doc numbers', kind: 'resp', info: 'Accounting references' },
        ] },
      { title: 'Reconcile', sub: 'Mark as posted', desc: 'The ERP stores the AutoCount reference so nothing is posted twice.',
        msgs: [{ f: 's', t: 'e', label: 'Mark posted', kind: 'data', info: 'Store reference' }] },
    ],
  },
  {
    id: 'pos', cat: 'ERP', layers: [3, 5],
    name: 'POS Data Consolidation', sub: '~80 outlets in one database',
    org: 'Allied Protocol', period: '2017 – present', role: 'Database design',
    summary: 'Designed and implemented a consolidated database for raw data from POS counters, organised by outlet, counter and date. It streamlined storage and reporting for nearly 80 TMG outlets.',
    impact: { value: '~80', label: 'outlets consolidated' },
    stack: ['MySQL', 'PHP'],
    actors: [
      { id: 'c', name: 'POS counters', sub: '~80 outlets' },
      { id: 'i', name: 'Ingest', sub: 'PHP' },
      { id: 'd', name: 'Consolidated DB', sub: 'MySQL' },
      { id: 'r', name: 'Reports', sub: 'HQ' },
    ],
    kv: [['Outlets', '~80'], ['Keyed by', 'Outlet · counter · date'], ['Owner', 'Database design']],
    steps: [
      { title: 'Upload', sub: 'Counters send raw sales', desc: 'Each counter’s raw transaction data arrives for processing.',
        msgs: [{ f: 'c', t: 'i', label: 'Raw sales data', kind: 'data', info: 'Per counter' }] },
      { title: 'Organise', sub: 'Outlet · counter · date', desc: 'Records are stored under outlet, counter and date so they are easy to find and report on.',
        msgs: [
          { f: 'i', t: 'd', label: 'Upsert by key', kind: 'data', info: 'outlet/counter/date' },
          { f: 'd', t: 'i', label: 'Stored', kind: 'resp', info: 'Ack' },
        ] },
      { title: 'Report', sub: 'One place to ask', desc: 'Head office reports read from one consolidated store instead of many sources.',
        msgs: [
          { f: 'r', t: 'd', label: 'Aggregate query', kind: 'req', info: 'Sales by outlet' },
          { f: 'd', t: 'r', label: 'Result', kind: 'resp', info: 'Report rows' },
        ] },
    ],
  },
  {
    id: 'bio', cat: 'INTEGRATION', layers: [4, 5, 3],
    name: 'Biometric → HR & Payroll', sub: '100 devices, no 3rd-party software',
    org: 'Allied Protocol', period: '2017 – present', role: 'Integration + HR system',
    summary: 'Built the integration that brings biometric attendance data into the HR system across 100 devices, cutting cost by removing third-party software. Time attendance and payroll are calculated automatically, in line with government standards.',
    impact: { value: '100', label: 'biometric devices integrated' },
    stack: ['PHP', 'MySQL', 'Device integration'],
    actors: [
      { id: 'v', name: 'Biometric', sub: '×100 devices' },
      { id: 'h', name: 'HR System', sub: 'attendance' },
      { id: 'p', name: 'Payroll', sub: 'statutory' },
    ],
    kv: [['Devices', '100'], ['Saves', 'Third-party licence'], ['Automates', 'Attendance + payroll']],
    steps: [
      { title: 'Pull logs', sub: 'Straight from the devices', desc: 'The HR system collects clock-in and clock-out records directly from the devices.',
        msgs: [
          { f: 'h', t: 'v', label: 'Fetch logs', kind: 'api', info: 'Attendance pull' },
          { f: 'v', t: 'h', label: 'Clock records', kind: 'data', info: 'In / out punches' },
        ] },
      { title: 'Attendance', sub: 'Hours computed automatically', desc: 'Worked time is calculated automatically instead of by hand, then passed to payroll.',
        msgs: [{ f: 'h', t: 'p', label: 'Worked hours', kind: 'data', info: 'Per employee' }] },
      { title: 'Payroll', sub: 'Compliant calculations', desc: 'Payroll applies the statutory contributions so results meet government standards.',
        msgs: [{ f: 'p', t: 'h', label: 'Net pay + statutory', kind: 'resp', info: 'EPF · SOCSO · EIS · PCB' }] },
    ],
  },
  {
    id: 'cicd', cat: 'DEVOPS', layers: [2, 1],
    name: 'Cloud CI/CD Pipeline', sub: '8 projects, 80% faster deploys',
    org: 'Allied Protocol', period: '2017 – present', role: 'DevOps automation',
    summary: 'Automated and streamlined deployment of 8 cloud-based projects using GitLab CI/CD, Docker and Kubernetes, cutting deployment time by 80%.',
    impact: { value: '−80%', label: 'deployment time across 8 projects' },
    stack: ['GitLab CI/CD', 'Docker', 'Kubernetes', 'Alibaba Cloud'],
    actors: [
      { id: 'd', name: 'Developer', sub: 'git' },
      { id: 'g', name: 'GitLab CI', sub: 'pipeline' },
      { id: 'r', name: 'Registry', sub: 'images' },
      { id: 'k', name: 'Kubernetes', sub: 'cluster' },
    ],
    kv: [['Projects', '8'], ['Deploy time', '−80%'], ['Tooling', 'GitLab · Docker · K8s']],
    steps: [
      { title: 'Push', sub: 'Merge triggers the pipeline', desc: 'A merge kicks off the pipeline. No hand-run deploy steps.',
        msgs: [{ f: 'd', t: 'g', label: 'git push / merge', kind: 'req', info: 'Pipeline trigger' }] },
      { title: 'Build', sub: 'Container image', desc: 'The pipeline builds a Docker image and pushes it to the registry.',
        msgs: [
          { f: 'g', t: 'r', label: 'docker push', kind: 'ops', info: 'Tagged image' },
          { f: 'r', t: 'g', label: 'Image digest', kind: 'ops', info: 'Immutable ref' },
        ] },
      { title: 'Deploy', sub: 'Rolling update', desc: 'Kubernetes rolls the new image out and pulls it from the registry.',
        msgs: [
          { f: 'g', t: 'k', label: 'Apply / rollout', kind: 'ops', info: 'Deployment update' },
          { f: 'k', t: 'r', label: 'Pull image', kind: 'ops', info: 'Fetch layers' },
          { f: 'r', t: 'k', label: 'Layers', kind: 'data', info: 'Image data' },
        ] },
      { title: 'Verify', sub: 'Green pipeline', desc: 'The pipeline waits for the rollout to be healthy and reports back.',
        msgs: [
          { f: 'k', t: 'g', label: 'Rollout OK', kind: 'resp', info: 'Pods ready' },
          { f: 'g', t: 'd', label: 'Pipeline passed', kind: 'resp', info: 'Deployed' },
        ] },
    ],
  },
  {
    id: 'servers', cat: 'DEVOPS', layers: [1, 3],
    name: 'On-prem Ubuntu Servers', sub: '10 client environments',
    org: 'Allied Protocol', period: '2017 – present', role: 'Server setup & ops',
    summary: 'Configured and maintained 10 on-premises Ubuntu server environments for clients, setting up Apache, PHP and MySQL. Ran daily database backups to the client’s NAS for reliable recovery.',
    impact: { value: '10', label: 'client servers configured & maintained' },
    stack: ['Ubuntu', 'Apache', 'PHP', 'MySQL', 'Cron'],
    actors: [
      { id: 'a', name: 'Admin', sub: 'shell' },
      { id: 's', name: 'Ubuntu server', sub: 'LAMP' },
      { id: 'n', name: 'NAS', sub: 'client backup' },
    ],
    kv: [['Servers', '10'], ['Stack', 'Apache · PHP · MySQL'], ['Backups', 'Daily → NAS']],
    steps: [
      { title: 'Provision', sub: 'LAMP stack', desc: 'Each environment gets Apache, PHP and MySQL configured for the client’s apps.',
        msgs: [
          { f: 'a', t: 's', label: 'Install Apache/PHP/MySQL', kind: 'ops', info: 'Server setup' },
          { f: 's', t: 'a', label: 'Services up', kind: 'resp', info: 'Health check' },
        ] },
      { title: 'Back up', sub: 'Every day', desc: 'A scheduled job dumps the database and stores it on the client’s NAS.',
        msgs: [
          { f: 's', t: 'n', label: 'Daily DB backup', kind: 'data', info: 'Cron-driven dump' },
          { f: 'n', t: 's', label: 'Stored', kind: 'resp', info: 'Recovery point' },
        ] },
    ],
  },
  {
    id: 'bank', cat: 'INTEGRATION', layers: [5, 4],
    name: 'Bank & Statutory Files', sub: 'Bulk payment, SOCSO, PCB',
    org: 'Tunas Manja', period: '2012 – 2017', role: 'Integration with Finance, HR, eBanking',
    summary: 'Worked with the eBanking, Finance and HR teams to integrate online banking and generate bulk files for payment, SOCSO and PCB uploads, reducing errors and cutting processing time by 70% compared with the manual process.',
    impact: { value: '−70%', label: 'processing time versus manual' },
    stack: ['PHP', 'MySQL', 'Bulk file formats'],
    actors: [
      { id: 'h', name: 'Finance / HR', sub: 'users' },
      { id: 'p', name: 'PHP system', sub: 'generator' },
      { id: 'b', name: 'eBanking', sub: 'portal' },
    ],
    kv: [['Files', 'Payment · SOCSO · PCB'], ['Time saved', '−70%'], ['Fewer', 'Keying errors']],
    steps: [
      { title: 'Approve', sub: 'Payroll is final', desc: 'Once payroll is approved, the data is ready to turn into bank and statutory files.',
        msgs: [{ f: 'h', t: 'p', label: 'Approved payroll', kind: 'data', info: 'Final figures' }] },
      { title: 'Generate', sub: 'Files in the right format', desc: 'The system produces bulk payment, SOCSO and PCB files in the formats each portal expects.',
        msgs: [{ f: 'p', t: 'h', label: 'Bulk files', kind: 'resp', info: 'Payment · SOCSO · PCB' }] },
      { title: 'Upload', sub: 'One upload, not many entries', desc: 'Finance uploads one file instead of keying payments one by one.',
        msgs: [
          { f: 'h', t: 'b', label: 'Upload bulk file', kind: 'req', info: 'Single batch' },
          { f: 'b', t: 'h', label: 'Batch accepted', kind: 'resp', info: 'Confirmation' },
        ] },
    ],
  },
  {
    id: 'ams', cat: 'WEB', layers: [6, 5, 3],
    name: 'Audit Management System', sub: 'Audit issue tracking',
    org: 'Co-opbank Pertama (freelance)', period: 'Freelance', role: 'Sole developer',
    summary: 'Built AMS, an audit issue tracking system for internal use at Co-opbank Pertama. It cuts paperwork and manual work, and gives audit and compliance managers one place to track issues and corrective actions.',
    impact: { value: '1', label: 'place to track every audit issue' },
    stack: ['PHP', 'MySQL', 'Web'],
    actors: [
      { id: 'a', name: 'Auditor', sub: 'raises' },
      { id: 's', name: 'AMS', sub: 'tracker' },
      { id: 'e', name: 'Auditee', sub: 'fixes' },
      { id: 'c', name: 'Compliance', sub: 'monitors' },
    ],
    kv: [['Client', 'Co-opbank Pertama'], ['Replaces', 'Paperwork'], ['Users', 'Audit · compliance']],
    steps: [
      { title: 'Raise', sub: 'Log the finding', desc: 'An auditor logs a finding and it is assigned for corrective action.',
        msgs: [
          { f: 'a', t: 's', label: 'Log finding', kind: 'req', info: 'Audit issue' },
          { f: 's', t: 'e', label: 'Assign action', kind: 'req', info: 'Corrective action' },
        ] },
      { title: 'Respond', sub: 'Plan and evidence', desc: 'The auditee replies with an action plan and evidence in the system, not on paper.',
        msgs: [{ f: 'e', t: 's', label: 'Action + evidence', kind: 'data', info: 'Response' }] },
      { title: 'Track', sub: 'Open and overdue', desc: 'Compliance managers see every issue’s status at a glance.',
        msgs: [
          { f: 'c', t: 's', label: 'Status view', kind: 'req', info: 'Dashboard' },
          { f: 's', t: 'c', label: 'Open / overdue', kind: 'resp', info: 'Issue list' },
        ] },
    ],
  },
  {
    id: 'ticket', cat: 'WEB', layers: [6, 5],
    name: 'Internal Ticketing', sub: 'HOD approvals online',
    org: 'Tunas Manja', period: '2012 – 2017', role: 'Developer',
    summary: 'Developed an internal ticketing system that moved approvals by Heads of Department online, reducing manual work by 70%.',
    impact: { value: '−70%', label: 'manual work' },
    stack: ['PHP', 'MySQL'],
    actors: [
      { id: 's', name: 'Staff', sub: 'requester' },
      { id: 't', name: 'Ticketing', sub: 'PHP' },
      { id: 'h', name: 'HOD', sub: 'approver' },
    ],
    kv: [['Manual work', '−70%'], ['Approver', 'Head of Department']],
    steps: [
      { title: 'Request', sub: 'Staff raise a ticket', desc: 'Requests start in the system instead of on forms.',
        msgs: [{ f: 's', t: 't', label: 'Submit ticket', kind: 'req', info: 'New request' }] },
      { title: 'Approve', sub: 'HOD decides', desc: 'The right Head of Department is notified and approves online.',
        msgs: [
          { f: 't', t: 'h', label: 'Approval needed', kind: 'req', info: 'Routed to HOD' },
          { f: 'h', t: 't', label: 'Approve', kind: 'auth', info: 'Decision' },
        ] },
      { title: 'Notify', sub: 'Status back to staff', desc: 'The requester sees the outcome straight away.',
        msgs: [{ f: 't', t: 's', label: 'Approved', kind: 'resp', info: 'Status update' }] },
    ],
  },
  {
    id: 'stock', cat: 'WEB', layers: [6, 5, 3],
    name: 'Handheld Receiving', sub: 'Outlet receiving & stock take',
    org: 'Tunas Manja', period: '2012 – 2017', role: 'Redesign + build',
    summary: 'Redesigned and simplified outlet receiving and stock-take procedures on handheld devices, with a web-based PHP system, making inventory work faster.',
    impact: { value: 'Faster', label: 'receiving and stock take at outlets' },
    stack: ['PHP', 'MySQL', 'Handheld web UI'],
    actors: [
      { id: 'o', name: 'Outlet staff', sub: 'handheld' },
      { id: 'w', name: 'Web app', sub: 'PHP' },
      { id: 'd', name: 'Inventory', sub: 'MySQL' },
    ],
    kv: [['Device', 'Handheld'], ['Covers', 'Receiving · stock take']],
    steps: [
      { title: 'Scan', sub: 'At the outlet', desc: 'Staff scan items as they are received or counted.',
        msgs: [{ f: 'o', t: 'w', label: 'Scan items', kind: 'req', info: 'Received / counted qty' }] },
      { title: 'Update', sub: 'Stock levels', desc: 'The web app records the quantities against the inventory.',
        msgs: [
          { f: 'w', t: 'd', label: 'Update stock', kind: 'data', info: 'Qty by item' },
          { f: 'd', t: 'w', label: 'OK', kind: 'resp', info: 'Saved' },
          { f: 'w', t: 'o', label: 'Variance shown', kind: 'resp', info: 'On handheld' },
        ] },
    ],
  },
]

export const CAREER = [
  {
    org: 'Tunas Manja Sdn Bhd', role: 'PHP Programmer', from: [2012, 8], to: [2017, 7], period: 'Sep 2012 – Aug 2017',
    points: [
      'Built and maintained internal and external websites with HTML and WordPress.',
      'Developed an internal ticketing system that cut manual work by 70% and streamlined HOD approvals.',
      'Upgraded four projects from PHP 5 to PHP 7: removed deprecated features, tuned performance, tested before deployment.',
      'Improved reporting performance by 80% by optimising queries and joins on large datasets.',
      'Simplified outlet receiving and stock take with a handheld, web-based PHP system.',
      'Integrated online banking with eBanking, Finance and HR teams; bulk payment, SOCSO and PCB files cut processing time by 70%.',
    ],
  },
  {
    org: 'Allied Protocol Sdn Bhd', role: 'Unit Team Leader', from: [2017, 8], to: null, period: 'Sep 2017 – present',
    points: [
      'Lead a unit of two teams, one on POS and one on ERP, from coordination to delivery.',
      'Built the React front end of an e-Invoice system for Malaysia’s LHDN platform; deployed with Docker and Kubernetes.',
      'Integrated PHP back ends with third-party RESTful APIs for LHDN e-Invoice.',
      'Led a from-scratch rebuild of the ERP to serve multiple clients on a shared database with UAC: 80% more efficient.',
      'Integrated TMG ERP transactions into AutoCount through APIs.',
      'Maintain the TMG ERP and HR system (HR, time attendance, payroll), automating attendance and payroll calculations.',
      'Designed a consolidated POS database covering nearly 80 outlets.',
      'Integrated biometric attendance across 100 devices, removing third-party software costs.',
      'Automated deployment of 8 cloud projects with GitLab CI/CD, Docker and Kubernetes: 80% faster.',
      'Configured and maintain 10 on-prem Ubuntu environments; daily DB backups to client NAS.',
    ],
  },
  {
    org: 'Tobiz Network Sdn Bhd', role: 'Freelance Programmer', from: [2020, 0], to: [2022, 11], period: 'Jan 2020 – Dec 2022',
    points: [
      'Maintained and enhanced an HR system on Yii2, adding payroll with automated SOCSO, EPF, EIS and PCB calculations.',
      'Started and built 40% of a PHP ERP for a Tobiz client (paused when priorities shifted).',
    ],
  },
  {
    org: 'Co-opbank Pertama', role: 'Freelance project', from: null, to: null, period: 'Freelance',
    points: ['Built AMS, an audit issue tracking system that reduced paperwork and gave audit and compliance managers one place to track corrective actions.'],
  },
]

export const DELTAS = [
  { v: 80, sign: '−', label: 'Deployment time', note: '8 cloud projects · GitLab CI/CD, Docker, K8s' },
  { v: 80, sign: '+', label: 'ERP efficiency', note: 'Multi-client rebuild vs old system' },
  { v: 80, sign: '+', label: 'Reporting performance', note: 'Query and join optimisation' },
  { v: 70, sign: '−', label: 'Manual work', note: 'Internal ticketing & HOD approvals' },
  { v: 70, sign: '−', label: 'Bank & statutory processing', note: 'Bulk payment, SOCSO, PCB files' },
]

export const SCALE = [
  { v: '100', label: 'biometric devices integrated' },
  { v: '~80', label: 'outlets in one POS database' },
  { v: '10', label: 'on-prem Ubuntu servers' },
  { v: '8', label: 'cloud projects on CI/CD' },
  { v: '4', label: 'projects upgraded to PHP 7' },
  { v: '2', label: 'teams led (POS + ERP)' },
]

export const EDUCATION = [
  { title: 'Bachelor of Computer Science (Hons)', where: 'Universiti Teknologi MARA (UiTM), Dungun', year: '2012' },
  { title: 'Diploma in Computer Science', where: 'Universiti Teknologi MARA (UiTM), Dungun', year: '2009' },
]

export const CERTS = [
  { title: 'ACA Cloud Computing Certification', where: 'Alibaba Cloud', year: 'Dec 2022' },
  { title: 'E-Invoicing Online Training', where: 'Animal Medical Centre Sdn Bhd', year: 'Jun 2024' },
]

export const TOOLS = ['Postman', 'Trello', 'ClickUp', 'Mattermost', 'GitLab', 'GitHub', 'Windows', 'Photoshop']
