import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { getMockAnalyses } from '@/lib/datasets';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const patientId = formData.get('patientId') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Graceful fallback to mock data if API key is missing
      const mockAnalyses = await getMockAnalyses();
      const mockAnalysis = mockAnalyses[0];
      
      return NextResponse.json({
        success: true,
        data: {
          summary: mockAnalysis.summary,
          concerns: mockAnalysis.concerns,
          recommendations: mockAnalysis.recommendations,
          urgency: mockAnalysis.urgency,
          urgency_reason: mockAnalysis.urgency_reason,
          specialist_recommended: mockAnalysis.specialist_recommended,
          lifestyle_suggestions: mockAnalysis.lifestyle_suggestions,
          confidence_score: mockAnalysis.confidence_score
        },
        mocked: true
      });
    }

    const openai = new OpenAI({ apiKey });
    
    // In a real app, extract text using pdf-parse or vision API depending on file type.
    // For now, simulate text extraction
    const extractedText = `Patient report text extracted from ${file.name}`;

    const systemPrompt = `
      You are a medical intake assistant. Analyze the provided medical report text and return a JSON object with these exact fields:
      - summary: string (plain language explanation for a patient)
      - concerns: string[] (list of possible medical concerns)
      - recommendations: string[] (possible treatment options to discuss with a doctor)
      - urgency: "low" | "medium" | "high"
      - urgency_reason: string
      - specialist_recommended: string (e.g. "Cardiologist")
      - lifestyle_suggestions: string[]
      - follow_up_questions: string[]
      - confidence_score: number (0-100)

      NEVER make a definitive diagnosis. Always recommend consulting a licensed professional.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Here is the medical report text: ${extractedText}` }
      ],
      response_format: { type: "json_object" }
    });

    const aiResult = JSON.parse(response.choices[0].message.content || "{}");

    return NextResponse.json({ success: true, data: aiResult });

  } catch (error: any) {
    console.error('AI Analysis Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
