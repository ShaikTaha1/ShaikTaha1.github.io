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
  { name: "data-anomaly-zscore-monitor", pillar: "dist", tag: "Observability", url: `${MONO_BASE}/data-anomaly-zscore-monitor`, desc: "Robust MAD modified Z-score & IQR anomaly alerting (OK / WARN / CRITICAL)." },
  { name: "consistent-hash-ring", pillar: "dist", tag: "Distributed", url: `${MONO_BASE}/consistent-hash-ring`, desc: "BLAKE2b virtual-node consistent hashing ring with minimal key rebalance." },
  { name: "token-bucket-rate-limiter", pillar: "dist", tag: "Distributed", url: `${MONO_BASE}/token-bucket-rate-limiter`, desc: "Burst-aware token-bucket rate limiter with retry_after_sec calculation." },
  { name: "bloom-filter-dedup-engine", pillar: "dist", tag: "Distributed", url: `${MONO_BASE}/bloom-filter-dedup-engine`, desc: "Bit-packed Bloom filter using SHA-256 + BLAKE2b double hashing." },
  { name: "lsm-memtable-compactor", pillar: "dist", tag: "Storage", url: `${MONO_BASE}/lsm-memtable-compactor`, desc: "Mini LSM-tree with WAL, sorted MemTable flush, SSTables & tombstone compaction." },
  { name: "circuit-breaker-resilience", pillar: "dist", tag: "Resilience", url: `${MONO_BASE}/circuit-breaker-resilience`, desc: "CLOSED/OPEN/HALF_OPEN circuit breaker preventing cascading failures." },
  { name: "parquet-partition-compactor", pillar: "data", tag: "Lakehouse", url: `${MONO_BASE}/parquet-partition-compactor`, desc: "First-fit decreasing bin-packing planner for small Parquet/Delta files." },
  { name: "scd-type-strategy-engine", pillar: "data", tag: "Warehouse", url: `${MONO_BASE}/scd-type-strategy-engine`, desc: "Unified SCD Type 1 / Type 2 / Type 4 merge engine with SHA-256 hash diffs." },
  { name: "fx-multi-currency-normalizer", pillar: "data", tag: "Finance", url: `${MONO_BASE}/fx-multi-currency-normalizer`, desc: "Decimal-safe ASOF multi-currency conversion to USD without float drift." },
  { name: "data-retention-gdpr-eraser", pillar: "gov", tag: "Compliance", url: `${MONO_BASE}/data-retention-gdpr-eraser`, desc: "Cascading GDPR/PHIPA erasure with SHA-256 hashed proof receipt." },
  { name: "openlineage-event-validator", pillar: "gov", tag: "Lineage", url: `${MONO_BASE}/openlineage-event-validator`, desc: "Strict OpenLineage RunEvent envelope, lifecycle & facet validator." },
  { name: "slo-error-budget-tracker", pillar: "dist", tag: "SRE", url: `${MONO_BASE}/slo-error-budget-tracker`, desc: "Google SRE burn-rate alerting (14.4x page / 6x warn) for SLO targets." },
  { name: "prometheus-metrics-emitter", pillar: "dist", tag: "Telemetry", url: `${MONO_BASE}/prometheus-metrics-emitter`, desc: "Zero-dep Prometheus text-exposition counter & gauge registry." },
  { name: "incident-correlation-engine", pillar: "dist", tag: "AIOps", url: `${MONO_BASE}/incident-correlation-engine`, desc: "Topology-aware alert storm correlator isolating upstream root causes." },
  { name: "psi-feature-drift-detector", pillar: "ai", tag: "ML Drift", url: `${MONO_BASE}/psi-feature-drift-detector`, desc: "Population Stability Index (PSI) distribution-shift monitor." },
  { name: "snowflake-clustering-advisor", pillar: "gov", tag: "FinOps", url: `${MONO_BASE}/snowflake-clustering-advisor`, desc: "SQL WHERE/AND predicate miner ranking candidate clustering keys." },
  { name: "hybrid-rrf-search-engine", pillar: "ai", tag: "RAG", url: `${MONO_BASE}/hybrid-rrf-search-engine`, desc: "Reciprocal Rank Fusion (k=60) combining lexical and dense rankings." },
  { name: "chunking-ablation-bench", pillar: "ai", tag: "RAG", url: `${MONO_BASE}/chunking-ablation-bench`, desc: "Sliding-window chunker measuring overlap coverage & token duplication." },
  { name: "agent-trace-replay-harness", pillar: "ai", tag: "AI Evals", url: `${MONO_BASE}/agent-trace-replay-harness`, desc: "Golden-trace tool-call regression detector for AI agent updates." },
  { name: "citation-grounding-verifier", pillar: "ai", tag: "AI Safety", url: `${MONO_BASE}/citation-grounding-verifier`, desc: "Blocks hallucinated numeric claims absent from tool-returned evidence." },
  { name: "yaml-odcs-contract-parser", pillar: "gov", tag: "Contracts", url: `${MONO_BASE}/yaml-odcs-contract-parser`, desc: "Zero-dep ODCS YAML-subset schema parser for owners & columns." },
  { name: "raft-leader-election", pillar: "dist", tag: "Consensus", url: `${MONO_BASE}/raft-leader-election`, desc: "Raft term & strict majority quorum election state machine." },
  { name: "vector-clock-causality", pillar: "dist", tag: "Distributed", url: `${MONO_BASE}/vector-clock-causality`, desc: "Vector clock tick, merge & happens-before/concurrent detector." },
  { name: "hyperloglog-cardinality", pillar: "dist", tag: "Probabilistic", url: `${MONO_BASE}/hyperloglog-cardinality`, desc: "Constant-memory HyperLogLog distinct-count estimator." },
  { name: "count-min-sketch", pillar: "dist", tag: "Probabilistic", url: `${MONO_BASE}/count-min-sketch`, desc: "Sub-linear Count-Min Sketch heavy-hitter frequency estimator." },
  { name: "outbox-idempotency-engine", pillar: "dist", tag: "Reliability", url: `${MONO_BASE}/outbox-idempotency-engine`, desc: "Transactional outbox publisher with TTL idempotency keys." },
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

// Interactive Lab: 5. Bloom Filter Sizing Calculator
function runBloom() {
  const n = Math.max(10, Number(document.getElementById("bf-n").value) || 1000000);
  const p = Math.min(0.5, Math.max(0.0001, Number(document.getElementById("bf-p").value) || 0.01));
  const m = Math.ceil((-n * Math.log(p)) / (Math.LN2 * Math.LN2));
  const k = Math.max(1, Math.round((m / n) * Math.LN2));
  const kb = (m / 8 / 1024).toFixed(1);
  document.getElementById("bf-output").textContent = JSON.stringify({ expected_items: n, target_fp_rate: p, optimal_bits_m: m, hash_functions_k: k, ram_kb: Number(kb) }, null, 2);
}
document.getElementById("btn-bf-run").addEventListener("click", runBloom);
runBloom();

// Interactive Lab: 6. SRE SLO Burn-Rate Simulator
function runSlo() {
  const sloPct = Math.min(99.999, Math.max(90, Number(document.getElementById("slo-target").value) || 99.9));
  const good = Math.min(1000, Math.max(0, Number(document.getElementById("slo-good").value) || 985));
  const allowedBad = 1 - sloPct / 100;
  const badRate = (1000 - good) / 1000;
  const burn = badRate / allowedBad;
  const alert = burn >= 14.4 ? "CRITICAL_PAGE" : burn >= 6.0 ? "TICKET_WARN" : "OK";
  document.getElementById("slo-output").textContent = JSON.stringify({ sli_pct: Number((good / 10).toFixed(2)), burn_rate_x: Number(burn.toFixed(2)), budget_remaining_pct: Number(Math.max(0, (1 - burn) * 100).toFixed(1)), alert }, null, 2);
}
document.getElementById("btn-slo-run").addEventListener("click", runSlo);
runSlo();

// Interactive Lab: 7. Hash Ring Rebalance Estimator
function runHashRing() {
  const n = Math.max(1, Number(document.getElementById("hr-n").value) || 3);
  const add = Math.max(1, Number(document.getElementById("hr-add").value) || 1);
  const total = n + add;
  const consistentMoved = ((add / total) * 100).toFixed(1);
  const moduloMoved = ((1 - 1 / total) * 100).toFixed(1);
  document.getElementById("hr-output").textContent = JSON.stringify({ shards_before: n, shards_after: total, consistent_ring_moved_pct: Number(consistentMoved), naive_modulo_moved_pct: Number(moduloMoved) }, null, 2);
}
document.getElementById("btn-hr-run").addEventListener("click", runHashRing);
runHashRing();
