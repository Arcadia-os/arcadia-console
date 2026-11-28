import {createContext,useContext,useState,useRef,useCallback} from 'react';
const Ctx=createContext(()=>{});export const useToast=()=>useContext(Ctx);
export function ToastProvider({children}){const [m,setM]=useState('');const h=useRef();
  const show=useCallback(t=>{setM(t);clearTimeout(h.current);h.current=setTimeout(()=>setM(''),2200)},[]);
  return <Ctx.Provider value={show}>{children}<div id="toast" role="status" className={m?'on':''}>{m}</div></Ctx.Provider>}
