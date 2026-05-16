'use client';

interface OutputSectionProps {
  output: {
    message: string;
    companyInterest?: string;
    analysis?: {
      overall: number;
      personal: number;
      hook: number;
      cta: number;
      strength: string;
      watchOut: string;
      v1Label?: string;
      v1?: string;
      v2Label?: string;
      v2?: string;
    };
  };
  provider: string;
  messageType: string;
  onRegenerate: () => void;
}

export default function OutputSection({ output, provider, messageType, onRegenerate }: OutputSectionProps) {
  const provLabels: Record<string, string> = {
    openai: 'via gpt-4o',
    claude: 'via Claude Opus',
    gemini: 'via Gemini 1.5 Pro',
    bedrock: 'via Bedrock Claude',
  };

  const typeLabels: Record<string, string> = {
    linkedin_dm: 'LinkedIn DM',
    cold_email: 'Cold Email',
    whatsapp: 'WhatsApp Message',
    followup: 'Follow-up',
    referral_ask: 'Referral Request',
    connection_req: 'Connection Note',
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="out-section">
      <div className="out-card">
        <div className="out-top">
          <div className="out-badge">
            <div className="out-dot" />
            <div className="out-lbl">{typeLabels[messageType]}</div>
            <div className="out-prov">{provLabels[provider]}</div>
          </div>
          <div className="btn-row">
            <button className="ibtn" onClick={onRegenerate}>↻ Redo</button>
            <button className="ibtn" onClick={() => copyToClipboard(output.message)}>⎘ Copy</button>
          </div>
        </div>
        <div className="out-body">{output.message}</div>
      </div>

      {output.companyInterest && (
        <div className="ci-card">
          <div className="ci-head">
            <div className="ci-label">💡 "What interests you about this company?"</div>
            <button className="ibtn" onClick={() => copyToClipboard(output.companyInterest!)}>⎘ Copy</button>
          </div>
          <div className="ci-body">{output.companyInterest}</div>
        </div>
      )}

      {output.analysis && (
        <div className="score-card">
          <div className="score-top">Influence Analysis</div>
          <div className="snums">
            <div className="snum">
              <div className="sval">{output.analysis.overall}</div>
              <div className="slbl">Overall</div>
            </div>
            <div className="snum">
              <div className="sval">{output.analysis.personal}</div>
              <div className="slbl">Personal</div>
            </div>
            <div className="snum">
              <div className="sval">{output.analysis.hook}</div>
              <div className="slbl">Hook</div>
            </div>
            <div className="snum">
              <div className="sval">{output.analysis.cta}</div>
              <div className="slbl">CTA</div>
            </div>
          </div>
          <div className="bars">
            {[
              ['Personalization', output.analysis.personal],
              ['Hook Strength', output.analysis.hook],
              ['CTA Clarity', output.analysis.cta],
            ].map(([label, value]) => (
              <div key={label as string} className="bar-row">
                <div className="blbl">{label}</div>
                <div className="btrack">
                  <div className="bfill" style={{ width: `${value}%` }} />
                </div>
                <div className="bnum">{value}</div>
              </div>
            ))}
          </div>
          <div className="insight">
            <span className="ig">✓ Strength:</span> {output.analysis.strength}
            <br />
            <span className="iw">⚠ Improve:</span> {output.analysis.watchOut}
          </div>
        </div>
      )}

      {output.analysis?.v1 && (
        <div className="var-section">
          <div className="var-title">Alternative Opening Angles</div>
          {output.analysis.v1 && (
            <div className="var-card">
              <div className="var-head">
                <div className="var-lbl">Alt: {output.analysis.v1Label || 'Different angle'}</div>
                <button className="ibtn" onClick={() => copyToClipboard(output.analysis!.v1!)}>⎘ Copy</button>
              </div>
              <div className="var-body">{output.analysis.v1}</div>
            </div>
          )}
          {output.analysis.v2 && (
            <div className="var-card">
              <div className="var-head">
                <div className="var-lbl">Alt: {output.analysis.v2Label || 'Different angle'}</div>
                <button className="ibtn" onClick={() => copyToClipboard(output.analysis!.v2!)}>⎘ Copy</button>
              </div>
              <div className="var-body">{output.analysis.v2}</div>
            </div>
          )}
        </div>
      )}

      
    </div>
  );
}
