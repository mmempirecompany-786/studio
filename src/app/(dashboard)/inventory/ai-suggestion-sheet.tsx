"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BrainCircuit, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { getAISuggestions } from "./actions";
import type { SuggestOptimalStockLevelsOutput } from "@/ai/flows/suggest-optimal-stock-levels";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

const formSchema = z.object({
  leadTimeDays: z.coerce.number().min(1, "Lead time must be at least 1 day."),
  desiredServiceLevel: z.coerce.number().min(0.8, "Service level must be at least 80%.").max(0.99, "Service level cannot exceed 99%."),
});

export function AISuggestionSheet() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestOptimalStockLevelsOutput[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      leadTimeDays: 7,
      desiredServiceLevel: 0.95,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestions([]);
    try {
      const result = await getAISuggestions(values);
      setSuggestions(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get AI suggestions. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button>
          <BrainCircuit className="mr-2 h-4 w-4" />
          Get AI Suggestions
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Intelligent Stock Suggestions</SheetTitle>
          <SheetDescription>
            Let AI analyze historical data to suggest optimal stock levels.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-4">
            <FormField
              control={form.control}
              name="leadTimeDays"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Supplier Lead Time (Days)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 7" {...field} />
                  </FormControl>
                  <FormDescription>
                    How many days for new shipments to arrive?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="desiredServiceLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Desired Service Level: {Math.round(field.value * 100)}%</FormLabel>
                  <FormControl>
                    <Slider
                      min={0.8}
                      max={0.99}
                      step={0.01}
                      value={[field.value]}
                      onValueChange={(vals) => field.onChange(vals[0])}
                    />
                  </FormControl>
                  <FormDescription>
                    Chance of avoiding stockouts. Higher means more safety stock.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <SheetFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <BrainCircuit className="mr-2 h-4 w-4" />
                )}
                Generate Suggestions
              </Button>
            </SheetFooter>
          </form>
        </Form>
        
        {isLoading && (
            <div className="mt-8 flex justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )}

        {suggestions.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-2">Recommendations</h3>
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Item</TableHead>
                                <TableHead>Optimal Stock</TableHead>
                                <TableHead>Safety Stock</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {suggestions.map((s) => (
                                <TableRow key={s.item}>
                                    <TableCell className="font-medium">{s.item}</TableCell>
                                    <TableCell>{s.optimalStockLevel}</TableCell>
                                    <TableCell>{s.safetyStockLevel}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
