const GH_BASE = "https://github.com/ShaikTaha1";
const MONO_BASE = `${GH_BASE}/ShaikTaha1/tree/main/projects`;

const SYSTEMS = [
  { name: "medallion-lakehouse-data-quality", pillar: "data", tag: "Lakehouse · v1.0.0", url: `${GH_BASE}/medallion-lakehouse-data-quality`, desc: "Idempotent Bronze→Silver→Gold, SCD2, quarantine, 6 DQ gates, ADR-001, 13.6k rows/s, Dockerfile & Terraform." },
  { name: "cdc-event-stream-processor", pillar: "data", tag: "Streaming · v1.0.0", url: `${GH_BASE}/cdc-event-stream-processor`, desc: "LSN-ordered CDC materializer, tombstones, DLQ, checkpoints, ADR-001 & 76.4k events/s benchmark." },
  { name: "data-ops-ai-agent", pillar: "ai", tag: "AI Runtime · v1.0.0", url: `${GH_BASE}/data-ops-ai-agent`, desc: "HITL-gated incident triage agent, RFC-001 threat model, adversarial tests (10/10) & Dockerfile." },
  { name: "sql-lineage-column-tracer", pillar: "gov", tag: "Lineage · v1.0.0", url: `${GH_BASE}/sql-lineage-column-tracer`, desc: "CTE-aware table & column lineage graph, blast-radius BFS, Mermaid export & ADR-001." },
  { name: "snowflake-cost-guard", pillar: "gov", tag: "FinOps · v1.0.0", url: `${GH_BASE}/snowflake-cost-guard`, desc: "QUERY_HISTORY credit/USD burn attribution, spilling & pruning checks, budget gate & ADR-001." },
  { name: "rag-eval-harness", pillar: "ai", tag: "RAG Evals · v1.0.0", url: `${GH_BASE}/rag-eval-harness`, desc: "Offline BM25 / title-boost retrieval benchmarks (P@K, R@K, MRR, NDCG@K, faithfulness) & ADR-001." },
  { name: "data-contract-validator", pillar: "gov", tag: "Contracts", url: `${GH_BASE}/data-contract-validator`, desc: "Declarative JSON contracts, breaking drift detection & CI exit codes." },
  { name: "mcp-warehouse-tool-server", pillar: "ai", tag: "MCP", url: `${MONO_BASE}/mcp-warehouse-tool-server`, desc: "Guarded read-only MCP JSON-RPC 2.0 stdio server with SQL allowlist & audit logs." },
  { name: "airflow-dag-static-auditor", pillar: "gov", tag: "Airflow", url: `${MONO_BASE}/airflow-dag-static-auditor`, desc: "Zero-import AST linter catching secrets, top-level I/O, catchup=True & duplicate task_ids." },
  { name: "azure-databricks-migration-toolkit", pillar: "data", tag: "Migration", url: `${MONO_BASE}/azure-databricks-migration-toolkit`, desc: "T-SQL/Oracle → Databricks Spark SQL & Snowflake readiness scorer." },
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

const grid = document.getElementById("systems-grid");
const buttons = document.querySelectorAll(".filter-btn");

function render(filter = "all") {
  const items = filter === "all" ? SYSTEMS : SYSTEMS.filter((s) => s.pillar === filter);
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
      badge.textContent = "CI Passing · Zero Runtime Deps →";

      card.append(tag, title, desc, badge);
      return card;
    })
  );
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    render(btn.dataset.filter);
  });
});

render();
