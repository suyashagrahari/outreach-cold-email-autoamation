export const parseTextFile = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') {
        resolve(result);
      } else {
        reject(new Error('Failed to read file as text'));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
};

export const parsePDFFile = async (file: File): Promise<string> => {
  // Use CDN version of PDF.js to avoid canvas dependency issues
  return new Promise(async (resolve, reject) => {
    try {
      // Load PDF.js from CDN dynamically
      if (typeof window === 'undefined') {
        reject(new Error('PDF parsing only available in browser'));
        return;
      }

      // Load PDF.js library from CDN if not already loaded
      if (!(window as any).pdfjsLib) {
        await new Promise<void>((loadResolve, loadReject) => {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
          script.onload = () => loadResolve();
          script.onerror = () => loadReject(new Error('Failed to load PDF.js'));
          document.head.appendChild(script);
        });
      }

      const pdfjsLib = (window as any).pdfjsLib;

      // Set worker
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

      const reader = new FileReader();

      reader.onload = async (e) => {
        try {
          const typedarray = new Uint8Array(e.target?.result as ArrayBuffer);
          const pdf = await pdfjsLib.getDocument({
            data: typedarray,
          }).promise;

          let text = '';

          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const pageText = content.items
              .map((item: any) => item.str)
              .join(' ');
            text += pageText + '\n';
          }

          resolve(text.trim());
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = () => reject(reader.error);
      reader.readAsArrayBuffer(file);
    } catch (error) {
      reject(error);
    }
  });
};

export const parseDOCXFile = async (file: File): Promise<string> => {
  return new Promise(async (resolve, reject) => {
    try {
      // Dynamically import mammoth
      const mammoth = await import('mammoth');

      const reader = new FileReader();

      reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target?.result as ArrayBuffer;
          const result = await mammoth.extractRawText({ arrayBuffer });
          resolve(result.value);
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = () => reject(reader.error);
      reader.readAsArrayBuffer(file);
    } catch (error) {
      reject(error);
    }
  });
};

export const parseFile = async (file: File): Promise<string> => {
  const extension = file.name.split('.').pop()?.toLowerCase();

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('File too large. Maximum size is 5MB.');
  }

  switch (extension) {
    case 'txt':
      return parseTextFile(file);
    case 'pdf':
      return parsePDFFile(file);
    case 'doc':
    case 'docx':
      return parseDOCXFile(file);
    default:
      throw new Error('Unsupported file type. Please use PDF, DOCX, or TXT.');
  }
};
