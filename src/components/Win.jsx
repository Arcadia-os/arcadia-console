import {useRef,useState} from 'react';
export default function Win({title,x,y,w,z,min,onFocus,onClose,onMin,children}){
  const [pos,setPos]=useState({x,y});const d=useRef(null);
  const down=e=>{if(e.target.tagName==='BUTTON')return;d.current={dx:e.clientX-pos.x,dy:e.clientY-pos.y};e.currentTarget.setPointerCapture(e.pointerId)};
  const move=e=>{if(!d.current)return;const o=e.currentTarget.closest('.os');
    setPos({x:Math.max(0,Math.min(o.clientWidth-80,e.clientX-d.current.dx)),y:Math.max(0,Math.min(o.clientHeight-100,e.clientY-d.current.dy))})};
  return(<div className={'win'+(min?' min':'')} style={{left:pos.x,top:pos.y,width:w,zIndex:z,maxHeight:'calc(100% - 60px)'}} onPointerDown={onFocus}>
    <div className="tb" onPointerDown={down} onPointerMove={move} onPointerUp={()=>d.current=null}><span>{title}</span>
      <button aria-label="Minimize" onClick={onMin}>_</button><button className="x" aria-label="Close" onClick={onClose}>x</button></div>
    <div className="bd">{children}</div></div>)}
