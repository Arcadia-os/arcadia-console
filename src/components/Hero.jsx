import {CONFIG,QEMU} from '../config.js';import CopyBtn from './CopyBtn.jsx';import {useToast} from '../toast.jsx';
function DL({href,envKey,cls='btn',children}){const toast=useToast();
  return <a className={cls} href={href||'#'} onClick={e=>{if(!href){e.preventDefault();toast(`No download link yet. Set ${envKey} in src/config.js.`)}}}>{children}</a>}
export default function Hero(){return(
<header className="hero" id="top">
<svg viewBox="0 0 600 400" fill="none" stroke="#FF6A00" strokeWidth="1" aria-hidden="true"><g opacity=".9"><path d="M600 120C520 110 470 150 440 200S350 300 270 330 90 380 0 360"/><path d="M600 160C530 150 490 185 465 230S385 320 310 350 130 400 40 400"/><path d="M600 200C545 195 510 225 490 262S425 340 355 372"/><path d="M600 240C560 238 530 262 515 292S470 355 410 400"/><path d="M600 280C575 280 555 296 545 318S520 366 490 400"/><path d="M600 80C500 70 430 110 390 170S300 270 210 290 60 330 0 320"/></g></svg>
<div className="in"><p className="mono" style={{color:'var(--o)',fontSize:13,marginBottom:10}}>Arcadia OS 1.0 / Edge Compute &amp; Solana Enclave Workstation</p>
<h1>Turn any bare-metal node into a verifiable compute provider.</h1>
<p className="lede">A bootable Debian x86_64 operating system that runs every job in a hardware-isolated microVM and settles a SHA-256 execution receipt on Solana Devnet, all from one USB stick.</p>
<div className="badges"><span className="badge"><b>x86_64</b> Live ISO</span><span className="badge"><b>Rust + Axum</b> Ring-0</span><span className="badge"><b>Solana</b> Devnet</span><span className="badge"><b>&lt;15ms</b> UDS Dispatch</span></div>
<div className="dl" id="downloads">
<div className="card"><h3>Arcadia OS Live ISO</h3><div className="meta">live-image-amd64.hybrid.iso  |  {CONFIG.ISO_SIZE}  |  x86_64</div><DL href={CONFIG.ISO_URL} envKey="ISO_URL">Download Live ISO</DL><div className="hash"><span>{CONFIG.ISO_SHA}</span><CopyBtn text={CONFIG.ISO_SHA} label="Copy SHA-256"/></div></div>
<div className="card"><h3>Arcadia Desktop Control Console</h3><div className="meta">arcadia-console_1.0_amd64.deb / .AppImage  |  {CONFIG.DEB_SIZE}</div><DL cls="btn alt" href={CONFIG.DEB_URL} envKey="DEB_URL">Download .deb</DL> <DL cls="btn alt" href={CONFIG.APPIMAGE_URL} envKey="APPIMAGE_URL">Download AppImage</DL><div className="hash"><span>{CONFIG.DEB_SHA}</span><CopyBtn text={CONFIG.DEB_SHA} label="Copy SHA-256"/></div></div></div>
<div className="cmd"><pre>{QEMU}</pre><CopyBtn text={QEMU}/></div>
<p className="note">Sizes and checksums live in src/config.js. Replace them with the output of <code className="mono">sha256sum</code> for your build.</p></div></header>)}
