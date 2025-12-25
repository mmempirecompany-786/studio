
'use client';

import { useEffect, useState } from 'react';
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
import { PlusCircle, Trash2, X, ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppData } from '@/lib/app-data';
import type { MenuItem } from '@/types';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { cn } from '@/lib/utils';
import Image from 'next/image';


const recipeItemSchema = z.object({
  inventoryItemId: z.string().min(1, 'Inventory item is required.'),
  quantity: z.coerce.number().min(0.01, 'Quantity must be positive.'),
});

const variationSchema = z.object({
  name: z.string().min(1, 'Variation name is required.'),
  price: z.coerce.number().min(0, 'Price must be a positive number.'),
  recipe: z.array(recipeItemSchema).optional(),
});

const formSchema = z.object({
  name: z.string().min(1, 'Item name is required.'),
  category: z.string().min(1, 'Category is required.'),
  price: z.coerce.number().min(0, 'Price must be a positive number.').optional(),
  imageUrl: z.string(),
  imageHint: z.string().optional(),
  preparationTime: z.coerce.number().min(0, 'Preparation time cannot be negative.').optional(),
  hasVariations: z.boolean().default(false),
  variations: z.array(variationSchema).optional(),
  kitchenId: z.string().optional(),
  modifierGroupIds: z.array(z.string()).optional(),
  recipe: z.array(recipeItemSchema).optional(),
});

type AddItemFormValues = z.infer<typeof formSchema>;


export default function AddItemPage() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { menuItems, setMenuItems, kitchens, modifierGroups, inventory } = useAppData();
  
  const itemId = searchParams.get('id');
  const categoryParam = searchParams.get('category');
  const isEditing = !!itemId;
  const itemToEdit = isEditing ? menuItems.find(item => item.id === itemId) : null;

  const categories = [
    ...new Set(menuItems.map((item) => item.category)),
  ].sort();

  const form = useForm<AddItemFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      category: categoryParam || '',
      price: 0,
      imageUrl: 'https://picsum.photos/seed/newItem/200/200',
      imageHint: '',
      preparationTime: 0,
      hasVariations: false,
      variations: [{ name: '', price: 0, recipe: [] }],
      kitchenId: '',
      modifierGroupIds: [],
      recipe: [],
    },
  });
  
   useEffect(() => {
    if (isEditing && itemToEdit) {
      form.reset({
        name: itemToEdit.name,
        category: itemToEdit.category,
        price: itemToEdit.price,
        imageUrl: itemToEdit.imageUrl,
        imageHint: itemToEdit.imageHint,
        preparationTime: itemToEdit.preparationTime || 0,
        hasVariations: !!itemToEdit.variations && itemToEdit.variations.length > 0,
        variations: itemToEdit.variations || [{ name: '', price: 0, recipe: [] }],
        kitchenId: itemToEdit.kitchenId || '',
        modifierGroupIds: itemToEdit.modifierGroupIds || [],
        recipe: itemToEdit.recipe || [],
      });
    }
  }, [isEditing, itemToEdit, form]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'variations',
  });
  
  const { fields: recipeFields, append: appendRecipe, remove: removeRecipe } = useFieldArray({
    control: form.control,
    name: "recipe",
  });

  const hasVariations = form.watch('hasVariations');

  function onSubmit(data: AddItemFormValues) {
    const newItem: MenuItem = {
        id: isEditing && itemToEdit ? itemToEdit.id : `item-${Date.now()}`,
        name: data.name,
        category: data.category as MenuItem['category'],
        price: data.hasVariations ? 0 : data.price || 0,
        imageUrl: data.imageUrl,
        imageHint: data.imageHint || '',
        preparationTime: data.preparationTime,
        variations: data.hasVariations ? data.variations : undefined,
        kitchenId: data.kitchenId,
        modifierGroupIds: data.modifierGroupIds,
        recipe: data.hasVariations ? undefined : data.recipe,
    };

    if (isEditing) {
        setMenuItems(menuItems.map(item => item.id === newItem.id ? newItem : item));
        toast({
            title: 'Item Updated',
            description: `The item "${data.name}" has been successfully updated.`,
        });
    } else {
        setMenuItems([...menuItems, newItem]);
        toast({
          title: 'Item Created',
          description: `The item "${data.name}" has been successfully added to the menu.`,
        });
    }
    const redirectUrl = data.category === 'Deals' ? '/menu/deals' : '/menu/items';
    router.push(redirectUrl);
  }

  const RecipeFields = ({ nestIndex }: { nestIndex?: number }) => {
    const fieldName = nestIndex !== undefined ? `variations.${nestIndex}.recipe` as const : "recipe" as const;
    const { fields: nestedRecipeFields, append: appendNested, remove: removeNested } = useFieldArray({
      control: form.control,
      name: fieldName,
    });

    return (
      <div className="space-y-4">
        <h4 className="font-medium text-sm">Recipe</h4>
        {nestedRecipeFields.map((field, index) => (
          <div key={field.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] items-end gap-2 rounded-md border p-3">
             <FormField
              control={form.control}
              name={`${fieldName}.${index}.inventoryItemId`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Inventory Item</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an item" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {inventory.map(invItem => (
                        <SelectItem key={invItem.id} value={invItem.id}>{invItem.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={`${fieldName}.${index}.quantity`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantity</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="e.g., 1.5" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="button" variant="destructive" size="icon" onClick={() => removeNested(index)}>
                <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={() => appendNested({ inventoryItemId: '', quantity: 1 })}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Ingredient
        </Button>
      </div>
    )
  }


  return (
    <>
      <PageHeader title={isEditing ? "Edit Menu Item" : "Add New Menu Item"} description={isEditing ? "Update the details for this menu item." : "Create a new product for your menu."} backHref="/menu/items" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Item Details</CardTitle>
              <CardDescription>
                Provide the basic information for the menu item.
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
                    <Select onValueChange={field.onChange} value={field.value}>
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
                     <FormDescription>
                        You can also type a new category name.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="kitchenId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kitchen Station</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Assign to a kitchen" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {kitchens.map((kitchen) => (
                          <SelectItem key={kitchen.id} value={kitchen.id}>
                            {kitchen.name}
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
                name="preparationTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preparation Time (minutes)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 10" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Item Image</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-24 rounded-md border flex items-center justify-center bg-muted overflow-hidden">
                          {field.value ? (
                            <Image src={field.value} alt="Item image" width={96} height={96} className="object-cover w-full h-full" />
                          ) : (
                            <ImageIcon className="h-10 w-10 text-muted-foreground" />
                          )}
                        </div>
                        <Input
                          type="file"
                          accept="image/*"
                          className="flex-1"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                field.onChange(reader.result as string);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </div>
                    </FormControl>
                    <FormDescription>Upload an image for the menu item.</FormDescription>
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
                        One or two keywords for AI image search.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="modifierGroupIds"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Modifier Groups</FormLabel>
                    <Popover>
                        <PopoverTrigger asChild>
                            <FormControl>
                                <Button
                                    variant="outline"
                                    role="combobox"
                                    className={cn(
                                        "w-full justify-between",
                                        !field.value?.length && "text-muted-foreground"
                                    )}
                                >
                                    Select Modifiers
                                </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                             <Command>
                                <CommandInput placeholder="Search modifiers..." />
                                <CommandEmpty>No modifiers found.</CommandEmpty>
                                <CommandGroup>
                                <CommandList>
                                    {modifierGroups.map(group => (
                                        <CommandItem
                                            value={group.name}
                                            key={group.id}
                                            onSelect={() => {
                                                const currentIds = field.value || [];
                                                const newIds = currentIds.includes(group.id)
                                                    ? currentIds.filter(id => id !== group.id)
                                                    : [...currentIds, group.id];
                                                field.onChange(newIds);
                                            }}
                                        >
                                            <div className={cn(
                                                "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                                                field.value?.includes(group.id) ? "bg-primary text-primary-foreground" : "opacity-50 [&_svg]:invisible"
                                            )}>
                                                <X className="h-3 w-3" />
                                            </div>
                                            {group.name}
                                        </CommandItem>
                                    ))}
                                    </CommandList>
                                </CommandGroup>
                            </Command>
                        </PopoverContent>
                    </Popover>
                    <div className="flex flex-wrap gap-1 pt-1">
                        {field.value?.map(id => {
                            const group = modifierGroups.find(g => g.id === id);
                            return group ? <Badge key={id} variant="secondary">{group.name}</Badge> : null;
                        })}
                    </div>
                    <FormDescription>Assign customizations like add-ons or sizes.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Pricing & Variations</CardTitle>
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
                                <Switch checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                        </FormItem>
                    )}
                />

                {!hasVariations ? (
                    <div className="grid md:grid-cols-2 gap-6">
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
                        <RecipeFields />
                    </div>
                ) : (
                    <div className="space-y-4">
                         <h3 className="font-medium">Item Variations</h3>
                        {fields.map((field, index) => (
                            <div key={field.id} className="grid grid-cols-1 gap-4 rounded-md border p-4">
                                <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] items-end gap-4">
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
                                <RecipeFields nestIndex={index} />
                            </div>
                        ))}
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => append({ name: '', price: 0, recipe: [] })}
                        >
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Variation
                        </Button>
                    </div>
                )}
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit">{isEditing ? 'Save Changes' : 'Save Item'}</Button>
          </div>
        </form>
      </Form>
    </>
  );
}
