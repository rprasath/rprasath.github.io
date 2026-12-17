// Site content. Client work is described by pattern only: no client names,
// internal system names, or benchmarks. Keep those in the private career notes.

export const person = {
  name: 'Prasath Ramasamy',
  title: 'System Architect',
  email: 'contact@prasath.me',
  linkedIn: 'https://www.linkedin.com/in/prasathramasamy/',
  github: 'https://github.com/rprasath',
}

export const projects = [
  {
    id: 'orchestrator',
    title: 'Controlling the order of AI-assisted payroll steps',
    years: '2026',
    role: 'Architect and lead developer',
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'MCP C# SDK', 'Microsoft Agent Framework', 'Azure OpenAI', 'A2A', 'Azure Functions', 'Storage Queues', 'Cosmos DB', 'Blob Storage', 'API Management', 'Polly', 'OpenTelemetry', 'TypeScript', 'LangGraph JS', 'LangSmith', 'React 19', 'xUnit'],
    paragraphs: [
      'Our first assistant could import time, edit checks and calculate payroll through Model Context Protocol (MCP) tools that I designed with the team. Each tool declares whether it is read-only, destructive or safe to repeat, carries the permissions it needs and returns errors a model can act on. In testing, a change in wording could still make the assistant skip a step.',
      'We first hosted the payroll agent inside the MCP server with Microsoft Agent Framework and exposed it to the company assistant over A2A streaming. That made the agent reachable but still left the order of steps to the model. I designed and wrote a workflow orchestrator to take over that job, and we retired the A2A agent.',
      'The orchestrator runs a versioned workflow definition. Azure Functions workers advance a run one step at a time under a Cosmos DB lease, so a crash repeats at most one call. Agent steps run on Azure OpenAI through Agent Framework with tool and time budgets and JSON-schema output. The agent may settle routine questions. Anything else becomes a question for the payroll administrator, who answers in the chat. Runs act with the administrator’s delegated token, never a shared service account.',
      'I reused the engine to build bonus modeling in a week, including the assistant skill in TypeScript and an end-to-end evaluation that exercises real payroll writes. Employers can try a flat amount or a percentage for a group, calculate the cost with the payroll engine and turn the chosen scenario into a pay run. I replaced a separate update for every employee with a single set-based transaction for the recipient list.',
    ],
    detail: ['What happens when a calculation takes too long?', 'A worker can lose ownership of a run while a payroll calculation is still in progress. I added lease renewal for long calls and cancellation when renewal fails. Every payroll action also declares whether it reads, changes or irreversibly commits data. After a lost response the engine reads again, resends a repeatable change with the same key and never retries an irreversible step. It asks a person instead, because a timeout alone cannot tell us whether the change took effect.'],
    figures: [
      { name: 'platform', caption: 'The assistant owns the conversation, the orchestrator owns the order of steps and the payroll server owns the data. AI components carry the accent colour.' },
      { name: 'orchestrator', caption: 'A step can finish, fail or pause for a decision. The workflow, not the model, determines when to proceed.' },
    ],
  },
  {
    id: 'pay',
    title: 'Moving pay statements to Azure in stages',
    years: '2018–2020',
    role: 'Onsite technical lead',
    stack: ['C#', '.NET Core 3.1', 'Azure Durable Functions', 'Service Bus', 'Storage Queues', 'Cosmos DB', 'Blob Storage', 'Protocol Buffers', 'SQL Server', 'DynamicPDF', 'Application Insights', 'New Relic'],
    paragraphs: [
      'A single Windows process generated every report and pay stub in a payroll packet. A large employer could tie it up for hours, putting same-day shipping at risk. I built a multithreaded C# prototype that persuaded the client to fund a rewrite.',
      'We split each packet into separate jobs. A rule processor decides which documents a payroll needs, and a queue processor holds the largest employers on their own queue. Service Bus let us send pay stubs to Azure while reports awaiting migration continued to run on premises. I wrote the shared framework and most of the new pay statement generator.',
      'The new layout made a visual comparison unreliable. We replayed historical payrolls and compared the values extracted from both sets of PDFs. I led the migration of all customers on the legacy pay statement engine. Some other reports still run on premises.',
    ],
    detail: ['Why fetch payroll data separately from rendering?', 'Several reports need the same earnings, deductions and tax data. I used Durable Functions to fetch the required records in parallel batches and cache them for the life of the packet. Once the data was ready, the reports could render in parallel without each one querying payroll again. When storage cost grew with volume, I moved the bulk payload to Blob Storage in protobuf and switched Cosmos DB to autoscale. I later capped concurrent batches to keep large runs from exhausting CPU capacity.'],
    figures: [{ name: 'pay', caption: 'Triggers, orchestration, rendering and storage scale separately. During migration, both engines received the same payroll inputs.' }],
  },
  {
    id: 'support',
    title: 'Finding out why a paycheck hasn’t shipped',
    years: '2026',
    role: 'Architect and developer',
    stack: ['.NET 10', 'Microsoft Agent Framework', 'Azure OpenAI', 'MCP', 'AG-UI', 'CopilotKit', 'React', 'Node.js', 'OpenAPI', 'Cosmos DB', 'Blob Storage', 'API Management'],
    paragraphs: [
      'A missing shipment can have a perfectly valid explanation. An employer may want checks from several branches delivered together, and one branch may still be processing payroll. An inactive delivery contact can look similar but needs intervention.',
      'I built a support agent that gives first- and second-line staff a timeline from payroll submission through printing and delivery. We turned the checks developers performed by hand into versioned skills. The agent uses those skills and MCP tools to interpret operational records and logs.',
      'The agent sees only the tools the signed-in person may use and calls them with that person’s delegated token. Support staff can investigate routine cases themselves. Teams can also schedule prompts that classify document failures and notify the people responsible by Webex or email.',
    ],
    detail: ['How can other teams add diagnostics?', 'I built an importer that turns read operations from an OpenAPI specification into tools, with limits on response size and time. Administrators can register MCP servers, review tool descriptions, assign permissions and publish revised skills without code changes. The React interface shows which tools the agent called and renders their results as tables and timelines.'],
    figures: [{ name: 'support', caption: 'Interactive investigations and scheduled checks use the same skills, tool permissions and delegated identity.' }],
  },
  {
    id: 'frameworks',
    title: 'Isolating failures in payroll printing',
    years: '2023–2026',
    role: 'Architect and developer',
    stack: ['.NET 8', 'Azure Functions', 'Durable Functions', 'SQL Server', 'Blob Storage', 'Key Vault', 'API Management', 'XPIF', 'PGP file transfer', 'Angular'],
    paragraphs: [
      'A single customer’s delivery error once held up print jobs for other employers. We changed the processor to isolate the affected delivery group and record the status of each packet. Unrelated shipments could continue.',
      'I built the core API and background processing framework for payroll checks, garnishment notices and tax forms. The service sequences documents, merges PDFs and prepares print instructions for an industrial printer or an encrypted file for an external print provider. Every scheduled job runs as a single instance per region through a storage lease.',
      'During a change of print providers, I added checks for duplicate deliveries and adapted the output so each 1099 recipient’s copy could travel as a separate file.',
    ],
    detail: ['How do you merge a large print run within a time limit?', 'An earlier queue handler could time out while merging thousands of PDFs. I moved that work into Durable Functions. Each activity merges a smaller batch, then a final activity combines the results in order.'],
    figures: [{ name: 'print', caption: 'A delivery group can wait for a correction while ready groups continue to their destinations.' }],
  },
  {
    id: 'integrations',
    title: 'Compiling C# rules for partner files',
    years: '2021–2024',
    role: 'Compiler and tooling developer',
    stack: ['C#', 'Roslyn', 'Azure Functions', 'Storage Queues', 'SQL Server', 'React', 'JSON Schema'],
    paragraphs: [
      'Payroll partners use different file layouts and rules for values such as pay rates and frequencies. I built the expression compiler and editing tools for a shared mapping system. Engineers could test a rule against sample data and review the changes before saving a map.',
      'My first implementation compiled each expression as a separate C# script. When a cached map expired, the worker compiled all those scripts again. As memory use grew, I changed the unit of compilation.',
      'I used Roslyn to generate one class for all the expressions in a map and compile it once. The worker caches a delegate and calls it for each row. It also caches compilation errors so a broken map does not trigger another build with every message.',
    ],
    detail: ['How did we check the output?', 'I added schema validation and a side-by-side change view to the React editor. Validation compiles a map without loading the assembly. A separate comparison service checked generated files against reference output and recorded discrepancies for review.'],
    figures: [{ name: 'mapping', caption: 'Compilation happens once for the cached map. Each input row reuses the same compiled code.' }],
  },
  {
    id: 'yearend',
    title: 'Verifying W-2s against a prior tax year',
    years: '2016–2019',
    role: 'Technical lead',
    stack: ['C#', 'Azure WebJobs', 'Azure Functions', 'SQL Server', 'Blob Storage', 'PDF generation'],
    paragraphs: [
      'I reverse-engineered the tax form rules in a desktop application and built a replacement framework in Azure. Separate jobs gathered payroll data and rendered forms so we could scale each stage independently.',
      'I proposed a release test using a complete prior tax year. The team regenerated the forms, compared each with its issued copy and investigated every discrepancy. I led the migration of all customers on the old system in one tax season.',
      'I also built APIs for paperless delivery and employee consent. For printed copies, I changed how we grouped documents for merging so a batch of unusually long forms would fit in memory.',
    ],
    detail: ['Why count pages instead of employees?', 'An employee could have several pages of forms. A fixed employee count made the amount of work in each merge unpredictable. I switched to a page limit so each batch reflected the actual size of the documents.'],
    figures: [{ name: 'yearend', caption: 'The pipeline scales each stage separately. The release reference was the form the employee had already received.' }],
  },
]

export const otherWork = [
  ['a2a', 'Agent-to-agent integration', 'I extended a company assistant’s tool registry so remote agents register the same way as MCP servers. Their A2A agent cards are cached in Blob Storage and each skill becomes a tool the assistant can choose. I moved the calls to streaming so long payroll operations no longer hit HTTP time limits.'],
  ['yearend-tools', 'Year-end assistant tools', 'I reshaped MCP tools that answer year-end questions about multistate employees, configured taxes and paperless enrollment, and built a tool that finds an employee’s tax documents. It checks whether the person must verify their identity first and never asks for a Social Security number.'],
  ['mcp', 'Developer tools for AI agents', 'I built a browser explorer for MCP servers and shipped it as a NuGet package for .NET 8 to 10. It runs the MCP handshake, lists tools, generates a form from each tool’s JSON Schema and shows the JSON-RPC history. It is enabled only in development by default.'],
  ['ai-eng', 'AI-assisted engineering', 'I wrote the reference application and coding-agent instructions for an internal AI engineering program, built spec-first as numbered tasks, and contributed agent skills for scaffolding React micro front ends. Since 2026 I write most code with AI coding agents and judge it through design records and tests.'],
  ['rag', 'Knowledge search', 'I designed a retrieval system over product documentation, tickets and source code, with a chunking, embedding and indexing pipeline. The team built it with Azure AI Search and Semantic Kernel, then moved it to Microsoft Agent Framework. Support staff use it to research tickets.'],
  ['extraction', 'Customer onboarding', 'I designed a proof of concept for converting vendor exports into import records. The team used a vision model for PDF pages, parsed Excel and XML directly, validated the results against the import schema and used a model as a judge to trigger reruns.'],
  ['proxy', 'Capture-and-replay proxy', 'For an internal hackathon I co-built a YARP reverse proxy that records real API traffic in SQLite, replays it as mocks with body rewrite rules and exposes the recordings to coding agents through MCP.'],
  ['reports', 'Payroll review reports', 'I led the modernization of six reports covering payroll journals, labor distribution, cash needs before and after payroll, pay changes and unpaid employees. I coordinated the API, interface and rendering work and led production comparisons before rollout.'],
  ['storage', 'Document storage', 'I built the migration utility that moved historical payroll reports from a network share to Azure Blob Storage. A shared API audited access and let us switch storage one report type at a time.'],
  ['history', 'Compensation history', 'I designed the API for a new React screen for employee pay history. I connected the Azure application to on-premises SQL Server, reconciled discrepancies between the two views and used feature flags to move customers gradually.'],
  ['partner', 'Bank and tax integrations', 'I implemented Positive Pay file processing for banks and built a tax credit integration with Azure Functions and Data Factory. I also added asynchronous Excel exports so payroll teams could download labor allocations after processing finished.'],
]

export const toolkit = [
  ['Agents and models', 'Microsoft Agent Framework, Azure OpenAI and Microsoft Foundry, LangGraph JS with deepagents, Semantic Kernel, Azure AI Search for retrieval, Azure AI Document Intelligence, vision models for document extraction'],
  ['Agent protocols', 'Model Context Protocol servers and clients in C#, A2A, AG-UI with CopilotKit, agent skills, tool annotations and permission metadata, OpenAPI-to-tool generation'],
  ['Evaluation and safety', 'LangSmith evaluations and tracing, model-as-judge checks, JSON-schema outputs, tool and time budgets, human approval gates, delegated user identity'],
  ['.NET and Azure', 'C#, .NET 10, ASP.NET Core, Azure Functions and Durable Functions, Service Bus, Storage Queues, API Management, App Service, Key Vault, Roslyn'],
  ['Data', 'SQL Server and Azure SQL, Cosmos DB, Blob Storage, Data Factory, stored procedure and index tuning'],
  ['Front end', 'React 19, TypeScript, Vite, TanStack Query, Tailwind CSS, Angular'],
  ['Delivery', 'GitHub Actions, Azure DevOps, Octopus Deploy, infrastructure as configuration, OpenTelemetry, Application Insights, New Relic, xUnit, Playwright, crash-injection tests, AI coding agents'],
]

export const patterns = [
  ['Migrate in slices', 'Wrap the old system, move one report or customer at a time, run old and new on the same input, then remove the switch.'],
  ['Roll back without a redeploy', 'Keep cutover switches in configuration so production can fall back without a release.'],
  ['Fan out through queues', 'Split work into queued batches with explicit time limits, so one failing batch, group or file stays contained.'],
  ['Size for the largest customer', 'Partition by real cost, such as pages or rows, rather than by a fixed count.'],
  ['Let the data choose storage', 'Start with the simplest correct store and move when cost or volume says so.'],
  ['Own the whole slice', 'Ship code, cloud resources, gateway routes and database changes together.'],
  ['Keep irreversible steps behind a person', 'Let models decide what can be undone. Commits, submissions and payments wait for a human or an explicit guard.'],
]

export const career = [
  { year: '2026', title: 'System Architect', note: 'I lead distributed teams responsible for payroll reporting, tax compliance and printing. I also write the agent platform used by payroll and support staff: MCP tools, a workflow orchestrator and a support agent.' },
  { year: '2024', title: 'Architect', note: 'Built the print management framework and designed a knowledge assistant and a document extraction prototype.' },
  { year: '2022', title: 'Associate Architect', note: 'Designed the compensation history API and led the first releases of the payroll review reports.' },
  { year: '2021', title: 'Lead Consultant, Technology', note: 'Built a C# expression compiler and React tools for engineers configuring partner feeds.' },
  { year: '2019', title: 'Senior Consultant, Technology', note: 'Led the migration to parallel pay statement generation and built shared integration libraries.' },
  { year: '2016', title: 'Consultant, Technology', note: 'Started the reporting platform, led the W-2 rewrite and moved to the US in 2017.' },
  { year: '2011', title: 'Associate Engineer to Senior Software Engineer', note: 'Joined Virtusa to build healthcare reimbursement software. Moved into HR services for benefits enrollment and employment verification in 2013.' },
]

export const practice = [
  ['Architecture and delivery', 'I work with product managers and operations staff to define requirements, estimate proposals and plan releases. I review code with team leads and help investigate critical production incidents.'],
  ['Production engineering', 'I configure Azure resources and API Management routes alongside application changes. I investigate incidents with operations staff, tune SQL queries and plan staged releases with a rollback path.'],
  ['Hiring and mentoring', 'I mentor engineers and have conducted technical interviews since 2015. I now interview candidates for Architect and Senior Architect roles.'],
]

export const credentials = [
  'Microsoft Certified Azure Solutions Architect Expert',
  'Microsoft Certified Azure Developer Associate',
  'Microsoft Certified Azure Administrator Associate',
  'B.E., Electronics and Communication, Anna University, 2011',
]

export const tools = [
  { name: 'Developer Tools', href: 'https://github.com/rprasath/developer-tools', text: 'SQL and JSON formatting, C# and TypeScript model generation. Blazor WebAssembly, works offline.' },
  { name: 'OfflineSuite', href: 'https://github.com/rprasath/offlinesuite', text: 'PDF, image, and document tools that run in the browser. Files never leave the device.' },
]
