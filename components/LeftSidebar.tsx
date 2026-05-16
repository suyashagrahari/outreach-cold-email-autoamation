'use client';

import { Selection } from './ThreePanelLayout';

interface LeftSidebarProps {
  selection: Selection;
  onSelectionChange: (selection: Selection) => void;
}

export default function LeftSidebar({ selection, onSelectionChange }: LeftSidebarProps) {
  const roleTypes = [
    { id: 'ai_ml', label: 'AI / ML Engineer', emoji: '🤖' },
    { id: 'backend', label: 'Backend Developer', emoji: '⚙️' },
    { id: 'frontend', label: 'Frontend Developer', emoji: '🎨' },
    { id: 'fullstack', label: 'Full Stack Engineer', emoji: '🔗' },
    { id: 'devops', label: 'DevOps / SRE', emoji: '☁️' },
    { id: 'mobile', label: 'Mobile Engineer', emoji: '📱' },
    { id: 'data', label: 'Data Engineer', emoji: '📊' },
    { id: 'security', label: 'Security Engineer', emoji: '🔒' },
    { id: 'qa', label: 'QA / Test Engineer', emoji: '🧪' },
    { id: 'product', label: 'Product Manager', emoji: '📦' },
    { id: 'designer', label: 'Designer', emoji: '✨' },
  ];

  const recipientTypes = [
    { id: 'auto', label: 'Auto-Detect', emoji: '✨' },
    { id: 'hr', label: 'HR / Recruiter', emoji: '👔' },
    { id: 'hiring_manager', label: 'Hiring Manager', emoji: '👨‍💼' },
    { id: 'ceo', label: 'CEO / Founder', emoji: '🎯' },
    { id: 'alumni', label: 'College Senior / Alumni', emoji: '🎓' },
    { id: 'engineer', label: 'Software Engineer', emoji: '💻' },
    { id: 'student', label: 'Student / Fresher', emoji: '📚' },
    { id: 'connection', label: 'Connection Now', emoji: '🤝' },
  ];

  const messageTypes = [
    { id: 'linkedin_dm', label: 'LinkedIn DM', emoji: '💼' },
    { id: 'cold_email', label: 'Cold Email', emoji: '📧' },
    { id: 'referral', label: 'Referral Ask', emoji: '🙏' },
    { id: 'follow_up', label: 'Follow-up', emoji: '📨' },
  ];

  const tones = [
    { id: 'confident', label: 'Confident', emoji: '💪' },
    { id: 'warm_casual', label: 'Warm & Casual', emoji: '😊' },
    { id: 'direct', label: 'Direct & Short', emoji: '⚡' },
    { id: 'enthusiastic', label: 'Enthusiastic', emoji: '🔥' },
    { id: 'humble', label: 'Humble', emoji: '🙇' },
  ];

  const updateSelection = (key: keyof Selection, value: string) => {
    onSelectionChange({ ...selection, [key]: value });
  };

  return (
    <div className="left-sidebar">
      <div className="sidebar-header">
        <h2>Target Settings</h2>
        <p className="text-t3 text-sm">Configure your outreach</p>
      </div>

      <div className="sidebar-section">
        <h3 className="section-title">Target Role Type</h3>
        <div className="chip-group">
          {roleTypes.map(role => (
            <button
              key={role.id}
              className={`chip ${selection.roleType === role.id ? 'chip-active' : ''}`}
              onClick={() => updateSelection('roleType', role.id)}
            >
              <span className="chip-emoji">{role.emoji}</span>
              <span>{role.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="section-title">Recipient Type</h3>
        <div className="chip-group">
          {recipientTypes.map(type => (
            <button
              key={type.id}
              className={`chip ${selection.recipientType === type.id ? 'chip-active' : ''}`}
              onClick={() => updateSelection('recipientType', type.id)}
            >
              <span className="chip-emoji">{type.emoji}</span>
              <span>{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="section-title">Message Type</h3>
        <div className="chip-group">
          {messageTypes.map(type => (
            <button
              key={type.id}
              className={`chip ${selection.messageType === type.id ? 'chip-active' : ''}`}
              onClick={() => updateSelection('messageType', type.id)}
            >
              <span className="chip-emoji">{type.emoji}</span>
              <span>{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="section-title">Tone</h3>
        <div className="chip-group">
          {tones.map(tone => (
            <button
              key={tone.id}
              className={`chip ${selection.tone === tone.id ? 'chip-active' : ''}`}
              onClick={() => updateSelection('tone', tone.id)}
            >
              <span className="chip-emoji">{tone.emoji}</span>
              <span>{tone.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
