import React, { useMemo, useState } from "react";
import { InlineMath, BlockMath } from "react-katex";
import { Atom, BookOpen, ChevronLeft, ChevronRight, CircleHelp, Gauge, Home, Menu, Orbit, Rocket, RotateCcw, Sparkles, Target, X, Zap } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const lessons = [
  ["overview", "Mission Control", <Rocket size={18}/>],
  ["distance", "Spatial Coordinates", <Orbit size={18}/>],
  ["acceleration", "Velocity Engine", <Zap size={18}/>],
  ["graphs", "Motion Analytics", <Target size={18}/>],
  ["projectile", "Trajectory Lab", <Atom size={18}/>],
  ["worked", "Simulation Protocol", <BookOpen size={18}/>],
  ["quiz", "Final Challenge", <CircleHelp size={18}/>],
];

const questions = [
  ["A probe travels 10 m forward and returns 10 m to its launch point. What is its displacement?", ["20 m", "10 m", "0 m", "-20 m"], 2, "Displacement depends only on the initial and final position. Returning to the launch point gives zero displacement."],
  ["Which kinematic quantity contains both magnitude and direction?", ["Distance", "Speed", "Displacement", "Time"], 2, "Displacement is a vector because it includes direction."],
  ["A rover changes velocity from 5 m/s to 15 m/s in 2 seconds. What is its acceleration?", ["5 m/s²", "10 m/s²", "20 m/s²", "7.5 m/s²"], 0, "Acceleration = (15 − 5) / 2 = 5 m/s²."],
  ["What does the gradient of a velocity-time graph represent?", ["Displacement", "Speed", "Acceleration", "Distance"], 2, "The gradient, or slope, of a velocity-time graph gives acceleration."],
  ["Ignoring air resistance, what is the horizontal acceleration of a projectile?", ["9.8 m/s²", "0 m/s²", "Depends on angle", "Infinite"], 1, "Gravity acts vertically, so horizontal acceleration is zero."]
];

function PanelTitle({ tag, title, text }) {
  return <div className="panel-title">
    <p className="signal-tag"><span/> {tag}</p>
    <h1>{title}</h1>
    {text && <p className="panel-text">{text}</p>}
  </div>;
}

function NextButton({ onClick, children="NEXT SYSTEM" }) {
  return <button className="neon-button" onClick={onClick}>{children}<ChevronRight size={18}/></button>;
}

function Overview({ complete, next }) {
  return <section className="screen overview-screen">
    <div className="mission-hero">
      <div className="star-field"><i/><i/><i/><i/><i/><i/></div>
      <div className="mission-copy">
        <p className="signal-tag"><span/> PHYSICS LAB // ONLINE</p>
        <h1>Navigate the<br/><em>physics of motion.</em></h1>
        <p>Enter an interactive kinematics laboratory. Manipulate variables, decode graphs, simulate trajectories, and complete the final challenge.</p>
        <div className="mission-actions">
          <button className="neon-button" onClick={()=>{complete();next()}}>INITIALIZE MISSION <Rocket size={18}/></button>
          <span className="mission-time">◷ EST. MISSION TIME: 35 MIN</span>
        </div>
      </div>
      <div className="orbital-core">
        <div className="core-ring r1"/><div className="core-ring r2"/><div className="core-ring r3"/>
        <div className="core"><Atom size={72}/></div>
        <div className="data-chip chip-one"><small>VELOCITY</small><b>v = u + at</b></div>
        <div className="data-chip chip-two"><small>DISPLACEMENT</small><b>Δs = ut + ½at²</b></div>
        <div className="satellite s1"/><div className="satellite s2"/>
      </div>
    </div>

    <div className="system-status">
      <div><span className="status-dot"/> ALL SYSTEMS NOMINAL</div>
      <div>MODULE: <b>KINEMATICS // 01</b></div>
      <div>GRAVITY CONSTANT: <b>9.8 m/s²</b></div>
    </div>

    <div className="module-grid">
      {[
        ["01", "COORDINATE SYSTEM", "Track distance and displacement across a reference frame.", Orbit],
        ["02", "MOTION ENGINE", "Control velocity, acceleration and equations of motion.", Zap],
        ["03", "DATA VISUALIZER", "Decode position, velocity and acceleration graphs.", Target],
        ["04", "TRAJECTORY LAB", "Launch and analyze a virtual projectile.", Atom]
      ].map(([n,t,d,Icon])=><div className="tech-card" key={n}><div className="tech-number">{n}</div><Icon/><h3>{t}</h3><p>{d}</p><div className="tech-line"/></div>)}
    </div>
  </section>;
}

function Distance({ complete, next }) {
  const [position,setPosition]=useState(0);
  const [returned,setReturned]=useState(false);
  const distance=returned?position*2:position;
  const displacement=returned?0:position;
  return <section className="screen">
    <PanelTitle tag="LAB 01 // SPATIAL COORDINATES" title="Distance vs Displacement" text="A path records total travel. A vector records the direct change between the origin and final coordinate."/>
    <div className="holo-grid">
      <div className="holo-card amber"><div className="holo-label">SCALAR</div><h2>DISTANCE</h2><p>Total length of the path travelled through space.</p><strong>MAGNITUDE ONLY</strong></div>
      <div className="holo-card cyan"><div className="holo-label">VECTOR</div><h2>DISPLACEMENT</h2><p>Change in position measured from origin to final coordinate.</p><strong>MAGNITUDE + DIRECTION</strong></div>
    </div>
    <div className="lab-console">
      <div className="console-head"><div><p className="signal-tag"><span/> LIVE SIMULATION</p><h2>Coordinate Transport Array</h2></div><div className="live-pill"><i/> LIVE</div></div>
      <div className="radar-area">
        <div className="coordinate-track"><div className="track-glow"/><div className="origin-node">0</div><div className="target-node">20</div><div className="rover" style={{left:`calc(${position/20*100}% - 18px)`}}>◉</div></div>
        <div className="coord-labels"><span>ORIGIN</span><span>20 METERS</span></div>
      </div>
      <div className="range-panel"><label>POSITION COORDINATE <b>{position.toFixed(1)} m</b></label><input type="range" min="0" max="20" step=".5" value={position} onChange={e=>{setPosition(+e.target.value);setReturned(false)}}/></div>
      <div className="console-actions"><button className="outline-button" disabled={!position} onClick={()=>setReturned(true)}><RotateCcw size={16}/> RETURN TO ORIGIN</button><span>{returned ? "RETURN SEQUENCE COMPLETE" : "AWAITING INPUT"}</span></div>
      <div className="telemetry-grid"><div><small>PATH DISTANCE</small><strong>{distance.toFixed(1)} <em>m</em></strong></div><div><small>NET DISPLACEMENT</small><strong>{displacement.toFixed(1)} <em>m</em></strong></div></div>
      {returned&&position>0&&<div className="terminal-message">✓ SIGNAL CONFIRMED: path distance remains non-zero while net displacement returns to zero.</div>}
    </div>
    <div className="equation-strip"><span>CORE RELATION</span><BlockMath math="\Delta s = s_f - s_i"/></div>
    <div className="nav-next"><NextButton onClick={()=>{complete();next()}}/></div>
  </section>;
}

function Acceleration({ complete, next }) {
  const [u,setU]=useState(5),[a,setA]=useState(2),[t,setT]=useState(4);
  const v=u+a*t, s=u*t+.5*a*t*t;
  const Field=({title,val,set,unit})=><label className="control-field"><span>{title}</span><div><input type="number" value={val} onChange={e=>set(Number(e.target.value))}/><b>{unit}</b></div></label>;
  return <section className="screen">
    <PanelTitle tag="LAB 02 // VELOCITY ENGINE" title="Power the motion model" text="Inject known variables into the engine and observe the calculated state of the system."/>
    <div className="formula-deck">
      <div className="formula-module"><span>VELOCITY VECTOR</span><BlockMath math="v = u + at"/><p>Final velocity after constant acceleration.</p></div>
      <div className="formula-module"><span>POSITION DELTA</span><BlockMath math="\Delta s = ut + \frac{1}{2}at^2"/><p>Displacement after a time interval.</p></div>
      <div className="formula-module"><span>TIMELESS SOLVER</span><BlockMath math="v^2 = u^2 + 2a\Delta s"/><p>Useful when time is not known.</p></div>
    </div>
    <div className="engine-console">
      <div className="console-head"><div><p className="signal-tag"><span/> MOTION ENGINE</p><h2>Variable Injection Panel</h2></div><Gauge size={29}/></div>
      <div className="field-grid"><Field title="INITIAL VELOCITY // U" val={u} set={setU} unit="m/s"/><Field title="ACCELERATION // A" val={a} set={setA} unit="m/s²"/><Field title="TIME INTERVAL // T" val={t} set={setT} unit="s"/></div>
      <div className="output-array"><div><small>FINAL VELOCITY</small><strong>{v.toFixed(2)} <em>m/s</em></strong><span>v = u + at</span></div><div><small>DISPLACEMENT</small><strong>{s.toFixed(2)} <em>m</em></strong><span>Δs = ut + ½at²</span></div></div>
    </div>
    <div className="nav-next"><NextButton onClick={()=>{complete();next()}}/></div>
  </section>;
}

function Graphs({ complete, next }) {
  const [velocity,setVelocity]=useState(5),[acc,setAcc]=useState(1),[type,setType]=useState("position");
  const data=useMemo(()=>Array.from({length:11},(_,time)=>({time,position:+(velocity*time+.5*acc*time*time).toFixed(2),velocity:+(velocity+acc*time).toFixed(2),acceleration:acc})),[velocity,acc]);
  const config={position:["position","POSITION / TIME","POSITION (m)","Gradient → velocity"],velocity:["velocity","VELOCITY / TIME","VELOCITY (m/s)","Gradient → acceleration • Area → displacement"],acceleration:["acceleration","ACCELERATION / TIME","ACCELERATION (m/s²)","Horizontal line → constant acceleration"]}[type];
  return <section className="screen">
    <PanelTitle tag="LAB 03 // MOTION ANALYTICS" title="Decode the signal" text="Alter the source variables and inspect how the generated motion signature changes over time."/>
    <div className="analytics-controls"><div className="slider-unit"><label>INITIAL VELOCITY <b>{velocity} m/s</b></label><input type="range" min="-10" max="20" value={velocity} onChange={e=>setVelocity(+e.target.value)}/></div><div className="slider-unit"><label>ACCELERATION <b>{acc} m/s²</b></label><input type="range" min="-5" max="10" value={acc} onChange={e=>setAcc(+e.target.value)}/></div></div>
    <div className="signal-tabs">{["position","velocity","acceleration"].map(x=><button key={x} className={type===x?"active":""} onClick={()=>setType(x)}>{x==="position"?"POSITION":x==="velocity"?"VELOCITY":"ACCELERATION"}</button>)}</div>
    <div className="analytics-screen">
      <div className="screen-head"><div><span>REAL-TIME SIGNAL</span><h2>{config[1]}</h2></div><div className="scan-icon"><Target size={22}/></div></div>
      <div className="chart-wrap"><ResponsiveContainer width="100%" height={390}><LineChart data={data}><CartesianGrid strokeDasharray="3 5" stroke="rgba(100,210,255,.18)"/><XAxis dataKey="time" stroke="#7e94a8" label={{value:"TIME (s)",position:"insideBottom",offset:-4,fill:"#7e94a8"}}/><YAxis stroke="#7e94a8" label={{value:config[2],angle:-90,position:"insideLeft",fill:"#7e94a8"}}/><Tooltip contentStyle={{background:"#081222",border:"1px solid #1b4c66",borderRadius:"10px"}}/><Line type="monotone" dataKey={config[0]} stroke="#49d9ff" strokeWidth={3} dot={{r:4,fill:"#7cf4ff"}}/></LineChart></ResponsiveContainer></div>
      <div className="signal-readout">ANALYSIS: {config[3]}</div>
    </div>
    <div className="nav-next"><NextButton onClick={()=>{complete();next()}}/></div>
  </section>;
}

function Projectile({ complete, next }) {
  const [angle,setAngle]=useState(45),[speed,setSpeed]=useState(25),g=9.8,rad=angle*Math.PI/180;
  const flight=2*speed*Math.sin(rad)/g, height=speed**2*Math.sin(rad)**2/(2*g), range=speed**2*Math.sin(2*rad)/g;
  const points=useMemo(()=>Array.from({length:61},(_,i)=>{const tt=flight*i/60;return{x:speed*Math.cos(rad)*tt,y:Math.max(0,speed*Math.sin(rad)*tt-.5*g*tt*tt)}}),[angle,speed,flight,rad]);
  const poly=points.map(p=>`${42+p.x/Math.max(range,1)*630},360-p.y/Math.max(height,1)*290`).join(" ");
  return <section className="screen">
    <PanelTitle tag="LAB 04 // TRAJECTORY LAB" title="Launch sequence" text="Tune the launch vector. The simulator resolves horizontal and vertical motion independently."/>
    <div className="trajectory-layout">
      <div className="launch-panel"><div className="launch-title"><Atom size={24}/><div><small>INPUT ARRAY</small><h2>Launch Controls</h2></div></div>
        <div className="slider-unit"><label>LAUNCH ANGLE <b>{angle}°</b></label><input type="range" min="5" max="85" value={angle} onChange={e=>setAngle(+e.target.value)}/></div>
        <div className="slider-unit"><label>INITIAL VELOCITY <b>{speed} m/s</b></label><input type="range" min="5" max="50" value={speed} onChange={e=>setSpeed(+e.target.value)}/></div>
        <div className="vector-code"><p><InlineMath math="u_x = u\cos\theta"/></p><p><InlineMath math="u_y = u\sin\theta"/></p><p><InlineMath math="y = u_y t-\frac{1}{2}gt^2"/></p></div>
      </div>
      <div className="trajectory-screen"><div className="screen-head"><div><span>SIMULATION ACTIVE</span><h2>TRAJECTORY VECTOR</h2></div><div className="live-pill"><i/> LIVE</div></div><svg viewBox="0 0 720 410"><defs><filter id="glow"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g className="grid-lines">{Array.from({length:8},(_,i)=><line key={"v"+i} x1={40+i*85} x2={40+i*85} y1="35" y2="360"/>)}{Array.from({length:5},(_,i)=><line key={"h"+i} x1="40" x2="680" y1={70+i*72} y2={70+i*72}/>)}</g><line x1="40" x2="680" y1="360" y2="360" className="ground"/><polyline points={poly} className="trajectory-line" filter="url(#glow)"/><circle cx={42+points[30].x/Math.max(range,1)*630} cy={360-points[30].y/Math.max(height,1)*290} r="9" className="launch-object"/><text x="45" y="388">ORIGIN</text><text x="610" y="388">RANGE</text></svg></div>
    </div>
    <div className="metric-grid"><div><small>MAX HEIGHT</small><strong>{height.toFixed(2)}<em> m</em></strong></div><div><small>HORIZONTAL RANGE</small><strong>{range.toFixed(2)}<em> m</em></strong></div><div><small>FLIGHT TIME</small><strong>{flight.toFixed(2)}<em> s</em></strong></div></div>
    <div className="nav-next"><NextButton onClick={()=>{complete();next()}}/></div>
  </section>;
}

function Worked({ complete, next }) {
  const [step,setStep]=useState(0);
  const steps=[
    ["ACQUIRE KNOWN DATA",<><p>Initial velocity, acceleration and time are available:</p><BlockMath math="u=5\,m/s,\quad a=2\,m/s^2,\quad t=4\,s"/></>],
    ["SELECT SOLVER",<><p>Because velocity, acceleration and time are known:</p><BlockMath math="v=u+at"/></>],
    ["INJECT VARIABLES",<BlockMath math="v=5+(2)(4)"/>],
    ["EXECUTE CALCULATION",<><BlockMath math="v=13\,m/s"/><div className="terminal-message">✓ SOLUTION VERIFIED: final velocity = 13 m/s</div></>]
  ];
  return <section className="screen">
    <PanelTitle tag="SIMULATION PROTOCOL" title="Worked Example" text="Follow the solver sequence one operation at a time."/>
    <div className="protocol-question"><span>INPUT PROBLEM</span><h2>A vehicle begins at 5 m/s and accelerates at 2 m/s² for 4 seconds. Determine its final velocity.</h2></div>
    <div className="protocol-list">{steps.map((s,i)=><div className={`protocol-step ${i<=step?"unlocked":""}`} key={i}><button onClick={()=>i<=step&&setStep(i)}><b>0{i+1}</b><span>{s[0]}</span><ChevronRight size={19}/></button>{i<=step&&<div className="protocol-content">{s[1]}</div>}</div>)}</div>
    {step<steps.length-1?<button className="neon-button" onClick={()=>setStep(step+1)}>UNLOCK NEXT OPERATION <ChevronRight size={18}/></button>:<div className="nav-next"><NextButton onClick={()=>{complete();next()}} children="BEGIN FINAL CHALLENGE"/></div>}
  </section>;
}

function Quiz({ complete, restart }) {
  const [current,setCurrent]=useState(0),[selected,setSelected]=useState(null),[checked,setChecked]=useState(false),[score,setScore]=useState(0),[finished,setFinished]=useState(false);
  const q=questions[current];
  const check=()=>{if(selected===null)return;setChecked(true);if(selected===q[2])setScore(s=>s+1)};
  const move=()=>{if(current===questions.length-1){setFinished(true);complete();return}setCurrent(c=>c+1);setSelected(null);setChecked(false)};
  if(finished){const pct=Math.round(score/questions.length*100);return <section className="screen final-screen"><div className="victory-orbit"><div/><div/><Sparkles size={58}/></div><p className="signal-tag"><span/> MISSION COMPLETE</p><h1>Simulation <em>successful.</em></h1><p>You have completed the Kinematics interactive laboratory.</p><div className="score-core"><strong>{pct}%</strong><span>{score} / {questions.length} SIGNALS CORRECT</span></div><button className="neon-button" onClick={restart}><RotateCcw size={17}/> REINITIALIZE MISSION</button></section>}
  return <section className="screen">
    <PanelTitle tag="FINAL CHALLENGE // KNOWLEDGE CHECK" title="Test the system" text="Analyze each signal and submit the correct response."/>
    <div className="challenge-progress"><span>CHALLENGE {String(current+1).padStart(2,"0")} / {questions.length}</span><div><i style={{width:`${(current+1)/questions.length*100}%`}}/></div></div>
    <div className="challenge-card"><div className="question-code">QUERY_{String(current+1).padStart(2,"0")}</div><h2>{q[0]}</h2><div className="answer-grid">{q[1].map((a,i)=>{let cn="answer";if(selected===i)cn+=" selected";if(checked&&i===q[2])cn+=" correct";if(checked&&selected===i&&i!==q[2])cn+=" wrong";return <button key={a} className={cn} disabled={checked} onClick={()=>setSelected(i)}><b>{String.fromCharCode(65+i)}</b>{a}</button>})}</div>
      {!checked?<button className="neon-button" disabled={selected===null} onClick={check}>VERIFY RESPONSE <ChevronRight size={18}/></button>:<><div className={`response-message ${selected===q[2]?"positive":"negative"}`}><b>{selected===q[2]?"✓ RESPONSE ACCEPTED":"! RESPONSE REJECTED"}</b><p>{q[3]}</p></div><button className="neon-button" onClick={move}>{current===questions.length-1?"COMPLETE MISSION":"NEXT CHALLENGE"}<ChevronRight size={18}/></button></>}
    </div>
  </section>;
}

export default function App(){
  const [active,setActive]=useState("overview"),[open,setOpen]=useState(false),[completed,setCompleted]=useState([]);
  const index=lessons.findIndex(x=>x[0]===active);
  const finish=id=>setCompleted(c=>c.includes(id)?c:[...c,id]);
  const go=id=>{setActive(id);setOpen(false);window.scrollTo({top:0,behavior:"smooth"})};
  const common=id=>({complete:()=>finish(id),next:()=>go(lessons[Math.min(lessons.length-1,lessons.findIndex(x=>x[0]===id)+1)][0])});
  let page=active==="overview"?<Overview {...common("overview")}/>:active==="distance"?<Distance {...common("distance")}/>:active==="acceleration"?<Acceleration {...common("acceleration")}/>:active==="graphs"?<Graphs {...common("graphs")}/>:active==="projectile"?<Projectile {...common("projectile")}/>:active==="worked"?<Worked {...common("worked")}/>:<Quiz complete={()=>finish("quiz")} restart={()=>{setCompleted([]);go("overview")}}/>;
  return <div className="app-shell">
    <div className="ambient ambient-a"/><div className="ambient ambient-b"/>
    <aside className={`command-rail ${open?"open":""}`}>
      <div className="rail-brand"><div className="brand-mark"><Atom size={25}/></div><div><h1>PHYSICS<span>LAB</span></h1><small>INTERACTIVE SYSTEM</small></div><button className="rail-close" onClick={()=>setOpen(false)}><X/></button></div>
      <div className="mission-meter"><div><span>MISSION PROGRESS</span><b>{Math.round(completed.length/lessons.length*100)}%</b></div><div className="meter"><i style={{width:`${completed.length/lessons.length*100}%`}}/></div><small>{completed.length} / {lessons.length} SYSTEMS SYNCHRONIZED</small></div>
      <nav>{lessons.map(([id,name,icon],i)=><button key={id} className={`${active===id?"active":""} ${completed.includes(id)?"done":""}`} onClick={()=>go(id)}><span className="nav-index">{String(i+1).padStart(2,"0")}</span>{icon}<span className="nav-name">{name}</span>{completed.includes(id)&&<b className="nav-check">✓</b>}</button>)}</nav>
      <div className="rail-bottom"><span className="status-dot"/> LINK STABLE <small>IB PHYSICS • CH.01</small></div>
    </aside>
    {open&&<div className="rail-overlay" onClick={()=>setOpen(false)}/>}
    <main className="main-frame">
      <header className="system-bar"><button className="mobile-menu" onClick={()=>setOpen(true)}><Menu/></button><div className="system-id"><span>COURSE / IB PHYSICS</span><b>CHAPTER 01: KINEMATICS</b></div><div className="system-right"><span className="pulse"/><span>LAB NETWORK SECURE</span><div className="chapter-number">{String(index+1).padStart(2,"0")}</div></div></header>
      <div className="screen-container">{page}</div>
    </main>
  </div>;
}