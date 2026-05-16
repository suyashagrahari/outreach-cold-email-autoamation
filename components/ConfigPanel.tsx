'use client';

import { useState } from 'react';

interface ConfigPanelProps {
  provider: string;
  credentials: Record<string, string>;
  onCredentialsChange: (creds: Record<string, string>) => void;
}

export default function ConfigPanel({ provider, credentials, onCredentialsChange }: ConfigPanelProps) {
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});

  const titles: Record<string, string> = {
    openai: 'OpenAI Configuration',
    claude: 'Anthropic Claude',
    gemini: 'Google Gemini',
    bedrock: 'AWS Bedrock',
  };

  const toggleVisibility = (key: string) => {
    setShowKeys({ ...showKeys, [key]: !showKeys[key] });
  };

  const updateCredential = (key: string, value: string) => {
    onCredentialsChange({ ...credentials, [key]: value });
  };

  return (
    <div className="cfg-panel">
      <div className="cfg-head">
        <div className="cfg-icon">🔑</div>
        <div className="cfg-title">{titles[provider]}</div>
        <div className="cfg-sub">Keys stay in your browser only</div>
      </div>

      <div className="cfg-body">
        {provider === 'openai' && (
          <div className="cfg-grid">
            <div>
              <label className="field-lbl">
                API Key<span className="req">*</span>
              </label>
              <div className="inp-wrap">
                <input
                  type={showKeys.openaiKey ? 'text' : 'password'}
                  value={credentials.openaiKey || ''}
                  onChange={(e) => updateCredential('openaiKey', e.target.value)}
                  placeholder="sk-proj-..."
                  autoComplete="off"
                />
                <button className="eye" onClick={() => toggleVisibility('openaiKey')}>
                  {showKeys.openaiKey ? '🙈' : '👁'}
                </button>
              </div>
              <div className="hint">
                Get at{' '}
                <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">
                  platform.openai.com/api-keys
                </a>
              </div>
            </div>
          </div>
        )}

        {provider === 'claude' && (
          <div className="cfg-grid">
            <div>
              <label className="field-lbl">
                Anthropic API Key<span className="req">*</span>
              </label>
              <div className="inp-wrap">
                <input
                  type={showKeys.claudeKey ? 'text' : 'password'}
                  value={credentials.claudeKey || ''}
                  onChange={(e) => updateCredential('claudeKey', e.target.value)}
                  placeholder="sk-ant-..."
                  autoComplete="off"
                />
                <button className="eye" onClick={() => toggleVisibility('claudeKey')}>
                  {showKeys.claudeKey ? '🙈' : '👁'}
                </button>
              </div>
              <div className="hint">
                Get at{' '}
                <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer">
                  console.anthropic.com
                </a>
              </div>
            </div>
          </div>
        )}

        {provider === 'gemini' && (
          <div className="cfg-grid">
            <div>
              <label className="field-lbl">
                Gemini API Key<span className="req">*</span>
              </label>
              <div className="inp-wrap">
                <input
                  type={showKeys.geminiKey ? 'text' : 'password'}
                  value={credentials.geminiKey || ''}
                  onChange={(e) => updateCredential('geminiKey', e.target.value)}
                  placeholder="AIza..."
                  autoComplete="off"
                />
                <button className="eye" onClick={() => toggleVisibility('geminiKey')}>
                  {showKeys.geminiKey ? '🙈' : '👁'}
                </button>
              </div>
              <div className="hint">
                Get at{' '}
                <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer">
                  aistudio.google.com
                </a>
              </div>
            </div>
          </div>
        )}

        {provider === 'bedrock' && (
          <div className="cfg-grid cfg-2">
            <div>
              <label className="field-lbl">
                AWS Access Key ID<span className="req">*</span>
              </label>
              <div className="inp-wrap">
                <input
                  type={showKeys.bedrockAccessKey ? 'text' : 'password'}
                  value={credentials.bedrockAccessKey || ''}
                  onChange={(e) => updateCredential('bedrockAccessKey', e.target.value)}
                  placeholder="AKIA..."
                  autoComplete="off"
                />
                <button className="eye" onClick={() => toggleVisibility('bedrockAccessKey')}>
                  {showKeys.bedrockAccessKey ? '🙈' : '👁'}
                </button>
              </div>
            </div>
            <div>
              <label className="field-lbl">
                AWS Secret Access Key<span className="req">*</span>
              </label>
              <div className="inp-wrap">
                <input
                  type={showKeys.bedrockSecretKey ? 'text' : 'password'}
                  value={credentials.bedrockSecretKey || ''}
                  onChange={(e) => updateCredential('bedrockSecretKey', e.target.value)}
                  placeholder="wJalrX..."
                  autoComplete="off"
                />
                <button className="eye" onClick={() => toggleVisibility('bedrockSecretKey')}>
                  {showKeys.bedrockSecretKey ? '🙈' : '👁'}
                </button>
              </div>
            </div>
            <div>
              <label className="field-lbl">
                Region<span className="req">*</span>
              </label>
              <input
                type="text"
                value={credentials.bedrockRegion || 'us-east-1'}
                onChange={(e) => updateCredential('bedrockRegion', e.target.value)}
              />
            </div>
            <div>
              <label className="field-lbl">
                Session Token <span style={{ color: 'var(--t3)', fontWeight: 400 }}>(optional)</span>
              </label>
              <div className="inp-wrap">
                <input
                  type={showKeys.bedrockSessionToken ? 'text' : 'password'}
                  value={credentials.bedrockSessionToken || ''}
                  onChange={(e) => updateCredential('bedrockSessionToken', e.target.value)}
                  placeholder="For STS credentials"
                  autoComplete="off"
                />
                <button className="eye" onClick={() => toggleVisibility('bedrockSessionToken')}>
                  {showKeys.bedrockSessionToken ? '🙈' : '👁'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      
    </div>
  );
}
