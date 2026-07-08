/**
 * Parser module for extracting text from PDF and image files.
 * Uses pdf-parse for PDFs and tesseract.js for images.
 * All processing is done in memory (no disk writes) for Vercel compatibility.
 */

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    // Dynamically import pdf-parse to avoid issues with Next.js bundling
    const pdfParse = (await import("pdf-parse")).default;
    const data = await pdfParse(buffer, {
      // Disable test-file loading which can cause issues in serverless
      version: "default",
    });
    return data.text.trim();
  } catch (error) {
    console.error("PDF parsing error:", error);
    throw new Error(
      "Failed to extract text from PDF. Please ensure the PDF is not password-protected."
    );
  }
}

export async function extractTextFromImage(buffer: Buffer): Promise<string> {
  try {
    const Tesseract = await import("tesseract.js");
    const worker = await Tesseract.createWorker("eng");
    const {
      data: { text },
    } = await worker.recognize(buffer);
    await worker.terminate();
    return text.trim();
  } catch (error) {
    console.error("OCR error:", error);
    throw new Error(
      "Failed to extract text from image. Please ensure the image is clear and readable."
    );
  }
}

export async function extractText(
  file: File
): Promise<{ text: string; method: string }> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const mimeType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();

  if (
    mimeType === "application/pdf" ||
    fileName.endsWith(".pdf")
  ) {
    const text = await extractTextFromPDF(buffer);
    if (!text || text.length < 50) {
      throw new Error(
        "The PDF appears to be empty or contains no extractable text. Try uploading a text-based PDF."
      );
    }
    return { text, method: "pdf-parse" };
  } else if (
    mimeType.startsWith("image/") ||
    fileName.match(/\.(jpg|jpeg|png|webp|bmp|tiff?)$/i)
  ) {
    const text = await extractTextFromImage(buffer);
    if (!text || text.length < 50) {
      throw new Error(
        "Could not extract sufficient text from the image. Please ensure the image is high-resolution and clearly shows the resume."
      );
    }
    return { text, method: "tesseract-ocr" };
  } else {
    throw new Error(
      `Unsupported file type: ${mimeType || fileName}. Please upload a PDF or image file (JPG, PNG, WEBP).`
    );
  }
}

export function cleanExtractedText(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/[^\x20-\x7E\n]/g, " ")
    .trim();
}
