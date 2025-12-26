
'use client';

import { useState, useEffect } from 'react';
import { MoreHorizontal, PlusCircle, QrCode, RefreshCw } from 'lucide-react';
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
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import QRCode from "react-qr-code";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Table as TableType } from '@/types';
import { cn } from '@/lib/utils';
import { useAppData } from '@/lib/app-data';
import { useRouter } from 'next/navigation';

export default function TablesPage() {
  const { tables, setTables, floors, orders } = useAppData();
  const [isClient, setIsClient] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<TableType | null>(null);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const [tableName, setTableName] = useState('');
  const [tableArea, setTableArea] = useState('');
  const [tableCapacity, setTableCapacity] = useState(0);
  const [tableStatus, setTableStatus] = useState<TableType['status']>('Available');

  const handleSaveTable = () => {
    if (tableName.trim() && tableArea && tableCapacity > 0) {
      if (editingTable) {
        setTables(
          tables.map((t) =>
            t.id === editingTable.id
              ? { ...t, name: tableName, area: tableArea, capacity: tableCapacity, status: tableStatus }
              : t
          )
        );
      } else {
        const newTable: TableType = {
          id: `table-${Date.now()}`,
          name: tableName,
          area: tableArea,
          capacity: tableCapacity,
          status: tableStatus,
        };
        setTables([...tables, newTable]);
      }
      closeDialog();
    }
  };

  const handleDeleteTable = (tableId: string) => {
    setTables(tables.filter((t) => t.id !== tableId));
  };

  const openAddDialog = () => {
    setEditingTable(null);
    setTableName('');
    setTableArea('');
    setTableCapacity(0);
    setTableStatus('Available');
    setIsDialogOpen(true);
  };

  const openEditDialog = (table: TableType) => {
    setEditingTable(table);
    setTableName(table.name);
    setTableArea(table.area);
    setTableCapacity(table.capacity);
    setTableStatus(table.status);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingTable(null);
  };

  const handleReorder = (tableId: string) => {
    router.push(`/pos?tableId=${tableId}`);
  };
  
  const getTableStatus = (tableId: string) => {
    const hasActiveOrder = orders.some(o => o.tableId === tableId && o.status !== 'Delivered' && o.status !== 'Cancelled');
    return hasActiveOrder ? 'Occupied' : 'Available';
  }

  if (!isClient) {
    return null;
  }

  return (
    <>
      <PageHeader
        title="Tables"
        description="Manage tables and assign them to floors."
      >
        <Button onClick={openAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Table
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>All Tables</CardTitle>
          <CardDescription>
            A list of all tables in your restaurant.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Table</TableHead>
                        <TableHead>Floor</TableHead>
                        <TableHead>Capacity</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>QR Code</TableHead>
                        <TableHead className="text-right">
                            <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {tables.map(table => {
                        const status = getTableStatus(table.id);
                        
                        return (
                        <TableRow key={table.id}>
                            <TableCell className="font-medium">{table.name}</TableCell>
                            <TableCell>{table.area}</TableCell>
                            <TableCell>{table.capacity}</TableCell>
                            <TableCell>
                                <Badge 
                                    className={cn(
                                        'capitalize',
                                        status === 'Available' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
                                    )}
                                >
                                    {status}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <QrCode className="h-5 w-5" />
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="sm:max-w-md">
                                    <DialogHeader>
                                      <DialogTitle>QR Code for {table.name}</DialogTitle>
                                    </DialogHeader>
                                    <div className="flex items-center justify-center p-4 bg-white">
                                      <QRCode value={table.id} size={256} />
                                    </div>
                                  </DialogContent>
                                </Dialog>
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
                                    <DropdownMenuItem onClick={() => openEditDialog(table)}>Edit</DropdownMenuItem>
                                    {status === 'Occupied' && (
                                        <DropdownMenuItem onClick={() => handleReorder(table.id)}>
                                            <RefreshCw className="mr-2 h-4 w-4" />
                                            Reorder
                                        </DropdownMenuItem>
                                    )}
                                    <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteTable(table.id)}>Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    )})}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editingTable ? 'Edit Table' : 'Add New Table'}</DialogTitle>
            <DialogDescription>
              {editingTable ? 'Update the details for this table.' : 'Create a new table for your restaurant.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="table-name" className="text-right">Name</Label>
              <Input
                id="table-name"
                value={tableName}
                onChange={(e) => setTableName(e.target.value)}
                className="col-span-3"
                placeholder="e.g., Table 5"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="table-floor" className="text-right">Floor</Label>
                <Select value={tableArea} onValueChange={setTableArea}>
                    <SelectTrigger id="table-floor" className="col-span-3">
                        <SelectValue placeholder="Select a floor" />
                    </SelectTrigger>
                    <SelectContent>
                        {floors.map(floor => (
                            <SelectItem key={floor.id} value={floor.name}>{floor.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="table-capacity" className="text-right">Capacity</Label>
              <Input
                id="table-capacity"
                type="number"
                value={tableCapacity}
                onChange={(e) => setTableCapacity(Number(e.target.value))}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="table-status" className="text-right">Status</Label>
                <Select value={tableStatus} onValueChange={(value) => setTableStatus(value as TableType['status'])}>
                    <SelectTrigger id="table-status" className="col-span-3">
                        <SelectValue placeholder="Select a status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Available">Available</SelectItem>
                        <SelectItem value="Occupied">Occupied</SelectItem>
                        <SelectItem value="Reserved">Reserved</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button variant="outline" onClick={closeDialog}>Cancel</Button>
            </DialogClose>
            <Button onClick={handleSaveTable}>
                {editingTable ? 'Save Changes' : 'Create Table'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
