'use server';

/**
 * @fileOverview Explains the AI's Polymarket strategy recommendations to the user.
 *
 * - explainPolymarketStrategy - A function that explains the Polymarket strategy.
 * - ExplainPolymarketStrategyInput - The input type for the explainPolymarketStrategy function.
 * - ExplainPolymarketStrategyOutput - The return type for the explainPolymarketStrategy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainPolymarketStrategyInputSchema = z.object({
  budget: z.number().describe('The user\'s budget for Polymarket investments.'),
  riskProfile: z.enum(['Safe', 'Balanced', 'Aggressive']).describe('The user\'s risk profile.'),
  marketCount: z.number().describe('The number of Polymarket markets in the proposed basket.'),
  probabilityRange: z.string().describe('The probability range of the Polymarket markets in the proposed basket (e.g., 60-70%).'),
});

export type ExplainPolymarketStrategyInput = z.infer<typeof ExplainPolymarketStrategyInputSchema>;

const ExplainPolymarketStrategyOutputSchema = z.object({
  explanation: z.string().describe('A detailed explanation of the Polymarket investment strategy.'),
});

export type ExplainPolymarketStrategyOutput = z.infer<typeof ExplainPolymarketStrategyOutputSchema>;

export async function explainPolymarketStrategy(input: ExplainPolymarketStrategyInput): Promise<ExplainPolymarketStrategyOutput> {
  return explainPolymarketStrategyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainPolymarketStrategyPrompt',
  input: {schema: ExplainPolymarketStrategyInputSchema},
  output: {schema: ExplainPolymarketStrategyOutputSchema},
  prompt: `You are an AI assistant specializing in explaining Polymarket investment strategies to users.

  Based on the user's budget, risk profile, number of markets, and probability range, provide a clear and concise explanation of the investment strategy.

  Budget: {{budget}}
  Risk Profile: {{riskProfile}}
  Number of Markets: {{marketCount}}
  Probability Range: {{probabilityRange}}

  Explain the rationale behind diversifying across multiple markets with the specified probability range.
  Explain how the risk profile influences the selection of markets and the overall strategy.
  Emphasize the potential benefits of this approach, such as reducing overall risk and increasing the likelihood of positive returns.
  Provide an explanation that is easy to understand for users who may not be familiar with advanced investment concepts.
`,
});

const explainPolymarketStrategyFlow = ai.defineFlow(
  {
    name: 'explainPolymarketStrategyFlow',
    inputSchema: ExplainPolymarketStrategyInputSchema,
    outputSchema: ExplainPolymarketStrategyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
