export interface IncidentCase {
  id: string;
  shortLabel: string;
  containerName: string;
  containerId: string;
  image: string;
  timestamp: string;
  exitCode: number;
  oomKilled: boolean;
  memoryLimit: string;
  category: string;
  latencySec: string;
  latencyMs: string;
  engine: string;
  usedFallback: boolean;
  reportFile: string;
  rawBytes: number;
  cleanBytes: number;
  daemonTrace: string[];
  rawCriLine: string;
  sanitizedLog: string;
  bm25Match: string;
  rcaSummary: string;
  rcaDiagnosis: string;
  remediationNote: string;
  remediationCmd: string;
  rawMarkdown: string;
}

export interface CategoryMetric {
  category: string;
  samples: number;
  meanLatencySec: number;
  minLatencySec: number;
  maxLatencySec: number;
  slmCount: number;
  fallbackCount: number;
  rawBytes: number;
  cleanBytes: number;
  reductionPct: string;
}

export interface ModuleSpec {
  module: string;
  role: string;
  title: string;
  detail: string;
}

export const categoryMetrics: CategoryMetric[] = [
  {
    category: 'Port Collision',
    samples: 2,
    meanLatencySec: 20.66,
    minLatencySec: 20.14,
    maxLatencySec: 21.18,
    slmCount: 0,
    fallbackCount: 2,
    rawBytes: 592,
    cleanBytes: 271,
    reductionPct: '54.22%',
  },
  {
    category: 'Dependency Timeout',
    samples: 4,
    meanLatencySec: 13.19,
    minLatencySec: 10.33,
    maxLatencySec: 18.0,
    slmCount: 3,
    fallbackCount: 1,
    rawBytes: 550,
    cleanBytes: 225,
    reductionPct: '59.09%',
  },
  {
    category: 'OOM',
    samples: 4,
    meanLatencySec: 12.7,
    minLatencySec: 11.07,
    maxLatencySec: 14.34,
    slmCount: 3,
    fallbackCount: 1,
    rawBytes: 745,
    cleanBytes: 275,
    reductionPct: '63.09%',
  },
  {
    category: 'Application Crash',
    samples: 12,
    meanLatencySec: 11.71,
    minLatencySec: 9.1,
    maxLatencySec: 14.83,
    slmCount: 11,
    fallbackCount: 1,
    rawBytes: 430,
    cleanBytes: 170,
    reductionPct: '60.47%',
  },
  {
    category: 'Permission Denied',
    samples: 4,
    meanLatencySec: 11.45,
    minLatencySec: 9.11,
    maxLatencySec: 15.46,
    slmCount: 4,
    fallbackCount: 0,
    rawBytes: 438,
    cleanBytes: 202,
    reductionPct: '53.88%',
  },
];

export const incidentCases: IncidentCase[] = [
  {
    id: 'oom',
    shortLabel: 'OOM (exit 137)',
    containerName: 'worker-img-1648',
    containerId: '8ae2a564ee0a',
    image: 'docker.io/library/python:3.11-slim',
    timestamp: '2026-12-01 14:54:48 WIB',
    exitCode: 137,
    oomKilled: true,
    memoryLimit: '24.0 MB',
    category: 'OOM',
    latencySec: '13.47s',
    latencyMs: '13,466 ms',
    engine: 'qwen2.5-coder:1.5b',
    usedFallback: false,
    reportFile: 'reports/2026-12-01_14-54-48_worker-img-1648.md',
    rawBytes: 745,
    cleanBytes: 275,
    daemonTrace: [
      '[socket_listener] event=died container=worker-img-1648 id=8ae2a564ee0a exit=137 oom=True',
      '[triage_worker] mem_limit=24.0MB sanitized_lines=1 heuristic=OOM payload=-63.1%',
      '[lexical_rag] top1=oom_troubleshooting.md::Out_of_Memory score=11.42 time=0.14ms',
      '[ai_client] model=qwen2.5-coder:1.5b status=200 valid_sections=4/4 latency=13466ms',
    ],
    rawCriLine:
      '\\x02\\x00\\x00\\x00... 2022-09-05T12:34:56.789012345Z stderr F \\x1b[31m[ERROR]\\x1b[0m worker.py:10 - MemoryError: cannot allocate memory',
    sanitizedLog:
      '[worker-img-1648 :: 2022-09-05T12:34:56.789Z] [ERROR] worker.py:10 - MemoryError: cannot allocate memory',
    bm25Match: 'oom_troubleshooting.md :: 1. Out of Memory (Exit Code 137)',
    rcaSummary: 'worker-img-1648 exited with code 137 (OOMKilled=True, memory limit 24.0 MB).',
    rcaDiagnosis:
      'The container exceeded its cgroup v2 memory limit (--memory / memory.max) while the Python application allocated more memory than allowed by the container resource limits. The Linux kernel OOM Killer terminated the process with SIGKILL (exit code 137).',
    remediationNote:
      'Restart the container with a higher cgroup v2 memory limit so the Python worker completes without triggering the OOM Killer.',
    remediationCmd:
      'podman run -d --name worker-img-1648 -m 512m --memory-swap 1g docker.io/library/python:3.11-slim',
    rawMarkdown: `# Podman Incident Investigation Report

- **Timestamp**: 2026-12-01 14:54:48 WIB (\`2026-12-01T14:54:48.884252+07:00\`)
- **Container ID**: \`8ae2a564ee0a\`
- **Container Name**: \`worker-img-1648\`
- **Image**: \`docker.io/library/python:3.11-slim\`
- **Exit Code**: \`137\`
- **OOMKilled**: \`True\`
- **Memory Limit**: \`24.0 MB\`
- **Inference Latency**: \`13466.24 ms\` (LLM: \`qwen2.5-coder:1.5b\`)

---

### Incident Summary
- Container Name: worker-img-1648
- Exit Code: 137
- Failure Category: OOM

### Root Cause Analysis (RCA)
The container exceeded its cgroup v2 memory limit (\`--memory\` / \`memory.max\`) due to the Python application allocating more memory than allowed by the container's resource limits. This caused the Linux kernel OOM Killer to terminate the process with \`SIGKILL\`, resulting in an exit code of 137.

### Key Log Evidence
\`\`\`text
[worker-img-1648 :: 2022-09-05T12:34:56.789Z] [ERROR] worker.py:10 - MemoryError: cannot allocate memory
\`\`\`

### Verified Remediation (SOP)
To resolve this issue, restart the container with a higher memory limit (\`--memory\` / \`memory.max\`):
\`\`\`bash
podman run -d --name worker-img-1648 -m 512m --memory-swap 1g docker.io/library/python:3.11-slim
\`\`\``,
  },
  {
    id: 'port',
    shortLabel: 'Port Collision (fallback)',
    containerName: 'edge-proxy-dup-1648',
    containerId: '3f89f32a9692',
    image: 'docker.io/library/nginx:alpine',
    timestamp: '2026-12-01 14:55:20 WIB',
    exitCode: 1,
    oomKilled: false,
    memoryLimit: 'unlimited',
    category: 'Port Collision',
    latencySec: '21.18s',
    latencyMs: '21,181 ms',
    engine: 'fallback-heuristic',
    usedFallback: true,
    reportFile: 'reports/2026-12-01_14-55-20_edge-proxy-dup-1648.md',
    rawBytes: 592,
    cleanBytes: 271,
    daemonTrace: [
      '[socket_listener] event=died container=edge-proxy-dup-1648 id=3f89f32a9692 exit=1 oom=False',
      '[triage_worker] mem_limit=unlimited sanitized_lines=2 heuristic=Port_Collision payload=-54.2%',
      '[lexical_rag] top1=nginx_troubleshooting.md::Port_Collision time=0.15ms',
      '[ai_client] validator rejected incomplete heading -> fallback-heuristic wrote 4/4 sections',
    ],
    rawCriLine:
      '\\x02\\x00\\x00\\x00... 2026-12-01T07:54:18.104829100Z stderr F 2026/12/01 07:54:18 [emerg] 1#1: still could not bind()',
    sanitizedLog:
      '2026/12/01 07:54:18 [emerg] 1#1: still could not bind() | nginx: [emerg] still could not bind()',
    bm25Match: 'nginx_troubleshooting.md :: 1. Port Collision / Address in Use',
    rcaSummary:
      'edge-proxy-dup-1648 exited with code 1 (OOMKilled=False). Generated by deterministic fallback after validator rejected incomplete SLM output.',
    rcaDiagnosis:
      'Another process or container is already listening on the target port within the same network namespace, or rootless Podman attempted to bind a privileged port below 1024.',
    remediationNote:
      'Check which process holds the host port and rebind the container to an available unprivileged port.',
    remediationCmd:
      'ss -tulnp | grep :8080\npodman ps --format "table {{.Names}}\\t{{.Ports}}"\npodman run -d --name nginx-app -p 8081:80 docker.io/library/nginx:alpine',
    rawMarkdown: `# Podman Incident Investigation Report

- **Timestamp**: 2026-12-01 14:55:20 WIB (\`2026-12-01T14:55:20.327567+07:00\`)
- **Container ID**: \`3f89f32a9692\`
- **Container Name**: \`edge-proxy-dup-1648\`
- **Image**: \`docker.io/library/nginx:alpine\`
- **Exit Code**: \`1\`
- **OOMKilled**: \`False\`
- **Memory Limit**: \`unlimited\`
- **Inference Latency**: \`21181.18 ms\` (LLM: \`fallback-heuristic\`)

---

### Incident Summary
- Container Name: edge-proxy-dup-1648
- Exit Code: 1
- Failure Category: Port Collision

### Root Cause Analysis (RCA)
Container \`edge-proxy-dup-1648\` (image \`docker.io/library/nginx:alpine\`) exited with code \`1\` (OOMKilled=False). Generated by deterministic fallback (invalid or incomplete LLM structure).

### Key Log Evidence
\`2026/12/01 07:54:18 [emerg] 1#1: still could not bind() | nginx: [emerg] still could not bind()\`

### Verified Remediation (SOP)
[nginx_troubleshooting.md :: 1. Port Collision / Address in Use]
- **Root Cause**: Another process or container is already listening on the target port within the same network namespace, or rootless Podman attempted to bind a privileged port (<1024).
\`\`\`bash
ss -tulnp | grep :8080
podman ps --format "table {{.Names}}\\t{{.Ports}}"
podman run -d --name nginx-app -p 8081:80 docker.io/library/nginx:alpine
\`\`\``,
  },
  {
    id: 'perm',
    shortLabel: 'Permission Denied (:Z)',
    containerName: 'upload-svc-1648',
    containerId: '21ff8f2a6971',
    image: 'docker.io/library/alpine:latest',
    timestamp: '2026-12-01 14:54:24 WIB',
    exitCode: 1,
    oomKilled: false,
    memoryLimit: 'unlimited',
    category: 'Permission Denied',
    latencySec: '15.46s',
    latencyMs: '15,456 ms',
    engine: 'qwen2.5-coder:1.5b',
    usedFallback: false,
    reportFile: 'reports/2026-12-01_14-54-24_upload-svc-1648.md',
    rawBytes: 438,
    cleanBytes: 202,
    daemonTrace: [
      '[socket_listener] event=died container=upload-svc-1648 id=21ff8f2a6971 exit=1 oom=False',
      '[triage_worker] mem_limit=unlimited sanitized_lines=1 heuristic=Permission_Denied payload=-53.9%',
      '[lexical_rag] top1=storage_permissions.md::Host_Bind_Mount time=0.14ms',
      '[ai_client] model=qwen2.5-coder:1.5b status=200 valid_sections=4/4 latency=15456ms',
    ],
    rawCriLine:
      '\\x02\\x00\\x00\\x00... 2026-12-01T07:54:24.112004812Z stderr F touch: /uploads/avatar.png: Permission denied',
    sanitizedLog: 'touch: /uploads/avatar.png: Permission denied',
    bm25Match: 'storage_permissions.md :: 1. Host Bind Mount Permission Denied (:Z / UID)',
    rcaSummary: 'upload-svc-1648 exited with code 1 under Permission Denied.',
    rcaDiagnosis:
      'The container failed to write to the mounted upload path because of rootless user-namespace UID mapping mismatch and missing SELinux relabeling (:Z) on the host directory.',
    remediationNote:
      'Align host directory ownership inside the rootless user namespace and mount with the :Z SELinux relabel flag.',
    remediationCmd:
      'podman unshare chown -R 1001:1001 /path/to/host_data\npodman run -v /path/to/host_data:/data:Z <image>',
    rawMarkdown: `# Podman Incident Investigation Report

- **Timestamp**: 2026-12-01 14:54:24 WIB (\`2026-12-01T14:54:24.606025+07:00\`)
- **Container ID**: \`21ff8f2a6971\`
- **Container Name**: \`upload-svc-1648\`
- **Image**: \`docker.io/library/alpine:latest\`
- **Exit Code**: \`1\`
- **OOMKilled**: \`False\`
- **Memory Limit**: \`unlimited\`
- **Inference Latency**: \`15455.91 ms\` (LLM: \`qwen2.5-coder:1.5b\`)

---

### Incident Summary
- Container Name: upload-svc-1648
- Exit Code: 1
- Failure Category: Permission Denied

### Root Cause Analysis (RCA)
The container failed to write the user avatar due to a permission denied error. This was caused by the SELinux label (\`:Z\`) on the host directory preventing non-root container writes.

### Key Log Evidence
\`\`\`text
touch: /uploads/avatar.png: Permission denied
\`\`\`

### Verified Remediation (SOP)
Align host directory ownership inside the rootless namespace and mount with the \`:Z\` label:
\`\`\`bash
podman unshare chown -R 1001:1001 /path/to/host_data
podman run -v /path/to/host_data:/data:Z <image>
\`\`\``,
  },
];

export const pipelineModules: ModuleSpec[] = [
  {
    module: 'src/socket_listener.py',
    role: 'Ingestion',
    title: 'Rootless Unix Socket Listener',
    detail:
      'Subscribes asynchronously to Podman container die/died events (exitCode != 0) over /run/user/<UID>/podman/podman.sock with zero root privileges. Pulls cgroup v2 memory limits and the last 50 log lines concurrently via asyncio.gather.',
  },
  {
    module: 'src/main.py',
    role: 'Queue & Dedup',
    title: 'Crash-Loop Deduplicator & Correlator',
    detail:
      'Buffers crash events in an asyncio.Queue with a 15-second per-container cooldown so restarting crash-loops do not starve CPU inference. Reads the last 5 minutes from incidents_index.json for cascading-failure awareness.',
  },
  {
    module: 'src/log_parser.py',
    role: 'Sanitizer',
    title: 'CRI Frame Stripper & 5-Class Heuristic',
    detail:
      'Decodes 8-byte Podman multiplexed stream headers, strips nanosecond CRI timestamps, ANSI escape sequences, and long hex hashes, reducing log payload size by 58.51% on average before heuristic classification.',
  },
  {
    module: 'src/lexical_rag.py',
    role: 'Retrieval',
    title: 'Zero-Vector BM25 Markdown Retriever',
    detail:
      'Indexes 17 Markdown SOP chunks across 5 runbook files in 0.587 ms at startup and returns the top-2 matching sections (bounded to 200 words) in 0.148 ms mean query time with no embedding model or vector database.',
  },
  {
    module: 'src/ai_client.py',
    role: 'Inference',
    title: 'Local Ollama Client & 4-Section Guard',
    detail:
      'Sends compact prompts to local Ollama (qwen2.5-coder:1.5b GGUF Q4_K_M at temperature 0.1). Strips <think> blocks, verifies all 4 Markdown headings, and falls back to deterministic synthesis when Ollama is offline or output drifts.',
  },
  {
    module: 'reports/*.md',
    role: 'Output',
    title: 'Timestamped RCA Reports & JSON Index',
    detail:
      'Writes YYYY-MM-DD_HH-MM-SS_<container>.md files with Incident Summary, Root Cause Analysis, Key Log Evidence, and Verified Remediation sections, then appends telemetry rows to reports/incidents_index.json.',
  },
];

export const installMethods = [
  {
    id: 'quadlet',
    label: 'Systemd Quadlet',
    badge: 'Recommended for servers',
    summary: 'Runs PodRCA and Ollama as persistent systemd --user services that start on boot and log to journalctl.',
    code: `systemctl --user enable --now podman.socket
loginctl enable-linger "$USER"

git clone https://github.com/Ijon6k/podrca.git && cd podrca
mkdir -p ~/.config/containers/systemd/
cp deploy/ollama.container ~/.config/containers/systemd/
sed "s|__PODRCA_DIR__|$(pwd)|g" deploy/podrca.container > ~/.config/containers/systemd/podrca.container

systemctl --user daemon-reload && systemctl --user start ollama podrca
podman exec -it podrca-ollama ollama pull qwen2.5-coder:1.5b`,
  },
  {
    id: 'compose',
    label: 'Podman Compose',
    badge: 'Prebuilt GHCR image',
    summary: 'Pulls ghcr.io/ijon6k/podrca:latest alongside a local Ollama container with mounted runbooks and reports.',
    code: `git clone https://github.com/Ijon6k/podrca.git && cd podrca
podman compose -f deploy/compose.yml up -d
podman exec -it podrca-ollama ollama pull qwen2.5-coder:1.5b
podman logs -f podrca`,
  },
  {
    id: 'source',
    label: 'Build from Source',
    badge: 'Local Containerfile',
    summary: 'Builds localhost/podrca:local directly from deploy/Containerfile with zero registry dependency.',
    code: `git clone https://github.com/Ijon6k/podrca.git && cd podrca
podman compose -f deploy/compose.local.yml up -d --build
podman exec -it podrca-ollama ollama pull qwen2.5-coder:1.5b`,
  },
];
