import {useEffect,useRef,useState} from 'react';
import {PAYLOADS} from '../lib/enclave.js';
const STEPS=['Ingress','UDS Socket','MicroVM Boot','Solana Devnet Tx'];
export function JobDispatcher({dispatch}){
  const [wl,setWl]=useState('microvm_compute');const [pl,setPl]=useState(()=>JSON.stringify(PAYLOADS.microvm_compute,null,2));
  const [step,setStep]=useState(-1);const [rc,setRc]=useState('Awaiting dispatch.');
  const go=async()=>{const r=await dispatch(wl,pl,setStep);if(r)setRc(JSON.stringify(r,null,2))};
  return(<>
  <div className="row"><label htmlFor="wl">Workload</label><select id="wl" style={{width:200}} value={wl} onChange={e=>{setWl(e.target.value);setPl(JSON.stringify(PAYLOADS[e.target.value],null,2))}}>{Object.keys(PAYLOADS).map(k=><option key={k}>{k}</option>)}</select></div>
  <textarea rows={6} spellCheck={false} value={pl} onChange={e=>setPl(e.target.value)} aria-label="JSON payload"/>
  <div className="pipe">{STEPS.map((s,i)=><div key={s} className={'st'+(i<step?' done':i===step?' on':'')}>{s}</div>)}</div>
  <button className="btn" onClick={go}>Dispatch to Ring-0 Enclave</button><pre style={{marginTop:10,maxHeight:190}}>{rc}</pre></>)}
function Spark({label,data,color}){const r=useRef();
  useEffect(()=>{const x=r.current.getContext('2d');x.clearRect(0,0,240,56);x.strokeStyle='#ffffff10';for(let y=14;y<56;y+=14){x.beginPath();x.moveTo(0,y);x.lineTo(240,y);x.stroke()}
    x.strokeStyle=color;x.lineWidth=2;x.beginPath();data.forEach((v,i)=>{const px=i*4,py=54-v*.52;i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()},[data,color]);
  return <div className="g"><label><span>{label}</span><b className="mono">{Math.round(data[data.length-1]||0)}%</b></label><canvas ref={r} width={240} height={56}/></div>}
export function TaskManager({hist,procs,endTask,toast}){
  const [key,setKey]=useState(2);const [dir,setDir]=useState(-1);const [sel,setSel]=useState(null);
  const rows=[...procs].sort((a,b)=>(a[key]>b[key]?1:-1)*dir);
  const sort=i=>{setDir(key===i?-dir:1);setKey(i)};
  return(<>
  <div className="tabs"><span className="on">Performance</span><span>Processes</span><span>Services</span></div>
  <div className="graphs"><Spark label="CPU" data={hist.CPU} color="#FF6A00"/><Spark label="RAM" data={hist.RAM} color="#00C2D1"/><Spark label="Disk I/O" data={hist.Disk} color="#FF6A00"/><Spark label="Network" data={hist.Net} color="#00C2D1"/></div>
  <table><thead><tr>{[['PID',0],['Name',1],['CPU %',2],['Mem MiB',3]].map(([n,i])=><th key={n} onClick={()=>sort(i)}>{n}</th>)}<th>Status</th></tr></thead>
  <tbody>{rows.map(p=><tr key={p[0]} className={'p'+(sel===p[0]?' sel':'')} onClick={()=>setSel(p[0])}><td>{p[0]}</td><td>{p[1]}</td><td>{(+p[2]).toFixed(1)}</td><td>{p[3]}</td><td style={{color:'var(--g)'}}>{p[4]?'Isolated':'Running'}</td></tr>)}</tbody></table>
  <div className="row"><button className="btn alt" style={{marginLeft:'auto',background:'var(--r)',color:'#fff'}} onClick={()=>{if(sel===null)return toast('Select a process first');if(sel===1||sel===212)return toast('Protected: Ring-0 service cannot be ended');endTask(sel);setSel(null)}}>End Task</button></div></>)}
export function QuickSettings({sets,setSets,bright,setBright,log}){
  return(<>{[['bt','Bluetooth'],['wf','Wi-Fi'],['et','Ethernet'],['vp','VPN']].map(([k,n])=>
    <div className="row" key={k}><label>{n}</label><button className="tg" aria-label={n} aria-pressed={sets[k]} onClick={()=>{setSets(s=>({...s,[k]:!s[k]}));log(`${k} ${sets[k]?'off':'on'}`)}}/></div>)}
  <div className="row"><label>Brightness</label><input type="range" min="40" max="100" value={bright} onChange={e=>setBright(+e.target.value)}/></div>
  <div className="row"><label>Volume</label><input type="range" min="0" max="100" defaultValue="60"/></div>
  <h3 style={{margin:'10px 0 4px'}}>Paired devices</h3><div className="mono" style={{fontSize:12,color:'var(--m)'}}>Barcode Reader: connected<br/>Scanner: connected<br/>Headset: idle</div></>)}
export function Terminal({run}){const [out,setOut]=useState('arcadia@enclave:~$ type help');const [v,setV]=useState('');const ref=useRef();
  useEffect(()=>{ref.current.scrollTop=1e9},[out]);
  const submit=async e=>{if(e.key!=='Enter')return;const c=v.trim();setV('');setOut(o=>o+'\n$ '+c);const add=t=>setOut(o=>o+'\n'+t);
    if(c==='help')add('help, whoami, uname -a, clear, curl <submit>');else if(c==='whoami')add('user');else if(c==='uname -a')add('Linux arcadia 6.1.0-arcadia x86_64 GNU/Linux');
    else if(c==='clear')setOut('');else if(c.startsWith('curl')){add('POST /api/v1/jobs/submit ...');const r=await run();add(r?JSON.stringify(r):'busy, try again')}else if(c)add('command not found: '+c)};
  return(<><pre ref={ref} style={{height:180,overflow:'auto'}}>{out}</pre><input value={v} onChange={e=>setV(e.target.value)} onKeyDown={submit} placeholder="command" aria-label="Terminal input"/></>)}
export const Static=({t})=><pre>{t}</pre>;
export const STATIC={
 'Network Tools':'lo      127.0.0.1      UP\neth0    10.0.2.15      UP\norchestrator  127.0.0.1:8080  LISTEN\nuds     /tmp/arcadia/sockets/orchestrator.sock  READY',
 Diagnostics:'kvm            OK\nbzImage        OK\nrootfs images  OK (immutable)\nvsock          OK\nsolana rpc     devnet reachable',
 'PLC Monitor':'Line A   RUN    cycle 18 ms\nLine B   RUN    cycle 21 ms\nPress 3  IDLE   awaiting job\nEnclave  READY  0 jobs in flight',
 Maintenance:'Image: Arcadia OS 1.0 (Debian Bookworm)\nPending updates: none',
 'Control Panel':'Operator   user\nvCPUs      4\nMemory     2048 MiB\nKernel     custom bzImage',
 'File Manager':'/tmp/arcadia/sockets/orchestrator.sock\n/var/lib/arcadia/rootfs/worker.img\n/var/lib/arcadia/kernel/bzImage\n/home/user/receipts/'};
