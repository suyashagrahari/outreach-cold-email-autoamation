'use client';

import { useState, useEffect } from 'react';
import { getSettings, type AISettings } from '@/lib/indexeddb';

interface SettingsModalProps {
  onClose: () => void;
  onSave: (settings: Omit<AISettings, 'lastUpdated'>) => void;
  initialSettings?: Record<string, string>;
  forceShow?: boolean;
}

export default function SettingsModal({ onClose, onSave, initialSettings, forceShow }: SettingsModalProps) {
  const [provider, setProvider] = useState<'openai' | 'claude' | 'gemini' | 'bedrock'>('openai');
  const [apiKey, setApiKey] = useState('');
  const [accessKey, setAccessKey] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [region, setRegion] = useState('us-east-1');
  const [sessionToken, setSessionToken] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showError, setShowError] = useState('');
  const [showSuccess, setShowSuccess] = useState('');

  useEffect(() => {
    const loadExisting = async () => {
      try {
        const settings = await getSettings();
        if (settings) {
          setProvider(settings.provider);
          setApiKey(settings.apiKey || '');
          setAccessKey(settings.accessKey || '');
          setSecretKey(settings.secretKey || '');
          setRegion(settings.region || 'us-east-1');
          setSessionToken(settings.sessionToken || '');
        }
      } catch (err) {
        console.error('Failed to load settings:', err);
      }
    };

    loadExisting();
  }, []);

  const providers = [
    {
      id: 'openai' as const,
      name: 'OpenAI',
      emoji: '🤖',
      badge: 'BEST',
      description: 'GPT-4o - Most reliable',
      linkText: 'Get API key from platform.openai.com/api-keys',
      linkUrl: 'https://platform.openai.com/api-keys',
    },
    {
      id: 'claude' as const,
      name: 'Claude',
      emoji: '✦',
      badge: 'SMART',
      description: 'Claude Sonnet 4.5 - Very capable',
      linkText: 'Get API key from console.anthropic.com',
      linkUrl: 'https://console.anthropic.com/',
    },
    {
      id: 'gemini' as const,
      name: 'Gemini',
      emoji: '♊',
      badge: 'FAST',
      description: 'Gemini 1.5 Pro - Quick responses',
      linkText: 'Get API key from aistudio.google.com/apikey',
      linkUrl: 'https://aistudio.google.com/apikey',
    },
    {
      id: 'bedrock' as const,
      name: 'Bedrock',
      emoji: '☁️',
      badge: 'AWS',
      description: 'AWS Bedrock - Enterprise',
      linkText: 'Configure in AWS Console',
      linkUrl: 'https://console.aws.amazon.com/bedrock',
    },
  ];

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      const { deleteSettings } = await import('@/lib/indexeddb');
      await deleteSettings('default');
      setProvider('openai');
      setApiKey('');
      setAccessKey('');
      setSecretKey('');
      setRegion('us-east-1');
      setSessionToken('');
      setShowDeleteConfirm(false);
      setShowSuccess('API key deleted successfully');
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      console.error('Failed to delete settings:', err);
      setShowError('Failed to delete API key');
      setShowDeleteConfirm(false);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  const handleSave = () => {
    setShowError('');
    setShowSuccess('');

    if (provider === 'bedrock') {
      if (!accessKey || !secretKey) {
        setShowError('Please provide AWS credentials');
        return;
      }
      onSave({
        id: 'default',
        provider,
        accessKey,
        secretKey,
        region,
        sessionToken: sessionToken || undefined,
      });
    } else {
      if (!apiKey) {
        setShowError('Please provide an API key');
        return;
      }
      onSave({
        id: 'default',
        provider,
        apiKey,
      });
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && !forceShow) {
      onClose();
    }
  };

  return (
    <>
      <div className="modal-overlay" onClick={handleOverlayClick}>
        <div className="modal-container">
          <div className="modal-header">
            <div>
              <h2>⚙️ AI Provider Settings</h2>
              <p className="modal-subtitle">Configure your AI provider and API key</p>
            </div>
            <button className="modal-close-btn" onClick={onClose} type="button" title="Close">
              ✕
            </button>
          </div>

          {showError && (
            <div className="modal-notification modal-notification-error">
              <span>⚠️ {showError}</span>
              <button onClick={() => setShowError('')} className="notification-close">✕</button>
            </div>
          )}

          {showSuccess && (
            <div className="modal-notification modal-notification-success">
              <span>✓ {showSuccess}</span>
              <button onClick={() => setShowSuccess('')} className="notification-close">✕</button>
            </div>
          )}

        <div className="modal-body">
          <div className="provider-grid">
            {providers.map((p) => (
              <button
                key={p.id}
                className={`provider-card ${provider === p.id ? 'provider-card-active' : ''}`}
                onClick={() => setProvider(p.id)}
              >
                <div className="provider-card-header">
                  <span className="provider-emoji">{p.emoji}</span>
                  <span className={`provider-badge provider-badge-${p.id}`}>{p.badge}</span>
                </div>
                <h3 className="provider-name">{p.name}</h3>
                <p className="provider-description">{p.description}</p>
              </button>
            ))}
          </div>

          <div className="config-section">
            <h3 className="config-title">
              {providers.find(p => p.id === provider)?.emoji} {providers.find(p => p.id === provider)?.name} Configuration
            </h3>

            {provider !== 'bedrock' ? (
              <div className="input-group">
                <label className="input-label">
                  API Key <span className="text-rose">*</span>
                </label>
                <input
                  type="password"
                  className="input-field"
                  placeholder={`sk-proj-...`}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
                <p className="input-help">
                  {providers.find(p => p.id === provider)?.linkText}{' '}
                  <a
                    href={providers.find(p => p.id === provider)?.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    ↗
                  </a>
                </p>
              </div>
            ) : (
              <>
                <div className="input-group">
                  <label className="input-label">
                    Access Key ID <span className="text-rose">*</span>
                  </label>
                  <input
                    type="password"
                    className="input-field"
                    placeholder="AKIA..."
                    value={accessKey}
                    onChange={(e) => setAccessKey(e.target.value)}
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">
                    Secret Access Key <span className="text-rose">*</span>
                  </label>
                  <input
                    type="password"
                    className="input-field"
                    placeholder="******************"
                    value={secretKey}
                    onChange={(e) => setSecretKey(e.target.value)}
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Region</label>
                  <select
                    className="input-field"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    <option value="us-east-1">us-east-1</option>
                    <option value="us-west-2">us-west-2</option>
                    <option value="eu-west-1">eu-west-1</option>
                    <option value="ap-southeast-1">ap-southeast-1</option>
                  </select>
                </div>

                <div className="input-group">
                  <label className="input-label">Session Token (Optional)</label>
                  <input
                    type="password"
                    className="input-field"
                    placeholder="Optional for temporary credentials"
                    value={sessionToken}
                    onChange={(e) => setSessionToken(e.target.value)}
                  />
                </div>
              </>
            )}

            <div className="security-notice">
              <span className="security-icon">🔒</span>
              <p className="security-text">
                Your API keys are stored locally in your browser using IndexedDB.
                They never leave your device and are not sent to any server except
                the AI provider you selected.
              </p>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-delete-modal" onClick={handleDeleteClick} type="button">
            🗑️ Delete API Key
          </button>
          <div className="modal-footer-right">
            <button className="btn-cancel-modal" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="btn-save-modal" onClick={handleSave} type="button">
              💾 Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>

    {showDeleteConfirm && (
      <div className="confirm-modal-overlay" onClick={handleDeleteCancel}>
        <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
          <div className="confirm-modal-header">
            <h3>⚠️ Confirm Deletion</h3>
            <button className="modal-close-btn-small" onClick={handleDeleteCancel} type="button" title="Close">
              ✕
            </button>
          </div>
          <div className="confirm-modal-body">
            <p>Are you sure you want to delete your API key?</p>
            <p className="confirm-modal-warning">You will need to re-enter it to use the service.</p>
          </div>
          <div className="confirm-modal-footer">
            <button className="confirm-btn-cancel" onClick={handleDeleteCancel} type="button">
              Cancel
            </button>
            <button className="confirm-btn-delete" onClick={handleDeleteConfirm} type="button">
              Delete
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
