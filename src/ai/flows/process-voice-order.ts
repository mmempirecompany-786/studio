'use server';
/**
 * @fileOverview An AI agent that processes a voice command to create a restaurant order.
 *
 * - processVoiceOrder - A function that takes a voice command and returns structured order items.
 * - ProcessVoiceOrderInput - The input type for the processVoiceOrder function.
 * - ProcessVoiceOrderOutput - The return type for the processVoiceOrder function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { MenuItem } from '@/types';

// Define the schema for a single item found in the order
const OrderItemSchema = z.object({
  menuItemId: z.string().describe('The unique ID of the menu item.'),
  quantity: z.number().describe('The quantity of this menu item.'),
  name: z.string().describe('The name of the menu item.'),
});

const ProcessVoiceOrderOutputSchema = z.object({
  items: z.array(OrderItemSchema).describe('An array of items to add to the order.'),
});
export type ProcessVoiceOrderOutput = z.infer<typeof ProcessVoiceOrderOutputSchema>;


const ProcessVoiceOrderInputSchema = z.object({
  command: z.string().describe('The voice command from the user, e.g., "Add two zinger burgers and one fries"'),
  menuItems: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        category: z.string(),
        price: z.number(),
      })
    )
    .describe('The list of available menu items to search through.'),
});
export type ProcessVoiceOrderInput = z.infer<typeof ProcessVoiceOrderInputSchema>;


const processVoiceOrderFlow = ai.defineFlow(
  {
    name: 'processVoiceOrderFlow',
    inputSchema: ProcessVoiceOrderInputSchema,
    outputSchema: ProcessVoiceOrderOutputSchema,
  },
  async ({ command, menuItems }) => {

    const menuItemsText = menuItems.map(item => `ID: ${item.id}, Name: ${item.name}`).join('\\n');

    const llmResponse = await ai.generate({
      prompt: `You are an assistant for a restaurant's Point of Sale system. Your task is to parse a voice command and identify menu items and quantities.

      Here is the user's voice command:
      "${command}"
      
      Here is the list of available menu items you can choose from:
      ${menuItemsText}
      
      Please analyze the user's command and identify which items they are ordering and in what quantity.
      - Match the items from the command to the provided menu list. 
      - Be smart about partial matches (e.g., "zinger" should match "Zinger Burger").
      - If a user asks for a size (e.g., "large fries"), find the item that includes that size in its name.

      Return a JSON object with an "items" array. Each object in the array must contain "menuItemId", "quantity", and "name" from the menu list.

      Example: If the command is "I need two chicken burgers and one large fries", and the menu contains items with ID "bu-3" for "Chicken Burger" and "fr-1-l" for "Fries (L)", the output must be:
      {
        "items": [
          { "menuItemId": "bu-3", "quantity": 2, "name": "Chicken Burger" },
          { "menuItemId": "fr-1-l", "quantity": 1, "name": "Fries (L)" }
        ]
      }
      If no items are found, return an empty items array.
      `,
      output: {
        schema: ProcessVoiceOrderOutputSchema,
      },
      config: {
        temperature: 0, // Be precise
      }
    });

    return llmResponse.output() || { items: [] };
  }
);


export async function processVoiceOrder(
  input: ProcessVoiceOrderInput
): Promise<ProcessVoiceOrderOutput> {
  return processVoiceOrderFlow(input);
}
