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
import type { Kitchen } from '@/types';


export default function KitchenListPage() {
  const { kitchens, setKitchens } = useAppData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingKitchen, setEditingKitchen] = useState<Kitchen | null>(null);
  const [kitchenName, setKitchenName] = useState('');
  const [kitchenDescription, setKitchenDescription] = useState('');

  const handleSaveKitchen = () => {
    if (kitchenName.trim()) {
      if (editingKitchen) {
        setKitchens(
          kitchens.map((k) =>
            k.id === editingKitchen.id
              ? { ...k, name: kitchenName, description: kitchenDescription }
              : k
          )
        );
      } else {
        const newKitchen: Kitchen = {
          id: `k-${Date.now()}`,
          name: kitchenName,
          description: kitchenDescription,
        };
        setKitchens([...kitchens, newKitchen]);
      }
      closeDialog();
    }
  };

  const handleDeleteKitchen = (kitchenId: string) => {
    setKitchens(kitchens.filter((k) => k.id !== kitchenId));
  };

  const openAddDialog = () => {
    setEditingKitchen(null);
    setKitchenName('');
    setKitchenDescription('');
    setIsDialogOpen(true);
  };

  const openEditDialog = (kitchen: Kitchen) => {
    setEditingKitchen(kitchen);
    setKitchenName(kitchen.name);
    setKitchenDescription(kitchen.description);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingKitchen(null);
    setKitchenName('');
    setKitchenDescription('');
  };


  return (
    <>
      <PageHeader
        title="Kitchens"
        description="Manage all kitchen stations."
        backHref="/settings/kds"
      >
        <Button onClick={openAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Kitchen
        </Button>
      </PageHeader>
        <Card>
            <CardHeader>
                <CardTitle>Kitchen Stations</CardTitle>
                <CardDescription>
                    A list of all kitchen display stations in your restaurant.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Kitchen Name</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {kitchens.map(kitchen => (
                            <TableRow key={kitchen.id}>
                                <TableCell className="font-medium">{kitchen.name}</TableCell>
                                <TableCell>{kitchen.description}</TableCell>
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
                                            <DropdownMenuItem onClick={() => openEditDialog(kitchen)}>Edit</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteKitchen(kitchen.id)}>Delete</DropdownMenuItem>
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
                    <DialogTitle>{editingKitchen ? 'Edit Kitchen' : 'Add New Kitchen'}</DialogTitle>
                    <DialogDescription>
                        {editingKitchen ? 'Change the details for this kitchen station.' : 'Create a new kitchen station for your restaurant.'}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="kitchen-name" className="text-right">Name</Label>
                        <Input
                            id="kitchen-name"
                            value={kitchenName}
                            onChange={(e) => setKitchenName(e.target.value)}
                            className="col-span-3"
                            placeholder="e.g., Main Kitchen"
                        />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="kitchen-desc" className="text-right">Description</Label>
                        <Input
                            id="kitchen-desc"
                            value={kitchenDescription}
                            onChange={(e) => setKitchenDescription(e.target.value)}
                            className="col-span-3"
                            placeholder="A short description of the station's purpose."
                        />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline" onClick={closeDialog}>Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleSaveKitchen}>
                        {editingKitchen ? 'Save Changes' : 'Create Kitchen'}
                    </Button>
                </DialogFooter>
            </DialogContent>
      </Dialog>
    </>
  );
}
