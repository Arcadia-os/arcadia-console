import {useEffect,useState} from 'react';
import {probeOrchestrator} from '../lib/enclave.js';
export default function Nav(){
  const [live,setLive]=useState(false);
  useEffect(()=>{let ok=true;const chk=()=>probeOrchestrator().then(v=>ok&&setLive(v));chk();const id=setInterval(chk,4000);return()=>{ok=false;clearInterval(id)}},[]);
  return(
<nav><a className="brand" href="#top"><svg width="26" height="28" viewBox="0 0 26 28"><path d="M13 1l11 6.5v13L13 27 2 20.5v-13z" fill="none" stroke="#FF6A00" strokeWidth="2.2"/><path d="M8 18l5-9 5 9M10 15h6" fill="none" stroke="#00C2D1" strokeWidth="1.8"/></svg>ARCADIA OS</a>
<div className="links"><a href="#downloads">Releases</a><a href="#workstation">Workstation</a><a href="#arch">Architecture</a><a href="#quickstart">Quickstart</a></div>
<div className="pill"><i className="dot" style={{background:live?'var(--g)':'var(--a)'}}/>{live?'Daemon :8080':'Devnet Offline'}</div><a className="btn" href="#workstation" onClick={()=>setTimeout(()=>document.getElementById('u')?.focus({preventScroll:true}),600)}>Open Console</a></nav>)}
