import { chat } from '@/ai/flows/text-chatbot';
import { NextRequest, NextResponse } from 'next/server';

// This file is being replaced by /api/chat/route.ts but kept for reference
// in case the user wants to revert to a simpler mock.

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const aiResponse = await chat({ message });

    return NextResponse.json({ reply: aiResponse.reply });

  } catch (error: any) {
    console.error('[Gemini API Error]', error);
    return NextResponse.json(
        { error: error.message || 'Internal Server Error' }, 
        { status: 500 }
    );
  }
}
