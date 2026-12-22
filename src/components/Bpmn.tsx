// Redrawn from the team's Liquio BPMN ("BPMN schema", Cash For Work pool, four lanes).
// Labels follow the original; only the visual style is ours. Styles live under `.bpmn` in index.css.

type Pt = { x: number; y: number }

function Task({ x, y, lines, auto }: { x: number; y: number; lines: [string, string?]; auto?: boolean }) {
  const [a, b] = lines
  return (
    <g className={auto ? "task svc" : "task user"}>
      <rect x={x} y={y} width={136} height={56} rx={3} />
      {auto && <text x={x + 10} y={y + 13} className="tag">Automated task</text>}
      <text x={x + 10} y={auto ? y + 30 : y + (b ? 24 : 32)} className="t1">{a}</text>
      {b && <text x={x + 10} y={auto ? y + 45 : y + 40} className="t2">{b}</text>}
    </g>
  )
}

function Intermediate({ x, y, kind }: Pt & { kind: "record" | "message" | "timer" }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={14} className="ev-int" />
      <circle r={11} className="ev-int" />
      <g className="ev-icon">
        {kind === "record" && (<><rect x={-5} y={-6} width={10} height={12} /><path d="M-3,-2.5h6M-3,0.5h6M-3,3.5h6" /></>)}
        {kind === "message" && (<><rect x={-6} y={-4.5} width={12} height={9} /><path d="M-6,-4.5 L0,0.5 L6,-4.5" /></>)}
        {kind === "timer" && (<><circle r={6.5} /><path d="M0,-4 V0 L3,2" /></>)}
      </g>
    </g>
  )
}

function End({ x, y, err }: Pt & { err?: boolean }) {
  return <circle cx={x} cy={y} r={14} className={err ? "ev-end err" : "ev-end"} />
}

function Xor({ x, y }: Pt) {
  return (
    <g className="gw">
      <path d={`M${x},${y - 22} L${x + 22},${y} L${x},${y + 22} L${x - 22},${y} Z`} />
      <text x={x} y={y + 6} className="gw-x">×</text>
    </g>
  )
}

function Parallel({ x, y }: Pt) {
  return (
    <g className="gw">
      <path d={`M${x},${y - 22} L${x + 22},${y} L${x},${y + 22} L${x - 22},${y} Z`} />
      <path d={`M${x - 9},${y} H${x + 9} M${x},${y - 9} V${y + 9}`} className="gw-plus" />
    </g>
  )
}

/** Multi-line label. anchor: "c" centre, "e" end, "s" start. */
function Label({ x, y, lines, anchor = "s", err }: Pt & { lines: string[]; anchor?: "s" | "c" | "e"; err?: boolean }) {
  const cls = ["lbl", anchor === "c" && "c", anchor === "e" && "e", err && "err-t"].filter(Boolean).join(" ")
  return (
    <>
      {lines.map((l, i) => <text key={i} x={x} y={y + i * 13} className={cls}>{l}</text>)}
    </>
  )
}

export function Bpmn() {
  return (
    <svg viewBox="0 0 1880 705" role="img" aria-labelledby="bpmn-title bpmn-desc">
      <title id="bpmn-title">Cash for Work process, BPMN</title>
      <desc id="bpmn-desc">
        Four lanes: applicant, field agent, supervisor and finance officer. The applicant gives consent; the field agent enters the data and submits the
        registration, which is recorded on the OpenG2P tablet; an automated eligibility check follows. If not eligible, an information update is requested,
        the applicant is notified and the application is rejected. If eligible, the applicant is notified and provides biometric information for the
        10-day cycle. The supervisor records worksite attendance on the ODK Collect tablet. After the 10-day work cycle, payroll is generated
        automatically. In parallel, the finance officer is notified after one minute that payroll is ready, then reviews and approves it. If approved,
        payment is disbursed, the beneficiary record is updated for the next cycle and the applicant is notified: the work cycle is complete.
        If not approved, the payment is rejected.
      </desc>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="bp-head" /></marker>
      </defs>

      {/* lanes */}
      <g className="bp-lanes">
        <rect x="0" y="0" width="1880" height="190" className="lane a" />
        <rect x="0" y="190" width="1880" height="150" className="lane b" />
        <rect x="0" y="340" width="1880" height="110" className="lane a" />
        <rect x="0" y="450" width="1880" height="210" className="lane b" />
        <line x1="120" y1="0" x2="120" y2="660" className="lane-sep" />
        <text x="16" y="90" className="lane-t">Applicant</text><text x="16" y="106" className="lane-s">Bwalya</text>
        <text x="16" y="260" className="lane-t">Field agent</text><text x="16" y="276" className="lane-s">CWAC / WDC</text>
        <text x="16" y="390" className="lane-t">Supervisor</text><text x="16" y="406" className="lane-s">Worksite</text>
        <text x="16" y="550" className="lane-t">Finance officer</text><text x="16" y="566" className="lane-s">Local authority</text>
      </g>

      {/* "Registration" group, as in the original */}
      <rect x="134" y="6" width="896" height="648" rx="10" className="group" />
      <text x="148" y="30" className="group-t">Registration</text>

      {/* flows */}
      <g className="bp-flow" markerEnd="url(#arr)">
        <path d="M164,110 H190" />
        <path d="M258,138 V237" />
        <path d="M326,265 H366" />
        <path d="M394,265 H430" />
        <path d="M566,265 H598" />
        <path d="M642,265 H706" />
        <path d="M720,251 V139" />
        <path d="M734,125 H800" />
        <path d="M868,153 V367" />
        <path d="M936,395 H966" />
        <path d="M994,395 H1060 V496" />
        <path d="M1074,510 H1100" />
        <path d="M1236,510 H1258" />
        <path d="M1302,510 H1320" />
        <path d="M1456,510 H1478" />
        <path d="M1522,510 H1560" />
        <path d="M1696,510 H1726" />
        <path d="M1740,496 V59" />
        <path d="M1754,45 H1796" />
        <path d="M1280,532 V626" />
        <path d="M1294,640 H1386" />
      </g>
      <g className="bp-flow bp-err" markerEnd="url(#arr)">
        <path d="M620,243 V229" />
        <path d="M620,201 V59" />
        <path d="M634,45 H746" />
        <path d="M1500,532 V571" />
      </g>

      {/* applicant */}
      <circle cx="150" cy="110" r="14" className="ev-start" />
      <Task x={190} y={82} lines={["Give consent", "to share personal info"]} />
      <Intermediate x={620} y={45} kind="message" />
      <Label x={602} y={41} anchor="e" lines={["Notify applicant:", "application rejected"]} err />
      <End x={760} y={45} err />
      <Label x={780} y={49} lines={["Application rejected"]} err />
      <Intermediate x={720} y={125} kind="message" />
      <Label x={736} y={164} lines={["Notify applicant:", "application successful"]} />
      <Task x={800} y={97} lines={["Provide biometric info", "(10-day cycle)"]} />
      <Intermediate x={1740} y={45} kind="message" />
      <Label x={1722} y={41} anchor="e" lines={["Notify applicant:", "payment disbursed"]} />
      <End x={1810} y={45} />
      <Label x={1810} y={78} anchor="c" lines={["Work cycle", "complete"]} />

      {/* field agent */}
      <Task x={190} y={237} lines={["Enter data &", "submit registration"]} />
      <Intermediate x={380} y={265} kind="record" />
      <Label x={380} y={304} anchor="c" lines={["Recording application", "on OpenG2P tablet"]} />
      <Task x={430} y={237} lines={["Eligibility check"]} auto />
      <Xor x={620} y={265} />
      <Label x={620} y={302} anchor="c" lines={["Eligible?"]} />
      <text x="628" y="240" className="lbl tiny err-t">No</text>
      <text x="650" y="258" className="lbl tiny">Yes</text>
      <Intermediate x={620} y={215} kind="record" />
      <Label x={602} y={211} anchor="e" lines={["Requesting applicant", "information update"]} />
      <Intermediate x={720} y={265} kind="record" />
      <Label x={720} y={304} anchor="c" lines={["Requesting applicant", "information update"]} />

      {/* supervisor */}
      <Task x={800} y={367} lines={["Record worksite", "attendance (10 days)"]} />
      <Intermediate x={980} y={395} kind="record" />
      <Label x={966} y={432} anchor="c" lines={["Recording attendance", "on ODK Collect tablet"]} />

      {/* finance officer */}
      <Intermediate x={1060} y={510} kind="timer" />
      <Label x={1060} y={548} anchor="c" lines={["After 10-day", "work cycle"]} />
      <Task x={1100} y={482} lines={["Payroll generation"]} auto />
      <Parallel x={1280} y={510} />
      <Task x={1320} y={482} lines={["Review and", "approve payroll"]} />
      <Xor x={1500} y={510} />
      <Label x={1500} y={478} anchor="c" lines={["Approved?"]} />
      <text x="1530" y="502" className="lbl tiny">Yes</text>
      <text x="1508" y="556" className="lbl tiny err-t">No</text>
      <Task x={1560} y={482} lines={["Payment", "disbursed"]} />
      <Intermediate x={1740} y={510} kind="record" />
      <Label x={1740} y={548} anchor="c" lines={["Requesting beneficiary", "record update", "for next cycle"]} />
      <End x={1500} y={585} err />
      <Label x={1520} y={589} lines={["Payment rejected"]} err />
      <Intermediate x={1280} y={640} kind="timer" />
      <Label x={1260} y={644} anchor="e" lines={["1 min"]} />
      <Intermediate x={1400} y={640} kind="message" />
      <Label x={1420} y={636} lines={["Notify finance officer:", "payroll ready for review"]} />

      {/* legend */}
      <g transform="translate(130,688)" className="legend">
        <rect x="0" y="-11" width="22" height="14" rx="2" className="task-user-swatch" /><text x="30" y="0" className="lbl">Task (by the person in that lane)</text>
        <rect x="250" y="-11" width="22" height="14" rx="2" className="task-svc-swatch" /><text x="280" y="0" className="lbl">Automated task</text>
        <path d="M410,-4 l8,-8 8,8 -8,8z" className="gw-swatch" /><text x="434" y="0" className="lbl">Gateway (× decision, + parallel)</text>
        <circle cx="660" cy="-4" r="7" className="ev-int" /><text x="674" y="0" className="lbl">Intermediate event: record, message or timer</text>
        <line x1="960" y1="-4" x2="1000" y2="-4" className="err-swatch" /><text x="1010" y="0" className="lbl">Rejection path</text>
      </g>
    </svg>
  )
}
