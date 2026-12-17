import { useId } from 'react'

// Technical figures drawn as plain SVG. Colors come from CSS variables, so the
// figures follow the light and dark themes. Box kinds: code (ink), model
// (accent: AI components and decision points), store (data at rest), person
// (rounded), note (dashed: human, optional or retired). Group draws a
// labelled boundary around one deployable or one stage.
// Public figures name technologies, never client systems.

function Box({ x, y, w, h = 56, t, s, kind = 'code' }) {
  const subs = s ? (Array.isArray(s) ? s : [s]) : []
  const cy = y + h / 2 - (subs.length * 13) / 2 + 4
  const rx = kind === 'person' ? 22 : 2
  return (
    <g className={'node ' + kind}>
      {kind !== 'note' && <rect className="ghost" x={x + 3} y={y + 3} width={w} height={h} rx={rx} />}
      <rect className="frame" x={x} y={y} width={w} height={h} rx={rx} />
      {kind === 'store' && <line className="frame" x1={x} x2={x + w} y1={y + 7} y2={y + 7} />}
      {kind === 'model' && <path className="tick" d={`M${x + w - 12} ${y} V${y + 12} H${x + w}`} />}
      <text className="t" x={x + w / 2} y={cy}>{t}</text>
      {subs.map((line, i) => (
        <text key={i} className="s" x={x + w / 2} y={cy + 15 + i * 13}>{line}</text>
      ))}
    </g>
  )
}

function Arrow({ d, m, label, lx, ly, kind = '', anchor = 'middle', both, plain }) {
  return (
    <g className={'edge ' + kind}>
      <path d={d} markerEnd={plain ? undefined : `url(#${m})`} markerStart={both ? `url(#${m}s)` : undefined} />
      {label && <text className="lbl" x={lx} y={ly} textAnchor={anchor}>{label}</text>}
    </g>
  )
}

function Lane({ x, y, children, anchor }) {
  return <text className="lane" x={x} y={y} textAnchor={anchor}>{children}</text>
}

function Group({ x, y, w, h, label }) {
  return (
    <g>
      <rect className="group" x={x} y={y} width={w} height={h} />
      {label && <Lane x={x} y={y - 7}>{label}</Lane>}
    </g>
  )
}

function Band({ x = 20, y, w, h = 32, text }) {
  return (
    <g>
      <rect className="band" x={x} y={y} width={w} height={h} />
      <text className="s" x={x + w / 2} y={y + h / 2 + 4}>{text}</text>
    </g>
  )
}

function Frame({ n, title, desc, caption, w, h, children }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '')
  const m = 'm' + raw
  return (
    <figure className="fig reveal">
      <div className="fig-scroll" tabIndex={0} aria-label={`Figure ${n}, scrolls sideways on small screens`}>
        <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-labelledby={`${m}t ${m}d`} style={{ minWidth: Math.round(w * 0.86) + 'px' }}>
          <title id={`${m}t`}>{title}</title>
          <desc id={`${m}d`}>{desc}</desc>
          <defs>
            <pattern id={`${m}g`} width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" className="dot" />
            </pattern>
            <marker id={m} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 1 L9 5 L0 9" className="head" />
            </marker>
            <marker id={m + 's'} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 1 L9 5 L0 9" className="head" />
            </marker>
          </defs>
          <rect x="0" y="0" width={w} height={h} fill={`url(#${m}g)`} />
          {children(m)}
        </svg>
      </div>
      <p className="fig-hint" aria-hidden="true">Scroll the figure sideways</p>
      <figcaption><span className="fig-no">Fig. {n}</span>{caption}</figcaption>
    </figure>
  )
}

const figures = {
  // ── 2026 · AI payroll platform, whole system ─────────────────────────────
  platform: {
    w: 1040,
    h: 604,
    wide: true,
    title: 'AI payroll platform: assistant, workflow orchestrator and payroll MCP server',
    desc: 'A payroll administrator talks to a conversational assistant built with LangGraph JS and deepagents skills, evaluated and traced in LangSmith. The assistant calls the workflow orchestrator over MCP to start runs and answer decisions, and calls the payroll MCP server directly for read and edit tools. The orchestrator has an ASP.NET Core API host and Azure Functions queue workers. Workers persist run state in Cosmos DB with leases and ETags, run bounded agent steps with Microsoft Agent Framework on Azure OpenAI, call the payroll MCP server for tools and call effect-tagged workflow actions over REST. Webhooks tell the assistant when a decision is waiting. The payroll server keeps payrun state and a hybrid cache in Cosmos DB and Blob Storage, and calls payroll APIs through a resilient client with safe retries, a circuit breaker and lock refresh. Every hop passes through Azure API Management with the user’s delegated token, and OpenTelemetry traces flow to Azure Monitor. An earlier design hosted the agent inside the MCP server behind A2A streaming; it was retired.',
    draw: (m) => (
      <>
        {/* direct tool channel, drawn first so groups sit above it */}
        <Arrow m={m} d="M410 66 V30 H990 V64" label="MCP · read and edit tools" lx={700} ly={24} />

        <Lane x={20} y={46}>WHO ASKS</Lane>
        <Box x={20} y={66} w={160} h={60} t="Payroll admin" s="chat · Teams · web" kind="person" />

        <g className="legend">
          <Lane x={20} y={262}>KEY</Lane>
          <Box x={20} y={274} w={160} h={36} t="AI component" kind="model" />
          <Box x={20} y={322} w={160} h={36} t="State" kind="store" />
          <Box x={20} y={370} w={160} h={36} t="Retired or human" kind="note" />
        </g>

        <Group x={212} y={52} w={236} h={392} label="ASSISTANT · TYPESCRIPT" />
        <Box x={224} y={66} w={212} h={76} t="Assistant agent" s={['LangGraph JS · deepagents', 'payroll and bonus skills', 'MCP adapters']} kind="model" />
        <Box x={224} y={166} w={212} h={60} t="Decision card" s={['answers as the user', 'run progress, wake turns']} />
        <Box x={224} y={266} w={212} h={60} t="Evals and tracing" s={['LangSmith', 'end-to-end, real writes']} kind="note" />
        <Box x={224} y={366} w={212} h={60} t="Tool gate" s={['privileges, write intent', 'feature flags']} />

        <Group x={480} y={52} w={258} h={392} label="WORKFLOW ORCHESTRATOR · .NET 10" />
        <Box x={492} y={66} w={234} h={76} t="API host" s={['ASP.NET Core · MCP C# SDK', 'runs · authoring · callbacks', 'React 19 operator console']} />
        <Box x={492} y={166} w={234} h={76} t="Queue workers" s={['Azure Functions, isolated', 'segment · timer · outbox', 'effect ledger, polling']} />
        <Box x={492} y={266} w={234} h={76} t="Agent steps" s={['Microsoft Agent Framework', 'Azure OpenAI · JSON schema', 'tool and time budgets']} kind="model" />
        <Box x={492} y={366} w={234} h={60} t="Run state" s={['Cosmos DB · lease + ETag', 'Blob · Storage Queues']} kind="store" />

        <Group x={770} y={52} w={250} h={392} label="PAYROLL DOMAIN · .NET 10" />
        <Box x={782} y={66} w={226} h={76} t="Payroll MCP server" s={['stateless HTTP transport', 'annotated, privileged tools', 'flattened schemas']} kind="model" />
        <Box x={782} y={166} w={226} h={76} t="Workflow actions" s={['REST execute endpoint', 'read · mutate · irreversible', 'poll or callback']} />
        <Box x={782} y={266} w={226} h={60} t="Payrun state" s={['Cosmos · hybrid cache', 'Blob snapshots, locks']} kind="store" />
        <Box x={782} y={366} w={226} h={60} t="Resilient client" s={['Polly: safe retries, breaker', 'lock refresh, replay once']} />

        <Arrow m={m} d="M180 96 H222" />
        <Arrow m={m} d="M436 96 H490" label="MCP" lx={463} ly={88} />
        <Arrow m={m} d="M436 186 H462 V124 H490" label="answer" lx={467} ly={160} anchor="start" />
        <Arrow m={m} d="M492 214 H438" kind="accent" label="webhook" lx={465} ly={234} />
        <Arrow m={m} d="M609 142 V164" />
        <Arrow m={m} d="M609 242 V264" />
        <Arrow m={m} d="M609 342 V364" />
        <Arrow m={m} d="M726 204 H780" label="REST" lx={753} ly={196} />
        <Arrow m={m} d="M726 304 H752 V112 H780" label="MCP" lx={753} ly={262} kind="accent" />
        <Arrow m={m} d="M895 242 V264" />
        <Arrow m={m} d="M1008 104 H1028 V396 H1010" />
        <Arrow m={m} d="M1008 204 H1028" plain />

        <Box x={212} y={466} w={526} h={56} t="Earlier design · retired" s="agent hosted inside the MCP server, called over A2A streaming" kind="note" />
        <Box x={782} y={466} w={226} h={56} t="Payroll APIs" s={['Web API · ASP.NET Core', 'calculation engine']} />
        <Arrow m={m} d="M895 426 V464" />

        <Band y={548} w={1000} h={36} text="API Management on every hop · the user’s delegated token on every call · OpenTelemetry → Azure Monitor · GitHub Actions, Octopus" />
      </>
    ),
  },

  // ── 2026 · one step and its outcomes ─────────────────────────────────────
  orchestrator: {
    w: 760,
    h: 460,
    title: 'Workflow orchestrator: one step and its three outcomes',
    desc: 'Steps run in the order of a versioned workflow definition. Step n is deterministic code or an agent. On success the flow continues to step n plus one. On failure it halts, persists state, and reports. On a gated outcome a decision agent makes a bounded choice; if it resolves, the flow continues; if it cannot decide, the person is asked, and the answer continues the flow. Progress is saved between steps, and an effect ledger decides what may be retried.',
    draw: (m) => (
      <>
        <Lane x={20} y={30}>VERSIONED WORKFLOW DEFINITION</Lane>
        <Box x={20} y={50} w={120} t="Step n − 1" s="code" />
        <Box x={200} y={50} w={150} t="Step n" s="code or agent" kind="model" />
        <Box x={430} y={50} w={130} t="Step n + 1" s="code or agent" />
        <Box x={620} y={50} w={120} t="Complete" s="state persisted" kind="store" />
        <Arrow m={m} d="M140 78 H198" />
        <Arrow m={m} d="M350 78 H428" label="success" lx={389} ly={70} />
        <Arrow m={m} d="M560 78 H618" />

        <Box x={20} y={196} w={150} t="Failure" s="halt, persist, report" />
        <Box x={200} y={196} w={150} t="Decision agent" s="bounded choice" kind="model" />
        <Arrow m={m} d="M235 106 C 235 150, 110 150, 95 194" label="failure" lx={150} ly={150} />
        <Arrow m={m} d="M290 106 V194" label="gated" lx={298} ly={156} anchor="start" />
        <Arrow m={m} d="M350 224 H475 V108" label="resolved" lx={410} ly={216} />

        <Box x={430} y={300} w={150} t="Person" s="answers the question" kind="person" />
        <Arrow m={m} d="M275 252 V328 H428" label="cannot decide" lx={350} ly={320} />
        <Arrow m={m} d="M535 300 V108" label="answer" lx={543} ly={200} anchor="start" kind="accent" />

        <Box x={600} y={196} w={140} h={66} t="MCP tools" s={['skills, budgets', 'for agent steps']} kind="note" />

        <rect className="band" x="20" y="382" width="720" height="58" />
        <text className="s" x="380" y="404">Run state saved between steps · one domain call per recovery point</text>
        <text className="s" x="380" y="424">Effect ledger: reads re-run · idempotent writes resent with the same key · irreversible never retried</text>
      </>
    ),
  },

  // ── 2018–2020 · pay statement generation ────────────────────────────────
  pay: {
    w: 1000,
    h: 640,
    wide: true,
    title: 'Pay statement and payroll report generation on Azure',
    desc: 'A posted payroll goes through a rule processor and a work-queue processor that applies thresholds and large-client queues, then onto Service Bus and Storage Queues. A Durable Functions orchestrator fans out data activities for earnings, deductions, taxes and accruals through a report data API backed by SQL Server stored procedures, and caches packet data once, first in Cosmos DB and later in Blob Storage with protobuf. Report builders render DynamicPDF templates for pay stubs, checks and reports, write through a storage API to Blob Storage and hand off to the print queue and online reports. Before cutover, the legacy generator received the same payroll input and a comparison of values extracted from both PDFs gated each migration step.',
    draw: (m) => (
      <>
        <Lane x={20} y={40}>TRIGGER</Lane>
        <Box x={20} y={56} w={170} h={50} t="Payroll posted" />
        <Box x={20} y={136} w={170} h={56} t="Rule processor" s="WebJob · packet rules" />
        <Box x={20} y={222} w={170} h={64} t="Work-queue processor" s={['thresholds, kill switch', 'large-client queue']} />
        <Box x={20} y={316} w={170} h={56} t="Message queues" s="Service Bus · Storage" />
        <Arrow m={m} d="M105 106 V134" />
        <Arrow m={m} d="M105 192 V220" />
        <Arrow m={m} d="M105 286 V314" />

        <Lane x={230} y={40}>ORCHESTRATION</Lane>
        <Box x={230} y={150} w={180} h={96} t="Orchestrator" s={['Durable Functions', '.NET Core 3.1 → .NET 8', 'fan-out · fan-in', 'capped batch waves']} />
        <Arrow m={m} d="M190 344 H210 V198 H228" />

        <Lane x={450} y={40}>DATA ACTIVITIES</Lane>
        {['Earnings', 'Deductions', 'Taxes', 'Accruals · labor'].map((b, i) => (
          <Box key={b} x={450} y={56 + i * 52} w={150} h={40} t={b} />
        ))}
        {[76, 128, 180, 232].map((y) => (
          <g key={y}>
            <Arrow m={m} d={`M410 198 C 430 198, 430 ${y}, 448 ${y}`} />
            <Arrow m={m} d={`M600 ${y} C 620 ${y}, 620 188, 638 188`} />
          </g>
        ))}
        <Box x={450} y={290} w={150} h={56} t="Report data API" s={['ASP.NET Core', 'SQL stored procs']} />
        <Arrow m={m} d="M525 260 V288" both />
        <Box x={450} y={380} w={150} h={56} t="Packet data cache" s={['Cosmos DB, then', 'Blob + protobuf']} kind="store" />
        <Arrow m={m} d="M320 246 V408 H448" label="fetch once" lx={384} ly={400} />

        <Lane x={640} y={40}>RENDER AND STORE</Lane>
        <Box x={640} y={150} w={160} h={76} t="Report builders" s={['DynamicPDF templates', 'stubs · checks', 'journal · labor']} kind="model" />
        <Box x={640} y={268} w={160} h={56} t="Storage API" s="audited access" />
        <Box x={640} y={358} w={160} h={56} t="Blob Storage" s="documents" kind="store" />
        <Arrow m={m} d="M720 226 V266" />
        <Arrow m={m} d="M720 324 V356" />

        <Lane x={840} y={40}>CONSUMERS</Lane>
        <Box x={840} y={150} w={140} h={56} t="Print queue" s="status tracking" />
        <Box x={840} y={240} w={140} h={56} t="Print platform" s="merge · spool" />
        <Box x={840} y={358} w={140} h={56} t="Online reports" s="self-print, history" />
        <Arrow m={m} d="M800 178 H838" />
        <Arrow m={m} d="M910 206 V238" />
        <Arrow m={m} d="M800 386 H838" />

        <line className="rule" x1="20" x2="980" y1="462" y2="462" />
        <Lane x={56} y={488}>BEFORE CUTOVER · PARALLEL RUNS</Lane>
        <Box x={230} y={504} w={180} h={56} t="Legacy generator" s="same payroll input" kind="note" />
        <Box x={450} y={504} w={150} h={56} t="Compare" s="values from PDFs" kind="model" />
        <Box x={640} y={504} w={160} h={56} t="Difference report" s="gates each cohort" />
        <Arrow m={m} d="M40 372 V532 H228" kind="dashed" />
        <Arrow m={m} d="M410 532 H448" />
        <Arrow m={m} d="M680 414 V448 H525 V502" kind="dashed" />
        <Arrow m={m} d="M600 532 H638" />

        <Band y={588} w={960} h={32} text="Application Insights · New Relic · rollback switches in configuration · first-pay-date allow list per client" />
      </>
    ),
  },

  // ── 2026 · support agent platform ───────────────────────────────────────
  support: {
    w: 1000,
    h: 530,
    wide: true,
    title: 'Support agent platform',
    desc: 'Support specialists use a React chat built with CopilotKit, and administrators use admin pages in the same web app, served by a Node runtime that talks to the agent over AG-UI. The .NET 10 agent host runs a Microsoft Agent Framework agent on Azure OpenAI with versioned skills. Per request, a tool filter gives the agent only the tools the user holds privileges for, using a delegated token. Tool providers expose gated and cached MCP tools, read-only REST tools generated from OpenAPI specifications, and display tools that render tables and timelines. Calls go through Azure API Management to MCP servers and REST APIs. Cosmos DB holds the registry, skills, conversations and automations; Blob Storage holds skill files and the data-protection key ring. Team-owned scheduled automations run the agent headless with budgets and notify the owning team by Webex or email.',
    draw: (m) => (
      <>
        <Lane x={20} y={46}>WHO ASKS</Lane>
        <Box x={20} y={70} w={160} h={56} t="Support specialist" s="investigates a case" kind="person" />
        <Box x={20} y={160} w={160} h={56} t="Administrator" s="tools, skills, access" kind="person" />
        <Box x={20} y={280} w={160} h={56} t="Scheduled prompt" s="team-owned · cron" />
        <Box x={20} y={400} w={160} h={56} t="Owning team" s="Webex · email" kind="person" />

        <Lane x={225} y={46}>WEB APP</Lane>
        <Box x={225} y={98} w={180} h={76} t="Chat and admin" s={['React · CopilotKit', 'Node runtime', 'Vite · pnpm']} />
        <Arrow m={m} d="M180 98 H200 V120 H223" />
        <Arrow m={m} d="M180 188 H200 V152 H223" />

        <Group x={440} y={56} w={270} h={410} label="AGENT HOST · .NET 10" />
        <Box x={452} y={70} w={246} h={76} t="Support agent" s={['Microsoft Agent Framework', 'Azure OpenAI', 'versioned skills']} kind="model" />
        <Box x={452} y={180} w={246} h={56} t="Per-user tool filter" s={['privileges per user', 'delegated token, cached']} />
        <Box x={452} y={270} w={246} h={76} t="Tool providers" s={['MCP tools, gated and cached', 'REST tools from OpenAPI', 'display: table, timeline']} kind="model" />
        <Box x={452} y={380} w={246} h={70} t="Automation runner" s={['ETag lease · call budgets', 'encrypted refresh token']} />
        <Arrow m={m} d="M405 120 H450" label="AG-UI" lx={428} ly={112} />
        <Arrow m={m} d="M575 146 V178" />
        <Arrow m={m} d="M575 236 V268" />
        <Arrow m={m} d="M180 308 H300 V400 H450" />
        <Arrow m={m} d="M452 438 H182" kind="accent" />
        <text className="lbl acc" x="316" y="458" textAnchor="middle">classified failures, daily summary</text>

        <Lane x={750} y={46}>STATE AND SERVICES</Lane>
        <Box x={750} y={70} w={230} h={76} t="Cosmos DB" s={['registry · skills', 'conversations · automations', 'notification history']} kind="store" />
        <Box x={750} y={180} w={230} h={56} t="Blob Storage" s={['SKILL.md + references', 'key ring']} kind="store" />
        <Box x={750} y={270} w={230} h={76} t="API Management" s={['delegated user token', 'subscription key', 'read-only, size and time caps']} />
        <Box x={750} y={390} w={110} h={60} t="MCP servers" s="print, packets" />
        <Box x={870} y={390} w={110} h={60} t="REST APIs" s="from OpenAPI" />
        <Arrow m={m} d="M698 108 H748" both />
        <Arrow m={m} d="M698 128 H722 V208 H748" />
        <Arrow m={m} d="M698 308 H748" />
        <Arrow m={m} d="M805 346 V388" />
        <Arrow m={m} d="M925 346 V388" />

        <Band y={484} w={960} h={30} text="Admins register MCP servers, import OpenAPI specs and publish skill versions without code changes · Serilog, xUnit" />
      </>
    ),
  },

  // ── 2023–2026 · print management ────────────────────────────────────────
  print: {
    w: 1000,
    h: 506,
    wide: true,
    title: 'Print management platform',
    desc: 'Payroll packets, garnishment notices, tax checks and forms, and W-2 and 1099 forms arrive at a .NET 8 print API that removes duplicates and records jobs in SQL Server. Operators reprint, release and regenerate through an Angular UI. Timer and queue Azure Functions route jobs, check each delivery group separately, hold a failed group while others continue, sequence and merge PDFs with delivery covers and separators, and build XPIF print tickets. Output is spooled raw to plant printers or sent by a transmission worker as PGP files over managed file transfer to external print providers, followed by courier tracking. Documents are stored in Blob Storage encrypted with Key Vault, and every timer runs as a singleton through a blob lease per region.',
    draw: (m) => (
      <>
        <Lane x={20} y={46}>PRODUCERS</Lane>
        {['Payroll packets', 'Garnishment notices', 'Tax checks, forms', 'W-2 and 1099'].map((t, i) => (
          <g key={t}>
            <Box x={20} y={60 + i * 56} w={170} h={44} t={t} />
            <Arrow m={m} d={`M190 ${82 + i * 56} C 210 ${82 + i * 56}, 210 158, 228 158`} />
          </g>
        ))}

        <Lane x={230} y={46}>API</Lane>
        <Box x={230} y={120} w={170} h={76} t="Print API" s={['.NET 8 Web API', 'dedupe · job types', 'roles, privileges']} />
        <Box x={230} y={290} w={170} h={56} t="Operator UI" s={['Angular', 'reprint · release']} />
        <Box x={230} y={392} w={170} h={56} t="Print database" s="SQL Server" kind="store" />
        <Arrow m={m} d="M315 290 V198" />
        <Arrow m={m} d="M230 180 H212 V420 H228" />

        <Group x={440} y={56} w={345} h={290} label="AZURE FUNCTIONS · TIMER AND QUEUE" />
        <Box x={452} y={70} w={190} h={50} t="Route" s="job type, schedule" />
        <Box x={452} y={140} w={190} h={50} t="Check delivery group" s="one group at a time" kind="model" />
        <Box x={452} y={210} w={190} h={50} t="Sequence and merge" s="covers, separators" />
        <Box x={452} y={280} w={190} h={50} t="Print ticket" s="XPIF + metadata" />
        <Box x={657} y={140} w={116} h={50} t="Hold group" s="others continue" kind="note" />
        <Arrow m={m} d="M400 150 H450" label="jobs" lx={425} ly={142} />
        <Arrow m={m} d="M547 120 V138" />
        <Arrow m={m} d="M547 190 V208" />
        <Arrow m={m} d="M547 260 V278" />
        <Arrow m={m} d="M642 165 H655" kind="accent" />

        <Lane x={815} y={46}>OUTPUT</Lane>
        <Box x={815} y={70} w={165} h={60} t="Spooler" s={['raw spool, VPSX', 'plant printers']} />
        <Box x={815} y={170} w={165} h={60} t="Transmission" s={['PGP · managed file', 'transfer, scheduled']} />
        <Box x={815} y={266} w={165} h={50} t="Print providers" s="external" kind="person" />
        <Box x={815} y={350} w={165} h={50} t="Tracking" s="courier, deliveries" />
        <Arrow m={m} d="M642 305 H800 V100 H813" />
        <Arrow m={m} d="M800 200 H813" />
        <Arrow m={m} d="M897 230 V264" />
        <Arrow m={m} d="M897 316 V348" />

        <Box x={440} y={372} w={345} h={50} t="Blob Storage" s="encrypted with Key Vault keys" kind="store" />
        <Arrow m={m} d="M600 330 V370" both />
        <Band x={440} y={440} w={540} h={30} text="Every timer is a singleton through a blob lease per region · DAPS · APIM" />
      </>
    ),
  },

  // ── 2021–2024 · mapping compiler ────────────────────────────────────────
  mapping: {
    w: 1000,
    h: 402,
    wide: true,
    title: 'Partner file mapping: authoring, compile once per map, evaluate per row',
    desc: 'Engineers edit maps in a React editor with JSON Schema validation, a diff view and test runs. A validation build compiles without loading the assembly. When a map is loaded, all its C# expressions are generated into one class and compiled once with Roslyn; the resulting delegate is cached statically by map id with a double-checked lock, and compile errors are cached too. Partner file messages arrive on Storage Queues for Azure Functions, and each row reuses the cached delegate to produce Positive Pay, retirement and general ledger files.',
    draw: (m) => (
      <>
        <Lane x={20} y={44}>AUTHORING</Lane>
        <Box x={20} y={56} w={170} h={56} t="Engineer" s="partner rules" kind="person" />
        <Box x={230} y={56} w={200} h={56} t="React map editor" s={['JSON Schema validation', 'diff view · test run']} />
        <Box x={480} y={56} w={200} h={56} t="Maps API" s="versioned maps" />
        <Box x={740} y={56} w={240} h={56} t="Map store" s="SQL · map definitions" kind="store" />
        <Arrow m={m} d="M190 84 H228" />
        <Arrow m={m} d="M430 84 H478" />
        <Arrow m={m} d="M680 84 H738" />

        <Lane x={20} y={178}>PER MAP · ONCE</Lane>
        <Box x={20} y={190} w={170} h={56} t="Validation build" s="no assembly loaded" kind="note" />
        <Box x={230} y={190} w={200} h={56} t="Generate one class" s="all expressions" />
        <Box x={480} y={190} w={200} h={56} t="Roslyn compilation" s="errors cached too" kind="model" />
        <Box x={740} y={190} w={240} h={56} t="Static delegate cache" s="by map id · locked" kind="store" />
        <Arrow m={m} d="M260 112 V160 H160 V188" label="validate" lx={210} ly={154} />
        <Arrow m={m} d="M860 112 V150 H330 V188" label="load" lx={600} ly={144} />
        <Arrow m={m} d="M430 218 H478" />
        <Arrow m={m} d="M680 218 H738" />

        <Lane x={20} y={306}>PER ROW</Lane>
        <Box x={20} y={318} w={170} h={60} t="Partner file job" s={['Storage Queue', 'file processor']} />
        <Box x={230} y={318} w={200} h={60} t="Mapper function" s={['Azure Functions', 'parse each row']} />
        <Box x={480} y={318} w={200} h={60} t="Invoke delegate" s="typed, per row" />
        <Box x={740} y={318} w={240} h={60} t="Partner output" s={['Positive Pay · retirement', 'general ledger']} />
        <Arrow m={m} d="M860 246 V282 H580 V316" label="reuse" lx={720} ly={276} kind="accent" />
        <Arrow m={m} d="M190 348 H228" />
        <Arrow m={m} d="M430 348 H478" />
        <Arrow m={m} d="M680 348 H738" />
      </>
    ),
  },

  // ── 2016–2019 · W-2 ─────────────────────────────────────────────────────
  yearend: {
    w: 1000,
    h: 424,
    wide: true,
    title: 'W-2 generation pipeline and its prior-year release gate',
    desc: 'A process manager on Azure Functions starts work per client and collects status. A data-manager WebJob aggregates W-2 data from SQL Server and queues work for a form-generator WebJob, which calls a PDF generator service. Forms are stored in Blob Storage, merged for printing in batches sized by page count with separators and covers, and offered through paperless consent APIs. Before release, a full prior tax year was replayed through the new pipeline and every new form was compared with the form already issued.',
    draw: (m) => (
      <>
        <Lane x={20} y={44}>GENERATION PIPELINE</Lane>
        <Box x={20} y={56} w={170} h={60} t="Process manager" s={['Azure Functions', 'status fan-in']} />
        <Box x={230} y={56} w={180} h={60} t="Data manager" s={['WebJob · SQL Server', 'aggregate per client']} />
        <Box x={450} y={56} w={130} h={60} t="Work queue" s="per batch" />
        <Box x={620} y={56} w={170} h={60} t="Form generator" s={['WebJob', 'render forms']} />
        <Box x={830} y={56} w={150} h={60} t="PDF service" s="shared generator" />
        <Arrow m={m} d="M190 86 H228" />
        <Arrow m={m} d="M410 86 H448" />
        <Arrow m={m} d="M580 86 H618" />
        <Arrow m={m} d="M790 86 H828" />

        <Box x={830} y={156} w={150} h={56} t="Blob Storage" s="issued forms" kind="store" />
        <Box x={620} y={156} w={170} h={56} t="Print merge" s={['batch by page count', 'covers, separators']} kind="model" />
        <Box x={450} y={156} w={130} h={56} t="Print queue" s="plant printers" />
        <Box x={230} y={156} w={180} h={56} t="Paperless API" s={['consent list', 'self-service, import']} />
        <Arrow m={m} d="M905 116 V154" />
        <Arrow m={m} d="M830 184 H792" />
        <Arrow m={m} d="M620 184 H582" />
        <Arrow m={m} d="M905 212 V236 H320 V214" />

        <line className="rule" x1="20" x2="980" y1="262" y2="262" />
        <Lane x={20} y={290}>RELEASE GATE · FULL PRIOR-YEAR REPLAY</Lane>
        <Box x={20} y={304} w={170} h={56} t="Prior-year inputs" s="full tax year" kind="store" />
        <Box x={230} y={304} w={180} h={56} t="New pipeline" s="as above" />
        <Box x={450} y={304} w={130} h={56} t="New forms" />
        <Box x={620} y={304} w={170} h={56} t="Compare" s="form by form" kind="model" />
        <Box x={830} y={304} w={150} h={56} t="Issued forms" s="already received" kind="store" />
        <Arrow m={m} d="M190 332 H228" />
        <Arrow m={m} d="M410 332 H448" />
        <Arrow m={m} d="M580 332 H618" />
        <Arrow m={m} d="M830 332 H792" />
        <text className="lbl" x="705" y="398" textAnchor="middle">every difference resolved → release</text>
        <Arrow m={m} d="M705 360 V380" />
      </>
    ),
  },
}

export function isWide(name) {
  return Boolean(figures[name] && figures[name].wide)
}

export default function Figure({ name, n, caption }) {
  const f = figures[name]
  if (!f) return null
  return (
    <Frame n={n} title={f.title} desc={f.desc} caption={caption} w={f.w} h={f.h}>
      {f.draw}
    </Frame>
  )
}
