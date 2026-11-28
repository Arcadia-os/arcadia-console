import {useState,useRef,useEffect,useCallback} from 'react';
import Win from './Win.jsx';import {JobDispatcher,TaskManager,QuickSettings,Terminal,Static,STATIC} from './Apps.jsx';
import {INITIAL_PROCS,rnd,buildReceipt,dispatchToBackend} from '../lib/enclave.js';import {useToast} from '../toast.jsx';
const ICONS=[['Control Panel','CP'],['File Manager','FM'],['Terminal','>_'],['Diagnostics','DX'],['PLC Monitor','PL'],['Network Tools','NT'],['Logs','LG'],['Maintenance','MT']];
const SIZE={'Job Dispatcher':460,'Task Manager':460,'Quick Settings':300};const PS={'Job Dispatcher':[120,10],'Task Manager':[600,10],'Quick Settings':[780,60]};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const seed=()=>Array.from({length:30},()=>rnd(10,40));
export default function Sandbox(){
  const toast=useToast();const osRef=useRef();const zRef=useRef(10);const busy=useRef(false);
  const [auth,setAuth]=useState(false);const [u,setU]=useState('');const [pw,setPw]=useState('');const [err,setErr]=useState('');
  const [wins,setWins]=useState([]);const [procs,setProcs]=useState(INITIAL_PROCS);const procsRef=useRef(procs);procsRef.current=procs;
  const [logs,setLogs]=useState([]);const [sets,setSets]=useState({bt:true,wf:true,et:true,vp:false});const [bright,setBright]=useState(100);
  const [hist,setHist]=useState({CPU:seed(),RAM:seed(),Disk:seed(),Net:seed()});const [now,setNow]=useState(new Date());const [t0]=useState(Date.now());
  const log=useCallback(m=>setLogs(l=>[...l,`${new Date().toLocaleTimeString()}  ${m}`]),[]);
  useEffect(()=>{const id=setInterval(()=>{setNow(new Date());
    setProcs(ps=>ps.map(p=>p[4]?p:[p[0],p[1],Math.max(.1,+p[2]+rnd(-.4,.4)),p[3]]));
    const cpu=procsRef.current.reduce((a,p)=>a+(+p[2]),0),vm=procsRef.current.some(p=>p[4]);
    const push=(a,v)=>[...a.slice(-59),v];
    setHist(h=>({CPU:push(h.CPU,Math.min(98,cpu*3+rnd(5,15))),RAM:push(h.RAM,38+rnd(-2,4)+(vm?25:0)),Disk:push(h.Disk,rnd(5,40)),Net:push(h.Net,rnd(10,70))}))},1000);return()=>clearInterval(id)},[]);
  const cpuSum=procs.reduce((a,p)=>a+(+p[2]),0);
  const open=useCallback(name=>{setWins(ws=>{const z=++zRef.current,e=ws.find(w=>w.name===name);if(e)return ws.map(w=>w.name===name?{...w,min:false,z}:w);
    const i=ws.length,w=SIZE[name]||380,[px,py]=PS[name]||[150+i*30,40+i*26],W=osRef.current?.clientWidth||1100;
    return[...ws,{name,x:Math.max(0,Math.min(px,W-w-8)),y:py,w,z,min:false}]})},[]);
  const dispatch=useCallback(async(wl,payload,onStep=()=>{})=>{if(busy.current)return null;busy.current=true;
    const vmId=Math.floor(rnd(1000,9999)),cid=vmId+3,uds=+rnd(3.1,13.8).toFixed(1),boot=Math.floor(rnd(110,190)),pid=700+Math.floor(rnd(0,200));
    log(`ingress job_${vmId} ${wl}`);
    onStep(0);await wait(240);
    onStep(1);const liveRes=await dispatchToBackend(vmId,wl,payload);
    if(!liveRes.live)await wait(uds*25);
    onStep(2);setProcs(p=>[...p,[pid,`microvm-worker[cid=${cid}]`,38,2048,'vm']]);await wait(480);setProcs(p=>p.filter(x=>x[0]!==pid));
    onStep(3);await wait(260);
    onStep(4);const r=await buildReceipt(vmId,wl,payload,cid,uds,boot,liveRes);
    log(`${liveRes.live?'UDS':'LOCAL'} job_${vmId} cid=${cid} rtt=${r.uds_dispatch_ms}ms (${r.status})`);
    busy.current=false;return r},[log]);
  const login=e=>{e.preventDefault();if(u==='user'&&pw==='user'){setAuth(true);open('Job Dispatcher');open('Task Manager')}else setErr('Invalid credentials. Use user / user.')};
  const endTask=pid=>{const p=procs.find(x=>x[0]===pid);if(p){log(`killed pid ${pid} ${p[1]}`);setProcs(ps=>ps.filter(x=>x[0]!==pid))}};
  const body=n=>n==='Job Dispatcher'?<JobDispatcher dispatch={dispatch}/>:n==='Task Manager'?<TaskManager hist={hist} procs={procs} endTask={endTask} toast={toast}/>
    :n==='Quick Settings'?<QuickSettings {...{sets,setSets,bright,setBright,log}}/>:n==='Terminal'?<Terminal run={()=>dispatch('microvm_compute','{"rootfs_cid":"worker"}')}/>
    :n==='Logs'?<pre style={{height:200,overflow:'auto'}}>{logs.join('\n')||'No events yet.'}</pre>:<Static t={n==='Maintenance'?STATIC[n]+`\nUptime: ${Math.floor((now-t0)/1000)}s`:STATIC[n]}/>;
  const top=wins.length?Math.max(...wins.filter(w=>!w.min).map(w=>w.z),0):0;
  return(<section id="workstation"><h2>Desktop Environment</h2>
  <p style={{color:'var(--m)',marginBottom:20}}>Interactive desktop shell bound to <code className="mono">127.0.0.1:8080</code> when the local orchestrator daemon is active.</p>
  <div className="os" ref={osRef} style={{filter:`brightness(${bright}%)`}}><div className="wall"/>
  {!auth&&<div id="login"><form onSubmit={login}><h3>Operator sign-in</h3>
    <input id="u" value={u} onChange={e=>setU(e.target.value)} placeholder="username" autoComplete="off" aria-label="Username"/>
    <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="password" aria-label="Password"/>
    <button className="btn" type="submit">Sign in</button><button className="btn alt" type="button" onClick={()=>{setU('user');setPw('user')}}>Use Default Login</button>
    <div className="mono" style={{color:'var(--r)',fontSize:12,minHeight:16}}>{err}</div></form></div>}
  <div className="icons">{ICONS.map(([n,c])=><button className="icon" key={n} onClick={()=>auth&&open(n)}><i>{c}</i>{n}</button>)}</div>
  {wins.map(w=><Win key={w.name} title={w.name} x={w.x} y={w.y} w={w.w} z={w.z} min={w.min}
    onFocus={()=>setWins(ws=>ws.map(x=>x.name===w.name?{...x,z:++zRef.current}:x))}
    onMin={()=>setWins(ws=>ws.map(x=>x.name===w.name?{...x,min:true}:x))} onClose={()=>setWins(ws=>ws.filter(x=>x.name!==w.name))}>{body(w.name)}</Win>)}
  <div className="tray"><button className="start" aria-label="Menu" onClick={()=>auth&&open('Job Dispatcher')}><svg width="26" height="28" viewBox="0 0 26 28"><path d="M13 1l11 6.5v13L13 27 2 20.5v-13z" fill="#FF6A00"/></svg></button>
    <div style={{display:'flex',gap:6}}>{wins.map(w=><button key={w.name} className={'tb2'+(!w.min&&w.z===top?' act':'')} onClick={()=>!w.min&&w.z===top?setWins(ws=>ws.map(x=>x.name===w.name?{...x,min:true}:x)):open(w.name)}>{w.name}</button>)}</div>
    <div className="sys" style={{cursor:'pointer'}} onClick={()=>auth&&open('Quick Settings')}><span>{Math.round(48+cpuSum*1.2)}°C</span>
      {[['bt','BT'],['wf','Wi-Fi'],['et','ETH'],['vp','VPN']].map(([k,n])=><b key={k} className={sets[k]?'':'off'}>{n}</b>)}
      <span className="clk">{now.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}<br/>{now.toLocaleDateString([],{month:'short',day:'numeric'})}</span></div></div></div></section>)}
