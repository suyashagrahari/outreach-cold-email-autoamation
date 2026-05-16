'use client';

import { useState, useEffect } from 'react';
import { getAllResumes, saveResume, deleteResume, updateResume, type Resume } from '@/lib/indexeddb';
import { parseFile } from '@/lib/fileParser';
import NamePromptModal from './NamePromptModal';

interface ResumeManagerProps {
  onSelectResume: (content: string) => void;
}

export default function ResumeManager({ onSelectResume }: ResumeManagerProps) {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [showTextInput, setShowTextInput] = useState(false);
  const [textResumeName, setTextResumeName] = useState('');
  const [textResumeContent, setTextResumeContent] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [pendingFile, setPendingFile] = useState<{ content: string; fileName: string } | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = async () => {
    try {
      const allResumes = await getAllResumes();
      setResumes(allResumes);
    } catch (err) {
      console.error('Failed to load resumes:', err);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const content = await parseFile(file);
      setPendingFile({ content, fileName: file.name.replace(/\.[^/.]+$/, '') });
      setShowNamePrompt(true);
      e.target.value = '';
    } catch (err: any) {
      setError(err.message || 'Failed to upload resume');
    } finally {
      setUploading(false);
    }
  };

  const handleNameConfirm = async (name: string) => {
    if (pendingFile) {
      try {
        await saveResume({ name, content: pendingFile.content });
        await loadResumes();
      } catch (err: any) {
        setError(err.message || 'Failed to save resume');
      }
    }
    setShowNamePrompt(false);
    setPendingFile(null);
  };

  const handleNameCancel = () => {
    setShowNamePrompt(false);
    setPendingFile(null);
  };

  const handleSaveTextResume = async () => {
    if (!textResumeName.trim()) {
      setError('Please enter a resume name');
      return;
    }
    if (!textResumeContent.trim()) {
      setError('Please enter resume content');
      return;
    }

    setUploading(true);
    setError('');

    try {
      await saveResume({ name: textResumeName, content: textResumeContent });
      await loadResumes();
      setShowTextInput(false);
      setTextResumeName('');
      setTextResumeContent('');
    } catch (err: any) {
      setError(err.message || 'Failed to save resume');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteClick = (id: number) => {
    setShowDeleteConfirm(id);
  };

  const handleDeleteConfirm = async () => {
    if (showDeleteConfirm !== null) {
      try {
        await deleteResume(showDeleteConfirm);
        await loadResumes();
      } catch (err) {
        console.error('Failed to delete resume:', err);
        setError('Failed to delete resume');
      }
    }
    setShowDeleteConfirm(null);
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(null);
  };

  const handleStartEdit = (id: number, currentName: string) => {
    setEditingId(id);
    setEditName(currentName);
  };

  const handleSaveEdit = async (id: number) => {
    if (!editName.trim()) {
      setError('Resume name cannot be empty');
      return;
    }

    try {
      await updateResume(id, { name: editName });
      await loadResumes();
      setEditingId(null);
      setEditName('');
    } catch (err: any) {
      setError(err.message || 'Failed to update resume name');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  return (
    <div className="resume-manager">
      <div className="rm-header">
        <h3>📁 Resume Manager</h3>
        <div className="rm-header-actions">
          <label className="rm-upload-btn">
            {uploading ? '⏳ Uploading...' : '📤 Upload File'}
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileUpload}
              disabled={uploading}
              style={{ display: 'none' }}
            />
          </label>
          <button
            className="rm-text-btn"
            onClick={() => setShowTextInput(!showTextInput)}
            disabled={uploading}
          >
            ✍️ Write Text
          </button>
        </div>
      </div>

      {error && (
        <div className="rm-error">
          {error}
          <button className="rm-error-close" onClick={() => setError('')}>✕</button>
        </div>
      )}

      {showTextInput && (
        <div className="rm-text-input">
          <h4>📝 Write Resume</h4>
          <input
            type="text"
            className="rm-text-name-input"
            placeholder="Resume name (e.g., 'Software Engineer 2024')"
            value={textResumeName}
            onChange={(e) => setTextResumeName(e.target.value)}
          />
          <textarea
            className="rm-text-content-input"
            placeholder="Paste or write your resume content here..."
            value={textResumeContent}
            onChange={(e) => setTextResumeContent(e.target.value)}
            rows={8}
          />
          <div className="rm-text-actions">
            <button className="rm-btn-cancel" onClick={() => {
              setShowTextInput(false);
              setTextResumeName('');
              setTextResumeContent('');
              setError('');
            }}>
              Cancel
            </button>
            <button
              className="rm-btn-save"
              onClick={handleSaveTextResume}
              disabled={uploading}
            >
              💾 Save Resume
            </button>
          </div>
        </div>
      )}

      <div className="rm-list">
        {resumes.length === 0 ? (
          <div className="rm-empty">
            <div className="rm-empty-icon">📋</div>
            <p>No resumes saved yet</p>
            <span>Upload a file or write text to get started!</span>
          </div>
        ) : (
          resumes.map((resume) => (
            <div key={resume.id} className="rm-item">
              <div className="rm-item-info">
                {editingId === resume.id ? (
                  <input
                    type="text"
                    className="rm-edit-input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveEdit(resume.id!);
                      if (e.key === 'Escape') handleCancelEdit();
                    }}
                    autoFocus
                  />
                ) : (
                  <div className="rm-item-name">📄 {resume.name}</div>
                )}
                <div className="rm-item-date">
                  {new Date(resume.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div className="rm-item-actions">
                {editingId === resume.id ? (
                  <>
                    <button
                      className="rm-btn rm-btn-save-edit"
                      onClick={() => handleSaveEdit(resume.id!)}
                      title="Save"
                    >
                      ✓
                    </button>
                    <button
                      className="rm-btn rm-btn-cancel-edit"
                      onClick={handleCancelEdit}
                      title="Cancel"
                    >
                      ✕
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="rm-btn rm-btn-select"
                      onClick={() => onSelectResume(resume.content)}
                      title="Use this resume"
                    >
                      Use This
                    </button>
                    <button
                      className="rm-btn rm-btn-edit"
                      onClick={() => handleStartEdit(resume.id!, resume.name)}
                      title="Edit name"
                    >
                      ✏️
                    </button>
                    <button
                      className="rm-btn rm-btn-delete"
                      onClick={() => handleDeleteClick(resume.id!)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {showNamePrompt && pendingFile && (
        <NamePromptModal
          onConfirm={handleNameConfirm}
          onCancel={handleNameCancel}
          defaultName={pendingFile.fileName}
          title="Name Your Resume"
          message="Enter a memorable name for this resume:"
        />
      )}

      {showDeleteConfirm !== null && (
        <div className="confirm-modal-overlay" onClick={handleDeleteCancel}>
          <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-modal-header">
              <h3>⚠️ Confirm Deletion</h3>
              <button className="modal-close-btn-small" onClick={handleDeleteCancel} type="button" title="Close">
                ✕
              </button>
            </div>
            <div className="confirm-modal-body">
              <p>Are you sure you want to delete this resume?</p>
              <p className="confirm-modal-warning">This action cannot be undone.</p>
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
    </div>
  );
}
