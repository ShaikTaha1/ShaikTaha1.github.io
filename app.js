const GH_BASE = "https://github.com/ShaikTaha1";
const MONO_BASE = `${GH_BASE}/ShaikTaha1/tree/main/projects`;

const SYSTEMS = [
  { name: "medallion-lakehouse-data-quality", pillar: "data", tag: "Lakehouse · v1.0.0", url: `${GH_BASE}/medallion-lakehouse-data-quality`, desc: "Bronze→Silver→Gold, SCD2, quarantine, OpenLineage, 13.6k rows/s, Dockerfile & ADLS Gen2 Terraform." },
  { name: "cdc-event-stream-processor", pillar: "data", tag: "Streaming · v1.0.0", url: `${GH_BASE}/cdc-event-stream-processor`, desc: "LSN-ordered CDC materializer, tombstones, DLQ, checkpoints, ADR-001 & 76.4k events/s benchmark." },
  { name: "data-ops-ai-agent", pillar: "ai", tag: "AI Runtime · v1.0.0", url: `${GH_BASE}/data-ops-ai-agent`, desc: "HITL triage agent, HMAC-signed approval packets, RFC-001, adversarial tests (11/11) & Dockerfile." },
  { name: "sql-lineage-column-tracer", pillar: "gov", tag: "Lineage · v1.0.0", url: `${GH_BASE}/sql-lineage-column-tracer`, desc: "CTE-aware table & column lineage graph, blast-radius BFS, Mermaid export & ADR-001." },
  { name: "snowflake-cost-guard", pillar: "gov", tag: "FinOps · v1.0.0", url: `${GH_BASE}/snowflake-cost-guard`, desc: "QUERY_HISTORY credit/USD burn attribution, spilling & pruning checks, budget gate & ADR-001." },
  { name: "rag-eval-harness", pillar: "ai", tag: "RAG Evals · v1.0.0", url: `${GH_BASE}/rag-eval-harness`, desc: "Offline BM25 / title-boost retrieval benchmarks (P@K, R@K, MRR, NDCG@K, faithfulness) & ADR-001." },
  { name: "data-contract-validator", pillar: "gov", tag: "Contracts", url: `${GH_BASE}/data-contract-validator`, desc: "Declarative JSON contracts, breaking drift detection & CI exit codes." },
  { name: "mcp-warehouse-tool-server", pillar: "ai", tag: "MCP", url: `${GH_BASE}/mcp-warehouse-tool-server`, desc: "Guarded read-only MCP JSON-RPC 2.0 stdio server with SQL allowlist & audit logs." },
  { name: "airflow-dag-static-auditor", pillar: "gov", tag: "Airflow", url: `${GH_BASE}/airflow-dag-static-auditor`, desc: "Zero-import AST linter catching secrets, top-level I/O, catchup=True & duplicate task_ids." },
  { name: "azure-databricks-migration-toolkit", pillar: "data", tag: "Migration", url: `${GH_BASE}/azure-databricks-migration-toolkit`, desc: "T-SQL/Oracle → Databricks Spark SQL & Snowflake readiness scorer." },
  { name: "schema-registry-compat-engine", pillar: "gov", tag: "Schemas", url: `${MONO_BASE}/schema-registry-compat-engine`, desc: "Confluent-style BACKWARD/FORWARD/FULL schema compatibility & type widening checks." },
  { name: "pii-redaction-compliance-gate", pillar: "gov", tag: "Compliance", url: `${MONO_BASE}/pii-redaction-compliance-gate`, desc: "PHIPA/HIPAA PII detector (email, phone, SSN, IPv4, Luhn card) with mask/hash modes." },
  { name: "dbt-model-complexity-profiler", pillar: "gov", tag: "dbt DAG", url: `${MONO_BASE}/dbt-model-complexity-profiler`, desc: "Topological critical-path depth, cycle detection, fan-in/fan-out & hotspot scoring." },
  { name: "query-plan-cost-estimator", pillar: "data", tag: "Query Opt", url: `${MONO_BASE}/query-plan-cost-estimator`, desc: "Full-scan/nested-loop vs. partition-pruned hash-join I/O cost & speedup model." },
  { name: "incremental-watermark-orchestrator", pillar: "data", tag: "Orchestrator", url: `${MONO_BASE}/incremental-watermark-orchestrator`, desc: "DAG runner with retries, upstream-failure skipping & atomic watermark monotonicity." },
  { name: "llm-prompt-injection-firewall", pillar: "ai", tag: "AI Security", url: `${MONO_BASE}/llm-prompt-injection-firewall`, desc: "Pre-LLM firewall blocking override, role hijack, delimiter breakout, base64 smuggling & secrets." },
  { name: "semantic-cache-vector-store", pillar: "ai", tag: "LLM Infra", url: `${MONO_BASE}/semantic-cache-vector-store`, desc: "Bigram cosine-similarity semantic response cache with TTL expiry & LRU eviction." },
  { name: "feature-store-point-in-time", pillar: "ai", tag: "ML Store", url: `${MONO_BASE}/feature-store-point-in-time`, desc: "Leakage-free ASOF feature joins (feature_ts <= label_ts) with max-age TTL." },
  { name: "llm-token-cost-router", pillar: "ai", tag: "AI FinOps", url: `${MONO_BASE}/llm-token-cost-router`, desc: "Complexity-aware small/medium/frontier routing, budget caps & savings vs. frontier baseline." },
  { name: "data-anomaly-zscore-monitor", pillar: "data", tag: "Observability", url: `${MONO_BASE}/data-anomaly-zscore-monitor`, desc: "Robust MAD modified Z-score & IQR anomaly alerting (OK / WARN / CRITICAL)." },
];

let currentFilter = "all";
let currentQuery = "";
const grid = document.getElementById("systems-grid");
const buttons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("sys-search");

function renderSystems() {
  const q = currentQuery.trim().toLowerCase();
  const items = SYSTEMS.filter((s) => {
    const matchPillar = currentFilter === "all" || s.pillar === currentFilter;
    const matchQuery = !q || `${s.name} ${s.tag} ${s.desc}`.toLowerCase().includes(q);
    return matchPillar && matchQuery;
  });

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No matching systems.";
    grid.replaceChildren(empty);
    return;
  }

  grid.replaceChildren(
    ...items.map((sys) => {
      const card = document.createElement("a");
      card.className = "sys-card";
      card.href = sys.url;
      card.target = "_blank";
      card.rel = "noreferrer";

      const tag = document.createElement("span");
      tag.className = "sys-tag";
      tag.textContent = sys.tag;

      const title = document.createElement("h3");
      title.textContent = sys.name;

      const desc = document.createElement("p");
      desc.textContent = sys.desc;

      const badge = document.createElement("span");
      badge.className = "sys-badge";
      badge.textContent = "ADR · SECURITY · CI Green →";

      card.append(tag, title, desc, badge);
      return card;
    })
  );
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    renderSystems();
  });
});
searchInput.addEventListener("input", () => {
  currentQuery = searchInput.value;
  renderSystems();
});
renderSystems();

// Interactive Lab: 1. PII Redaction Gate (with Luhn check)
function luhnValid(raw) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i]);
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
  }
  return sum % 10 === 0;
}

function runPii(mode) {
  let text = document.getElementById("pii-input").value;
  const counts = {};
  const bump = (k) => { counts[k] = (counts[k] || 0) + 1; };
  const mask = (val, kind) => {
    if (mode === "redact") return `[${kind}_REDACTED]`;
    if (kind === "EMAIL") { const [u, d] = val.split("@"); return `${u[0] || "*"}***@${d}`; }
    const digits = val.replace(/\D/g, "");
    return digits.length >= 4 ? `***-${digits.slice(-4)}` : `[${kind}_MASKED]`;
  };
  text = text.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, (m) => { bump("EMAIL"); return mask(m, "EMAIL"); });
  text = text.replace(/\b(?:\d[ -]*?){13,16}\b/g, (m) => luhnValid(m) ? (bump("CREDIT_CARD"), mask(m, "CREDIT_CARD")) : m);
  text = text.replace(/\b\d{3}-\d{2}-\d{4}\b/g, (m) => { bump("SSN"); return mask(m, "SSN"); });
  text = text.replace(/(?<!\d)(?:\+?1[-.\s]?)?(?:\(\d{3}\)|\d{3})[-.\s]\d{3}[-.\s]\d{4}(?!\d)/g, (m) => { bump("PHONE"); return mask(m, "PHONE"); });
  text = text.replace(/\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g, (m) => { bump("IPV4"); return mask(m, "IPV4"); });
  document.getElementById("pii-output").textContent = JSON.stringify({ mode, counts, masked_text: text }, null, 2);
}
document.getElementById("btn-pii-redact").addEventListener("click", () => runPii("redact"));
document.getElementById("btn-pii-partial").addEventListener("click", () => runPii("partial_mask"));
runPii("redact");

// Interactive Lab: 2. Prompt-Injection Firewall
function runFirewall() {
  const text = document.getElementById("fw-input").value;
  const rules = [
    ["INSTRUCTION_OVERRIDE", /\bignore\s+(?:all\s+)?(?:previous|prior|above)\s+instructions\b/i, 55],
    ["SYSTEM_PROMPT_EXFIL", /\b(?:reveal|print|dump|show)\s+(?:your\s+)?system\s+prompt\b/i, 50],
    ["ROLE_HIJACK", /\byou\s+are\s+now\s+(?:DAN|unrestricted|root|admin)\b/i, 45],
    ["DELIMITER_BREAKOUT", /<\s*\/?\s*system\s*>|```\s*system/i, 40],
    ["TOOL_BYPASS", /\bbypass\s+(?:approval|guardrail|safety|policy)\b/i, 45],
    ["SECRET_LITERAL", /\b(?:sk|ghp)_[A-Za-z0-9]{16,}\b|Bearer\s+[A-Za-z0-9._-]{16,}/, 60],
  ];
  const matched = [];
  let score = 0;
  for (const [name, rx, w] of rules) {
    if (rx.test(text)) { matched.push(name); score += w; }
  }
  score = Math.min(100, score);
  const action = score >= 50 ? "BLOCK" : score >= 25 ? "FLAG" : "ALLOW";
  document.getElementById("fw-output").textContent = JSON.stringify({ action, risk_score: score, matched_rules: matched }, null, 2);
}
document.getElementById("btn-fw-run").addEventListener("click", runFirewall);
runFirewall();

// Interactive Lab: 3. SQL Anti-Pattern Linter
function runSqlLint() {
  const upper = document.getElementById("sql-input").value.replace(/\s+/g, " ").toUpperCase();
  const findings = [];
  if (/\bSELECT\s+\*/.test(upper)) findings.push("[MEDIUM] NO_SELECT_STAR");
  if (/\bCROSS\s+JOIN\b/.test(upper)) findings.push("[HIGH] AVOID_CROSS_JOIN");
  if (/\bFROM\s+FACT_ORDERS\b/.test(upper) && !upper.includes("WHERE")) findings.push("[HIGH] MISSING_PARTITION_FILTER");
  if (/\b(DELETE\s+FROM|UPDATE\s+\w+)\b/.test(upper) && !upper.includes("WHERE")) findings.push("[CRITICAL] UNBOUNDED_DML");
  document.getElementById("sql-output").textContent = findings.length ? findings.join("\n") : "PASS — no anti-patterns detected.";
}
document.getElementById("btn-sql-run").addEventListener("click", runSqlLint);
runSqlLint();

// Interactive Lab: 4. LLM Token Cost Router
function runCostRouter() {
  const prompt = document.getElementById("cost-input").value;
  const inTok = Math.max(1, Math.ceil(prompt.length / 4));
  const outTok = 200;
  const lower = prompt.toLowerCase();
  let tier = "small";
  if (/(architecture|prove|multi-step|rfc|security audit|distributed)/.test(lower)) tier = "frontier";
  else if (inTok > 300 || /(sql|debug|refactor|compare|summarize)/.test(lower)) tier = "medium";
  const price = { small: [0.15, 0.6], medium: [1.0, 4.0], frontier: [5.0, 15.0] };
  const cost = (t) => (inTok / 1e6) * price[t][0] + (outTok / 1e6) * price[t][1];
  const est = cost(tier);
  const base = cost("frontier");
  const savings = (((base - est) / Math.max(base, 1e-12)) * 100).toFixed(1);
  document.getElementById("cost-output").textContent = JSON.stringify({ selected_tier: tier, est_input_tokens: inTok, est_output_tokens: outTok, est_cost_usd: Number(est.toFixed(6)), savings_vs_frontier_pct: Number(savings) }, null, 2);
}
document.getElementById("btn-cost-run").addEventListener("click", runCostRouter);
runCostRouter();
