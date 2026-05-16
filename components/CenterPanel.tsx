'use client';

import { useState, useEffect } from 'react';
import { InputData, Selection } from './ThreePanelLayout';
import { parseFile } from '@/lib/fileParser';
import { getAllResumes, type Resume } from '@/lib/indexeddb';
import NamePromptModal from './NamePromptModal';

interface CenterPanelProps {
  inputs: InputData;
  onInputsChange: (inputs: InputData) => void;
  selection: Selection;
  onGenerate: () => void;
  loading: boolean;
  error: string;
  onDismissError: () => void;
  onShowSettings: () => void;
  isConfigured: boolean;
}

export default function CenterPanel({
  inputs,
  onInputsChange,
  selection,
  onGenerate,
  loading,
  error,
  onDismissError,
  onShowSettings,
  isConfigured,
}: CenterPanelProps) {
  const [isDraggingResume, setIsDraggingResume] = useState(false);
  const [isDraggingJd, setIsDraggingJd] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadingJd, setUploadingJd] = useState(false);
  const [savedResumes, setSavedResumes] = useState<Resume[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState<string>('');
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [pendingResumeData, setPendingResumeData] = useState<{ text: string; fileName: string } | null>(null);

  useEffect(() => {
    loadSavedResumes();
  }, []);

  const loadSavedResumes = async () => {
    try {
      const resumes = await getAllResumes();
      setSavedResumes(resumes);
    } catch (err) {
      console.error('Failed to load resumes:', err);
    }
  };

  const handleResumeSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const resumeId = e.target.value;
    setSelectedResumeId(resumeId);

    if (resumeId) {
      const resume = savedResumes.find(r => r.id?.toString() === resumeId);
      if (resume) {
        onInputsChange({ ...inputs, myResume: resume.content });
      }
    }
  };

  const quickAdd = {
    brief: '⚡ Keep it brief',
    college: '🎓 Same college',
    fresher: '🌱 I am a fresher',
  };

  const addQuickContext = (text: string) => {
    const newContext = inputs.extraContext
      ? `${inputs.extraContext}\n${text}`
      : text;
    onInputsChange({ ...inputs, extraContext: newContext });
  };

  const handleFileRead = async (file: File, field: 'myResume' | 'jobDescription') => {
    const setUploading = field === 'myResume' ? setUploadingResume : setUploadingJd;

    try {
      setUploading(true);
      const text = await parseFile(file);

      // If it's a resume upload, show custom modal for name
      if (field === 'myResume') {
        setPendingResumeData({ text, fileName: file.name.replace(/\.[^/.]+$/, '') });
        setShowNamePrompt(true);
      } else {
        onInputsChange({ ...inputs, [field]: text });
      }
    } catch (error: any) {
      console.error('Failed to parse file:', error);
      // Show error in a better way - you can add a toast/notification here
      alert(error.message || 'Failed to read file. Please try another file.');
    } finally {
      setUploading(false);
    }
  };

  const handleNameConfirm = async (name: string) => {
    if (pendingResumeData) {
      try {
        const { saveResume } = await import('@/lib/indexeddb');
        await saveResume({ name, content: pendingResumeData.text });
        await loadSavedResumes();
        onInputsChange({ ...inputs, myResume: pendingResumeData.text });
      } catch (error) {
        console.error('Failed to save resume:', error);
      }
    }
    setShowNamePrompt(false);
    setPendingResumeData(null);
  };

  const handleNameCancel = () => {
    // Still load the resume even if user cancels naming
    if (pendingResumeData) {
      onInputsChange({ ...inputs, myResume: pendingResumeData.text });
    }
    setShowNamePrompt(false);
    setPendingResumeData(null);
  };

  const handleDrop = (e: React.DragEvent, field: 'myResume' | 'jobDescription') => {
    e.preventDefault();
    if (field === 'myResume') setIsDraggingResume(false);
    if (field === 'jobDescription') setIsDraggingJd(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileRead(file, field);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>, field: 'myResume' | 'jobDescription') => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileRead(file, field);
    }
  };

  return (
    <div className="center-panel">
      <div className="center-header">
        <div>
          <h1 className="center-title">OutReach AI Pro</h1>
          <p className="center-subtitle">AI-powered cold outreach generator</p>
        </div>
        <button className="settings-btn" onClick={onShowSettings}>
          ⚙️ Settings
        </button>
      </div>

      {!isConfigured && (
        <div className="warning-banner">
          <div className="warning-content">
            <span className="warning-icon">⚠️</span>
            <div>
              <strong>API Key Required</strong>
              <p>Please configure your AI provider to start generating messages</p>
            </div>
          </div>
          <button className="btn-configure" onClick={onShowSettings}>
            🔑 Configure Now
          </button>
        </div>
      )}

      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
          <button onClick={onDismissError}>✕</button>
        </div>
      )}

      <div className="input-section">
        <div className="input-header">
          <h3>
            <span className="input-icon">👤</span>
            Their Profile / Bio
          </h3>
          <span className="badge-required">REQUIRED</span>
        </div>
        <div className="unified-input">
          <div
            className="unified-input-content"
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => {
              const text = e.currentTarget.textContent || '';
              onInputsChange({ ...inputs, targetBio: text });
            }}
            onPaste={(e) => {
              e.preventDefault();
              const text = e.clipboardData.getData('text/plain');
              document.execCommand('insertText', false, text);
            }}
            data-placeholder="Paste everything about them • LinkedIn heading • About section • Companies • Tech stack • Education • Projects • Location"
          >
            {inputs.targetBio}
          </div>
        </div>
        <div className="char-count">{inputs.targetBio.length} chars</div>
      </div>

      <div className="input-section">
        <div className="input-header">
          <h3>
            <span className="input-icon">📄</span>
            Your Resume / Background
          </h3>
          <span className="badge-required">REQUIRED</span>
        </div>

        {savedResumes.length > 0 && (
          <div className="resume-selector-wrapper">
            <select
              className="resume-selector"
              value={selectedResumeId}
              onChange={handleResumeSelect}
            >
              <option value="">📋 Select a saved resume (or upload/type below)</option>
              {savedResumes.map((resume) => (
                <option key={resume.id} value={resume.id?.toString()}>
                  📄 {resume.name} - {new Date(resume.createdAt).toLocaleDateString()}
                </option>
              ))}
            </select>
          </div>
        )}

        <div
          className={`unified-input ${isDraggingResume ? 'unified-input-dragging' : ''} ${!inputs.myResume ? 'unified-input-empty' : ''}`}
          onDrop={(e) => handleDrop(e, 'myResume')}
          onDragOver={handleDragOver}
          onDragEnter={() => setIsDraggingResume(true)}
          onDragLeave={() => setIsDraggingResume(false)}
        >
          {!inputs.myResume && !uploadingResume && (
            <div className="unified-input-placeholder">
              <div className="upload-icon">📤</div>
              <div className="upload-text">
                <strong>Drag & drop your resume here</strong>
                <span>or click to browse (.txt, .pdf, .docx) • or just start typing</span>
              </div>
              <input
                type="file"
                accept=".txt,.pdf,.doc,.docx"
                onChange={(e) => handleFileInput(e, 'myResume')}
                className="upload-input"
              />
            </div>
          )}
          {uploadingResume && (
            <div className="unified-input-placeholder">
              <div className="loading-spinner" style={{ width: '40px', height: '40px', borderWidth: '4px' }}></div>
              <div className="upload-text">
                <strong>Processing file...</strong>
              </div>
            </div>
          )}
          <div
            className="unified-input-content"
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => {
              const text = e.currentTarget.textContent || '';
              onInputsChange({ ...inputs, myResume: text });
            }}
            onPaste={(e) => {
              e.preventDefault();
              const text = e.clipboardData.getData('text/plain');
              document.execCommand('insertText', false, text);
            }}
          >
            {inputs.myResume}
          </div>
        </div>
        <div className="char-count">{inputs.myResume.length} chars</div>
      </div>

      <div className="input-section">
        <div className="input-header">
          <h3>
            <span className="input-icon">💼</span>
            Job Description / Role Details
          </h3>
          <span className="badge-optional">OPTIONAL</span>
        </div>

        <div
          className={`unified-input unified-input-compact ${isDraggingJd ? 'unified-input-dragging' : ''} ${!inputs.jobDescription ? 'unified-input-empty' : ''}`}
          onDrop={(e) => handleDrop(e, 'jobDescription')}
          onDragOver={handleDragOver}
          onDragEnter={() => setIsDraggingJd(true)}
          onDragLeave={() => setIsDraggingJd(false)}
        >
          {!inputs.jobDescription && !uploadingJd && (
            <div className="unified-input-placeholder">
              <div className="upload-icon-sm">📎</div>
              <div className="upload-text-sm">
                <strong>Upload JD</strong>
                <span>or drag & drop (.txt, .pdf, .docx) • or type directly</span>
              </div>
              <input
                type="file"
                accept=".txt,.pdf,.doc,.docx"
                onChange={(e) => handleFileInput(e, 'jobDescription')}
                className="upload-input"
              />
            </div>
          )}
          {uploadingJd && (
            <div className="unified-input-placeholder">
              <div className="loading-spinner" style={{ width: '24px', height: '24px', borderWidth: '3px' }}></div>
              <div className="upload-text-sm">
                <strong>Processing...</strong>
              </div>
            </div>
          )}
          <div
            className="unified-input-content"
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => {
              const text = e.currentTarget.textContent || '';
              onInputsChange({ ...inputs, jobDescription: text });
            }}
            onPaste={(e) => {
              e.preventDefault();
              const text = e.clipboardData.getData('text/plain');
              document.execCommand('insertText', false, text);
            }}
          >
            {inputs.jobDescription}
          </div>
        </div>
      </div>

      <div className="input-section">
        <div className="input-header">
          <h3>
            <span className="input-icon">✨</span>
            Additional Instructions & Context
          </h3>
          <span className="badge-optional">OPTIONAL</span>
        </div>
        <p className="input-hint">
          Tell AI anything extra • Examples: "We went to the same college" • "Keep it under 100 words" • "Reference their recent LinkedIn post"
        </p>
        <div className="unified-input unified-input-compact">
          <div
            className="unified-input-content"
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => {
              const text = e.currentTarget.textContent || '';
              onInputsChange({ ...inputs, extraContext: text });
            }}
            onPaste={(e) => {
              e.preventDefault();
              const text = e.clipboardData.getData('text/plain');
              document.execCommand('insertText', false, text);
            }}
            data-placeholder="Type any additional context or instructions..."
          >
            {inputs.extraContext}
          </div>
        </div>
        <div className="quick-add">
          <span className="quick-add-label">QUICK ADD →</span>
          {Object.entries(quickAdd).map(([key, text]) => (
            <button
              key={key}
              className="quick-add-chip"
              onClick={() => addQuickContext(text)}
            >
              {text}
            </button>
          ))}
        </div>
      </div>

      <button
        className="btn-generate"
        onClick={onGenerate}
        disabled={loading || !inputs.targetBio || !inputs.myResume}
      >
        {loading ? (
          <>
            <div className="loading-spinner" />
            <span>Generating...</span>
          </>
        ) : (
          <>
            <span>✨</span>
            <span>Generate Outreach</span>
          </>
        )}
      </button>

      {showNamePrompt && pendingResumeData && (
        <NamePromptModal
          onConfirm={handleNameConfirm}
          onCancel={handleNameCancel}
          defaultName={pendingResumeData.fileName}
          title="Name Your Resume"
          message="Enter a memorable name for this resume:"
        />
      )}
    </div>
  );
}
