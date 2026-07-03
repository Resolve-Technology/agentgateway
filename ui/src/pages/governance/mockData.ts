// Static mock data backing the Governance prototype pages. No backend exists
// for these views yet; every page renders from this module only.

export type RiskTier = "prohibited" | "high" | "limited" | "minimal";

export type AiAsset = {
  id: string;
  name: string;
  type: string;
  owner: string;
  vendor: string;
  dataProcessed: string[];
  jurisdiction: string;
  tier: RiskTier;
  status: "active" | "pilot" | "retired";
  registered: string;
};

export const aiAssets: AiAsset[] = [
  {
    id: "ast-001",
    name: "Customer Support Copilot",
    type: "LLM chat assistant",
    owner: "Support Engineering",
    vendor: "OpenAI (via gateway)",
    dataProcessed: ["PII", "Support tickets"],
    jurisdiction: "EU, UK",
    tier: "high",
    status: "active",
    registered: "2026-01-14",
  },
  {
    id: "ast-002",
    name: "Claims Triage Model",
    type: "Classification model",
    owner: "Claims Ops",
    vendor: "In-house",
    dataProcessed: ["PII", "Financial", "Health"],
    jurisdiction: "EU",
    tier: "high",
    status: "active",
    registered: "2025-11-02",
  },
  {
    id: "ast-003",
    name: "Marketing Copy Generator",
    type: "LLM content tool",
    owner: "Growth",
    vendor: "Anthropic (via gateway)",
    dataProcessed: ["Brand assets"],
    jurisdiction: "Global",
    tier: "minimal",
    status: "active",
    registered: "2026-02-20",
  },
  {
    id: "ast-004",
    name: "Resume Screening Assistant",
    type: "LLM ranking tool",
    owner: "People Team",
    vendor: "Vertex AI",
    dataProcessed: ["PII", "Employment history"],
    jurisdiction: "EU, US",
    tier: "high",
    status: "pilot",
    registered: "2026-03-08",
  },
  {
    id: "ast-005",
    name: "Internal Docs Q&A",
    type: "RAG chatbot",
    owner: "Platform",
    vendor: "In-house",
    dataProcessed: ["Internal docs"],
    jurisdiction: "Global",
    tier: "limited",
    status: "active",
    registered: "2025-09-17",
  },
  {
    id: "ast-006",
    name: "Fraud Signal Scorer",
    type: "ML scoring model",
    owner: "Risk",
    vendor: "In-house",
    dataProcessed: ["Financial", "Behavioural"],
    jurisdiction: "EU, US, SG",
    tier: "high",
    status: "active",
    registered: "2025-06-30",
  },
  {
    id: "ast-007",
    name: "Meeting Summarizer",
    type: "LLM productivity tool",
    owner: "IT",
    vendor: "Microsoft 365 Copilot",
    dataProcessed: ["Meeting audio", "PII"],
    jurisdiction: "Global",
    tier: "limited",
    status: "pilot",
    registered: "2026-04-11",
  },
  {
    id: "ast-008",
    name: "Legacy Churn Predictor",
    type: "ML scoring model",
    owner: "Data Science",
    vendor: "In-house",
    dataProcessed: ["Usage analytics"],
    jurisdiction: "US",
    tier: "minimal",
    status: "retired",
    registered: "2024-12-01",
  },
];

export type Framework = {
  id: string;
  name: string;
  scope: string;
  totalControls: number;
  satisfied: number;
  inProgress: number;
  owner: string;
  nextReview: string;
};

export const frameworks: Framework[] = [
  {
    id: "fw-eu-ai-act",
    name: "EU AI Act",
    scope: "High-risk systems in EU jurisdictions",
    totalControls: 42,
    satisfied: 31,
    inProgress: 8,
    owner: "Compliance",
    nextReview: "2026-07-15",
  },
  {
    id: "fw-nist-rmf",
    name: "NIST AI RMF 1.0",
    scope: "All production AI deployments",
    totalControls: 36,
    satisfied: 29,
    inProgress: 4,
    owner: "Risk",
    nextReview: "2026-08-01",
  },
  {
    id: "fw-iso-42001",
    name: "ISO/IEC 42001",
    scope: "AI management system (org-wide)",
    totalControls: 58,
    satisfied: 40,
    inProgress: 12,
    owner: "Compliance",
    nextReview: "2026-09-10",
  },
  {
    id: "fw-internal",
    name: "Internal AI Policy v3",
    scope: "All AI usage incl. shadow IT",
    totalControls: 24,
    satisfied: 22,
    inProgress: 2,
    owner: "Security",
    nextReview: "2026-07-05",
  },
];

export type Questionnaire = {
  id: string;
  asset: string;
  kind: string;
  progress: number;
  assignee: string;
  due: string;
  signOff: "approved" | "awaiting" | "changes-requested" | "not-started";
};

export const questionnaires: Questionnaire[] = [
  {
    id: "q-101",
    asset: "Resume Screening Assistant",
    kind: "High-risk adaptive questionnaire",
    progress: 68,
    assignee: "M. Okafor",
    due: "2026-07-10",
    signOff: "awaiting",
  },
  {
    id: "q-102",
    asset: "Meeting Summarizer",
    kind: "Limited-risk questionnaire",
    progress: 100,
    assignee: "J. Lindqvist",
    due: "2026-06-28",
    signOff: "approved",
  },
  {
    id: "q-103",
    asset: "Claims Triage Model",
    kind: "Annual reassessment",
    progress: 45,
    assignee: "S. Varga",
    due: "2026-07-22",
    signOff: "not-started",
  },
  {
    id: "q-104",
    asset: "Customer Support Copilot",
    kind: "High-risk adaptive questionnaire",
    progress: 92,
    assignee: "M. Okafor",
    due: "2026-07-04",
    signOff: "changes-requested",
  },
];

export type MonitoringSignal = {
  id: string;
  signal: string;
  source: string;
  asset: string;
  state: "healthy" | "warning" | "breach";
  lastEvent: string;
  detail: string;
};

export const monitoringSignals: MonitoringSignal[] = [
  {
    id: "sig-01",
    signal: "PII leakage guardrail",
    source: "agentgateway guardrails",
    asset: "Customer Support Copilot",
    state: "warning",
    lastEvent: "12 min ago",
    detail: "3 redactions in the last hour (baseline: <1/hr)",
  },
  {
    id: "sig-02",
    signal: "Prompt-injection detections",
    source: "agentgateway guardrails",
    asset: "Internal Docs Q&A",
    state: "healthy",
    lastEvent: "2 h ago",
    detail: "0 confirmed injections in 7 days",
  },
  {
    id: "sig-03",
    signal: "Model drift (F1 delta)",
    source: "Claims model monitor",
    asset: "Claims Triage Model",
    state: "breach",
    lastEvent: "38 min ago",
    detail: "F1 down 6.2% vs. validation baseline — threshold is 5%",
  },
  {
    id: "sig-04",
    signal: "Human-review override rate",
    source: "Review console export",
    asset: "Resume Screening Assistant",
    state: "warning",
    lastEvent: "1 h ago",
    detail: "Overrides at 18% this week (baseline 9%)",
  },
  {
    id: "sig-05",
    signal: "Unapproved model usage",
    source: "agentgateway logs",
    asset: "All gateway traffic",
    state: "healthy",
    lastEvent: "5 min ago",
    detail: "All requests routed to approved providers",
  },
  {
    id: "sig-06",
    signal: "Cost anomaly detection",
    source: "agentgateway costs",
    asset: "Marketing Copy Generator",
    state: "healthy",
    lastEvent: "20 min ago",
    detail: "Spend within 1.4σ of trailing 30-day mean",
  },
];

export type Trend = {
  id: string;
  title: string;
  direction: "rising" | "falling";
  window: string;
  summary: string;
};

export const trends: Trend[] = [
  {
    id: "tr-1",
    title: "Guardrail redactions trending up on support traffic",
    direction: "rising",
    window: "Last 14 days",
    summary:
      "PII redactions on the Customer Support Copilot rose 2.4× after the new ticket-import integration. Pattern suggests raw ticket bodies are reaching prompts.",
  },
  {
    id: "tr-2",
    title: "Override rate climbing on resume screening",
    direction: "rising",
    window: "Last 30 days",
    summary:
      "Recruiter overrides doubled since the v2 ranking prompt. May indicate systematic scoring bias — flagged for the next compliance assessment.",
  },
  {
    id: "tr-3",
    title: "Injection attempts declining after WAF rule update",
    direction: "falling",
    window: "Last 7 days",
    summary:
      "Blocked prompt-injection attempts on public-facing bots down 71% following the June ruleset update.",
  },
];

export type Incident = {
  id: string;
  title: string;
  taxonomy: string;
  severity: "sev1" | "sev2" | "sev3" | "sev4";
  asset: string;
  status: "open" | "mitigated" | "closed";
  opened: string;
  owner: string;
  correctiveActions: number;
  complianceRecord: string;
};

export const incidents: Incident[] = [
  {
    id: "INC-2043",
    title: "Claims model drift breached accuracy threshold",
    taxonomy: "Model performance / drift",
    severity: "sev2",
    asset: "Claims Triage Model",
    status: "open",
    opened: "2026-07-02",
    owner: "S. Varga",
    correctiveActions: 2,
    complianceRecord: "EU AI Act Art. 15 — accuracy & robustness",
  },
  {
    id: "INC-2041",
    title: "Support copilot exposed order IDs in chat transcript",
    taxonomy: "Data leakage / PII",
    severity: "sev2",
    asset: "Customer Support Copilot",
    status: "mitigated",
    opened: "2026-06-27",
    owner: "M. Okafor",
    correctiveActions: 3,
    complianceRecord: "GDPR Art. 32 — security of processing",
  },
  {
    id: "INC-2038",
    title: "Shadow AI: unapproved browser extension in Finance",
    taxonomy: "Unauthorized use",
    severity: "sev3",
    asset: "Unregistered",
    status: "closed",
    opened: "2026-06-18",
    owner: "IT Security",
    correctiveActions: 1,
    complianceRecord: "Internal AI Policy §4 — approved tooling",
  },
  {
    id: "INC-2035",
    title: "Hallucinated policy quote sent to customer",
    taxonomy: "Output quality / hallucination",
    severity: "sev3",
    asset: "Customer Support Copilot",
    status: "closed",
    opened: "2026-06-09",
    owner: "Support Engineering",
    correctiveActions: 2,
    complianceRecord: "Internal AI Policy §7 — human oversight",
  },
  {
    id: "INC-2031",
    title: "Vendor model deprecated without notice",
    taxonomy: "Vendor / supply chain",
    severity: "sev4",
    asset: "Marketing Copy Generator",
    status: "closed",
    opened: "2026-05-30",
    owner: "Platform",
    correctiveActions: 1,
    complianceRecord: "Vendor governance — continuity clause",
  },
];

export type EscalationPath = {
  id: string;
  trigger: string;
  tier: string;
  steps: string[];
  sla: string;
};

export const escalationPaths: EscalationPath[] = [
  {
    id: "esc-1",
    trigger: "Sev1 incident on high-risk asset",
    tier: "High-risk",
    steps: [
      "On-call AI lead",
      "Head of Compliance",
      "CISO",
      "Executive sponsor",
    ],
    sla: "15 min / hop",
  },
  {
    id: "esc-2",
    trigger: "Sev2 incident or monitoring breach",
    tier: "High-risk",
    steps: ["Asset owner", "Compliance analyst", "Head of Compliance"],
    sla: "4 h / hop",
  },
  {
    id: "esc-3",
    trigger: "Overdue compliance assessment",
    tier: "Any",
    steps: ["Assignee", "Asset owner", "Compliance analyst"],
    sla: "2 business days / hop",
  },
  {
    id: "esc-4",
    trigger: "Vendor questionnaire unanswered",
    tier: "Any",
    steps: ["Vendor contact", "Procurement", "Head of Compliance"],
    sla: "5 business days / hop",
  },
];

export type SlaItem = {
  id: string;
  item: string;
  kind: string;
  assignee: string;
  due: string;
  remaining: string;
  state: "on-track" | "at-risk" | "overdue";
  autoChase: string;
};

export const slaItems: SlaItem[] = [
  {
    id: "sla-1",
    item: "INC-2043 root cause analysis",
    kind: "Incident follow-up",
    assignee: "S. Varga",
    due: "2026-07-05 17:00",
    remaining: "2 d 4 h",
    state: "on-track",
    autoChase: "Reminder scheduled 24 h before due",
  },
  {
    id: "sla-2",
    item: "Support copilot questionnaire sign-off",
    kind: "Assessment",
    assignee: "Head of Compliance",
    due: "2026-07-04 12:00",
    remaining: "23 h",
    state: "at-risk",
    autoChase: "2 chasers sent — next escalates to asset owner",
  },
  {
    id: "sla-3",
    item: "Acme Cloud AI vendor declaration renewal",
    kind: "Vendor governance",
    assignee: "Procurement",
    due: "2026-06-30 17:00",
    remaining: "Overdue 3 d",
    state: "overdue",
    autoChase: "Escalated to Head of Compliance today",
  },
  {
    id: "sla-4",
    item: "Internal AI Policy annual review",
    kind: "Policy",
    assignee: "Security",
    due: "2026-07-05 09:00",
    remaining: "1 d 20 h",
    state: "on-track",
    autoChase: "No chasers yet",
  },
];

export type AuditEvent = {
  id: string;
  when: string;
  actor: string;
  action: string;
  target: string;
  framework: string;
};

export const auditEvents: AuditEvent[] = [
  {
    id: "evt-1",
    when: "2026-07-03 09:41",
    actor: "M. Okafor",
    action: "Uploaded red-team test report",
    target: "Customer Support Copilot",
    framework: "EU AI Act Art. 15",
  },
  {
    id: "evt-2",
    when: "2026-07-03 08:12",
    actor: "system",
    action: "Monitoring breach opened incident INC-2043",
    target: "Claims Triage Model",
    framework: "NIST AI RMF — Measure",
  },
  {
    id: "evt-3",
    when: "2026-07-02 16:55",
    actor: "J. Lindqvist",
    action: "Signed off limited-risk questionnaire",
    target: "Meeting Summarizer",
    framework: "Internal AI Policy §3",
  },
  {
    id: "evt-4",
    when: "2026-07-02 11:20",
    actor: "S. Varga",
    action: "Updated model card v1.4",
    target: "Claims Triage Model",
    framework: "ISO 42001 A.6",
  },
  {
    id: "evt-5",
    when: "2026-07-01 15:02",
    actor: "Procurement",
    action: "Requested vendor declaration renewal",
    target: "Acme Cloud AI",
    framework: "Vendor governance",
  },
  {
    id: "evt-6",
    when: "2026-07-01 10:44",
    actor: "system",
    action: "Auto-chase reminder sent (SLA at-risk)",
    target: "Support copilot sign-off",
    framework: "Escalation policy",
  },
];

export type VaultDocument = {
  id: string;
  name: string;
  kind: string;
  asset: string;
  uploaded: string;
  uploadedBy: string;
  expires: string | null;
};

export const vaultDocuments: VaultDocument[] = [
  {
    id: "doc-1",
    name: "Red-team report — support copilot (Q2 2026)",
    kind: "Test report",
    asset: "Customer Support Copilot",
    uploaded: "2026-07-03",
    uploadedBy: "M. Okafor",
    expires: "2026-12-31",
  },
  {
    id: "doc-2",
    name: "Claims triage model card v1.4",
    kind: "Model card",
    asset: "Claims Triage Model",
    uploaded: "2026-07-02",
    uploadedBy: "S. Varga",
    expires: null,
  },
  {
    id: "doc-3",
    name: "Anthropic responsible-use declaration",
    kind: "Vendor declaration",
    asset: "Marketing Copy Generator",
    uploaded: "2026-05-12",
    uploadedBy: "Procurement",
    expires: "2027-05-12",
  },
  {
    id: "doc-4",
    name: "Bias evaluation — resume screening pilot",
    kind: "Test report",
    asset: "Resume Screening Assistant",
    uploaded: "2026-06-20",
    uploadedBy: "People Team",
    expires: "2026-09-20",
  },
  {
    id: "doc-5",
    name: "DPIA — customer support AI",
    kind: "Impact assessment",
    asset: "Customer Support Copilot",
    uploaded: "2026-04-02",
    uploadedBy: "Compliance",
    expires: "2027-04-02",
  },
];

export type Vendor = {
  id: string;
  name: string;
  services: string;
  assetsCovered: number;
  questionnaire: "complete" | "in-progress" | "overdue" | "not-sent";
  score: number;
  lastReview: string;
  flags: string[];
};

export const vendors: Vendor[] = [
  {
    id: "ven-1",
    name: "OpenAI",
    services: "Hosted LLM APIs",
    assetsCovered: 3,
    questionnaire: "complete",
    score: 88,
    lastReview: "2026-05-20",
    flags: [],
  },
  {
    id: "ven-2",
    name: "Anthropic",
    services: "Hosted LLM APIs",
    assetsCovered: 2,
    questionnaire: "complete",
    score: 91,
    lastReview: "2026-05-18",
    flags: [],
  },
  {
    id: "ven-3",
    name: "Acme Cloud AI",
    services: "OCR + document extraction",
    assetsCovered: 1,
    questionnaire: "overdue",
    score: 54,
    lastReview: "2025-11-02",
    flags: ["Declaration expired", "No incident SLA"],
  },
  {
    id: "ven-4",
    name: "Google (Vertex AI)",
    services: "Hosted LLM + ML platform",
    assetsCovered: 1,
    questionnaire: "complete",
    score: 86,
    lastReview: "2026-06-01",
    flags: [],
  },
  {
    id: "ven-5",
    name: "SummarizeIt Ltd",
    services: "Meeting transcription add-on",
    assetsCovered: 1,
    questionnaire: "in-progress",
    score: 63,
    lastReview: "2026-06-25",
    flags: ["Sub-processor list incomplete"],
  },
];

export type ReadinessRow = {
  id: string;
  regulation: string;
  applicability: string;
  readiness: number;
  gaps: string;
  deadline: string;
};

export const readiness: ReadinessRow[] = [
  {
    id: "rd-1",
    regulation: "EU AI Act — high-risk obligations",
    applicability: "4 high-risk assets in EU",
    readiness: 74,
    gaps: "Post-market monitoring plan; 2 assets missing conformity docs",
    deadline: "2026-08-02",
  },
  {
    id: "rd-2",
    regulation: "EU AI Act — transparency (Art. 50)",
    applicability: "All customer-facing bots",
    readiness: 92,
    gaps: "Disclosure banner missing on legacy chat widget",
    deadline: "2026-08-02",
  },
  {
    id: "rd-3",
    regulation: "NYC Local Law 144 (AEDT)",
    applicability: "Resume Screening Assistant",
    readiness: 58,
    gaps: "Independent bias audit not yet scheduled",
    deadline: "2026-09-15",
  },
  {
    id: "rd-4",
    regulation: "ISO/IEC 42001 certification",
    applicability: "Org-wide AIMS",
    readiness: 69,
    gaps: "Management review cadence; supplier control A.10",
    deadline: "2027-01-31",
  },
];

export const healthIndex = {
  score: 78,
  delta: +4,
  period: "vs. last quarter",
  components: [
    { label: "Registry coverage", score: 90 },
    { label: "Assessment currency", score: 76 },
    { label: "Monitoring coverage", score: 82 },
    { label: "Incident hygiene", score: 71 },
    { label: "Vendor assurance", score: 68 },
  ],
};
