'use client';

import { useState } from 'react';

interface Message {
  id: number;
  message: string;
  timestamp: Date;
}

interface RightPanelProps {
  messages: Message[];
  onUpdateMessage: (id: number, content: string) => void;
}

export default function RightPanel({ messages, onUpdateMessage }: RightPanelProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState('');

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // You can add a toast notification here
  };

  const startEdit = (message: Message) => {
    setEditingId(message.id);
    setEditContent(message.message);
  };

  const saveEdit = (id: number) => {
    onUpdateMessage(id, editContent);
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditContent('');
  };

  if (messages.length === 0) {
    return (
      <div className="right-panel">
        <div className="right-panel-empty">
          <div className="empty-icon">📝</div>
          <h3>Generated Messages</h3>
          <p>Your AI-generated outreach messages will appear here</p>
          <ul className="empty-list">
            <li>✓ Copy messages instantly</li>
            <li>✓ Edit before sending</li>
            <li>✓ Multiple versions</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="right-panel">
      <div className="right-panel-header">
        <h2>Generated Messages</h2>
        <span className="message-count">{messages.length}</span>
      </div>

      <div className="messages-list">
        {messages.map((msg) => (
          <div key={msg.id} className="message-card">
            <div className="message-meta">
              <span className="message-time">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </span>
            </div>

            {editingId === msg.id ? (
              <div className="message-edit">
                <textarea
                  className="edit-textarea"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  rows={10}
                  autoFocus
                />
                <div className="edit-actions">
                  <button
                    className="btn-save"
                    onClick={() => saveEdit(msg.id)}
                  >
                    ✓ Save
                  </button>
                  <button
                    className="btn-cancel"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="message-content">
                  {msg.message}
                </div>

                <div className="message-actions">
                  <button
                    className="action-btn action-btn-primary"
                    onClick={() => handleCopy(msg.message)}
                  >
                    📋 Copy
                  </button>
                  <button
                    className="action-btn"
                    onClick={() => startEdit(msg)}
                  >
                    ✏️ Edit
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
