import { AIProvider } from './OutreachApp';

interface ProviderSelectorProps {
  providers: AIProvider[];
  selected: string;
  onSelect: (id: string) => void;
}

export default function ProviderSelector({ providers, selected, onSelect }: ProviderSelectorProps) {
  return (
    <div className="provider-section">
      <div className="eyebrow">Step 1 — AI Provider</div>
      <div className="provider-grid">
        {providers.map((provider) => (
          <div
            key={provider.id}
            className={`pcard ${selected === provider.id ? 'active' : ''}`}
            onClick={() => onSelect(provider.id)}
          >
            <div className={`p-badge pb-${provider.badgeColor}`}>{provider.badge}</div>
            <div className="p-logo">{provider.emoji}</div>
            <div className="p-name">{provider.name}</div>
            <div className="p-model">{provider.model}</div>
          </div>
        ))}
      </div>

      
    </div>
  );
}
