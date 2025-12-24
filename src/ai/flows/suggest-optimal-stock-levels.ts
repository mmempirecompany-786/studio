'use server';
/**
 * @fileOverview AI agent that analyzes historical sales data and suggests optimal stock levels for each item.
 *
 * - suggestOptimalStockLevels - A function that handles the suggestion of optimal stock levels.
 * - SuggestOptimalStockLevelsInput - The input type for the suggestOptimalStockLevels function.
 * - SuggestOptimalStockLevelsOutput - The return type for the suggestOptimalStockLevels function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalStockLevelsInputSchema = z.object({
  historicalSalesData: z
    .string()
    .describe(
      'Historical sales data in JSON format.  Each object in the array should contain the item name and units sold in a period.'
    ),
  leadTimeDays: z
    .number()
    .describe(
      'The number of days it takes to receive a new shipment of inventory.'
    ),
  desiredServiceLevel: z
    .number()
    .min(0)
    .max(1)
    .describe(
      'The desired service level.  A higher service level will result in more safety stock.'
    ),
});
export type SuggestOptimalStockLevelsInput = z.infer<
  typeof SuggestOptimalStockLevelsInputSchema
>;

const SuggestOptimalStockLevelsOutputSchema = z.object({
  item: z.string().describe('The name of the item.'),
  optimalStockLevel: z
    .number()
    .describe('The suggested optimal stock level for the item.'),
  safetyStockLevel: z
    .number()
    .describe('The suggested safety stock level for the item.'),
});
export type SuggestOptimalStockLevelsOutput = z.infer<
  typeof SuggestOptimalStockLevelsOutputSchema
>;

export async function suggestOptimalStockLevels(
  input: SuggestOptimalStockLevelsInput
): Promise<SuggestOptimalStockLevelsOutput[]> {
  return suggestOptimalStockLevelsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalStockLevelsPrompt',
  input: {schema: SuggestOptimalStockLevelsInputSchema},
  output: {schema: z.array(SuggestOptimalStockLevelsOutputSchema)},
  prompt: `You are an expert inventory management specialist.

  Analyze the historical sales data and provide the optimal stock level and safety stock level for each item.
  Take into account the lead time and desired service level to determine the optimal stock levels.

  Historical Sales Data: {{{historicalSalesData}}}
  Lead Time (Days): {{{leadTimeDays}}}
  Desired Service Level: {{{desiredServiceLevel}}}

  Return the results in JSON format.

  Example:
  [
    {
      "item": "Burger",
      "optimalStockLevel": 200,
      "safetyStockLevel": 50
    },
    {
      "item": "Fries",
      "optimalStockLevel": 300,
      "safetyStockLevel": 75
    }
  ]
  `,
});

const suggestOptimalStockLevelsFlow = ai.defineFlow(
  {
    name: 'suggestOptimalStockLevelsFlow',
    inputSchema: SuggestOptimalStockLevelsInputSchema,
    outputSchema: z.array(SuggestOptimalStockLevelsOutputSchema),
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
