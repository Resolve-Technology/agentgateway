import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Download,
  FileText,
  Plus,
  Send,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  PageHeader,
  Panel,
  StatusBanner,
  Tooltip,
} from "../../components/Primitives";
import {
  aiAssets,
  auditEvents,
  escalationPaths,
  frameworks,
  healthIndex,
  incidents,
  monitoringSignals,
  questionnaires,
  readiness,
  slaItems,
  trends,
  vaultDocuments,
  vendors,
  type RiskTier,
} from "./mockData";

function PrototypeBanner() {
  return (
    <StatusBanner state="info" title="Prototype preview">
      This governance module is a UI prototype. All data shown is mocked and
      actions are not wired to the gateway.
    </StatusBanner>
  );
}

function MockAction(props: { children: ReactNode; primary?: boolean }) {
  return (
    <Tooltip content="Prototype only — not wired up yet">
      <button
        className={props.primary ? "button primary" : "button"}
        type="button"
      >
        {props.children}
      </button>
    </Tooltip>
  );
}

function StatTile(props: {
  label: string;
  value: string;
  hint?: string;
  tone?: "ok" | "warn" | "bad";
}) {
  return (
    <div className={`gov-stat${props.tone ? ` ${props.tone}` : ""}`}>
      <span className="gov-stat-value">{props.value}</span>
      <span className="gov-stat-label">{props.label}</span>
      {props.hint ? <span className="gov-stat-hint">{props.hint}</span> : null}
    </div>
  );
}

function ProgressBar(props: { value: number; tone?: "ok" | "warn" | "bad" }) {
  const tone =
    props.tone ??
    (props.value >= 80 ? "ok" : props.value >= 60 ? "warn" : "bad");
  return (
    <div className="gov-progress">
      <div
        className={`gov-progress-fill ${tone}`}
        style={{ width: `${Math.min(100, Math.max(0, props.value))}%` }}
      />
    </div>
  );
}

const tierLabels: Record<RiskTier, string> = {
  prohibited: "Prohibited",
  high: "High risk",
  limited: "Limited risk",
  minimal: "Minimal risk",
};

function TierBadge(props: { tier: RiskTier }) {
  return (
    <span className={`badge gov-tier ${props.tier}`}>
      {tierLabels[props.tier]}
    </span>
  );
}

function StateBadge(props: {
  tone: "ok" | "warn" | "bad" | "muted";
  children: ReactNode;
}) {
  return (
    <span className={`badge gov-state ${props.tone}`}>{props.children}</span>
  );
}

export function GovRegistryPage() {
  const active = aiAssets.filter((asset) => asset.status !== "retired");
  const highRisk = active.filter((asset) => asset.tier === "high");
  return (
    <div className="page-stack">
      <PageHeader
        title="AI Asset Registry"
        description="Central inventory of all AI deployments: type, owner, vendor, data processed, jurisdiction, and risk tier."
        actions={
          <MockAction primary>
            <Plus size={16} />
            Register asset
          </MockAction>
        }
      />
      <PrototypeBanner />
      <div className="gov-stat-grid">
        <StatTile label="Registered assets" value={String(aiAssets.length)} />
        <StatTile
          label="High-risk assets"
          value={String(highRisk.length)}
          tone="warn"
          hint="Subject to EU AI Act high-risk obligations"
        />
        <StatTile label="Active" value={String(active.length)} tone="ok" />
        <StatTile
          label="Vendors involved"
          value={String(new Set(aiAssets.map((asset) => asset.vendor)).size)}
        />
      </div>
      <Panel>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Asset</th>
                <th>Type</th>
                <th>Owner</th>
                <th>Vendor</th>
                <th>Data processed</th>
                <th>Jurisdiction</th>
                <th>Tier</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {aiAssets.map((asset) => (
                <tr key={asset.id}>
                  <td className="strong">{asset.name}</td>
                  <td>{asset.type}</td>
                  <td>{asset.owner}</td>
                  <td>{asset.vendor}</td>
                  <td>
                    <div className="gov-chip-row">
                      {asset.dataProcessed.map((item) => (
                        <span className="badge" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>{asset.jurisdiction}</td>
                  <td>
                    <TierBadge tier={asset.tier} />
                  </td>
                  <td>
                    <StateBadge
                      tone={
                        asset.status === "active"
                          ? "ok"
                          : asset.status === "pilot"
                            ? "warn"
                            : "muted"
                      }
                    >
                      {asset.status}
                    </StateBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

export function GovAssessmentsPage() {
  return (
    <div className="page-stack">
      <PageHeader
        title="Compliance Assessment"
        description="Framework checklists, adaptive questionnaires for non-integrated AI, and sign-off workflows."
        actions={
          <MockAction primary>
            <Plus size={16} />
            Start assessment
          </MockAction>
        }
      />
      <PrototypeBanner />
      <Panel>
        <div className="section-heading compact">
          <h3>Framework checklists</h3>
          <p>Control coverage per framework, by risk scope.</p>
        </div>
        <div className="gov-framework-list">
          {frameworks.map((fw) => {
            const pct = Math.round((fw.satisfied / fw.totalControls) * 100);
            return (
              <div className="gov-framework" key={fw.id}>
                <div className="gov-framework-head">
                  <div>
                    <strong>{fw.name}</strong>
                    <small>{fw.scope}</small>
                  </div>
                  <span className="gov-framework-pct">{pct}%</span>
                </div>
                <ProgressBar value={pct} />
                <div className="gov-framework-meta">
                  <span>
                    {fw.satisfied}/{fw.totalControls} controls satisfied ·{" "}
                    {fw.inProgress} in progress
                  </span>
                  <span>
                    Owner {fw.owner} · next review {fw.nextReview}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Panel>
      <Panel>
        <div className="section-heading compact">
          <h3>Questionnaires &amp; sign-off</h3>
          <p>
            Adaptive questionnaires generated by asset type and tier, with
            approval workflow state.
          </p>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Asset</th>
                <th>Questionnaire</th>
                <th>Progress</th>
                <th>Assignee</th>
                <th>Due</th>
                <th>Sign-off</th>
              </tr>
            </thead>
            <tbody>
              {questionnaires.map((q) => (
                <tr key={q.id}>
                  <td className="strong">{q.asset}</td>
                  <td>{q.kind}</td>
                  <td className="gov-progress-cell">
                    <ProgressBar value={q.progress} />
                    <span>{q.progress}%</span>
                  </td>
                  <td>{q.assignee}</td>
                  <td>{q.due}</td>
                  <td>
                    <StateBadge
                      tone={
                        q.signOff === "approved"
                          ? "ok"
                          : q.signOff === "awaiting"
                            ? "warn"
                            : q.signOff === "changes-requested"
                              ? "bad"
                              : "muted"
                      }
                    >
                      {q.signOff.replace("-", " ")}
                    </StateBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

export function GovMonitoringPage() {
  const breaches = monitoringSignals.filter((s) => s.state === "breach");
  const warnings = monitoringSignals.filter((s) => s.state === "warning");
  return (
    <div className="page-stack">
      <PageHeader
        title="Continuous Monitoring"
        description="Real-time signals from integrated AI systems and trend detection for emerging non-compliance patterns."
      />
      <PrototypeBanner />
      <div className="gov-stat-grid">
        <StatTile
          label="Signals tracked"
          value={String(monitoringSignals.length)}
        />
        <StatTile
          label="Active breaches"
          value={String(breaches.length)}
          tone="bad"
        />
        <StatTile
          label="Warnings"
          value={String(warnings.length)}
          tone="warn"
        />
        <StatTile
          label="Assets covered"
          value="7 of 8"
          hint="Legacy Churn Predictor retired"
        />
      </div>
      <Panel>
        <div className="section-heading compact">
          <h3>Live signals</h3>
          <p>Streaming from gateway guardrails, logs, and model monitors.</p>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Signal</th>
                <th>Source</th>
                <th>Asset</th>
                <th>Status</th>
                <th>Last event</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              {monitoringSignals.map((signal) => (
                <tr key={signal.id}>
                  <td className="strong">{signal.signal}</td>
                  <td>{signal.source}</td>
                  <td>{signal.asset}</td>
                  <td>
                    <StateBadge
                      tone={
                        signal.state === "healthy"
                          ? "ok"
                          : signal.state === "warning"
                            ? "warn"
                            : "bad"
                      }
                    >
                      {signal.state}
                    </StateBadge>
                  </td>
                  <td>{signal.lastEvent}</td>
                  <td className="gov-detail-cell">{signal.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <Panel>
        <div className="section-heading compact">
          <h3>Emerging patterns</h3>
          <p>Trend detection over rolling windows.</p>
        </div>
        <div className="gov-trend-list">
          {trends.map((trend) => (
            <div className="gov-trend" key={trend.id}>
              <div
                className={`gov-trend-icon ${trend.direction === "rising" ? "bad" : "ok"}`}
              >
                {trend.direction === "rising" ? (
                  <ArrowUpRight size={16} />
                ) : (
                  <ArrowDownRight size={16} />
                )}
              </div>
              <div>
                <strong>{trend.title}</strong>
                <small>{trend.window}</small>
                <p>{trend.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

export function GovIncidentsPage() {
  const open = incidents.filter((incident) => incident.status !== "closed");
  return (
    <div className="page-stack">
      <PageHeader
        title="Incident Management"
        description="Incident intake, taxonomy and severity classification, root cause analysis, and corrective actions linked to compliance records."
        actions={
          <MockAction primary>
            <AlertTriangle size={16} />
            Report incident
          </MockAction>
        }
      />
      <PrototypeBanner />
      <div className="gov-stat-grid">
        <StatTile
          label="Open incidents"
          value={String(open.length)}
          tone="warn"
        />
        <StatTile label="Closed this quarter" value="3" tone="ok" />
        <StatTile label="Median time to mitigate" value="9 h" />
        <StatTile
          label="Corrective actions pending"
          value="5"
          hint="Across open and mitigated incidents"
        />
      </div>
      <Panel>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Incident</th>
                <th>Taxonomy</th>
                <th>Severity</th>
                <th>Asset</th>
                <th>Status</th>
                <th>Owner</th>
                <th>Corrective actions</th>
                <th>Compliance record</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((incident) => (
                <tr key={incident.id}>
                  <td className="mono">{incident.id}</td>
                  <td className="strong">{incident.title}</td>
                  <td>{incident.taxonomy}</td>
                  <td>
                    <span className={`badge gov-sev ${incident.severity}`}>
                      {incident.severity.toUpperCase()}
                    </span>
                  </td>
                  <td>{incident.asset}</td>
                  <td>
                    <StateBadge
                      tone={
                        incident.status === "open"
                          ? "bad"
                          : incident.status === "mitigated"
                            ? "warn"
                            : "ok"
                      }
                    >
                      {incident.status}
                    </StateBadge>
                  </td>
                  <td>{incident.owner}</td>
                  <td>{incident.correctiveActions}</td>
                  <td className="gov-detail-cell">
                    {incident.complianceRecord}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <Panel>
        <div className="section-heading compact">
          <h3>Root cause analysis templates</h3>
          <p>Structured RCA formats by incident taxonomy.</p>
        </div>
        <div className="gov-chip-row">
          {[
            "Model performance / drift",
            "Data leakage / PII",
            "Output quality / hallucination",
            "Unauthorized use",
            "Vendor / supply chain",
            "Security / prompt injection",
          ].map((template) => (
            <MockAction key={template}>
              <FileText size={14} />
              {template}
            </MockAction>
          ))}
        </div>
      </Panel>
    </div>
  );
}

export function GovEscalationsPage() {
  return (
    <div className="page-stack">
      <PageHeader
        title="Escalation & Workflow"
        description="Configurable escalation paths by severity and tier, with SLA countdowns and auto-chase communications."
        actions={
          <MockAction primary>
            <Plus size={16} />
            New escalation path
          </MockAction>
        }
      />
      <PrototypeBanner />
      <Panel>
        <div className="section-heading compact">
          <h3>Escalation paths</h3>
          <p>Who gets pulled in, in what order, and how fast.</p>
        </div>
        <div className="gov-escalation-list">
          {escalationPaths.map((path) => (
            <div className="gov-escalation" key={path.id}>
              <div className="gov-escalation-head">
                <strong>{path.trigger}</strong>
                <span className="badge">{path.tier}</span>
                <span className="gov-escalation-sla">SLA: {path.sla}</span>
              </div>
              <div className="gov-escalation-steps">
                {path.steps.map((step, index) => (
                  <span className="gov-escalation-step" key={step}>
                    <span className="gov-step-index">{index + 1}</span>
                    {step}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel>
        <div className="section-heading compact">
          <h3>SLA countdown</h3>
          <p>Open obligations with automatic chaser communications.</p>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Kind</th>
                <th>Assignee</th>
                <th>Due</th>
                <th>Remaining</th>
                <th>State</th>
                <th>Auto-chase</th>
              </tr>
            </thead>
            <tbody>
              {slaItems.map((item) => (
                <tr key={item.id}>
                  <td className="strong">{item.item}</td>
                  <td>{item.kind}</td>
                  <td>{item.assignee}</td>
                  <td>{item.due}</td>
                  <td className="mono">{item.remaining}</td>
                  <td>
                    <StateBadge
                      tone={
                        item.state === "on-track"
                          ? "ok"
                          : item.state === "at-risk"
                            ? "warn"
                            : "bad"
                      }
                    >
                      {item.state.replace("-", " ")}
                    </StateBadge>
                  </td>
                  <td className="gov-detail-cell">{item.autoChase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

export function GovEvidencePage() {
  return (
    <div className="page-stack">
      <PageHeader
        title="Evidence & Audit Trail"
        description="Log of all compliance activities, a document vault for reports and declarations, and regulatory inspection packs."
        actions={
          <MockAction primary>
            <Download size={16} />
            Generate inspection pack
          </MockAction>
        }
      />
      <PrototypeBanner />
      <Panel>
        <div className="section-heading compact">
          <h3>Compliance activity log</h3>
          <p>Immutable record of governance actions across the program.</p>
        </div>
        <div className="gov-audit-list">
          {auditEvents.map((event) => (
            <div className="gov-audit-event" key={event.id}>
              <span className="gov-audit-when mono">{event.when}</span>
              <div>
                <strong>{event.action}</strong>
                <small>
                  {event.actor} · {event.target} · {event.framework}
                </small>
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel>
        <div className="section-heading compact">
          <h3>Document vault</h3>
          <p>
            Test reports, model cards, vendor declarations, and assessments.
          </p>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Document</th>
                <th>Kind</th>
                <th>Asset</th>
                <th>Uploaded</th>
                <th>By</th>
                <th>Expires</th>
              </tr>
            </thead>
            <tbody>
              {vaultDocuments.map((doc) => (
                <tr key={doc.id}>
                  <td className="strong">{doc.name}</td>
                  <td>
                    <span className="badge">{doc.kind}</span>
                  </td>
                  <td>{doc.asset}</td>
                  <td>{doc.uploaded}</td>
                  <td>{doc.uploadedBy}</td>
                  <td>{doc.expires ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

export function GovVendorsPage() {
  return (
    <div className="page-stack">
      <PageHeader
        title="Vendor Governance"
        description="Third-party AI due diligence questionnaires and AI scoring for vendor compliance."
        actions={
          <MockAction primary>
            <Send size={16} />
            Send questionnaire
          </MockAction>
        }
      />
      <PrototypeBanner />
      <div className="gov-stat-grid">
        <StatTile label="AI vendors" value={String(vendors.length)} />
        <StatTile
          label="Avg. compliance score"
          value={String(
            Math.round(
              vendors.reduce((sum, vendor) => sum + vendor.score, 0) /
                vendors.length,
            ),
          )}
        />
        <StatTile label="Questionnaires overdue" value="1" tone="bad" />
        <StatTile label="Open flags" value="3" tone="warn" />
      </div>
      <Panel>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Services</th>
                <th>Assets covered</th>
                <th>Due diligence</th>
                <th>Compliance score</th>
                <th>Last review</th>
                <th>Flags</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <tr key={vendor.id}>
                  <td className="strong">{vendor.name}</td>
                  <td>{vendor.services}</td>
                  <td>{vendor.assetsCovered}</td>
                  <td>
                    <StateBadge
                      tone={
                        vendor.questionnaire === "complete"
                          ? "ok"
                          : vendor.questionnaire === "in-progress"
                            ? "warn"
                            : vendor.questionnaire === "overdue"
                              ? "bad"
                              : "muted"
                      }
                    >
                      {vendor.questionnaire.replace("-", " ")}
                    </StateBadge>
                  </td>
                  <td className="gov-progress-cell">
                    <ProgressBar value={vendor.score} />
                    <span>{vendor.score}</span>
                  </td>
                  <td>{vendor.lastReview}</td>
                  <td>
                    {vendor.flags.length === 0 ? (
                      <span className="muted-copy">None</span>
                    ) : (
                      <div className="gov-chip-row">
                        {vendor.flags.map((flag) => (
                          <span className="badge warn" key={flag}>
                            {flag}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

export function GovReportingPage() {
  return (
    <div className="page-stack">
      <PageHeader
        title="Reporting"
        description="Compliance dashboards, the AI Governance Health Index, and regulatory readiness mapping."
        actions={
          <MockAction>
            <Download size={16} />
            Export board report
          </MockAction>
        }
      />
      <PrototypeBanner />
      <div className="gov-report-grid">
        <Panel className="gov-health-panel">
          <div className="section-heading compact">
            <h3>AI Governance Health Index</h3>
            <p>Composite score across the governance program.</p>
          </div>
          <div className="gov-health-score">
            <span className="gov-health-value">{healthIndex.score}</span>
            <span className="gov-health-delta">
              {healthIndex.delta >= 0 ? "+" : ""}
              {healthIndex.delta} {healthIndex.period}
            </span>
          </div>
          <div className="gov-health-components">
            {healthIndex.components.map((component) => (
              <div className="gov-health-component" key={component.label}>
                <span>{component.label}</span>
                <ProgressBar value={component.score} />
                <span className="mono">{component.score}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <div className="section-heading compact">
            <h3>Regulatory readiness mapping</h3>
            <p>Where the program stands against upcoming obligations.</p>
          </div>
          <div className="gov-readiness-list">
            {readiness.map((row) => (
              <div className="gov-readiness" key={row.id}>
                <div className="gov-readiness-head">
                  <strong>{row.regulation}</strong>
                  <span className="mono">{row.readiness}%</span>
                </div>
                <ProgressBar value={row.readiness} />
                <small>
                  {row.applicability} · deadline {row.deadline}
                </small>
                <p>Gaps: {row.gaps}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
