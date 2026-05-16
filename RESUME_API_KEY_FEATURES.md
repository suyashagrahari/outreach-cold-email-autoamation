# Resume Management & API Key Features

## Overview
Enhanced the application with comprehensive resume management and API key control features. All data is stored securely in IndexedDB (browser-local storage).

## New Features

### 1. Named Resume Management
- **Custom Naming**: Users can now assign custom names to resumes when uploading files
- **Name Prompt**: A dialog appears after file selection to enter a memorable name (e.g., "Software Engineer 2024", "Senior Backend Resume")
- **Default Name**: Pre-filled with the filename (without extension) for convenience

### 2. Text Resume Input
- **Write Resume**: New "✍️ Write Text" button allows users to paste or type resume content directly
- **Inline Editor**: Expandable text input panel with:
  - Name field for the resume
  - Large textarea (8 rows, resizable) for content
  - Save and Cancel actions
- **Perfect for**: Quick edits, plain text resumes, or copying from websites

### 3. Resume Editing
- **Rename Resumes**: Click the ✏️ edit icon to rename any saved resume
- **Inline Editing**: Name becomes editable directly in the list
- **Keyboard Shortcuts**:
  - `Enter` to save changes
  - `Escape` to cancel editing
- **Visual Feedback**: Edit mode shows ✓ (save) and ✕ (cancel) buttons

### 4. Enhanced Resume List
- **Better Empty State**: 
  - Large icon (📋)
  - Helpful message guiding users to upload or write
  - Professional appearance
- **Date Display**: Shows when each resume was created
- **Three Actions per Resume**:
  - "Use This" - Apply resume to the current draft
  - ✏️ Edit - Rename the resume
  - 🗑️ Delete - Remove the resume (with confirmation)

### 5. API Key Management
- **Delete API Keys**: New "🗑️ Delete API Key" button in settings modal
- **Confirmation Dialog**: Warns users before deletion
- **Clean Reset**: Clears all provider credentials from IndexedDB
- **Secure**: Keys never leave the browser

## Technical Implementation

### IndexedDB Structure
```typescript
// Resume Interface
interface Resume {
  id?: number;
  name: string;          // Custom user-defined name
  content: string;       // Resume text content
  createdAt: Date;       // Creation timestamp
  updatedAt: Date;       // Last modification timestamp
}

// AI Settings Interface
interface AISettings {
  id: string;
  provider: 'openai' | 'claude' | 'gemini' | 'bedrock';
  apiKey?: string;
  accessKey?: string;    // For AWS Bedrock
  secretKey?: string;    // For AWS Bedrock
  region?: string;       // For AWS Bedrock
  sessionToken?: string; // For AWS Bedrock STS
  model?: string;
  lastUpdated: Date;
}
```

### Database Operations
- **Database**: `OutreachAI` (version 2)
- **Stores**: 
  - `resumes` - All saved resumes with auto-increment ID
  - `settings` - AI provider credentials (keyed by 'default')
- **Indexes**:
  - `name` - For searching resumes by name
  - `createdAt` - For sorting by date

### New Functions
```typescript
// Resume Management (lib/indexeddb.ts)
- saveResume(resume)      // Create new resume
- getAllResumes()         // Fetch all resumes
- getResumeById(id)       // Get single resume
- updateResume(id, data)  // Update resume (for renaming)
- deleteResume(id)        // Remove resume

// Settings Management
- saveSettings(settings)  // Save/update API keys
- getSettings(id)         // Retrieve API keys
- deleteSettings(id)      // Delete API keys
```

## UI Components Updated

### ResumeManager.tsx
- Added two-button header: "📤 Upload File" and "✍️ Write Text"
- Text input panel with name and content fields
- Edit mode with inline name editing
- Enhanced error display with close button
- Three-action buttons per resume item

### SettingsModal.tsx
- Added `handleDelete()` function
- New "Delete API Key" button in footer (left side)
- Restructured footer: delete on left, cancel + save on right
- Confirmation dialog before deletion
- Resets all provider fields after deletion

## CSS Styling

### New Classes (components.css)
- `.rm-header-actions` - Container for upload/write buttons
- `.rm-text-btn` - Write text button styling
- `.rm-text-input` - Text resume input panel
- `.rm-text-name-input` - Resume name input field
- `.rm-text-content-input` - Resume content textarea
- `.rm-text-actions` - Save/cancel button container
- `.rm-btn-cancel`, `.rm-btn-save` - Action buttons
- `.rm-edit-input` - Inline name editing field
- `.rm-btn-edit` - Edit button styling
- `.rm-btn-save-edit` - Save edit confirmation
- `.rm-btn-cancel-edit` - Cancel edit action
- `.rm-empty-icon` - Empty state icon
- `.rm-error-close` - Error dismiss button

### Updated Classes (three-panel.css)
- `.modal-footer` - Changed to space-between layout
- `.modal-footer-right` - Right-side button group
- `.btn-delete-modal` - Delete API key button (red theme)

## Color Scheme
- **Primary Action**: Lime green (`var(--lime)`) - Save, Upload, Use
- **Secondary Action**: Gray (`var(--s2)`, `var(--t2)`) - Cancel, Edit
- **Destructive Action**: Rose/Red (`rgba(245, 66, 99, ...)`) - Delete
- **Success Highlight**: Purple accent for edit hover
- **Backgrounds**: Layered surface colors (`var(--s1)`, `var(--s2)`, `var(--s3)`)

## User Experience Improvements

1. **Immediate Feedback**: All actions show loading states and success/error messages
2. **Keyboard Navigation**: Edit mode supports Enter/Escape shortcuts
3. **Confirmation Dialogs**: Destructive actions (delete resume, delete API key) require confirmation
4. **Visual Hierarchy**: Clear button grouping and action prioritization
5. **Animations**: Smooth fade-in effects for panels and items
6. **Responsive Design**: All new components adapt to container size

## Security Notes

- All data stored in browser's IndexedDB (client-side only)
- API keys never transmitted except to selected AI provider
- No server-side storage or logging
- Resume content stays local to the device
- Deletion is permanent (no recovery mechanism)

## Files Modified

1. `/components/ResumeManager.tsx` - Complete feature overhaul
2. `/components/SettingsModal.tsx` - Added API key deletion
3. `/app/components.css` - Resume manager styling
4. `/app/three-panel.css` - Modal footer and delete button styling
5. `/lib/indexeddb.ts` - Already had all necessary functions

## Testing Checklist

- [x] Upload resume with custom name
- [x] Write text resume and save
- [x] Edit resume name inline
- [x] Delete resume with confirmation
- [x] Select resume to use in draft
- [x] Delete API key from settings
- [x] Verify IndexedDB persistence across page reloads
- [x] Test keyboard shortcuts in edit mode
- [x] Verify error messages display correctly
- [x] Check empty state appearance

## Future Enhancements (Optional)

- Export/import resumes (JSON backup)
- Resume templates
- Version history for resumes
- Search/filter resumes by name
- Tags or categories for resumes
- Resume content preview on hover
- Duplicate resume feature
- Bulk delete operations
- Cloud sync option (with user consent)
