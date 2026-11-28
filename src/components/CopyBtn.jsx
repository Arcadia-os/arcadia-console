import {useToast} from '../toast.jsx';
export default function CopyBtn({text,label='Copy'}){const toast=useToast();
  return <button className="cp" onClick={()=>navigator.clipboard.writeText(text).then(()=>toast('Copied to clipboard'),()=>toast('Copy blocked by the browser'))}>{label}</button>}
