interface RecipientSelectorProps {
  selected: string;
  onSelect: (type: string) => void;
}

export default function RecipientSelector({ selected, onSelect }: RecipientSelectorProps) {
  const options = [
    { value: 'auto', label: '🤖 Auto-Detect', color: 'cyan' },
    { value: 'hr', label: '👔 HR / Recruiter', color: '' },
    { value: 'senior', label: '🎓 College Senior / Peer', color: '' },
    { value: 'employee', label: '💼 Company Employee', color: '' },
    { value: 'hiring_manager', label: '🏢 Hiring Manager', color: '' },
    { value: 'founder', label: '🚀 Founder / CTO', color: '' },
    { value: 'alumni', label: '🎓 Alumni Connection', color: '' },
  ];

  return (
    <div className="big-ctrl">
      <div className="ctrl-lbl">Recipient Type <span>(AI auto-detects from bio)</span></div>
      <div className="chips">
        {options.map((opt) => (
          <button
            key={opt.value}
            className={`chip ${selected === opt.value ? (opt.color === 'cyan' ? 'on-cyan on' : 'on') : ''}`}
            onClick={() => onSelect(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      
    </div>
  );
}
