import {QEMU,CURL} from '../config.js';import CopyBtn from './CopyBtn.jsx';
const N=[['INGRESS','Solana Devnet job','signed request'],['AXUM','arcadia-orchestrator','127.0.0.1:8080'],['UDS','orchestrator.sock','/tmp/arcadia/sockets'],['RING-0','microVM worker','bzImage, 4 vCPU, 2048 MiB, vsock'],['RECEIPT','SHA-256 attestation','settled on Devnet']];
export function Arch(){return(<section id="arch"><h2>Architecture</h2><p style={{color:'var(--m)'}}>One request path from chain to hardware and back.</p>
<div className="arch">{N.map(([a,b,c])=><div className="node" key={a}><b>{a}</b>{b}<br/><small>{c}</small></div>)}</div></section>)}
export function Guide(){return(<section id="quickstart"><h2>Local Quickstart &amp; Verification</h2><div className="guide">
<div className="card"><h3>1. Boot the ISO</h3><div className="cmd"><pre>{QEMU.replace(' -vga virtio -display gtk','')}</pre><CopyBtn text={QEMU}/></div></div>
<div className="card"><h3>2. Sign in</h3><p>Username <code className="mono">user</code>, password <code className="mono">user</code>. The Plymouth radar HUD plays first, then the desktop loads.</p></div>
<div className="card" style={{gridColumn:'1/-1'}}><h3>3. Test the API from the host</h3><div className="cmd"><pre>{CURL}</pre><CopyBtn text={CURL}/></div></div></div></section>)}
