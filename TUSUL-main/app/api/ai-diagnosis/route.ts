import { NextResponse } from "next/server";
import { z } from "zod";
 
const schema = z.object({
  description: z.string().min(1),
  symptoms: z.array(z.string()),
  severity: z.number().min(1).max(10),
  duration: z.string().optional(),
  bodyZone: z.string().optional(),
});
 
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
 
    if (!parsed.success) {
      return NextResponse.json({ error: "Буруу өгөгдөл" }, { status: 400 });
    }
 
    const { description, symptoms, severity, duration, bodyZone } = parsed.data;
 
    const prompt = `You are a medical AI assistant. Analyze the symptoms and respond ONLY with valid JSON, no other text.
 
Patient info:
- Description: ${description}
- Symptoms: ${symptoms.join(", ")}
- Severity (1-10): ${severity}
- Duration: ${duration ?? "unknown"}
- Body zone: ${bodyZone ?? "unknown"}
 
Respond with ONLY this JSON structure, nothing else:
{"riskLevel":"LOW","riskScore":45,"diseases":[{"nameMn":"Халдвар","nameEn":"Infection","probability":60,"status":"medium"}],"explanationMn":"Тайлбар монголоор","explanationEn":"Explanation in English","nextStepsMn":["Алхам 1","Алхам 2"],"nextStepsEn":["Step 1","Step 2"],"emergency":false,"emergencyMn":"","emergencyEn":""}`;
 
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 1024,
          },
        }),
      }
    );
 
    if (!response.ok) {
      const errText = await response.text();
      console.error("[AI-DIAGNOSIS] Gemini API error:", errText);
      return NextResponse.json({ error: "Gemini API алдаа гарлаа" }, { status: 500 });
    }
 
    const data = await response.json();
    console.log("[AI-DIAGNOSIS] Raw response:", JSON.stringify(data));
 
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    console.log("[AI-DIAGNOSIS] Text:", text);
 
    if (!text) {
      return NextResponse.json({ error: "Gemini хариу хоосон байна" }, { status: 500 });
    }
 
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("[AI-DIAGNOSIS] No JSON found in:", text);
      return NextResponse.json({ error: "JSON олдсонгүй" }, { status: 500 });
    }
 
    const result = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ result });
  } catch (error) {
    console.error("[AI-DIAGNOSIS]", error);
    return NextResponse.json({ error: "AI шинжилгээ амжилтгүй боллоо" }, { status: 500 });
  }
}
 