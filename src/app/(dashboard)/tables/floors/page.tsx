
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
import { tables as initialTablesData } from '@/lib/data';

type Floor = {
  id: string;
  name: string;
};

export default function FloorsPage() {
  const initialFloors = [...new Set(initialTablesData.map(table => table.area))].map((area, index) => ({
    id: `floor-${index + 1}`,
    name: area
  }));

  const [floors, setFloors] = useState<Floor[]>(initialFloors);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingFloor, setEditingFloor] = useState<Floor | null>(null);
  const [floorName, setFloorName] = useState('');

  const handleSaveFloor = () => {
    if (floorName.trim()) {
      if (editingFloor) {
        setFloors(floors.map(f => f.id === editingFloor.id ? { ...f, name: floorName } : f));
      } else {
        const newFloor: Floor = {
          id: `floor-${Date.now()}`,
          name: floorName,
        };
        setFloors([...floors, newFloor]);
      }
      closeDialog();
    }
  };

  const handleDeleteFloor = (floorId: string) => {
    setFloors(floors.filter(f => f.id !== floorId));
  };

  const openAddDialog = () => {
    setEditingFloor(null);
    setFloorName('');
    setIsDialogOpen(true);
  };

  const openEditDialog = (floor: Floor) => {
    setEditingFloor(floor);
    setFloorName(floor.name);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingFloor(null);
    setFloorName('');
  };

  return (
    <>
      <PageHeader
        title="Floors"
        description="Manage the floors in your restaurant."
      >
        <Button onClick={openAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Floor
        </Button>
      </PageHeader>
        <Card>
            <CardHeader>
                <CardTitle>Restaurant Floors</CardTitle>
                <CardDescription>
                    A list of all floors in your restaurant.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Floor Name</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {floors.map(floor => (
                            <TableRow key={floor.id}>
                                <TableCell className="font-medium">{floor.name}</TableCell>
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
                                            <DropdownMenuItem onClick={() => openEditDialog(floor)}>Edit</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteFloor(floor.id)}>Delete</DropdownMenuItem>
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
                    <DialogTitle>{editingFloor ? 'Edit Floor' : 'Add New Floor'}</DialogTitle>
                    <DialogDescription>
                        {editingFloor ? 'Change the name for this floor.' : 'Create a new floor for your restaurant.'}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="floor-name" className="text-right">Name</Label>
                        <Input
                            id="floor-name"
                            value={floorName}
                            onChange={(e) => setFloorName(e.target.value)}
                            className="col-span-3"
                            placeholder="e.g., Main Dining"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline" onClick={closeDialog}>Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleSaveFloor}>
                        {editingFloor ? 'Save Changes' : 'Create Floor'}
                    </Button>
                </DialogFooter>
            </DialogContent>
      </Dialog>
    </>
  );
}
