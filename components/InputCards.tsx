'use client';

import { useState } from 'react';
import { parseFile } from '@/lib/fileParser';

interface InputCardsProps {
  inputs: {
    targetBio: string;
    myResume: string;
    jobDescription: string;
  };
  onInputsChange: (inputs: any) => void;
  selection: string;
}

export default function InputCards({ inputs, onInputsChange, selection }: InputCardsProps) {
  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadingJD, setUploadingJD] = useState(false);

  const autoDetectRecipient = (bio: string) => {
    const lower = bio.toLowerCase();
    if (lower.length < 30) return null;
    
    if (/\b(hr|recruiter|talent)\b/.test(lower)) return { type: 'hr', label: 'HR / Recruiter', emoji: '👔' };
    if (/\b(founder|cto|ceo)\b/.test(lower)) return { type: 'founder', label: 'Founder / CTO', emoji: '🚀' };
    if (/\b(hiring manager|engineering manager)\b/.test(lower)) return { type: 'hiring_manager', label: 'Hiring Manager', emoji: '🏢' };
    if (/\b(alumni|graduated)\b/.test(lower)) return { type: 'alumni', label: 'Alumni', emoji: '🎓' };
    if (/\b(intern|fresher|final year)\b/.test(lower)) return { type: 'senior', label: 'College Senior', emoji: '🎓' };
    return { type: 'employee', label: 'Employee', emoji: '💼' };
  };

  const detected = selection === 'auto' ? autoDetectRecipient(inputs.targetBio) : null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const setLoading = field === 'myResume' ? setUploadingResume : setUploadingJD;
    setLoading(true);

    try {
      const content = await parseFile(file);
      onInputsChange({ ...inputs, [field]: content });
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="main-grid">
      <div className="icard">
        <div className="icard-head">
          <div className="icard-title-row">
            <div className="cnum">1</div>
            <div>
              <div className="ctitle">Their Profile / Bio</div>
              <div className="cdesc">LinkedIn About, headline, posts</div>
            </div>
          </div>
          <span className="tag-r">Required</span>
        </div>
        <div className="icard-body">
          <textarea
            rows={7}
            value={inputs.targetBio}
            onChange={(e) => onInputsChange({ ...inputs, targetBio: e.target.value })}
            placeholder="Paste everything about them:
• LinkedIn headline + About section
• Current role, company, team
• Posts or articles they wrote
• Their tech stack or recent projects
• Company news or launches"
          />
          <div className="char-row">
            <span className="ccount">{inputs.targetBio.length} chars</span>
            <span className="ccount-hint">More = better message</span>
          </div>
          {detected && (
            <div className="extracted-tag">
              {detected.emoji} Auto-detected: {detected.label}
            </div>
          )}
        </div>
      </div>

      <div className="icard">
        <div className="icard-head">
          <div className="icard-title-row">
            <div className="cnum">2</div>
            <div>
              <div className="ctitle">Your Resume / Background</div>
              <div className="cdesc">Skills, experience, projects</div>
            </div>
          </div>
          <span className="tag-r">Required</span>
        </div>
        <div className="icard-body">
          <textarea
            rows={5}
            value={inputs.myResume}
            onChange={(e) => onInputsChange({ ...inputs, myResume: e.target.value })}
            placeholder="Paste your resume or summary:
• Current role + years of experience
• Tech stack (languages, frameworks, tools)
• Key projects with outcomes/numbers
• Companies, education, GitHub links"
          />
          <div className="char-row">
            <span className="ccount">{inputs.myResume.length} chars</span>
          </div>
          <div className="or-div">or upload file</div>
          <label className="upload-zone">
            <div className="u-icon">📄</div>
            <div className="u-text">
              <strong>{uploadingResume ? 'Uploading...' : 'Click to upload'}</strong> or drag & drop
            </div>
            <div className="u-sub">PDF · DOCX · TXT · Max 5MB</div>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={(e) => handleFileUpload(e, 'myResume')}
              disabled={uploadingResume}
              style={{ display: 'none' }}
            />
          </label>
        </div>
      </div>

      <div className="icard full">
        <div className="icard-head">
          <div className="icard-title-row">
            <div className="cnum">3</div>
            <div>
              <div className="ctitle">Job Description / Role Details</div>
              <div className="cdesc">Enables laser-focused outreach</div>
            </div>
          </div>
          <span className="tag-o">Recommended</span>
        </div>
        <div className="icard-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div>
            <textarea
              rows={6}
              value={inputs.jobDescription}
              onChange={(e) => onInputsChange({ ...inputs, jobDescription: e.target.value })}
              placeholder="Paste job description:
• Job title + team name
• Company name + what they build
• Required tech stack
• Role mission or challenges"
            />
            <div className="char-row">
              <span className="ccount">{inputs.jobDescription.length} chars</span>
            </div>
          </div>
          <div>
            <label className="upload-zone">
              <div className="u-icon">📋</div>
              <div className="u-text">
                <strong>{uploadingJD ? 'Uploading...' : 'Upload JD'}</strong> or drag & drop
              </div>
              <div className="u-sub">PDF · DOCX · TXT · Max 5MB</div>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={(e) => handleFileUpload(e, 'jobDescription')}
                disabled={uploadingJD}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </div>
      </div>

      
    </div>
  );
}
