interface MessageControlsProps{messageType:string;tone:string;onMessageTypeChange:(t:string)=>void;onToneChange:(t:string)=>void}
export default function MessageControls({messageType,tone,onMessageTypeChange,onToneChange}:MessageControlsProps){
  const types=[{v:'linkedin_dm',l:'💼 LinkedIn DM'},{v:'cold_email',l:'📧 Cold Email'},{v:'whatsapp',l:'💬 WhatsApp'},{v:'followup',l:'🔄 Follow-up'},{v:'referral_ask',l:'🤝 Referral Ask'},{v:'connection_req',l:'🔗 Connection Note'}];
  const tones=[{v:'confident',l:'💪 Confident'},{v:'peer',l:'🤝 Peer-to-Peer'},{v:'warm',l:'😊 Warm & Curious'},{v:'brief',l:'⚡ Ultra Brief'},{v:'technical',l:'🔧 Technical'},{v:'student',l:'🎓 Student / Humble'}];
  return(
    <div className="ctrl-row">
      <div className="ctrl-card">
        <div className="ctrl-lbl">Message Type</div>
        <div className="chips">{types.map(t=><button key={t.v} className={`chip ${messageType===t.v?'on':''}`} onClick={()=>onMessageTypeChange(t.v)}>{t.l}</button>)}</div>
      </div>
      <div className="ctrl-card">
        <div className="ctrl-lbl">Tone</div>
        <div className="chips">{tones.map(t=><button key={t.v} className={`chip ${tone===t.v?'on':''}`} onClick={()=>onToneChange(t.v)}>{t.l}</button>)}</div>
      </div>
      
    </div>
  );
}
