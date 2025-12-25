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

type Unit = {
  id: string;
  name: string;
  abbreviation: string;
};

const initialUnits: Unit[] = [
  { id: '1', name: 'Kilogram', abbreviation: 'kg' },
  { id: '2', name: 'Grams', abbreviation: 'g' },
  { id: '3', name: 'Liters', abbreviation: 'L' },
  { id: '4', name: 'Milliliters', abbreviation: 'mL' },
  { id: '5', name: 'Units', abbreviation: 'pcs' },
  { id: '6', name: 'Dozen', abbreviation: 'dz' },
];

export default function InventoryUnitsPage() {
  const [units, setUnits] = useState<Unit[]>(initialUnits);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<Unit | null>(null);
  const [unitName, setUnitName] = useState('');
  const [unitAbbreviation, setUnitAbbreviation] = useState('');

  const handleSaveUnit = () => {
    if (unitName.trim() && unitAbbreviation.trim()) {
      if (editingUnit) {
        setUnits(
          units.map((u) =>
            u.id === editingUnit.id
              ? { ...u, name: unitName, abbreviation: unitAbbreviation }
              : u
          )
        );
      } else {
        const newUnit: Unit = {
          id: `unit-${Date.now()}`,
          name: unitName,
          abbreviation: unitAbbreviation,
        };
        setUnits([...units, newUnit]);
      }
      closeDialog();
    }
  };

  const handleDeleteUnit = (unitId: string) => {
    setUnits(units.filter((u) => u.id !== unitId));
  };

  const openAddDialog = () => {
    setEditingUnit(null);
    setUnitName('');
    setUnitAbbreviation('');
    setIsDialogOpen(true);
  };

  const openEditDialog = (unit: Unit) => {
    setEditingUnit(unit);
    setUnitName(unit.name);
    setUnitAbbreviation(unit.abbreviation);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingUnit(null);
    setUnitName('');
    setUnitAbbreviation('');
  };

  return (
    <>
      <PageHeader
        title="Inventory Units"
        description="Manage units of measurement for inventory items."
      >
        <Button onClick={openAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Unit
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Units of Measurement</CardTitle>
          <CardDescription>
            A list of all units used for your inventory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Unit Name</TableHead>
                <TableHead>Abbreviation</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {units.map((unit) => (
                <TableRow key={unit.id}>
                  <TableCell className="font-medium">{unit.name}</TableCell>
                  <TableCell>{unit.abbreviation}</TableCell>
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
                        <DropdownMenuItem onClick={() => openEditDialog(unit)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDeleteUnit(unit.id)}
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
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingUnit ? 'Edit Unit' : 'Add New Unit'}
            </DialogTitle>
            <DialogDescription>
              {editingUnit
                ? 'Change the details for this unit of measurement.'
                : 'Create a new unit for your inventory items.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="unit-name" className="text-right">
                Name
              </Label>
              <Input
                id="unit-name"
                value={unitName}
                onChange={(e) => setUnitName(e.target.value)}
                className="col-span-3"
                placeholder="e.g., Kilogram"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="unit-abbreviation" className="text-right">
                Abbreviation
              </Label>
              <Input
                id="unit-abbreviation"
                value={unitAbbreviation}
                onChange={(e) => setUnitAbbreviation(e.target.value)}
                className="col-span-3"
                placeholder="e.g., kg"
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" onClick={closeDialog}>
                Cancel
              </Button>
            </DialogClose>
            <Button onClick={handleSaveUnit}>
              {editingUnit ? 'Save Changes' : 'Create Unit'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
