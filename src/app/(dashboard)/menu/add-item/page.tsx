'use client';

import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { menuItems } from '@/lib/data';
import { PlusCircle, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const variationSchema = z.object({
  name: z.string().min(1, 'Variation name is required.'),
  price: z.coerce.number().min(0, 'Price must be a positive number.'),
});

const formSchema = z.object({
  name: z.string().min(1, 'Item name is required.'),
  category: z.string().min(1, 'Category is required.'),
  price: z.coerce.number().min(0, 'Price must be a positive number.').optional(),
  imageUrl: z.string().url('Must be a valid URL.'),
  imageHint: z.string().optional(),
  hasVariations: z.boolean().default(false),
  variations: z.array(variationSchema).optional(),
});

type AddItemFormValues = z.infer<typeof formSchema>;

const categories = [
  ...new Set(menuItems.map((item) => item.category)),
].sort();

export default function AddItemPage() {
  const { toast } = useToast();
  const router = useRouter();
  const form = useForm<AddItemFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      category: '',
      price: 0,
      imageUrl: 'https://picsum.photos/seed/newItem/200/200',
      imageHint: '',
      hasVariations: false,
      variations: [{ name: '', price: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'variations',
  });

  const hasVariations = form.watch('hasVariations');

  function onSubmit(data: AddItemFormValues) {
    console.log('Form data submitted:', data);
    // In a real app, you would add the new item to your data source
    // e.g., by calling an API endpoint.
    toast({
      title: 'Item Created',
      description: `The item "${data.name}" has been successfully added to the menu.`,
    });
    router.push('/menu/items');
  }

  return (
    <>
      <PageHeader title="Add New Menu Item" description="Create a new product for your menu." backHref="/menu/items" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Item Details</CardTitle>
              <CardDescription>
                Provide the basic information for the new menu item.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Item Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Classic Burger" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://example.com/image.png" {...field} />
                    </FormControl>
                     <FormDescription>
                        Use a service like Unsplash or Picsum for placeholder images.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="imageHint"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image Hint</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., classic burger" {...field} />
                    </FormControl>
                    <FormDescription>
                        Two or three keywords for AI image search.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
               <CardDescription>
                Does this item have multiple versions, like different sizes?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <FormField
                    control={form.control}
                    name="hasVariations"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel className="text-base">Enable Variations</FormLabel>
                                <FormDescription>
                                    Define different sizes or styles for this item, each with its own price.
                                </FormDescription>
                            </div>
                            <FormControl>
                                <Input type="checkbox" checked={field.value} onChange={field.onChange} className="h-5 w-5" />
                            </FormControl>
                        </FormItem>
                    )}
                />

                {!hasVariations && (
                    <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Price</FormLabel>
                        <FormControl>
                            <Input type="number" step="0.01" placeholder="e.g., 9.99" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                )}

                {hasVariations && (
                    <div className="space-y-4">
                         <h3 className="font-medium">Item Variations</h3>
                        {fields.map((field, index) => (
                            <div key={field.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] items-end gap-4 rounded-md border p-4">
                                <FormField
                                    control={form.control}
                                    name={`variations.${index}.name`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Variation Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Small" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`variations.${index}.price`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Price</FormLabel>
                                            <FormControl>
                                                <Input type="number" step="0.01" placeholder="e.g., 8.99" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    onClick={() => remove(index)}
                                    disabled={fields.length <= 1}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => append({ name: '', price: 0 })}
                        >
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Variation
                        </Button>
                    </div>
                )}
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit">Save Item</Button>
          </div>
        </form>
      </Form>
    </>
  );
}
