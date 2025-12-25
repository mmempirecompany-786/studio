
'use client';

import { useState } from 'react';
import { MoreHorizontal, PlusCircle, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppData } from '@/lib/app-data';
import type { ModifierGroup, ModifierOption } from '@/types';
import { useFieldArray, useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const optionSchema = z.object({
    name: z.string().min(1, 'Option name is required.'),
    price: z.coerce.number().min(0, 'Price must be non-negative.'),
});

const formSchema = z.object({
  name: z.string().min(1, 'Group name is required.'),
  options: z.array(optionSchema).min(1, 'At least one option is required.'),
});

type ModifierFormValues = z.infer<typeof formSchema>;


export default function MenuModifiersPage() {
  const { modifierGroups, setModifierGroups } = useAppData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<ModifierGroup | null>(null);

  const form = useForm<ModifierFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      options: [{ name: '', price: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'options',
  });

  const onSubmit = (data: ModifierFormValues) => {
    if (editingGroup) {
      const updatedGroup: ModifierGroup = { ...editingGroup, ...data };
      setModifierGroups(modifierGroups.map(g => g.id === editingGroup.id ? updatedGroup : g));
    } else {
      const newGroup: ModifierGroup = {
        id: `mod-${Date.now()}`,
        ...data,
      };
      setModifierGroups([...modifierGroups, newGroup]);
    }
    closeDialog();
  };
  
  const handleDeleteGroup = (groupId: string) => {
    setModifierGroups(modifierGroups.filter((g) => g.id !== groupId));
  };

  const openAddDialog = () => {
    setEditingGroup(null);
    form.reset({ name: '', options: [{ name: '', price: 0 }] });
    setIsDialogOpen(true);
  };

  const openEditDialog = (group: ModifierGroup) => {
    setEditingGroup(group);
    form.reset({ name: group.name, options: group.options });
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingGroup(null);
  };

  return (
    <>
      <PageHeader
        title="Modifier Groups"
        description="Manage item customizations like add-ons or choices."
      >
        <Button onClick={openAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Modifier Group
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>All Modifier Groups</CardTitle>
          <CardDescription>
            A list of all modifier groups for item add-ons and customizations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Group Name</TableHead>
                <TableHead>Options</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {modifierGroups.map((group) => (
                <TableRow key={group.id}>
                  <TableCell className="font-medium">{group.name}</TableCell>
                  <TableCell>
                    {group.options.map(opt => `${opt.name} ($${opt.price.toFixed(2)})`).join(', ')}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => openEditDialog(group)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDeleteGroup(group.id)}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingGroup ? 'Edit Modifier Group' : 'Add New Modifier Group'}</DialogTitle>
            <DialogDescription>
              {editingGroup ? 'Change the details for this group.' : 'Create a new group of options for menu items.'}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Group Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Extra Toppings" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-4">
                <Label>Options</Label>
                {fields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-[1fr_1fr_auto] items-start gap-4 rounded-md border p-4">
                    <FormField
                      control={form.control}
                      name={`options.${index}.name`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Option Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Extra Cheese" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`options.${index}.price`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Price</FormLabel>
                          <FormControl>
                            <Input type="number" step="0.01" placeholder="e.g., 0.50" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className='flex flex-col h-full justify-end'>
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
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => append({ name: '', price: 0 })}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Option
                </Button>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline" onClick={closeDialog}>Cancel</Button>
                </DialogClose>
                <Button type="submit">
                  {editingGroup ? 'Save Changes' : 'Create Group'}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
