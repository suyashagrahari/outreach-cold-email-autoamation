'use client';

import { useState, useEffect, useRef } from 'react';

interface NamePromptModalProps {
  onConfirm: (name: string) => void;
  onCancel: () => void;
  defaultName?: string;
  title?: string;
  message?: string;
}

export default function NamePromptModal({
  onConfirm,
  onCancel,
  defaultName = '',
  title = 'Name Your Resume',
  message = 'Enter a name for this resume:'
}: NamePromptModalProps) {
  const [name, setName] = useState(defaultName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus input when modal opens
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onConfirm(name.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <div className="confirm-modal-overlay" onClick={onCancel}>
      <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-modal-header">
          <h3>📝 {title}</h3>
          <button className="modal-close-btn-small" onClick={onCancel} type="button" title="Close">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="confirm-modal-body">
            <p style={{ marginBottom: '12px', color: 'var(--t2)' }}>{message}</p>
            <input
              ref={inputRef}
              type="text"
              className="name-prompt-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g., Software Engineer 2024"
              maxLength={100}
            />
          </div>
          <div className="confirm-modal-footer">
            <button
              type="button"
              className="confirm-btn-cancel"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="confirm-btn-save"
              disabled={!name.trim()}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
