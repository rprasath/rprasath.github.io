// Site content. Client work is described by pattern only: no client names,
// internal system names or benchmarks. Keep those in the private career notes.

export const stats = [
  { value: '15', unit: 'years', label: 'building enterprise software' },
  { value: '3', unit: 'teams', label: 'led across reporting, tax, print and AI' },
  { value: 'Millions', unit: '', label: 'of people paid through the platforms I work on' },
  { value: '3×', unit: 'Azure', label: 'Microsoft certifications, incl. Solutions Architect Expert' },
]

export const work = [
  {
    id: 'agent-workflow',
    featured: true,
    tag: 'Applied AI',
    years: '2025 – now',
    title: 'A workflow engine that keeps a payroll AI assistant in order',
    summary: 'The first prototype let the model choose the order of steps. It sometimes skipped or reordered them, which is unacceptable for a payroll run.',
    points: [
      ['Decision', 'Move sequencing into code. The model only makes decisions with a defined set of outcomes.'],
      ['Built', 'A .NET engine with approval gates, pause and resume, and persisted state. I wrote the framework and most of the first workflow.'],
    ],
    stack: ['.NET', 'Microsoft Agent Framework', 'Azure OpenAI', 'MCP', 'A2A'],
    diagram: 'workflow',
  },
  {
    id: 'mcp',
    tag: 'Applied AI',
    years: '2026',
    title: 'MCP tools and a support agent for payroll',
    summary: 'An MCP server that exposes payroll processing as phase-grouped tools, and a support agent whose skills are versioned and reviewed like code.',
    stack: ['MCP', 'Cosmos DB', 'OpenTelemetry', 'React'],
    diagram: 'mcp',
  },
  {
    id: 'year-end',
    tag: 'Modernization',
    years: '2016 – 2018',
    title: 'Rewriting year-end tax form generation',
    summary: 'Reverse-engineered a legacy desktop app, designed the replacement, and proved it by replaying a full prior year against the forms already issued. Every client moved in one season.',
    stack: ['.NET', 'Azure', 'SQL Server'],
    diagram: 'replay',
  },
  {
    id: 'pay-statements',
    tag: 'Performance',
    years: '2018 – 2020',
    title: 'Pay statements for large employers',
    summary: 'A single-threaded engine failed on large payrolls. My parallel .NET prototype led the client to fund a replacement, and I led the migration.',
    stack: ['.NET', 'Concurrency'],
    diagram: 'parallel',
  },
  {
    id: 'platform',
    tag: 'Platform',
    years: '2015 – now',
    title: 'Reporting and print platform',
    summary: 'The queue-based framework payroll reports run on, and the software that sends checks and tax forms to industrial printers, where a retry means paper.',
    stack: ['Azure Functions', 'Service Bus', 'Blob Storage'],
    diagram: 'queue',
  },
]

export const experience = [
  { period: '2020 – now', role: 'Architect, Technology', detail: 'Lead three distributed teams. Design and build the agent platform, reporting and print systems.' },
  { period: '2015 – 2020', role: 'Technical Lead', detail: 'Moved year-end and pay statement generation from desktop apps to .NET and Azure. Onsite in the US from 2017.' },
  { period: '2013 – 2015', role: 'Senior Software Engineer', detail: 'HR services for benefits enrollment and employment verification.' },
  { period: '2011 – 2013', role: 'Software Engineer', detail: 'ASP.NET, WCF and SQL Server for a healthcare regulatory product.' },
]

export const projects = [
  { name: 'Developer Tools', href: 'https://github.com/rprasath/developer-tools', lang: 'Blazor WebAssembly', text: 'Format SQL and JSON, and generate C# and TypeScript models. Works offline.' },
  { name: 'OfflineSuite', href: 'https://github.com/rprasath/offlinesuite', lang: 'JavaScript', text: 'PDF, image and document tools that run in the browser. Files never leave the device.' },
]

export const skills = [
  ['AI and agents', ['Microsoft Agent Framework', 'LangChain', 'Azure OpenAI', 'MCP', 'A2A', 'AG-UI']],
  ['Languages', ['C#', 'TypeScript', 'JavaScript', 'SQL', 'Python']],
  ['Platform', ['.NET', 'ASP.NET Core', 'React', 'Azure Functions', 'Service Bus', 'Cosmos DB', 'SQL Server', 'Redis', 'Snowflake']],
  ['Delivery', ['GitHub Actions', 'Azure DevOps', 'OpenTelemetry']],
]
