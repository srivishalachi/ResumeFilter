import { NextRequest, NextResponse } from "next/server";
import { extractText, cleanExtractedText } from "@/lib/parser";
import { buildAnalysisPrompt } from "@/lib/prompt";
import { analyzeWithGemini } from "@/lib/gemini";
import { AnalysisResult, AnalysisResponse } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: NextRequest): Promise<NextResponse> {
  const startTime = Date.now();

  try {
    // Parse multipart form data
    const formData = await request.formData();
    const file = formData.get("resume") as File | null;
    const jobRole = formData.get("jobRole") as string | null;
    const companyName = (formData.get("companyName") as string) || "";

    // Validate inputs
    if (!file) {
      return NextResponse.json<AnalysisResponse>(
        { success: false, error: "No resume file provided." },
        { status: 400 }
      );
    }

    if (!jobRole || jobRole.trim().length < 2) {
      return NextResponse.json<AnalysisResponse>(
        { success: false, error: "Job role is required." },
        { status: 400 }
      );
    }

    // File size check (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json<AnalysisResponse>(
        {
          success: false,
          error: "File too large. Maximum size is 10MB.",
        },
        { status: 400 }
      );
    }

    // Extract text from file
    let extractionResult: { text: string; method: string };
    try {
      extractionResult = await extractText(file);
    } catch (extractionError) {
      return NextResponse.json<AnalysisResponse>(
        {
          success: false,
          error:
            extractionError instanceof Error
              ? extractionError.message
              : "Failed to extract text from file.",
        },
        { status: 422 }
      );
    }

    // Clean the extracted text
    const cleanedText = cleanExtractedText(extractionResult.text);

    // Truncate if too long (Gemini has token limits)
    const truncatedText =
      cleanedText.length > 8000
        ? cleanedText.substring(0, 8000) + "\n[Resume truncated for analysis]"
        : cleanedText;

    // Build and send prompt to Gemini
    const prompt = buildAnalysisPrompt({
      resumeText: truncatedText,
      jobRole: jobRole.trim(),
      companyName: companyName.trim(),
    });

    let rawResponse: string;
    try {
      rawResponse = await analyzeWithGemini(prompt);
    } catch (geminiError) {
      console.error("Gemini API error:", geminiError);
      return NextResponse.json<AnalysisResponse>(
        {
          success: false,
          error:
            "AI analysis failed. Please check your API key or try again later.",
        },
        { status: 502 }
      );
    }

    // Parse JSON response
    let analysisData: AnalysisResult;
    try {
      // Clean any accidental markdown code fences
      const cleaned = rawResponse
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();
      analysisData = JSON.parse(cleaned);
    } catch (parseError) {
      console.error("JSON parse error:", parseError, "Raw:", rawResponse);
      return NextResponse.json<AnalysisResponse>(
        {
          success: false,
          error: "Failed to parse AI response. Please try again.",
        },
        { status: 500 }
      );
    }

    const processingTime = Date.now() - startTime;

    return NextResponse.json<AnalysisResponse>({
      success: true,
      data: analysisData,
      metadata: {
        jobRole: jobRole.trim(),
        companyName: companyName.trim(),
        fileName: file.name,
        extractionMethod: extractionResult.method,
        processingTime,
      },
    });
  } catch (error) {
    console.error("Unexpected error in analyze route:", error);
    return NextResponse.json<AnalysisResponse>(
      {
        success: false,
        error: "An unexpected error occurred. Please try again.",
      },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    status: "Resume Filter AI API is running",
    version: "1.0.0",
    endpoints: {
      analyze: "POST /api/analyze",
    },
  });
}
