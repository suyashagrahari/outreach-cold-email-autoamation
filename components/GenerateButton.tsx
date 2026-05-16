interface Props{loading:boolean;onClick:()=>void}
export default function GenerateButton({loading,onClick}:Props){
  return(
    <div className="gen-wrap">
      <button className="gen-btn" onClick={onClick} disabled={loading}>
        <span>{loading?'⏳':'⚡'}</span>{loading?'GENERATING...':'GENERATE OUTREACH'}
      </button>
      
    </div>
  );
}
