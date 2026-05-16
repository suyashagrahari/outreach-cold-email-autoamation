interface RoleSelectorProps { selected: string; onSelect: (type: string) => void; }
export default function RoleSelector({ selected, onSelect }: RoleSelectorProps) {
  const roles = [
    { value: 'ai_ml', label: '🧠 AI / ML Engineer' },
    { value: 'genai', label: '✨ Generative AI / LLM' },
    { value: 'backend', label: '⚙️ Backend Developer' },
    { value: 'frontend', label: '🎨 Frontend Developer' },
    { value: 'fullstack', label: '🔗 Full Stack Engineer' },
    { value: 'swe', label: '💻 Software Engineer' },
    { value: 'devops', label: '🛠️ DevOps / Platform' },
    { value: 'data', label: '📊 Data Engineer' },
  ];
  return (
    <div className="big-ctrl">
      <div className="ctrl-lbl">Target Role Type</div>
      <div className="chips">
        {roles.map((r) => (
          <button key={r.value} className={`chip ${selected === r.value ? 'on' : ''}`} onClick={() => onSelect(r.value)}>
            {r.label}
          </button>
        ))}
      </div>
      
    </div>
  );
}
