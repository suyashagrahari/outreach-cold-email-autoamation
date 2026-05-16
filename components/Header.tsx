interface HeaderProps {
  provider: string;
}

export default function Header({ provider }: HeaderProps) {
  const statusTexts: Record<string, string> = {
    openai: 'GPT-4o Ready',
    claude: 'Claude Opus Ready',
    gemini: 'Gemini 1.5 Pro Ready',
    bedrock: 'Bedrock Claude Ready',
  };

  return (
    <header className="header">
      <div>
        <div className="brand-name">
          OUT<span className="brand-hi">REACH</span> AI <span className="brand-pro">PRO</span>
        </div>
        <div className="brand-tag">Cold Email · LinkedIn DM · WhatsApp · Referral · 4 AI Providers</div>
      </div>
      <div className="live-pill">
        <div className="live-dot" />
        <span>{statusTexts[provider]}</span>
      </div>

      
    </header>
  );
}
