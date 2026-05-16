'use client';

import { useState, useEffect } from 'react';
import LeftSidebar from './LeftSidebar';
import CenterPanel from './CenterPanel';
import RightPanel from './RightPanel';
import SettingsModal from './SettingsModal';
import { saveSettings, getSettings, type AISettings } from '@/lib/indexeddb';
import { generateWithAI } from '@/lib/ai-providers';

export interface Selection {
  provider: string;
  recipientType: string;
  roleType: string;
  messageType: string;
  tone: string;
}

export interface InputData {
  targetBio: string;
  myResume: string;
  jobDescription: string;
  extraContext: string;
}

export default function ThreePanelLayout() {
  const [selection, setSelection] = useState<Selection>({
    provider: 'openai',
    recipientType: 'auto',
    roleType: 'ai_ml',
    messageType: 'linkedin_dm',
    tone: 'confident',
  });

  const [inputs, setInputs] = useState<InputData>({
    targetBio: '',
    myResume: '',
    jobDescription: '',
    extraContext: '',
  });

  const [credentials, setCredentials] = useState<Record<string, string>>({});
  const [generatedMessages, setGeneratedMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [isConfigured, setIsConfigured] = useState(false);

  // Load saved settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const settings = await getSettings();
        if (settings && settings.provider) {
          setIsConfigured(true);
          setSelection({ ...selection, provider: settings.provider });

          // Load credentials
          const creds: Record<string, string> = {};
          if (settings.apiKey) creds[`${settings.provider}Key`] = settings.apiKey;
          if (settings.accessKey) creds.bedrockAccessKey = settings.accessKey;
          if (settings.secretKey) creds.bedrockSecretKey = settings.secretKey;
          if (settings.region) creds.bedrockRegion = settings.region;
          if (settings.sessionToken) creds.bedrockSessionToken = settings.sessionToken;

          setCredentials(creds);
        }
      } catch (err) {
        console.error('Failed to load settings:', err);
      }
    };

    loadSettings();
  }, []);

  const handleSaveSettings = async (settings: Omit<AISettings, 'lastUpdated'>) => {
    try {
      await saveSettings(settings);
      setIsConfigured(true);
      setSelection({ ...selection, provider: settings.provider });

      const creds: Record<string, string> = {};
      if (settings.apiKey) creds[`${settings.provider}Key`] = settings.apiKey;
      if (settings.accessKey) creds.bedrockAccessKey = settings.accessKey;
      if (settings.secretKey) creds.bedrockSecretKey = settings.secretKey;
      if (settings.region) creds.bedrockRegion = settings.region;
      if (settings.sessionToken) creds.bedrockSessionToken = settings.sessionToken;

      setCredentials(creds);
      setShowSettings(false);
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
  };

  const handleGenerate = async () => {
    if (!inputs.targetBio.trim()) {
      setError('Please paste their LinkedIn profile / bio.');
      return;
    }
    if (!inputs.myResume.trim()) {
      setError('Please paste your resume or background.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { buildPrompt } = await import('@/lib/prompts');
      const prompt = buildPrompt({
        recipientType: selection.recipientType,
        roleType: selection.roleType,
        messageType: selection.messageType,
        tone: selection.tone,
        targetBio: inputs.targetBio,
        myResume: inputs.myResume,
        jobDescription: inputs.jobDescription,
        extraContext: inputs.extraContext,
      });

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

      const parsed = parseOutput(result);
      setGeneratedMessages([{ id: Date.now(), ...parsed, timestamp: new Date() }]);
    } catch (err: any) {
      setError(err.message);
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

    return { message, raw: text };
  };

  return (
    <div className="three-panel-layout">
      <LeftSidebar selection={selection} onSelectionChange={setSelection} />

      <CenterPanel
        inputs={inputs}
        onInputsChange={setInputs}
        selection={selection}
        onGenerate={handleGenerate}
        loading={loading}
        error={error}
        onDismissError={() => setError('')}
        onShowSettings={() => setShowSettings(true)}
        isConfigured={isConfigured}
      />

      <RightPanel messages={generatedMessages} onUpdateMessage={(id, content) => {
        setGeneratedMessages(prev => prev.map(msg => msg.id === id ? { ...msg, message: content } : msg));
      }} />

      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
          onSave={handleSaveSettings}
          initialSettings={credentials}
          forceShow={!isConfigured}
        />
      )}
    </div>
  );
}
