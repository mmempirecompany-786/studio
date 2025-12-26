'use server';
/**
 * @fileOverview An AI agent that processes a voice order, transcribes it,
 * identifies menu items, and structures the output as a shopping cart.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { useAppData } from '@/lib/app-data';
import type { MenuItem } from '@/types';

// This is a workaround to get the data on the server-side action.
// In a real app, this data would come from a database.
const { initialMenuItems: allMenuItems } = useAppData.getState();


// Flatten variations into a searchable format with keywords
const searchableMenuItems: (MenuItem & { keywords: string[] })[] = [];
allMenuItems.forEach(item => {
  const processItem = (name: string, price: number, id: string) => {
    const keywords = name.toLowerCase().split(' ').filter(k => k.length > 2);
    searchableMenuItems.push({
      ...item,
      id: id,
      name: name,
      price: price,
      variations: undefined, // Clear variations for the flattened item
      keywords: keywords,
    });
  };

  if (item.variations && item.variations.length > 0) {
    item.variations.forEach(variation => {
      const variationName = `${item.name} (${variation.name})`;
      const variationId = `${item.id}-${variation.name.toLowerCase()}`;
      processItem(variationName, variation.price, variationId);
    });
  } else {
    processItem(item.name, item.price, item.id);
  }
});


const findItem = ai.defineTool(
  {
    name: 'findItem',
    description: 'Finds a menu item based on a search query. Use this to identify each item in the user\'s order.',
    inputSchema: z.object({
      query: z.string().describe("The user's description of a single menu item, e.g., 'large pepperoni pizza' or 'coke'"),
    }),
    outputSchema: z.object({
        id: z.string(),
        name: z.string(),
        price: z.number(),
    }).nullable(),
  },
  async ({ query }) => {
    const queryWords = query.toLowerCase().split(' ').filter(q => q.length > 2);
    if (queryWords.length === 0) return null;

    let bestMatch: (MenuItem & { keywords: string[] }) | null = null;
    let maxScore = 0;

    searchableMenuItems.forEach(item => {
        let score = 0;
        queryWords.forEach(queryWord => {
            if (item.keywords.some(itemWord => itemWord.includes(queryWord) || queryWord.includes(itemWord))) {
                score++;
            }
        });
        if (score > maxScore) {
            maxScore = score;
            bestMatch = item;
        }
    });

    if (bestMatch) {
      return {
        id: bestMatch.id,
        name: bestMatch.name,
        price: bestMatch.price,
      };
    }
    
    return null;
  }
);


const ProcessVoiceOrderInputSchema = z.string().describe("A Base64 encoded audio data URI.");
export type ProcessVoiceOrderInput = z.infer<typeof ProcessVoiceOrderInputSchema>;

const ProcessVoiceOrderOutputSchema = z.object({
  transcription: z.string().describe("The full transcription of the user's order."),
  cart: z.array(z.object({
    menuItem: z.object({
        id: z.string(),
        name: z.string(),
        price: z.number(),
        category: z.string(),
        imageUrl: z.string(),
        imageHint: z.string(),
    }),
    quantity: z.number().describe("The quantity of the item."),
  })).describe("An array of items representing the user's shopping cart."),
});
export type ProcessVoiceOrderOutput = z.infer<typeof ProcessVoiceOrderOutputSchema>;


const processVoiceOrderFlow = ai.defineFlow(
  {
    name: 'processVoiceOrderFlow',
    inputSchema: ProcessVoiceOrderInputSchema,
    outputSchema: ProcessVoiceOrderOutputSchema,
  },
  async (audioDataUri) => {
    
    const llmResponse = await ai.generate({
      prompt: `
        You are a fast-food order-taking AI.
        Transcribe the user's order from the provided audio.
        For each item mentioned, use the 'findItem' tool to identify it in the menu.
        If an item is mentioned multiple times, consolidate it into a single cart item with the correct quantity.
        List all identified items and their quantities.
        The final output should be the full transcription and the structured cart data.
        
        Audio input: {{media url=audioDataUri}}
      `,
      model: 'googleai/gemini-2.5-flash-image-preview', // A model that can handle audio
      input: { audioDataUri },
      tools: [findItem],
      config: {
          responseModalities: ['TEXT']
      }
    });

    const toolCalls = llmResponse.toolCalls(findItem.name);
    const cartItems: ProcessVoiceOrderOutput['cart'] = [];
    const itemQuantities: { [key: string]: number } = {};
    
    for (const call of toolCalls) {
        const result = await ai.runTool(call);
        if (result) {
            if (itemQuantities[result.id]) {
                itemQuantities[result.id]++;
            } else {
                itemQuantities[result.id] = 1;
            }
        }
    }

    for (const id in itemQuantities) {
        const menuItem = searchableMenuItems.find(item => item.id === id);
        if (menuItem) {
            cartItems.push({
                menuItem: {
                    id: menuItem.id,
                    name: menuItem.name,
                    price: menuItem.price,
                    category: menuItem.category as string,
                    imageUrl: menuItem.imageUrl,
                    imageHint: menuItem.imageHint,
                },
                quantity: itemQuantities[id],
            });
        }
    }

    return {
      transcription: llmResponse.text,
      cart: cartItems,
    };
  }
);


export async function processVoiceOrder(audioDataUri: string) {
  return await processVoiceOrderFlow(audioDataUri);
}
