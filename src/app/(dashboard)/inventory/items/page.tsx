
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PageHeader } from '@/components/page-header';
import type { InventoryItem } from '@/types';
import { AISuggestionSheet } from '../ai-suggestion-sheet';
import { useAppData } from '@/lib/app-data';
import { Badge } from '@/components/ui/badge';

export default function InventoryItemsPage() {
  const { inventory, setInventory, inventoryUnits, inventoryCategories } = useAppData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);

  const [itemName, setItemName] = useState('');
  const [itemStock, setItemStock] = useState(0);
  const [itemCapacity, setItemCapacity] = useState(0);
  const [itemLowStockThreshold, setItemLowStockThreshold] = useState(0);
  const [itemUnit, setItemUnit] = useState<InventoryItem['unit']>('units');
  const [itemCategoryId, setItemCategoryId] = useState<string | undefined>('');
  
  const units = inventoryUnits.map(u => u.abbreviation as InventoryItem['unit']).concat(['units', 'kg', 'liters']);
  const uniqueUnits = [...new Set(units)];


  const handleSaveItem = () => {
    if (itemName.trim()) {
      if (editingItem) {
        setInventory(
          inventory.map((i) =>
            i.id === editingItem.id
              ? {
                  ...i,
                  name: itemName,
                  stock: itemStock,
                  capacity: itemCapacity,
                  lowStockThreshold: itemLowStockThreshold,
                  unit: itemUnit,
                  categoryId: itemCategoryId,
                }
              : i
          )
        );
      } else {
        const newItem: InventoryItem = {
          id: `inv-${Date.now()}`,
          name: itemName,
          stock: itemStock,
          capacity: itemCapacity,
          lowStockThreshold: itemLowStockThreshold,
          unit: itemUnit,
          categoryId: itemCategoryId,
        };
        setInventory([...inventory, newItem]);
      }
      closeDialog();
    }
  };

  const handleDeleteItem = (itemId: string) => {
    setInventory(inventory.filter((i) => i.id !== itemId));
  };

  const openAddDialog = () => {
    setEditingItem(null);
    setItemName('');
    setItemStock(0);
    setItemCapacity(100);
    setItemLowStockThreshold(10);
    setItemUnit('units');
    setItemCategoryId('');
    setIsDialogOpen(true);
  };

  const openEditDialog = (item: InventoryItem) => {
    setEditingItem(item);
    setItemName(item.name);
    setItemStock(item.stock);
    setItemCapacity(item.capacity);
    setItemLowStockThreshold(item.lowStockThreshold || 0);
    setItemUnit(item.unit);
    setItemCategoryId(item.categoryId);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingItem(null);
  };

  return (
    <>
      <PageHeader
        title="Inventory Items"
        description="Monitor stock levels and get low stock alerts."
      >
        <div className="flex gap-2">
          <Button onClick={openAddDialog}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Item
          </Button>
          <AISuggestionSheet />
        </div>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Stock Levels</CardTitle>
          <CardDescription>
            A list of all items in your inventory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item Name</TableHead>
                <TableHead className="w-[250px]">Stock Level</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Current / Capacity</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item) => {
                const stockPercentage = (item.stock / item.capacity) * 100;
                let status: 'In Stock' | 'Low Stock' | 'Out of Stock' = 'In Stock';
                const category = inventoryCategories.find(c => c.id === item.categoryId);

                if (item.stock === 0) {
                  status = 'Out of Stock';
                } else if (item.lowStockThreshold && item.stock < item.lowStockThreshold) {
                  status = 'Low Stock';
                }


                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>
                      <Progress
                        value={stockPercentage}
                        className="h-3 [&>div]:bg-primary"
                      />
                    </TableCell>
                     <TableCell>
                        {category ? <Badge variant="outline">{category.name}</Badge> : '-'}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-sm font-semibold ${
                          status === 'In Stock'
                            ? 'text-green-600'
                            : status === 'Low Stock'
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }`}
                      >
                        {status}
                      </span>
                    </TableCell>
                    <TableCell>
                      {item.stock} / {item.capacity} {item.unit}
                      {item.lowStockThreshold ? <span className="text-xs text-muted-foreground"> (Alert @ {item.lowStockThreshold})</span> : ''}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => openEditDialog(item)}>
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDeleteItem(item.id)}
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Item' : 'Add New Item'}
            </DialogTitle>
            <DialogDescription>
              {editingItem
                ? 'Update the details for this inventory item.'
                : 'Create a new item for your inventory.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="item-name" className="text-right">
                Name
              </Label>
              <Input
                id="item-name"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                className="col-span-3"
                placeholder="e.g., Flour"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="item-category" className="text-right">
                Category
              </Label>
              <Select
                value={itemCategoryId}
                onValueChange={(value) => setItemCategoryId(value)}
              >
                <SelectTrigger id="item-category" className="col-span-3">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {inventoryCategories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="item-stock" className="text-right">
                Stock
              </Label>
              <Input
                id="item-stock"
                type="number"
                value={itemStock}
                onChange={(e) => setItemStock(Number(e.target.value))}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="item-capacity" className="text-right">
                Capacity
              </Label>
              <Input
                id="item-capacity"
                type="number"
                value={itemCapacity}
                onChange={(e) => setItemCapacity(Number(e.target.value))}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="item-low-stock" className="text-right">
                Low Stock Alert
              </Label>
              <Input
                id="item-low-stock"
                type="number"
                value={itemLowStockThreshold}
                onChange={(e) => setItemLowStockThreshold(Number(e.target.value))}
                className="col-span-3"
                placeholder="e.g., 10"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="item-unit" className="text-right">
                Unit
              </Label>
              <Select
                value={itemUnit}
                onValueChange={(value) =>
                  setItemUnit(value as InventoryItem['unit'])
                }
              >
                <SelectTrigger id="item-unit" className="col-span-3">
                  <SelectValue placeholder="Select a unit" />
                </SelectTrigger>
                <SelectContent>
                  {uniqueUnits.map((unit) => (
                    <SelectItem key={unit} value={unit}>
                      {unit}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" onClick={closeDialog}>
                Cancel
              </Button>
            </DialogClose>
            <Button onClick={handleSaveItem}>
              {editingItem ? 'Save Changes' : 'Create Item'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
