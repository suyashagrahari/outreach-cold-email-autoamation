# Resume Management & API Key Features - User Guide

## Quick Start

### Managing Resumes

#### 1. Upload a Resume File
1. Click **"📤 Upload File"** button
2. Select your resume file (.pdf, .doc, .docx, or .txt)
3. Enter a memorable name (e.g., "Senior Developer 2024")
4. Click OK to save

#### 2. Write Resume as Text
1. Click **"✍️ Write Text"** button
2. Enter a name in the first field (e.g., "Marketing Manager Resume")
3. Paste or type your resume content in the large text area
4. Click **"💾 Save Resume"**

#### 3. Use a Saved Resume
- Click **"Use This"** button next to any saved resume
- The resume content will be loaded into your draft

#### 4. Edit Resume Name
1. Click the **✏️** (pencil) icon next to a resume
2. Type the new name
3. Press **Enter** to save or **Escape** to cancel
4. Or click the **✓** (checkmark) to save

#### 5. Delete a Resume
1. Click the **🗑️** (trash) icon next to a resume
2. Confirm deletion in the popup dialog
3. Resume is permanently removed

### Managing API Keys

#### View Current API Key
1. Click **"⚙️ Settings"** or the settings button
2. Your saved provider and credentials are shown
3. Keys are hidden by default for security

#### Change API Key
1. Open settings modal
2. Select a different provider or enter new credentials
3. Click **"💾 Save Settings"**

#### Delete API Key
1. Open settings modal
2. Click **"🗑️ Delete API Key"** (red button on the left)
3. Confirm deletion in the popup dialog
4. All saved credentials are removed
5. You'll need to re-enter them to use the service

## Features at a Glance

### Resume Manager
✅ Upload files or write text  
✅ Custom naming for each resume  
✅ Edit resume names anytime  
✅ Delete resumes with confirmation  
✅ See creation dates  
✅ Clean, organized list view  
✅ Empty state with helpful guidance  

### API Key Management
✅ Delete saved credentials  
✅ Confirmation before deletion  
✅ Secure local storage (IndexedDB)  
✅ Keys never leave your browser  
✅ Support for 4 providers (OpenAI, Claude, Gemini, Bedrock)  

## Tips & Tricks

### Resume Naming Best Practices
- Use descriptive names: "Software Engineer - FAANG Focus"
- Include year: "Marketing Resume 2024"
- Mention specialization: "Full Stack - React & Node"
- Keep it short but meaningful

### Keyboard Shortcuts
- **Enter** - Save name when editing
- **Escape** - Cancel name edit

### Safety Features
- All delete actions require confirmation
- No accidental data loss
- Instant error messages if something goes wrong
- Data persists across browser sessions

### Storage Information
- All data stored locally in your browser
- Uses IndexedDB (more reliable than localStorage)
- No server uploads or cloud storage
- Data remains private on your device
- Survives browser restarts

## Troubleshooting

### Resume Not Saving?
- Check if you entered a name
- Ensure resume content is not empty
- Look for error messages at the top

### Can't Delete Resume?
- Make sure you confirmed the deletion dialog
- Try refreshing the page
- Check browser console for errors

### API Key Deleted by Accident?
- You'll need to re-enter your credentials
- Get new API key from your provider's dashboard:
  - OpenAI: platform.openai.com/api-keys
  - Claude: console.anthropic.com
  - Gemini: aistudio.google.com/apikey
  - Bedrock: AWS Console

### Resume List Empty After Refresh?
- This shouldn't happen - data persists in IndexedDB
- Check if browser is in private/incognito mode (IndexedDB may be restricted)
- Try re-uploading one resume to test

## Privacy & Security

### Your Data is Safe
- ✅ Stored only on your device
- ✅ Never sent to our servers
- ✅ API keys only go to selected AI provider
- ✅ No tracking or analytics on your resumes
- ✅ No cloud backups (unless you explicitly create them)

### What Gets Stored
- Resume names and content
- API provider choice
- API credentials (encrypted by browser)
- Creation and update timestamps

### What Never Gets Stored
- Your browsing history
- Other website data
- Personal information beyond what you enter
- Usage statistics

## Advanced Usage

### Managing Multiple Resumes
Keep different versions for different roles:
- "Resume - Tech Startup"
- "Resume - Enterprise Corp"
- "Resume - Remote Only"

### Switching Providers
You can change AI providers anytime:
1. Open settings
2. Select new provider
3. Enter credentials
4. Save

Previous messages stay visible but new messages use the new provider.

### Backup Your Resumes
Since everything is local:
1. Export important resumes to text files
2. Save them to cloud storage (Google Drive, Dropbox)
3. This protects against browser data clearing

## FAQs

**Q: How many resumes can I save?**  
A: No hard limit - depends on your browser's IndexedDB quota (usually several MB).

**Q: Can I edit resume content after saving?**  
A: Currently only name editing is supported. For content, delete and recreate.

**Q: What happens if I clear browser data?**  
A: All resumes and API keys will be deleted. Export important data first.

**Q: Can I use this on mobile?**  
A: Yes, but the interface is optimized for desktop.

**Q: Are my API keys visible to anyone?**  
A: No - they're stored securely and only visible in the settings modal.

**Q: What if I forget which resume I used?**  
A: Check the creation date and preview by clicking "Use This" to see content.

## Support

If you encounter issues:
1. Check browser console (F12) for error messages
2. Try refreshing the page
3. Clear browser cache and retry
4. Check if browser is updated to latest version

For feature requests or bug reports, contact the development team.
