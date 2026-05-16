'use client';

import { useState, useEffect } from 'react';
import Header from './Header';
import ProviderSelector from './ProviderSelector';
import ConfigPanel from './ConfigPanel';
import InputCards from './InputCards';
import RecipientSelector from './RecipientSelector';
import RoleSelector from './RoleSelector';
import MessageControls from './MessageControls';
import GenerateButton from './GenerateButton';
import OutputSection from './OutputSection';
import ProTipsPanel from './ProTipsPanel';
import AdditionalContext from './AdditionalContext';
import ErrorDisplay from './ErrorDisplay';
import ResumeManager from './ResumeManager';
import { buildPrompt, type PromptConfig } from '@/lib/prompts';
import { generateWithAI } from '@/lib/ai-providers';

export interface AIProvider {
  id: string;
  name: string;
  model: string;
  emoji: string;
  badge: string;
  badgeColor: string;
}

export interface Selection {
  provider: string;
  recipientType: string;
  roleType: string;
  messageType: string;
  tone: string;
}

export default function OutreachApp() {
  const [selection, setSelection] = useState<Selection>({
    provider: 'openai',
    recipientType: 'auto',
    roleType: 'ai_ml',
    messageType: 'linkedin_dm',
    tone: 'confident',
  });

  const [inputs, setInputs] = useState({
    targetBio: '',
    myResume: '',
    jobDescription: '',
    extraContext: '',
  });

  const [credentials, setCredentials] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [output, setOutput] = useState<any>(null);
  const [showResumeManager, setShowResumeManager] = useState(false);

  const providers: AIProvider[] = [
    { id: 'openai', name: 'OpenAI', model: 'gpt-4o', emoji: '🤖', badge: 'Best', badgeColor: 'lime' },
    { id: 'claude', name: 'Claude', model: 'claude-opus-4-5', emoji: '✦', badge: 'Smart', badgeColor: 'cyan' },
    { id: 'gemini', name: 'Gemini', model: 'gemini-1.5-pro', emoji: '♊', badge: 'Fast', badgeColor: 'violet' },
    { id: 'bedrock', name: 'Bedrock', model: 'claude-3-5-sonnet', emoji: '☁️', badge: 'AWS', badgeColor: 'amber' },
  ];

  const handleGenerate = async () => {
    if (!inputs.targetBio.trim()) {
      setError('Please paste their LinkedIn profile / bio.');
      return;
    }
    if (!inputs.myResume.trim()) {
      setError('Please paste your resume or background.');
      return;
    }

    const config: PromptConfig = {
      recipientType: selection.recipientType,
      roleType: selection.roleType,
      messageType: selection.messageType,
      tone: selection.tone,
      targetBio: inputs.targetBio,
      myResume: inputs.myResume,
      jobDescription: inputs.jobDescription,
      extraContext: inputs.extraContext,
    };

    const prompt = buildPrompt(config);

    setLoading(true);
    setError('');
    setOutput(null);

    try {
      const requestBody: any = {
        provider: selection.provider,
        prompt,
      };

      if (selection.provider === 'openai') {
        requestBody.apiKey = credentials.openaiKey;
      } else if (selection.provider === 'claude') {
        requestBody.apiKey = credentials.claudeKey;
      } else if (selection.provider === 'gemini') {
        requestBody.apiKey = credentials.geminiKey;
      } else if (selection.provider === 'bedrock') {
        requestBody.accessKey = credentials.bedrockAccessKey;
        requestBody.secretKey = credentials.bedrockSecretKey;
        requestBody.region = credentials.bedrockRegion || 'us-east-1';
        requestBody.sessionToken = credentials.bedrockSessionToken;
      }

      // Call AI provider directly from frontend
      const result = await generateWithAI(requestBody);

      setOutput(parseOutput(result));
    } catch (err: any) {
      let errorMsg = err.message;
      if (errorMsg.includes('Failed to fetch') || errorMsg.includes('NetworkError')) {
        errorMsg = 'Network error — check internet connection and API CORS settings.';
      } else if (errorMsg.includes('quota') || errorMsg.includes('insufficient_quota')) {
        errorMsg = 'API quota exceeded. Check billing at your provider dashboard.';
      } else if (errorMsg.includes('invalid_api_key') || errorMsg.includes('Incorrect API key')) {
        errorMsg = 'Invalid API key. Double-check your key.';
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const parseOutput = (text: string) => {
    const ciMatch = text.match(/---COMPANY_INTEREST_ANSWER---\s*([\s\S]*?)(?=---ANALYSIS---|$)/);
    const anaMatch = text.match(/---ANALYSIS---([\s\S]*?)---END---/);

    let message = text;
    if (ciMatch) message = message.replace(/---COMPANY_INTEREST_ANSWER---[\s\S]*$/, '');
    if (anaMatch) message = message.replace(/---ANALYSIS---[\s\S]*?---END---/, '');
    message = message.trim();

    const companyInterest = ciMatch ? ciMatch[1].trim() : '';

    let analysis = null;
    if (anaMatch) {
      const raw = anaMatch[1];
      const getValue = (key: string) => {
        const match = raw.match(new RegExp(`${key}:\\s*(.+)`));
        return match ? match[1].trim() : '';
      };

      analysis = {
        overall: parseInt(getValue('OVERALL_SCORE')) || 0,
        personal: parseInt(getValue('PERSONALIZATION_SCORE')) || 0,
        hook: parseInt(getValue('HOOK_SCORE')) || 0,
        cta: parseInt(getValue('CTA_SCORE')) || 0,
        strength: getValue('STRENGTH'),
        watchOut: getValue('WATCH_OUT'),
        v1Label: getValue('VARIATION_1_LABEL'),
        v1: getValue('VARIATION_1'),
        v2Label: getValue('VARIATION_2_LABEL'),
        v2: getValue('VARIATION_2'),
      };
    }

    return { message, companyInterest, analysis };
  };

  return (
    <div className="relative z-10">
      <div className="orb-1" />
      <div className="orb-2" />
      <div className="orb-3" />

      <div className="app-container">
        <Header provider={selection.provider} />

        <ProviderSelector
          providers={providers}
          selected={selection.provider}
          onSelect={(id) => setSelection({ ...selection, provider: id })}
        />

        <ConfigPanel
          provider={selection.provider}
          credentials={credentials}
          onCredentialsChange={setCredentials}
        />

        <div className="eyebrow" style={{ animation: 'fadeUp 0.5s 0.2s ease both' }}>
          Step 2 — Your Information
        </div>

        <div className="mb-4">
          <button
            onClick={() => setShowResumeManager(!showResumeManager)}
            className="resume-manager-toggle"
          >
            📁 {showResumeManager ? 'Hide' : 'Show'} Resume Manager
          </button>
        </div>

        {showResumeManager && (
          <ResumeManager
            onSelectResume={(content) => {
              setInputs({ ...inputs, myResume: content });
              setShowResumeManager(false);
            }}
          />
        )}

        <InputCards inputs={inputs} onInputsChange={setInputs} selection={selection.recipientType} />

        <RecipientSelector
          selected={selection.recipientType}
          onSelect={(type) => setSelection({ ...selection, recipientType: type })}
        />

        <RoleSelector
          selected={selection.roleType}
          onSelect={(type) => setSelection({ ...selection, roleType: type })}
        />

        <MessageControls
          messageType={selection.messageType}
          tone={selection.tone}
          onMessageTypeChange={(type) => setSelection({ ...selection, messageType: type })}
          onToneChange={(tone) => setSelection({ ...selection, tone })}
        />

        <ProTipsPanel />

        <AdditionalContext value={inputs.extraContext} onChange={(value) => setInputs({ ...inputs, extraContext: value })} />

        <ErrorDisplay error={error} onDismiss={() => setError('')} />

        <GenerateButton loading={loading} onClick={handleGenerate} />

        {output && (
          <OutputSection
            output={output}
            provider={selection.provider}
            messageType={selection.messageType}
            onRegenerate={handleGenerate}
          />
        )}
      </div>

      
    </div>
  );
}
