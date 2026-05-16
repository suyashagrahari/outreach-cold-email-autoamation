interface Props{error:string;onDismiss:()=>void}
export default function ErrorDisplay({error,onDismiss}:Props){
  if(!error)return null;
  return(
    <div className="err">
      <span>⚠</span><span>{error}</span><button onClick={onDismiss} className="err-close">✕</button>
      
    </div>
  );
}
