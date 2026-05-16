# Three-Panel Layout Implementation

## Overview
A complete redesign of the outreach automation UI with a modern three-panel layout inspired by professional design tools.

## Layout Structure

### 🎯 Left Sidebar (320px)
- **Target Settings Configuration**
  - Target Role Type (AI/ML, Backend, Frontend, etc.)
  - Recipient Type (HR, CEO, Engineer, etc.)
  - Message Type (LinkedIn DM, Cold Email, etc.)
  - Tone Selection (Confident, Warm, Direct, etc.)
- Sticky navigation with chip-based selection
- Dark themed with lime accent colors

### 📝 Center Panel (Flexible)
- **Main Input Area**
  - Their Profile/Bio (required)
  - Your Resume/Background (required with Resume Manager integration)
  - Job Description (optional)
  - Additional Instructions & Context (optional with quick-add chips)
- Settings button in header
- Generate button at bottom
- Error displays
- Character counters

### 📬 Right Panel (400px)
- **Generated Messages Display**
  - Empty state with instructions
  - Message cards with timestamps
  - Copy to clipboard functionality
  - Edit mode for message modification
  - Multiple message history

## Key Features

### 🔐 Settings Modal
- **Provider Selection**: OpenAI, Claude, Gemini, AWS Bedrock
- **API Key Storage**: Secure IndexedDB storage
- **Provider-Specific Configuration**:
  - OpenAI: API Key
  - Claude: API Key
  - Gemini: API Key
  - Bedrock: Access Key, Secret Key, Region, Session Token
- **Visual Provider Cards** with badges (BEST, SMART, FAST, AWS)
- **Security Notice**: Explains local storage
- **Persistent Settings**: Auto-loads on app restart

### 💾 IndexedDB Integration
- **Database**: `OutreachAI` v2
- **Stores**:
  - `resumes`: Resume storage (existing)
  - `settings`: AI provider configuration (new)
- **Functions**:
  - `saveSettings(settings)`: Save provider config
  - `getSettings(id)`: Load saved config
  - `deleteSettings(id)`: Remove config

### ✨ User Experience
- Settings modal shows automatically on first launch
- Settings persist across sessions
- Modal can be reopened via Settings button
- API keys never leave the browser
- Smooth animations and transitions
- Responsive design for smaller screens

## Files Created/Modified

### New Components
- `components/ThreePanelLayout.tsx` - Main layout orchestrator
- `components/LeftSidebar.tsx` - Target settings panel
- `components/CenterPanel.tsx` - Input forms panel
- `components/RightPanel.tsx` - Generated messages panel
- `components/SettingsModal.tsx` - AI provider configuration

### Updated Files
- `lib/indexeddb.ts` - Added settings store and management functions
- `app/three-panel.css` - Complete styling system
- `app/layout.tsx` - Import new CSS
- `app/page.tsx` - Use ThreePanelLayout component

## Styling System

### Colors
- Background layers: `--bg`, `--s1`, `--s2`, `--s3`, `--s4`
- Borders: `--b1`, `--b2`, `--b3`
- Accent: `--lime`, `--cyan`, `--amber`, `--rose`, `--violet`
- Text: `--t1`, `--t2`, `--t3`, `--t4`

### Components
- Chip-based selection buttons
- Modern input fields with focus states
- Loading states with spinners
- Modal overlays with backdrop blur
- Message cards with edit mode
- Action buttons with hover effects

## Responsive Behavior

### Desktop (>1200px)
- Three-panel layout visible
- Full sidebar navigation
- Optimal viewing experience

### Tablet/Mobile (<1200px)
- Collapses to single-column
- Sidebars hidden
- Center panel takes full width
- Settings accessible via modal

## Usage

1. **First Launch**: Settings modal appears automatically
2. **Select Provider**: Choose OpenAI, Claude, Gemini, or Bedrock
3. **Enter API Key**: Provide credentials (stored securely in browser)
4. **Configure Target**: Select role, recipient, message type, tone in left sidebar
5. **Fill Inputs**: Add their bio, your resume, job description, context
6. **Generate**: Click "Generate Outreach" button
7. **Review**: Messages appear in right panel
8. **Copy/Edit**: Copy directly or edit before sending
9. **Future Sessions**: Settings auto-load, skip setup

## Security

- ✅ API keys stored in IndexedDB (local only)
- ✅ No server-side storage
- ✅ Keys only sent to selected AI provider
- ✅ Password-type inputs for credentials
- ✅ Clear security notice in modal

## Next Steps

To enhance further:
- Add toast notifications for copy actions
- Add message export functionality
- Add message templates/favorites
- Add analytics for generated messages
- Add keyboard shortcuts
- Add dark/light theme toggle
