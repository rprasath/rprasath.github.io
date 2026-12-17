// Small schematic diagrams for the work cards. Colors come from CSS variables,
// so they follow light and dark mode.

const box = { rx: 7, className: 'd-box' }

function Node({ x, y, w = 92, h = 30, label, accent, dashed }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} {...box}
        className={accent ? 'd-box d-accent' : dashed ? 'd-box d-dashed' : 'd-box'} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className={accent ? 'd-text d-text-accent' : 'd-text'}>{label}</text>
    </g>
  )
}

function Arrow({ x1, y1, x2, y2, accent }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className={accent ? 'd-line d-line-accent' : 'd-line'} markerEnd={accent ? 'url(#ah-a)' : 'url(#ah)'} />
}

function Defs() {
  return (
    <defs>
      <marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L8,4 L0,8 z" className="d-head" />
      </marker>
      <marker id="ah-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L8,4 L0,8 z" className="d-head-accent" />
      </marker>
    </defs>
  )
}

function Workflow() {
  return (
    <svg viewBox="0 0 520 190" role="img" aria-label="Code-owned workflow: steps run in order, an approval gate pauses the run, and the model is called only for bounded decisions.">
      <Defs />
      <text x="12" y="20" className="d-cap">ENGINE (CODE OWNS ORDER)</text>
      <Node x={12} y={34} w={84} label="Import" />
      <Arrow x1={96} y1={49} x2={118} y2={49} />
      <Node x={120} y={34} w={84} label="Validate" />
      <Arrow x1={204} y1={49} x2={226} y2={49} />
      <Node x={228} y={34} w={84} label="Calculate" />
      <Arrow x1={312} y1={49} x2={334} y2={49} />
      <Node x={336} y={34} w={84} label="Approve" accent />
      <Arrow x1={420} y1={49} x2={442} y2={49} />
      <Node x={444} y={34} w={64} label="Submit" />
      <line x1={162} y1={64} x2={162} y2={118} className="d-line d-dashed-line" markerEnd="url(#ah)" />
      <Node x={102} y={120} w={120} h={34} label="Model: bounded call" dashed />
      <text x="232" y="141" className="d-note">picks one of a fixed set of outcomes</text>
      <text x="336" y="88" className="d-note">human gate · pause / resume</text>
      <text x="12" y="180" className="d-note">State is persisted after every step.</text>
    </svg>
  )
}

function Mcp() {
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="An agent calls an MCP server, which exposes payroll operations as tools grouped by phase.">
      <Defs />
      <Node x={10} y={58} w={78} label="Agent" accent />
      <Arrow x1={88} y1={73} x2={122} y2={73} />
      <Node x={124} y={58} w={84} label="MCP server" />
      {['Begin', 'Import', 'Review', 'Submit'].map((t, i) => (
        <g key={t}>
          <line x1={208} y1={73} x2={232} y2={22 + i * 33} className="d-line" />
          <Node x={234} y={8 + i * 33} w={76} h={26} label={t} />
        </g>
      ))}
    </svg>
  )
}

function Replay() {
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="Prior-year data runs through the new system and is compared with the forms already issued before cutover.">
      <Defs />
      <Node x={10} y={20} w={96} label="Prior year" />
      <Arrow x1={106} y1={35} x2={130} y2={35} />
      <Node x={132} y={20} w={86} label="New system" accent />
      <Node x={132} y={96} w={86} label="Issued forms" />
      <Arrow x1={218} y1={35} x2={244} y2={64} />
      <Arrow x1={218} y1={111} x2={244} y2={84} />
      <Node x={246} y={59} w={64} label="Diff" />
      <text x="10" y="140" className="d-note">Release gate: zero unexplained differences</text>
    </svg>
  )
}

function Parallel() {
  const lanes = [0, 1, 2, 3]
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="One sequential lane replaced by several parallel lanes.">
      <Defs />
      <text x="10" y="18" className="d-cap">BEFORE</text>
      <rect x={10} y={26} width={290} height={14} rx={4} className="d-bar" />
      <text x="10" y="66" className="d-cap">AFTER</text>
      {lanes.map((i) => (
        <rect key={i} x={10} y={74 + i * 17} width={90 + (i % 2) * 14} height={11} rx={4} className="d-bar d-bar-accent" />
      ))}
    </svg>
  )
}

function Queue() {
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="Requests go through a queue to workers, then to storage or an industrial printer with duplicate checks.">
      <Defs />
      <Node x={10} y={60} w={66} label="Request" />
      <Arrow x1={76} y1={75} x2={98} y2={75} />
      {[0, 1, 2].map((i) => <rect key={i} x={100 + i * 12} y={62} width={9} height={26} rx={2} className="d-bar d-bar-accent" />)}
      <Arrow x1={136} y1={75} x2={158} y2={75} />
      <Node x={160} y={60} w={66} label="Workers" />
      <Arrow x1={226} y1={70} x2={246} y2={36} />
      <Arrow x1={226} y1={80} x2={246} y2={112} />
      <Node x={248} y={20} w={62} label="Storage" />
      <Node x={248} y={98} w={62} label="Printer" accent />
      <text x="190" y="146" className="d-note">duplicate check before print</text>
    </svg>
  )
}

const map = { workflow: Workflow, mcp: Mcp, replay: Replay, parallel: Parallel, queue: Queue }

export default function Diagram({ name }) {
  const C = map[name]
  return C ? <div className="diagram"><C /></div> : null
}
