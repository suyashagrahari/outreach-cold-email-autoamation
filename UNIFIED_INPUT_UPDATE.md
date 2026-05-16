# Unified Input Field Update

## Summary
Redesigned all input fields to use a unified approach - single field that supports drag & drop, file upload, AND direct typing/pasting. No separate upload areas and text areas. Non-resizable fixed-height fields.

## Key Changes

### 1. **Unified Input Fields**
- ✅ Single field serves multiple purposes
- ✅ Drag & drop files directly onto the field
- ✅ Click to browse and upload files
- ✅ Type or paste text directly in the same field
- ✅ Fixed height (non-resizable)
- ✅ Shows upload UI when empty, hides when user starts typing

### 2. **Layout Optimization**
- ✅ **Left sidebar**: 280px (narrower, removed extra padding)
- ✅ **Center panel**: Full width, no margins (removed max-width constraint)
- ✅ **Right panel**: 480px (wider, was 400px)
- ✅ Removed left/right margins from center panel
- ✅ Better use of screen space

### 3. **ContentEditable Implementation**
- Uses `contentEditable` divs instead of `<textarea>`
- Fixed height containers (180px for resume, 120px for JD/context)
- Custom placeholder text via `data-placeholder` attribute
- Proper paste handling (plain text only)
- Real-time character counting

## Field Specifications

### Their Profile / Bio
- **Type**: ContentEditable div
- **Height**: 180px (fixed)
- **Features**: Type or paste directly
- **Placeholder**: "Paste everything about them • LinkedIn heading • About section..."

### Your Resume / Background
- **Type**: Unified input (upload + editable)
- **Height**: 180px (fixed)
- **Features**: Drag & drop, click to browse, or type directly
- **Accepts**: `.txt`, `.md` files
- **Empty State**: Shows upload icon and instructions
- **Filled State**: Shows text content, hides upload UI

### Job Description / Role Details
- **Type**: Unified input (upload + editable)
- **Height**: 120px (fixed)
- **Features**: Drag & drop, click to browse, or type directly
- **Accepts**: `.txt`, `.md` files
- **Empty State**: Shows compact upload UI
- **Filled State**: Shows text content

### Additional Instructions & Context
- **Type**: ContentEditable div
- **Height**: 120px (fixed)
- **Features**: Type directly, quick-add chips
- **Placeholder**: "Type any additional context or instructions..."

## CSS Classes

### `.unified-input`
- Base container for unified input fields
- `min-height: 180px`, `max-height: 180px`
- Border transitions for drag states

### `.unified-input-compact`
- Shorter version for Job Description and Context
- `min-height: 120px`, `max-height: 120px`

### `.unified-input-empty`
- Applied when field has no content
- Shows dashed border
- Displays upload placeholder

### `.unified-input-dragging`
- Active during drag-over
- Lime border and background
- Visual feedback for drop zone

### `.unified-input-placeholder`
- Upload icon and instructions
- Only visible when field is empty
- Hides when user focuses or starts typing

### `.unified-input-content`
- ContentEditable content area
- Scrollable overflow
- Custom placeholder support
- Focus state with lime glow

## User Experience Flow

### Scenario 1: File Upload
1. User sees empty field with upload icon
2. User drags file over field → border turns lime, background highlights
3. User drops file → content loads, upload UI disappears
4. User can now edit the loaded text directly

### Scenario 2: Direct Typing
1. User sees empty field with upload icon
2. User clicks and starts typing
3. Upload UI fades away immediately
4. User continues typing in clean text area

### Scenario 3: Paste Content
1. User sees empty field
2. User clicks field (or uses Cmd+V)
3. Content pastes directly into field
4. Upload UI disappears
5. Text is now editable

### Scenario 4: Mixed Usage
1. User uploads resume file → loads content
2. User edits/tweaks specific sections directly
3. User can add more text or modify loaded content
4. No need to switch between upload and edit modes

## Technical Implementation

### File Reading
```typescript
const handleFileRead = (file: File, field: 'myResume' | 'jobDescription') => {
  const reader = new FileReader();
  reader.onload = (e) => {
    const text = e.target?.result as string;
    onInputsChange({ ...inputs, [field]: text });
  };
  reader.readAsText(file);
};
```

### ContentEditable Handling
```typescript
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
  data-placeholder="Your placeholder here"
>
  {inputs.targetBio}
</div>
```

### Placeholder Management
```css
.unified-input-content:empty:before {
  content: attr(data-placeholder);
  color: var(--t4);
  opacity: 0.5;
  pointer-events: none;
}
```

## Layout Changes

### Before
- Left: 320px
- Center: max-width 900px with 48px padding
- Right: 400px

### After
- Left: 280px (narrower)
- Center: 100% width with 24px padding (no margins)
- Right: 480px (wider)

### Benefits
- More space for generated messages (right panel)
- Better use of screen width
- Cleaner, edge-to-edge center panel
- Left sidebar still functional but more compact

## Browser Compatibility
- ✅ ContentEditable (all modern browsers)
- ✅ FileReader API (all modern browsers)
- ✅ Drag & Drop API (all modern browsers)
- ✅ CSS Grid (all modern browsers)
- ✅ Data attributes (all browsers)

## Files Modified
- `components/CenterPanel.tsx` - Unified input implementation
- `app/three-panel.css` - New unified input styles, layout changes

## Next Steps (Optional)
- Add file name display after upload
- Add "Clear" button for loaded files
- Add support for multiple file formats (PDF, DOCX)
- Add copy/paste formatting preservation
- Add undo/redo for contentEditable fields
