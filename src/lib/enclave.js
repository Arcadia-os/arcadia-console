import {CONFIG} from '../config.js';
export const PAYLOADS={
  microvm_compute:{rootfs_cid:'worker',task:'hash_workload',vcpus:4,memory_mib:2048},
  ai_inference:{rootfs_cid:'worker',model:'edge-agent-v1',input:'Is line B within tolerance?',max_tokens:64},
  zk_proof_gen:{rootfs_cid:'worker',circuit:'merkle_inclusion',witness_len:256}};
export const rnd=(a,b)=>Math.random()*(b-a)+a;
export const hex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
export async function sha256(s){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const B58='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
export const fakeSig=()=>Array.from({length:88},()=>B58[Math.floor(rnd(0,58))]).join('');

export async function probeOrchestrator(){
  const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),900);
  try{
    await fetch(`${CONFIG.ORCHESTRATOR_URL}/api/v1/jobs/submit`,{method:'GET',mode:'no-cors',signal:ctrl.signal});
    clearTimeout(t);return true;
  }catch{clearTimeout(t);return false;}
}

export async function dispatchToBackend(vmId,wl,payload){
  let p;try{p=typeof payload==='string'?JSON.parse(payload):payload}catch{p={rootfs_cid:'worker',raw:String(payload)}}
  if(!p.rootfs_cid)p.rootfs_cid='worker';
  const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),2500);
  const t0=performance.now();
  try{
    const res=await fetch(`${CONFIG.ORCHESTRATOR_URL}/api/v1/jobs/submit`,{
      method:'POST',headers:{'Content-Type':'application/json'},signal:ctrl.signal,
      body:JSON.stringify({job_id:String(vmId),workload_type:wl,payload:p})});
    clearTimeout(t);
    const ms=+(performance.now()-t0).toFixed(2);
    const data=await res.json();
    return{live:true,ms,data};
  }catch{clearTimeout(t);return{live:false,ms:null,data:null};}
}

export async function buildReceipt(vmId,wl,payload,cid,uds,boot,liveRes=null){
  let p;try{p=typeof payload==='string'?JSON.parse(payload):payload}catch{p={raw:payload}}
  const isLive=Boolean(liveRes?.live);
  const sig=fakeSig();
  return{
    job_id:String(vmId),
    workload_type:wl,
    mode:isLive?'ring0-uds-enclave':'local-preview',
    status:isLive?liveRes.data.status:'settled',
    orchestrator_response:isLive?liveRes.data:{status:'simulated',message:'Local daemon unreachable on 127.0.0.1:8080; generated preview receipt'},
    vm:{vcpus:4,memory_mib:2048,kernel:'/tmp/arcadia/kernel/bzImage',vsock_cid:cid,boot_ms:boot},
    uds_dispatch_ms:isLive?liveRes.ms:uds,
    attestation_sha256:await sha256(`${vmId}:${wl}:${JSON.stringify(p)}:${cid}`),
    solana:{
      cluster:'devnet',
      program_id:isLive&&liveRes.data.program_id?liveRes.data.program_id:CONFIG.PROGRAM_ID,
      job_pda:isLive&&liveRes.data.job_pda?liveRes.data.job_pda:null,
      escrow_verified:Boolean(isLive&&liveRes.data.escrow_verified),
      signature:isLive&&liveRes.data.tx_signature?liveRes.data.tx_signature:sig,
      slot:isLive&&liveRes.data.solana_slot?liveRes.data.solana_slot:Math.floor(rnd(465500000,466000000)),
      on_chain_settled:Boolean(isLive&&liveRes.data.tx_signature),
      explorer:isLive&&liveRes.data.tx_signature
        ?`https://explorer.solana.com/tx/${liveRes.data.tx_signature}?cluster=devnet`
        :`https://explorer.solana.com/address/${CONFIG.PROGRAM_ID}?cluster=devnet`
    }}}

export const INITIAL_PROCS=[[1,'arcadia-init',.4,18],[212,'arcadia-orchestrator',1.6,64],[318,'plymouthd',.1,9],[402,'desktop-shell',3.2,210],[455,'net-manager',.5,22],[501,'kvm-supervisor',1.1,48],[644,'journald',.2,31]];
