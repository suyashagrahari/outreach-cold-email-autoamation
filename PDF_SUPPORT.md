# PDF Upload Support

## Summary
Added full PDF file support to Resume and Job Description upload fields using PDF.js library.

## What's New

✅ **PDF File Support**
- Upload PDF resumes directly
- Upload PDF job descriptions
- Drag & drop `.pdf` files
- Click to browse for `.pdf` files
- Automatic text extraction from all pages

## Technical Implementation

### Library Used
- **pdfjs-dist** - Mozilla's PDF.js library (industry standard)
- CDN worker for parsing: `cdnjs.cloudflare.com/ajax/libs/pdf.js`

### PDF Parsing Function
```typescript
const parsePDF = async (file: File): Promise<string> => {
  const pdfjsLib = await import('pdfjs-dist');
  
  // Set worker source
  pdfjsLib.GlobalWorkerOptions.workerSrc = 
    `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = '';

  // Extract text from all pages
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map((item: any) => item.str).join(' ');
    fullText += pageText + '\n\n';
  }

  return fullText.trim();
};
```

### File Handling Logic
```typescript
const handleFileRead = async (file: File, field: 'myResume' | 'jobDescription') => {
  if (file.type === 'application/pdf') {
    // Handle PDF files
    try {
      const text = await parsePDF(file);
      onInputsChange({ ...inputs, [field]: text });
    } catch (error) {
      console.error('Failed to parse PDF:', error);
      alert('Failed to read PDF file. Please try a text file instead.');
    }
  } else {
    // Handle text files (.txt, .md)
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      onInputsChange({ ...inputs, [field]: text });
    };
    reader.readAsText(file);
  }
};
```

## Supported File Types

### Resume / Background Field
- ✅ `.txt` - Plain text files
- ✅ `.md` - Markdown files
- ✅ `.pdf` - PDF documents (NEW!)

### Job Description Field
- ✅ `.txt` - Plain text files
- ✅ `.md` - Markdown files
- ✅ `.pdf` - PDF documents (NEW!)

## User Experience

### Upload Flow
1. User drags PDF file onto field or clicks to browse
2. File is validated (must be .txt, .md, or .pdf)
3. For PDFs:
   - File is converted to ArrayBuffer
   - PDF.js loads the document
   - Text is extracted from all pages
   - Extracted text populates the field
4. User can edit the extracted text directly

### Error Handling
- Invalid file type → rejected silently
- PDF parsing error → shows alert with friendly message
- Fallback to text files if PDF fails

## Features

### Multi-Page Support
- ✅ Extracts text from **all pages** in PDF
- ✅ Preserves page breaks (double newline between pages)
- ✅ Joins text items with spaces

### Text Extraction
- ✅ Extracts visible text content
- ✅ Handles formatted text
- ✅ Preserves reading order
- ⚠️ Note: Complex layouts may have minor ordering issues

### Performance
- ✅ Async/await for non-blocking parsing
- ✅ CDN-hosted worker (no bundle bloat)
- ✅ Lazy import (only loads when needed)

## UI Updates

### Resume Field
**Before**: "or click to browse • or just start typing"
**After**: "or click to browse (.txt, .md, .pdf) • or just start typing"

### Job Description Field
**Before**: "or drag & drop • or type directly"
**After**: "or drag & drop (.txt, .md, .pdf) • or type directly"

### File Input Accept Attribute
```html
<!-- Before -->
<input type="file" accept=".txt,.md" />

<!-- After -->
<input type="file" accept=".txt,.md,.pdf" />
```

## Browser Compatibility

✅ **PDF.js** - All modern browsers (Chrome, Firefox, Safari, Edge)
✅ **ArrayBuffer** - All modern browsers
✅ **Async/Await** - All modern browsers
✅ **Dynamic Import** - All modern browsers

## Limitations

⚠️ **Image-based PDFs**: Scanned documents without embedded text won't extract properly (requires OCR)
⚠️ **Complex Layouts**: Tables, multi-column layouts may have text ordering issues
⚠️ **Formatted Text**: Loses bold, italic, font sizes (extracts plain text only)
⚠️ **Large Files**: Very large PDFs may take a few seconds to parse

## Testing

### Test Cases
1. ✅ Single page PDF resume
2. ✅ Multi-page PDF resume
3. ✅ PDF job description
4. ✅ Mixed upload (PDF resume + text JD)
5. ✅ Drag & drop PDF
6. ✅ Click to browse PDF
7. ✅ Edit extracted text after upload

### Expected Behavior
- PDF loads → text extracts → appears in field
- User can immediately edit extracted text
- Character counter updates correctly
- Field behaves same as text file upload

## Files Modified
- `components/CenterPanel.tsx` - Added PDF parsing logic
- `package.json` - Added `pdfjs-dist` dependency

## Dependencies Added
```json
{
  "pdfjs-dist": "latest"
}
```

## Next Steps (Optional)
- Add loading indicator during PDF parsing
- Add file size limit warnings
- Add OCR support for scanned PDFs
- Add preview of PDF before extraction
- Add support for DOCX files
- Add page range selection for large PDFs
