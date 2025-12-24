"use server";

import { suggestOptimalStockLevels } from "@/ai/flows/suggest-optimal-stock-levels";
import { z } from "zod";

const SuggestionInputSchema = z.object({
  leadTimeDays: z.number(),
  desiredServiceLevel: z.number(),
});

export async function getAISuggestions(
  input: z.infer<typeof SuggestionInputSchema>
) {
  const validatedInput = SuggestionInputSchema.parse(input);

  // In a real application, this data would be fetched from a database.
  const historicalSalesData = [
    { item: "Burger Buns", unitsSold: 1200 },
    { item: "Beef Patties", unitsSold: 1000 },
    { item: "Veggie Patties", unitsSold: 300 },
    { item: "Potatoes", unitsSold: 800 },
    { item: "Cola Syrup", unitsSold: 500 },
    { item: "Cheese Slices", unitsSold: 1500 },
    { item: "Lettuce", unitsSold: 200 },
  ];

  const result = await suggestOptimalStockLevels({
    ...validatedInput,
    historicalSalesData: JSON.stringify(historicalSalesData),
  });

  return result;
}
