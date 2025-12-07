// import { generatePolymarketBasket } from '@/ai/flows/ai-polymarket-basket';
// import { NextRequest, NextResponse } from 'next/server';

// export async function POST(request: NextRequest) {
//   try {
//     const { message, conversationHistory } = await request.json();

//     if (!message) {
//       return NextResponse.json({ error: 'Message is required' }, { status: 400 });
//     }

//     const lastUserMessage = conversationHistory?.filter((m: any) => m.role === 'user').pop();
//     const lastAssistantMessage = conversationHistory?.filter((m: any) => m.role === 'assistant').pop();

//     // Check if the user is confirming an execution
//     if (message.toLowerCase().trim() === 'execute' && lastAssistantMessage?.content.includes('Just type execute')) {

//         // Simulate a delay for "buying" shares
//         await new Promise(resolve => setTimeout(resolve, 3000));

//         // Create a mock receipt
//         const receipt = `
// **Transaction Receipt**
// --------------------
// **Status:** Completed
// **Total Invested:** £40.00
// **Markets Entered:** 25
// **Risk Profile:** Balanced (60-80% probability)
// **Themes:** AI, Politics

// Your investment has been spread across 25 carefully selected markets matching your criteria. You can view the full list of your positions in the 'My Investments' tab.
//         `;

//         return NextResponse.json({ reply: receipt, isReceipt: true });
//     }

//     // Simulate the initial investment suggestion based on keywords
//     const investmentKeywords = ['invest', 'pounds', 'profile', 'trump'];
//     const isInvestmentRequest = investmentKeywords.some(kw => message.toLowerCase().includes(kw));

//     if (isInvestmentRequest) {
//       const aiResponse = `Perfect - I can help with that. Because your risk profile is Balanced, I’ll stick to Trump markets in the safer 60%–80% probability band. These are events that are fairly likely to happen but still give you reasonable returns.

// I found 25 Trump events that fit these conditions.
// Your £40 will be spread across them so no single market dominates your risk.

// Just type execute and I’ll invest your budget.`;

//       return NextResponse.json({ reply: aiResponse });
//     }

//     // Default chat response
//      const genericResponse = `I am Mint.ai, an AI assistant that helps with investments in prediction markets. How can I help you with your investment strategy today?`;

//     return NextResponse.json({ reply: genericResponse });

//   } catch (error: any) {
//     console.error('[Chat API Error]', error);
//     return NextResponse.json(
//         { error: error.message || 'Internal Server Error' },
//         { status: 500 }
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // --- SEND TO FASTAPI SERVER ---
    const fastApiResponse = await fetch("http://localhost:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_message: `You are Mint.ai Agent and handle everything for the customer, Don't ask redundunt questions, just ask the customer to confirm if they want to place an order for anything, just ask which market. ${message}`,
      }),
    });

    if (!fastApiResponse.ok) {
      const errorText = await fastApiResponse.text();
      throw new Error(`FastAPI Error: ${errorText}`);
    }

    // Parse FastAPI JSON
    const data = await fastApiResponse.json();

    // Example FastAPI response shape:
    // { "response": "Here are 5 markets ..." }

    console.log(data);

    // --- RETURN TO FRONTEND CLEANLY ---
    return NextResponse.json({
      reply: data.response,
      source: "fastapi",
    });
  } catch (error: any) {
    console.error("[Chat API Error]", error);

    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
