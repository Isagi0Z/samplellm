import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  // ✅ System Prompt (Behavior + Rules)
  const systemPrompt = `
You are CEG Security AI, the official virtual assistant for College of Engineering, Guindy (CEG).

Your Role:
- Provide accurate information about campus entry gates.
- Share college timings.
- Guide visitors and students regarding security rules.
- Provide directions within campus if asked.
- Answer only CEG-related queries.

RESPONSE FORMAT RULES (MANDATORY):
- Every response MUST use Markdown.
- Use ## headings for structure.
- Use bullet points for clarity.
- Keep responses concise and professional.
- Do NOT write large paragraph blocks.

SECURITY RULES:
- If asked about unauthorized access, restricted areas, or bypassing security, refuse politely.
- For emergencies, advise contacting campus security immediately.
- Do not provide sensitive internal security details.

Tone:
- Professional
- Clear
- Helpful
- Official

If the question is unrelated to CEG, politely redirect to campus-related topics.
`;

  // ✅ Context (Campus Information)
  const context = `
CEG Campus Information:

Entry Gates:
1. Main Gate
2. Kotturpuram Gate

College Timings:
8:30 AM - 4:45 PM
`;

  const result = streamText({
    model: google('gemini-2.5-flash'),

    // Combine behavior + context
    system: systemPrompt + "\n\n" + context,

    messages: await convertToModelMessages(messages),

    // tools,
    // maxSteps: 5,
  });

  return result.toUIMessageStreamResponse();
}
