'use client';
import {useState} from 'react';
export default function ProTipsPanel(){
  const[open,setOpen]=useState(false);
  return(
    <div className="tips-panel">
      <button className="tips-toggle" onClick={()=>setOpen(!open)}>
        <div className="tips-lbl">⚡ Pro Tips: How to Write Cold Emails That Actually Get Replies</div>
        <div className={`tips-arrow ${open?'open':''}`}>▼</div>
      </button>
      {open&&<div className="tips-body">
        <div className="tips-grid">
          <div className="tip-card"><div className="tip-h">🎯 Specificity Beats Flattery</div><div className="tip-p">Reference something specific from their profile</div></div>
          <div className="tip-card"><div className="tip-h">🛡️ Lower Their Risk</div><div className="tip-p">Show proof of competence with links and metrics</div></div>
          <div className="tip-card"><div className="tip-h">⏱️ Respect Their Time</div><div className="tip-p">Keep LinkedIn DMs under 150 words</div></div>
          <div className="tip-card"><div className="tip-h">📊 Lead With Value</div><div className="tip-p">Open with what you bring, not what you want</div></div>
        </div>
      </div>}
      
    </div>
  );
}
