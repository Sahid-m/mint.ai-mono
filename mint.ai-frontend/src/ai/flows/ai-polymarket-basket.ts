'use server';
/**
 * @fileOverview This file defines a Genkit flow for creating a diversified basket of Polymarket positions based on user input.
 *
 * - generatePolymarketBasket - A function that takes user budget and risk tolerance and returns a basket of Polymarket positions.
 * - PolymarketBasketInput - The input type for the generatePolymarketBasket function.
 * - PolymarketBasketOutput - The return type for the generatePolymarketBasket function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PolymarketBasketInputSchema = z.object({
  budget: z.number().describe('The user specified budget for Polymarket investments.'),
  riskTolerance: z
    .enum(['safe', 'balanced', 'aggressive'])
    .describe('The risk tolerance level of the user.'),
});
export type PolymarketBasketInput = z.infer<typeof PolymarketBasketInputSchema>;

const PolymarketBasketOutputSchema = z.object({
  markets: z
    .array(
      z.object({
        marketName: z.string().describe('The name of the Polymarket market.'),
        probability: z.number().describe('The probability of the event outcome.'),
        stakeSize: z.number().describe('The recommended stake size for this market.'),
        rationale: z.string().describe('The rationale for including this market in the basket.'),
      })
    )
    .describe('A diversified basket of Polymarket positions.'),
  strategyExplanation: z
    .string()
    .describe('Explanation of the investment strategy used to build the basket.'),
});

export type PolymarketBasketOutput = z.infer<typeof PolymarketBasketOutputSchema>;

export async function generatePolymarketBasket(
  input: PolymarketBasketInput
): Promise<PolymarketBasketOutput> {
  return polymarketBasketFlow(input);
}

const prompt = ai.definePrompt({
  name: 'polymarketBasketPrompt',
  input: {schema: PolymarketBasketInputSchema},
  output: {schema: PolymarketBasketOutputSchema},
  prompt: `You are an AI investment assistant specializing in creating diversified portfolios on Polymarket.

You will take the user's budget and risk tolerance into account when creating a basket of Polymarket positions.

Budget: {{budget}}
Risk Tolerance: {{riskTolerance}}

Create a diversified basket of Polymarket positions (50-100 events) with probabilities appropriate for the user's risk tolerance.

For a safe risk tolerance, target markets with 60-70% probabilities.
For a balanced risk tolerance, target markets with 50-70% probabilities.
For an aggressive risk tolerance, target markets with 40-60% probabilities.

Explain the strategy used to build the basket, and provide a rationale for each market included.

Output the markets in JSON format as defined in the output schema.`,
});

const polymarketBasketFlow = ai.defineFlow(
  {
    name: 'polymarketBasketFlow',
    inputSchema: PolymarketBasketInputSchema,
    outputSchema: PolymarketBasketOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
