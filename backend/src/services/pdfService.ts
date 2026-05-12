import fs from 'fs';
import pdf from 'pdf-parse';
import { Request } from 'express';

export class PDFService {
  async extractText(filePath: string): Promise<string> {
    try {
      if (!fs.existsSync(filePath)) {
        throw new Error('File not found');
      }

      const dataBuffer = fs.readFileSync(filePath);
      
      // Check if file is actually a PDF by looking at the header
      const header = dataBuffer.slice(0, 4).toString();
      if (header !== '%PDF') {
        console.log('File is not a valid PDF. Header:', header);
        throw new Error('File is not a valid PDF (missing PDF header)');
      }

      try {
        const data = await pdf(dataBuffer);
        
        // Check if we got any text
        if (!data.text || data.text.trim().length === 0) {
          console.log('PDF parsed but no text found');
          return `No extractable text found in PDF. This might be a scanned PDF or image-based PDF. File: ${filePath}`;
        }
        
        return data.text;
      } catch (pdfError: any) {
        console.error('PDF parsing error:', pdfError);
        
        // Try different parsing approaches
        if (pdfError.message.includes('Invalid PDF structure')) {
          // For corrupted PDFs, try to return some basic info
          return `PDF parsing failed due to invalid structure. File appears to be corrupted or not a standard PDF. Please try: 1) Saving the PDF from original source, 2) Using a different PDF file, 3) Converting to a different format.`;
        }
        
        throw pdfError;
      }
    } catch (error) {
      console.error('PDF extraction error:', error);
      throw new Error('Failed to extract text from PDF');
    }
  }

  async extractTextFromBuffer(buffer: Buffer): Promise<string> {
    try {
      const data = await pdf(buffer);
      return data.text;
    } catch (error) {
      console.error('PDF extraction error:', error);
      throw new Error('Failed to extract text from PDF');
    }
  }

  validatePDF(file: Express.Multer.File): boolean {
    return file.mimetype === 'application/pdf' && file.size <= 5 * 1024 * 1024; // 5MB
  }
}
