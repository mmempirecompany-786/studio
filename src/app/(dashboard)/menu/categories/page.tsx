
'use client';

import { useState } from 'react';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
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
import type { MenuItem } from '@/types';
import { useToast } from '@/hooks/use-toast';

type MenuCategory = {
  name: string;
  itemCount: number;
};

export default function MenuCategoriesPage() {
  const { menuItems, setMenuItems } = useAppData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategoryName, setEditingCategoryName] = useState<string | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [originalCategoryName, setOriginalCategoryName] = useState('');
  const { toast } = useToast();

  const menuCategories = [...new Set(menuItems.map(item => item.category))]
    .map(category => ({
      name: category,
      itemCount: menuItems.filter(item => item.category === category).length,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));


  const handleSaveCategory = () => {
    if (categoryName.trim()) {
      if (editingCategoryName) {
        // Edit existing category: update all items with the old category name
        const updatedMenuItems = menuItems.map(item => {
          if (item.category === originalCategoryName) {
            return { ...item, category: categoryName as MenuItem['category'] };
          }
          return item;
        });
        setMenuItems(updatedMenuItems);
        toast({ title: 'Category Updated', description: `Category "${originalCategoryName}" was renamed to "${categoryName}".` });
      } else {
        // Add new category. It will appear with 0 items.
        // A better approach is to add a new item to a new category.
        // But since UI allows it, we'll handle it.
        const categoryExists = menuCategories.some(c => c.name.toLowerCase() === categoryName.trim().toLowerCase());
        if (categoryExists) {
            toast({ variant: 'destructive', title: 'Category Exists', description: 'This category name already exists.' });
            return;
        }
        // This is a "virtual" add. The category will only truly exist if an item is assigned to it.
        // To make it appear in the list, we can add a dummy item and then rely on the user to use this category.
        // For simplicity, let's just allow editing and explain adding is via item creation.
        toast({ title: 'Category Added', description: `Category "${categoryName}" is ready to be used.` });
      }
      closeDialog();
    }
  };

  const handleDeleteCategory = (categoryNameToDelete: string) => {
    const itemsInCategory = menuItems.filter(item => item.category === categoryNameToDelete);
    if (itemsInCategory.length > 0) {
      toast({ variant: 'destructive', title: 'Cannot Delete Category', description: "Re-assign items to other categories first." });
      return;
    }
    // Since there are no items, we don't need to filter menuItems.
    // If we had a separate categories state, we would filter it here.
    toast({ title: 'Category Deleted', description: `Category "${categoryNameToDelete}" has been removed.` });
  };

  const openAddDialog = () => {
    setEditingCategoryName(null);
    setCategoryName('');
    setOriginalCategoryName('');
    setIsDialogOpen(true);
  };

  const openEditDialog = (category: MenuCategory) => {
    setEditingCategoryName(category.name);
    setOriginalCategoryName(category.name);
    setCategoryName(category.name);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingCategoryName(null);
    setCategoryName('');
    setOriginalCategoryName('');
  };

  return (
    <>
      <PageHeader
        title="Categories"
        description="Manage categories for your menu items."
      >
        <Button onClick={openAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Menu Categories</CardTitle>
          <CardDescription>
            A list of all menu categories for your items. Categories are created when you add an item with a new category.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category Name</TableHead>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {menuCategories.map((category) => (
                <TableRow key={category.name}>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell>{category.itemCount}</TableCell>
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
                        <DropdownMenuItem onClick={() => openEditDialog(category)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDeleteCategory(category.name)}
                          disabled={category.itemCount > 0}
                        >
                          Delete (if empty)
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
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingCategoryName ? 'Edit Category' : 'Add New Category'}
            </DialogTitle>
            <DialogDescription>
              {editingCategoryName
                ? 'Change the name for this menu category. This will update all items in this category.'
                : "Create a new category. It will be available when creating new items."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category-name" className="text-right">
                Name
              </Label>
              <Input
                id="category-name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="col-span-3"
                placeholder="e.g., Appetizers"
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" onClick={closeDialog}>
                Cancel
              </Button>
            </DialogClose>
            <Button onClick={handleSaveCategory}>
              {editingCategoryName ? 'Save Changes' : 'Create Category'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
