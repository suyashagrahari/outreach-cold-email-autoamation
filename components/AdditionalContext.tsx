interface Props{value:string;onChange:(v:string)=>void}
export default function AdditionalContext({value,onChange}:Props){
  const quickAdd=(text:string)=>{onChange(value.trim()?(value+'\n'+text):text)};
  return(
    <div className="icard full" style={{marginBottom:'14px',animation:'fadeUp .5s .42s ease both'}}>
      <div className="icard-head">
        <div className="icard-title-row">
          <div className="cnum-v">+</div>
          <div><div className="ctitle">Additional Instructions & Context</div><div className="cdesc">Tell AI anything extra</div></div>
        </div>
        <span className="tag-o">Optional</span>
      </div>
      <div className="icard-body">
        <textarea rows={5} value={value} onChange={(e)=>onChange(e.target.value)} placeholder="Examples:
• We went to the same college
• Keep it under 100 words
• Reference their recent LinkedIn post
• I am a fresher"/>
        <div className="char-row"><span className="ccount">{value.length} chars</span></div>
        <div style={{marginTop:'12px'}}>
          <div className="qa-lbl">Quick Add →</div>
          <div className="qa-chips">
            <button className="chip" onClick={()=>quickAdd('Keep it under 100 words — they are very busy.')}>⚡ Keep it brief</button>
            <button className="chip" onClick={()=>quickAdd('We went to the same college — use that shared alumni connection.')}>🎓 Same college</button>
            <button className="chip" onClick={()=>quickAdd('I am a fresher / new graduate — keep tone humble but confident.')}>🎓 I am a fresher</button>
          </div>
        </div>
      </div>
      
    </div>
  );
}
